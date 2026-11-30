const json = (data, status = 200) => new Response(JSON.stringify(data), {
  status,
  headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" }
});

function cleanText(value, max = 1200) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function spaceBase(env) {
  const raw = cleanText(env.HF_SPACE_URL, 300);
  if (!raw || !env.HF_TOKEN) return null;
  try {
    const url = new URL(raw);
    if (url.protocol !== "https:" || !url.hostname.endsWith(".hf.space") || url.pathname !== "/") return null;
    return url.origin;
  } catch {
    return null;
  }
}

function authHeaders(env) {
  return { authorization: "Bearer " + env.HF_TOKEN, "content-type": "application/json" };
}

function extractVideo(value, base) {
  let item = Array.isArray(value) ? value[0] : value;
  if (item && typeof item === "object") {
    const nested = item.video;
    item = item.url || (nested && typeof nested === "object" ? nested.url || nested.path : nested) || item.path || item.name;
  }
  if (typeof item !== "string" || !item) return null;
  if (/^https:\/\//i.test(item)) return item;
  if (item.startsWith("/")) return base + item;
  if (item.startsWith("gradio_api/") || item.startsWith("file=")) return base + "/gradio_api/" + item.replace(/^\//, "");
  return null;
}

async function api(request, env) {
  const url = new URL(request.url);
  if (request.method === "GET" && url.pathname === "/api/health") {
    const ready = Boolean(spaceBase(env));
    return json({
      ok: true,
      app: env.APP_NAME || "MishGene AI",
      mode: ready ? "free-zerogpu-ready" : "free-zerogpu-setup-required",
      provider: "Hugging Face ZeroGPU",
      billing: "No paid video provider is configured"
    });
  }

  if (request.method === "POST" && url.pathname === "/api/generate") {
    let body;
    try { body = await request.json(); } catch { return json({ error: "Please send valid JSON." }, 400); }
    const prompt = cleanText(body.prompt);
    if (prompt.length < 8) return json({ error: "Describe your video in at least 8 characters." }, 400);
    const base = spaceBase(env);
    if (!base) return json({ error: "Free video generation is not connected yet. Complete the Hugging Face ZeroGPU setup first. No paid provider will be used." }, 503);
    try {
      const upstream = await fetch(base + "/gradio_api/call/generate", {
        method: "POST",
        headers: authHeaders(env),
        body: JSON.stringify({ data: [prompt], session_hash: crypto.randomUUID() })
      });
      const data = await upstream.json().catch(() => ({}));
      if (!upstream.ok || !data.event_id) {
        return json({ error: cleanText(data.detail || data.error || data.message, 350) || "The free GPU service could not accept the request. Try again later." }, upstream.status === 429 ? 429 : 502);
      }
      return json({ mode: "free-zerogpu", job: { id: data.event_id, status: "queued" } }, 202);
    } catch {
      return json({ error: "Could not reach the free GPU service. Please try again later." }, 502);
    }
  }

  const match = url.pathname.match(/^\/api\/status\/([a-zA-Z0-9_-]+)$/);
  if (request.method === "GET" && match) {
    const base = spaceBase(env);
    if (!base) return json({ error: "Free GPU service is not configured." }, 503);
    try {
      const upstream = await fetch(base + "/gradio_api/call/generate/" + encodeURIComponent(match[1]), {
        method: "GET",
        headers: { authorization: "Bearer " + env.HF_TOKEN, accept: "text/event-stream" }
      });
      if (!upstream.ok) return json({ error: "Could not retrieve the free GPU job status." }, 502);
      const stream = await upstream.text();
      let event = "";
      let lastData = "";
      for (const line of stream.split(/\r?\n/)) {
        if (line.startsWith("event:")) event = line.slice(6).trim();
        if (line.startsWith("data:")) lastData = line.slice(5).trim();
      }
      if (event === "error") return json({ status: "failed", error: "The free GPU service could not complete this video." });
      if (event !== "complete" || !lastData) return json({ status: "processing" });
      let payload;
      try { payload = JSON.parse(lastData); } catch { return json({ status: "failed", error: "The video service returned an unreadable result." }); }
      const video = extractVideo(payload, base);
      if (!video) return json({ status: "failed", error: "The service finished but did not return a playable video." });
      return json({ status: "succeeded", output: video });
    } catch {
      return json({ error: "Could not retrieve the free GPU job status." }, 502);
    }
  }

  return json({ error: "API route not found." }, 404);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname.startsWith("/api/")) return api(request, env);
    return env.ASSETS.fetch(request);
  }
};