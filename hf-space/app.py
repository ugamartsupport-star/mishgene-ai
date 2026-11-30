import os
import tempfile
import subprocess
import imageio_ffmpeg
import gradio as gr
import spaces
import torch
from diffusers import CogVideoXPipeline
from diffusers.utils import export_to_video

MODEL_ID = "THUDM/CogVideoX-2b"
ASPECTS = {"16:9": (768, 432), "9:16": (432, 768), "1:1": (512, 512), "4:5": (480, 592)}
STYLE_GUIDES = {
    "cinematic": "Cinematic realism, intentional composition, graceful camera movement, rich but natural color grading, atmospheric lighting.",
    "photoreal": "Photorealistic visual treatment, lifelike materials, natural light, fine environmental detail, realistic motion and camera optics.",
    "animation": "Premium 3D animated film aesthetic, expressive shapes, refined materials, beautiful global illumination, fluid motion.",
    "commercial": "High-end luxury commercial, art-directed composition, immaculate studio lighting, elegant camera movement, premium product finish.",
    "fantasy": "Epic fantasy art direction, grand scale, magical atmosphere, intricate environments, dramatic volumetric lighting.",
}

# ZeroGPU requires the pipeline to be initialized at module scope.
pipe = CogVideoXPipeline.from_pretrained(MODEL_ID, torch_dtype=torch.float16)


@spaces.GPU(duration=300)
def generate_video(prompt: str, aspect: str, duration: int, quality: str, style: str):
    prompt = (prompt or "").strip()
    if len(prompt) < 8:
        raise gr.Error("Please describe your video in at least 8 characters.")
    if len(prompt) > 1200:
        raise gr.Error("Please shorten your prompt to 1,200 characters or fewer.")
    aspect = aspect if aspect in ASPECTS else "16:9"
    width, height = ASPECTS[aspect]
    # CogVideoX creates a short source scene; the final 30s file loops that scene.\n    frame_count = 49
    steps = 20 if quality == "detail" else 16
    style_guide = STYLE_GUIDES.get(style, STYLE_GUIDES["cinematic"])
    final_prompt = f"{prompt}. {style_guide} High visual coherence, clear subject, consistent details, polished composition."
    pipe.to("cuda")
    generator = torch.Generator(device="cuda").manual_seed(int.from_bytes(os.urandom(4), "big"))
    result = pipe(prompt=final_prompt, height=height, width=width, num_frames=frame_count,
                  num_inference_steps=steps, guidance_scale=6, generator=generator)
    frames = result.frames[0]
    fd, output_path = tempfile.mkstemp(suffix=".mp4")
    os.close(fd)
    export_to_video(frames, output_path, fps=8)\n    extended_path = output_path.replace(".mp4", "-30s.mp4")\n    ffmpeg = imageio_ffmpeg.get_ffmpeg_exe()\n    command = [ffmpeg, "-y", "-stream_loop", "-1", "-i", output_path, "-t", "30", "-an", "-c:v", "libx264", "-preset", "veryfast", "-crf", "20", "-pix_fmt", "yuv420p", "-movflags", "+faststart", extended_path]\n    completed = subprocess.run(command, capture_output=True, text=True, timeout=120)\n    if completed.returncode != 0 or not os.path.exists(extended_path):\n        raise gr.Error("The AI scene was created, but the 30-second video extension failed. Please retry.")\n    return extended_path


with gr.Blocks(title="MishGene AI — Free Video Generator") as demo:
    gr.Markdown("# MishGene AI — Video Engine\nChoose a platform frame and visual direction. The model creates a short AI scene and the exported file loops it to 30 seconds. Free shared GPU availability and daily quota apply.")
    prompt = gr.Textbox(label="Describe your video", placeholder="A cinematic drone shot over Kampala at golden hour...", lines=4, max_lines=8, max_length=1200)
    with gr.Row():
        aspect = gr.Dropdown(choices=list(ASPECTS.keys()), value="16:9", label="Aspect ratio")
        duration = gr.Radio(choices=[30], value=30, label="Final video duration (seconds) — short AI scene looped to 30s")
    with gr.Row():
        quality = gr.Radio(choices=["balanced", "detail"], value="balanced", label="Render profile")
        style = gr.Dropdown(choices=list(STYLE_GUIDES.keys()), value="cinematic", label="Visual direction")
    generate = gr.Button("Create video", variant="primary")
    video = gr.Video(label="Your generated video")
    generate.click(fn=generate_video, inputs=[prompt, aspect, duration, quality, style], outputs=video, api_name="generate")

demo.queue(default_concurrency_limit=1).launch()
