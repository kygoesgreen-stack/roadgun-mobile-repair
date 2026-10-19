"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Keyless Google Map. The iframe is added only when the box scrolls within
 * 300px of the screen, so the Maps embed does not compete with the page for
 * bandwidth on slow phones. The box has a fixed ratio, so nothing shifts when
 * it loads. Service-area businesses pass the city, never a home address.
 */
export function MapEmbed({
  query,
  label,
  className = "",
}: {
  query: string;
  label: string;
  className?: string;
}) {
  const box = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);
  const q = encodeURIComponent(query).replace(/%20/g, "+");

  useEffect(() => {
    const el = box.current;
    if (!el || !("IntersectionObserver" in window)) {
      setShow(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShow(true);
          io.disconnect();
        }
      },
      { rootMargin: "300px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={box}
      className={`relative grid aspect-[4/3] w-full place-items-center overflow-hidden rounded-2xl md:aspect-[16/9] ${className}`}
    >
      <a
        href={`https://www.google.com/maps?q=${q}`}
        className="text-sm underline"
        target="_blank"
        rel="noopener"
      >
        {label}
      </a>
      {show && (
        <iframe
          src={`https://www.google.com/maps?q=${q}&z=11&output=embed`}
          title={label}
          width={800}
          height={450}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="absolute inset-0 h-full w-full border-0"
        />
      )}
    </div>
  );
}

export default MapEmbed;
