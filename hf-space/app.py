import os
import tempfile
import gradio as gr
import spaces
import torch
from diffusers import CogVideoXPipeline
from diffusers.utils import export_to_video

MODEL_ID = "THUDM/CogVideoX-2b"

# ZeroGPU requires the pipeline to be initialized at module scope.
pipe = CogVideoXPipeline.from_pretrained(
    MODEL_ID,
    torch_dtype=torch.float16,
)
pipe.to("cuda")


@spaces.GPU(duration=300)
def generate_video(prompt: str):
    prompt = (prompt or "").strip()
    if len(prompt) < 8:
        raise gr.Error("Please describe your video in at least 8 characters.")
    if len(prompt) > 1200:
        raise gr.Error("Please shorten your prompt to 1,200 characters or fewer.")

    generator = torch.Generator(device="cuda").manual_seed(
        int.from_bytes(os.urandom(4), "big")
    )
    result = pipe(
        prompt=prompt,
        num_frames=49,
        num_inference_steps=20,
        guidance_scale=6,
        generator=generator,
    )
    frames = result.frames[0]
    fd, output_path = tempfile.mkstemp(suffix=".mp4")
    os.close(fd)
    export_to_video(frames, output_path, fps=8)
    return output_path


with gr.Blocks(title="MishGene AI — Free Video Generator") as demo:
    gr.Markdown(
        "# MishGene AI — Free Video Generator\n"
        "Create a short AI video using shared Hugging Face ZeroGPU capacity. "
        "Free accounts have a small daily GPU allowance and may need to wait in a queue."
    )
    prompt = gr.Textbox(
        label="Describe your video",
        placeholder="A cinematic drone shot over Kampala at golden hour...",
        lines=4,
        max_lines=8,
        max_length=1200,
    )
    generate = gr.Button("Generate video", variant="primary")
    video = gr.Video(label="Your generated video")
    generate.click(
        fn=generate_video,
        inputs=prompt,
        outputs=video,
        api_name="generate",
    )

demo.queue(default_concurrency_limit=1).launch()
