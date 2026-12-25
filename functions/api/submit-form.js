export async function onRequestPost(context) {
  const { request, env } = context;
  const webhookUrl = env.N8N_WEBHOOK_URL;

  try {
    let body = await request.text();
    try {
      // Bot check token. n8n checks it; always send the key so a post without one gets scored stricter.
      const lead = JSON.parse(body);
      lead["cf-turnstile-response"] = String(lead["cf-turnstile-response"] || "").slice(0, 2048);
      body = JSON.stringify(lead);
    } catch {
      // not JSON: pass it on as is, like before
    }
    const res = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body,
    });
    return new Response(JSON.stringify({ ok: res.ok }), {
      status: res.ok ? 200 : 502,
      headers: { "Content-Type": "application/json" },
    });
  } catch (err) {
    return new Response(JSON.stringify({ ok: false, error: "proxy_failed" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}
