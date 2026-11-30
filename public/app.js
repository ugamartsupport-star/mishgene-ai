const $ = (id) => document.getElementById(id);
const promptEl = $("prompt");
const button = $("generate");
const notice = $("notice");
const result = $("result");

promptEl.addEventListener("input", () => $("char-count").textContent = promptEl.value.length + " / 1200");
document.querySelectorAll(".chip").forEach((chip) => chip.addEventListener("click", () => {
  promptEl.value = chip.textContent === "A futuristic Kampala at night"
    ? "A cinematic drone shot over a futuristic Kampala at night, glowing city lights, elegant modern architecture, warm colors, atmospheric and realistic."
    : "A premium cinematic product commercial, elegant studio lighting, slow camera movement, detailed close-up shots, polished luxury advertising style.";
  promptEl.dispatchEvent(new Event("input"));
  promptEl.focus();
}));

async function checkHealth() {
  try {
    const response = await fetch("/api/health");
    const data = await response.json();
    $("mode-label").textContent = data.mode === "provider-configured" ? "AI provider connected" : "Demo mode · provider not connected";
  } catch {
    $("mode-label").textContent = "Studio ready";
  }
}

button.addEventListener("click", async () => {
  const prompt = promptEl.value.trim();
  notice.className = "notice";
  result.className = "result hidden";
  if (prompt.length < 8) {
    notice.textContent = "Please enter a more detailed prompt (at least 8 characters).";
    notice.className = "notice show";
    promptEl.focus();
    return;
  }
  button.disabled = true;
  button.innerHTML = "✦ Preparing your video request…";
  try {
    const response = await fetch("/api/generate", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        prompt,
        negativePrompt: $("negative").value,
        duration: Number($("duration").value),
        aspectRatio: $("aspect").value
      })
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Something went wrong.");
    if (data.mode === "demo") {
      notice.textContent = data.job.message;
      notice.className = "notice show";
      result.innerHTML = "<strong>Demo request created</strong><br>Request ID: " + escapeHtml(data.job.id) + "<br>Prompt: " + escapeHtml(data.job.prompt);
      result.className = "result";
    } else {
      const job = data.job || {};
      const jobId = job.id || job.job_id || "Submitted";
      notice.textContent = "Your request was sent to the connected video provider.";
      notice.className = "notice show";
      const videoUrl = job.video_url || job.url || job.output?.url;
      result.innerHTML = "<strong>Generation request accepted</strong><br>Job: " + escapeHtml(jobId) + (videoUrl ? '<br><a href="' + safeUrl(videoUrl) + '" target="_blank" rel="noopener noreferrer">Open generated video ↗</a>' : "<br>Check your provider dashboard for progress and output.");
      result.className = "result";
    }
  } catch (error) {
    notice.textContent = error.message || "Could not submit your request.";
    notice.className = "notice show";
  } finally {
    button.disabled = false;
    button.innerHTML = '<span>✦</span> Generate video <span class="arrow">→</span>';
  }
});

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
}
function safeUrl(value) {
  try {
    const url = new URL(value);
    return ["https:", "http:"].includes(url.protocol) ? escapeHtml(url.href) : "#";
  } catch { return "#"; }
}
$("aspect").addEventListener("change", (event) => {
  $("canvas").style.aspectRatio = event.target.value.replace(":", " / ");
});
checkHealth();
