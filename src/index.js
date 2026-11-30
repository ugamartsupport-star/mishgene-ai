const json = (data, status = 200) => new Response(JSON.stringify(data), {
  status,
  headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" }
});

function cleanText(value, max = 1200) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

async function api(request, env) {
  const url = new URL(request.url);
  if (request.method === "GET" && url.pathname === "/api/health") {
    return json({ ok: true, app: env.APP_NAME || "MishGene AI", mode: env.VIDEO_PROVIDER_URL && env.VIDEO_PROVIDER_API_KEY ? "provider-configured" : "demo" });
  }

  if (request.method === "POST" && url.pathname === "/api/generate") {
    let body;
    try { body = await request.json(); } catch { return json({ error: "Please send valid JSON." }, 400); }
    const prompt = cleanText(body.prompt);
    const negativePrompt = cleanText(body.negativePrompt, 500);
    const duration = Number(body.duration || 5);
    const aspectRatio = ["16:9", "9:16", "1:1"].includes(body.aspectRatio) ? body.aspectRatio : "16:9";
    if (prompt.length < 8) return json({ error: "Describe your video in at least 8 characters." }, 400);
    if (!Number.isFinite(duration) || duration < 3 || duration > 15) return json({ error: "Duration must be between 3 and 15 seconds." }, 400);

    if (!env.VIDEO_PROVIDER_URL || !env.VIDEO_PROVIDER_API_KEY) {
      return json({
        mode: "demo",
        job: {
          id: crypto.randomUUID(),
          status: "demo",
          prompt,
          duration,
          aspectRatio,
          message: "Demo request received. Add a compatible video provider URL and API key to enable real video generation."
        }
      }, 202);
    }

    try {
      const upstream = await fetch(env.VIDEO_PROVIDER_URL, {
        method: "POST",
        headers: {
          "content-type": "application/json",
          "authorization": `Bearer ${env.VIDEO_PROVIDER_API_KEY}`
        },
        body: JSON.stringify({ prompt, negative_prompt: negativePrompt, duration, aspect_ratio: aspectRatio })
      });
      const data = await upstream.json().catch(() => ({}));
      if (!upstream.ok) return json({ error: cleanText(data.error || data.message, 300) || "The video provider rejected the request." }, 502);
      return json({ mode: "provider", job: data }, 202);
    } catch {
      return json({ error: "Could not reach the video provider. Check its URL and try again." }, 502);
    }
  }

  const statusMatch = url.pathname.match(/^\/api\/status\/([a-zA-Z0-9_-]+)$/);
  if (request.method === "GET" && statusMatch) {
    if (!env.VIDEO_PROVIDER_STATUS_URL || !env.VIDEO_PROVIDER_API_KEY) {
      return json({ error: "Job status lookup is unavailable until VIDEO_PROVIDER_STATUS_URL is configured." }, 501);
    }
    try {
      const endpoint = env.VIDEO_PROVIDER_STATUS_URL.replace(/\/$/, "") + "/" + encodeURIComponent(statusMatch[1]);
      const upstream = await fetch(endpoint, { headers: { authorization: `Bearer ${env.VIDEO_PROVIDER_API_KEY}` } });
      const data = await upstream.json().catch(() => ({}));
      return json(data, upstream.ok ? 200 : 502);
    } catch {
      return json({ error: "Could not retrieve job status." }, 502);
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
