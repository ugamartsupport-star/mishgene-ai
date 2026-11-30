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
    $("mode-label").textContent = data.mode === "free-zerogpu-ready"
      ? "Free GPU connected"
      : "Free GPU setup needed";
  } catch {
    $("mode-label").textContent = "Studio ready";
  }
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"\x27]/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "\x27": "&#39;"
  }[c]));
}

function safeUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" ? url.href : "";
  } catch { return ""; }
}

function showVideo(url) {
  const safe = safeUrl(url);
  if (!safe) throw new Error("The video link was not valid.");
  $("canvas").innerHTML = '<video controls playsinline autoplay muted src="' + escapeHtml(safe) + '" style="width:100%;height:100%;object-fit:contain;background:#05060a"></video>';
  result.innerHTML = '<strong>Your video is ready!</strong><br><a href="' + escapeHtml(safe) + '" target="_blank" rel="noopener noreferrer">Open or save generated video ↗</a>';
  result.className = "result";
}

async function pollJob(id) {
  for (let i = 0; i < 60; i++) {
    await new Promise(resolve => setTimeout(resolve, 5000));
    const response = await fetch("/api/status/" + encodeURIComponent(id));
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Could not check the video status.");
    if (data.status === "succeeded") {
      showVideo(data.output);
      notice.textContent = "Your video is ready.";
      return;
    }
    if (data.status === "failed") throw new Error(data.error || "The free GPU could not generate this video.");
    notice.textContent = "Waiting for free GPU capacity… Please keep this page open.";
  }
  throw new Error("The video is taking longer than expected. Please check your connection and try again.");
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
  button.textContent = "Starting free generation…";
  notice.textContent = "Sending your prompt to the free GPU service…";
  notice.className = "notice show";

  try {
    const response = await fetch("/api/generate", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ prompt })
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Something went wrong.");
    const job = data.job || {};
    if (!job.id) throw new Error("The free provider did not return a job ID.");
    result.innerHTML = "<strong>Your request is queued</strong><br>Free GPU generation has started.";
    result.className = "result";
    await pollJob(job.id);
  } catch (error) {
    notice.textContent = error.message || "Could not generate your video.";
    notice.className = "notice show";
  } finally {
    button.disabled = false;
    button.innerHTML = '<span>✦</span> Generate video <span class="arrow">→</span>';
  }
});

checkHealth();