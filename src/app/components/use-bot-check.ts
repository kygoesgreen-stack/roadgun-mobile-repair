"use client";

import { useCallback, useEffect, useRef } from "react";

// Cloudflare Turnstile bot check for the quote form. One free widget covers every PUREWAY client site.
// Loads when the form gets close to the screen and stays invisible unless Cloudflare wants a tap.
// It never blocks anyone: with no token the form still sends, and the n8n spam filter scores it stricter.
// The site key is public. The secret lives with the checker, belladonnalasers.com/api/botcheck.
const SITE_KEY = "0x4AAAAAAGzFzw8AJBLchLXf";
const SCRIPT = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

type Turnstile = {
  render: (el: HTMLElement, options: Record<string, unknown>) => string | undefined;
  getResponse: (id: string) => string | undefined;
  reset: (id: string) => void;
  remove: (id: string) => void;
};
const turnstile = () => (window as unknown as { turnstile?: Turnstile }).turnstile;

let loading: Promise<void> | undefined;
function loadScript() {
  loading ??= new Promise<void>((resolve, reject) => {
    const s = document.createElement("script");
    s.src = SCRIPT;
    s.async = true;
    s.onload = () => resolve();
    s.onerror = () => {
      loading = undefined;
      reject(new Error("bot check did not load"));
    };
    document.head.appendChild(s);
  });
  return loading;
}

/** Put `box` on an empty div above the submit button, and send `await getToken()` as "cf-turnstile-response". */
export function useBotCheck(theme: "light" | "dark" = "light") {
  const box = useRef<HTMLDivElement>(null);
  const id = useRef<string | undefined>(undefined);
  const blocked = useRef(false);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const near = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        near.disconnect();
        loadScript()
          .then(() => {
            if (!el.isConnected) return;
            id.current = turnstile()?.render(el, {
              sitekey: SITE_KEY,
              action: "lead",
              appearance: "interaction-only",
              size: "flexible",
              theme,
              "error-callback": () => true, // no console noise, Turnstile retries by itself
            });
          })
          .catch(() => {
            blocked.current = true;
          });
      },
      { rootMargin: "800px 0px" },
    );
    near.observe(el);
    return () => {
      near.disconnect();
      if (id.current) turnstile()?.remove(id.current);
      id.current = undefined;
    };
  }, [theme]);

  // Usually instant. Waits up to 5 seconds if the check is still running, then gives up with "".
  const getToken = useCallback(async () => {
    for (let ms = 0; ms < 5000 && !blocked.current; ms += 250) {
      const token = id.current && turnstile()?.getResponse(id.current);
      if (token) return token;
      await new Promise((r) => setTimeout(r, 250));
    }
    return "";
  }, []);

  // A token works once, so get a fresh one after a failed send.
  const resetBotCheck = useCallback(() => {
    if (id.current) turnstile()?.reset(id.current);
  }, []);

  return { box, getToken, resetBotCheck };
}
