const $ = (id) => document.getElementById(id);
const promptEl = $("prompt"); const button = $("generate"); const notice = $("notice"); const result = $("result");
promptEl.addEventListener("input", () => $("char-count").textContent = promptEl.value.length + " / 1200");
document.querySelectorAll(".chip").forEach((chip) => chip.addEventListener("click", () => {
  promptEl.value = chip.textContent === "A futuristic Kampala at night" ? "A cinematic drone shot over a futuristic Kampala at night, glowing city lights, elegant modern architecture, warm colors, atmospheric and realistic." : "A premium cinematic product commercial, elegant studio lighting, slow camera movement, detailed close-up shots, polished luxury advertising style.";
  promptEl.dispatchEvent(new Event("input")); promptEl.focus();
}));
async function checkHealth() {
  try { const response = await fetch("/api/health"); const data = await response.json(); $("mode-label").textContent = data.mode === "replicate-connected" ? "Replicate connected · " + data.model : "Connect Replicate to generate"; }
  catch { $("mode-label").textContent = "Studio ready"; }
}
function escapeHtml(value) { return String(value).replace(/[&<>"\x27]/g, (c) => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","\x27":"&#39;"}[c])); }
function safeUrl(value) { try { const u = new URL(value); return u.protocol === "https:" ? u.href : ""; } catch { return ""; } }
function outputUrl(output) { const v = Array.isArray(output) ? output[0] : output; if (typeof v === "string") return safeUrl(v); if (v && typeof v === "object") return safeUrl(v.url || v.href); return ""; }
function showVideo(url) {
  const safe = safeUrl(url); if (!safe) return;
  $("canvas").innerHTML = '<video controls playsinline autoplay muted src="' + escapeHtml(safe) + '" style="width:100%;height:100%;object-fit:contain;background:#05060a"></video>';
  result.innerHTML = '<strong>Your video is ready!</strong><br><a href="' + escapeHtml(safe) + '" target="_blank" rel="noopener noreferrer">Open or save generated video ↗</a>'; result.className = "result";
}
async function pollPrediction(id) {
  for (let i = 0; i < 90; i++) {
    await new Promise(resolve => setTimeout(resolve, 4000));
    const response = await fetch("/api/status/" + encodeURIComponent(id)); const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Could not check video status.");
    if (data.status === "succeeded") { const video = outputUrl(data.output); if (!video) throw new Error("Generation succeeded, but no playable video URL was returned."); showVideo(video); notice.textContent = "Your video is ready."; return; }
    if (["failed", "canceled"].includes(data.status)) throw new Error(data.error || "Video generation " + data.status + ".");
    notice.textContent = "Video is " + (data.status || "processing") + ". This may take a few minutes; keep this page open.";
  }
  notice.textContent = "Generation is taking longer than expected. Check your Replicate predictions dashboard for the latest status.";
}
button.addEventListener("click", async () => {
  const prompt = promptEl.value.trim(); notice.className = "notice"; result.className = "result hidden";
  if (prompt.length < 8) { notice.textContent = "Please enter a more detailed prompt (at least 8 characters)."; notice.className = "notice show"; promptEl.focus(); return; }
  button.disabled = true; button.textContent = "Starting video generation…"; notice.textContent = "Submitting your prompt securely to Replicate…"; notice.className = "notice show";
  try {
    const response = await fetch("/api/generate", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ prompt }) });
    const data = await response.json(); if (!response.ok) throw new Error(data.error || "Something went wrong.");
    const job = data.job || {}; if (!job.id) throw new Error("The provider did not return a generation ID.");
    result.innerHTML = "<strong>Video request accepted</strong><br>Job ID: " + escapeHtml(job.id); result.className = "result"; await pollPrediction(job.id);
  } catch (error) { notice.textContent = error.message || "Could not generate your video."; notice.className = "notice show"; }
  finally { button.disabled = false; button.innerHTML = '<span>✦</span> Generate video <span class="arrow">→</span>'; }
});
checkHealth();