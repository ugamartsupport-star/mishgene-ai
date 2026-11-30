const json = (data, status = 200) => new Response(JSON.stringify(data), {
  status,
  headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" }
});
const MODEL_DEFAULT = "minimax/video-01";
const API_BASE = "https://api.replicate.com/v1";
function cleanText(value, max = 1200) { return typeof value === "string" ? value.trim().slice(0, max) : ""; }
function modelPath(env) {
  const model = cleanText(env.REPLICATE_MODEL || MODEL_DEFAULT, 100);
  if (!/^[a-z0-9_-]+\/[a-z0-9_-]+$/i.test(model)) throw new Error("Invalid REPLICATE_MODEL. Use owner/model format.");
  return model;
}
async function replicateFetch(path, env, init = {}) {
  return fetch(API_BASE + path, { ...init, headers: { authorization: "Bearer " + env.REPLICATE_API_TOKEN, "content-type": "application/json", ...(init.headers || {}) } });
}
async function api(request, env) {
  const url = new URL(request.url);
  if (request.method === "GET" && url.pathname === "/api/health") {
    return json({ ok: true, app: env.APP_NAME || "MishGene AI", mode: env.REPLICATE_API_TOKEN ? "replicate-connected" : "setup-required", model: env.REPLICATE_MODEL || MODEL_DEFAULT });
  }
  if (request.method === "POST" && url.pathname === "/api/generate") {
    let body;
    try { body = await request.json(); } catch { return json({ error: "Please send valid JSON." }, 400); }
    const prompt = cleanText(body.prompt);
    if (prompt.length < 8) return json({ error: "Describe your video in at least 8 characters." }, 400);
    if (!env.REPLICATE_API_TOKEN) return json({ error: "Video generation is not connected yet. Add the REPLICATE_API_TOKEN secret in Cloudflare to enable it." }, 503);
    try {
      const model = modelPath(env);
      const upstream = await replicateFetch("/models/" + model + "/predictions", env, { method: "POST", body: JSON.stringify({ input: { prompt, prompt_optimizer: true } }) });
      const data = await upstream.json().catch(() => ({}));
      if (!upstream.ok) return json({ error: cleanText(data.detail || data.error || data.title, 350) || "Replicate could not start video generation." }, upstream.status === 429 ? 429 : 502);
      return json({ mode: "replicate", job: { id: data.id, status: data.status, model, output: data.output || null, error: data.error || null } }, 202);
    } catch (error) { return json({ error: error.message || "Could not reach Replicate." }, 502); }
  }
  const match = url.pathname.match(/^\/api\/status\/([a-zA-Z0-9_-]+)$/);
  if (request.method === "GET" && match) {
    if (!env.REPLICATE_API_TOKEN) return json({ error: "Replicate is not configured." }, 503);
    try {
      const upstream = await replicateFetch("/predictions/" + encodeURIComponent(match[1]), env, { method: "GET" });
      const data = await upstream.json().catch(() => ({}));
      if (!upstream.ok) return json({ error: cleanText(data.detail || data.error, 300) || "Could not retrieve generation status." }, 502);
      return json({ id: data.id, status: data.status, output: data.output || null, error: data.error || null, completed_at: data.completed_at || null });
    } catch { return json({ error: "Could not retrieve generation status." }, 502); }
  }
  return json({ error: "API route not found." }, 404);
}
export default { async fetch(request, env) { const url = new URL(request.url); if (url.pathname.startsWith("/api/")) return api(request, env); return env.ASSETS.fetch(request); } };