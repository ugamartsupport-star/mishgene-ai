# MishGene AI

MishGene AI is a mobile-friendly AI video creation studio. The website runs on Cloudflare Workers and uses a user-owned Hugging Face ZeroGPU Space for limited free video generation.

## Studio features

- Platform framing presets: YouTube/web 16:9, TikTok/Reels/Shorts 9:16, square 1:1 and portrait 4:5.
- A roughly 6-second AI-generated source scene, exported as a 30-second looping video.
- Balanced (faster) and Detail (more inference steps) render profiles.
- Cinematic, photoreal, 3D animation, commercial and fantasy visual directions.
- Mobile-friendly interface and in-page video preview.

## No paid video provider

This project does not call Replicate or any paid video API. The Worker only calls the Hugging Face Space URL configured by the owner. If the free service is not configured or unavailable, generation fails closed; it never falls back to a paid provider.

Free ZeroGPU access is limited, shared and queue-based. A generation may use much of the daily allowance; there is no unlimited-free promise.

## Free video model Space

The `hf-space/` folder contains a Gradio Space using the open `THUDM/CogVideoX-2b` text-to-video model. The current pipeline generates a roughly 6.1-second source scene (49 frames at 8 fps), then loops that scene to create a 30-second MP4. The 30-second file is not 30 seconds of unique AI-generated motion.

1. Create a Space using Gradio and eligible ZeroGPU hardware when the account qualifies.
2. Upload `hf-space/app.py`, `hf-space/README.md`, and `hf-space/requirements.txt`.
3. Wait for the Space to build. Its runtime URL should look like `https://your-space-name.hf.space`.

The model integration is experimental and has not yet been verified end-to-end on free ZeroGPU. Output dimensions, speed, visual quality and availability depend on model compatibility and provider capacity. It does not promise 1080p/4K output or instant generation.

## Connect the Space to Cloudflare

In Cloudflare Dashboard → Workers & Pages → `mishgene-ai` → Settings → Variables and Secrets, add these as secrets:

- `HF_SPACE_URL`: your Space runtime URL, for example `https://your-space-name.hf.space`.
- `HF_TOKEN`: a Hugging Face access token with permission to call your Space.

Never put the token in frontend code, GitHub, or chat. Redeploy the Worker after adding the secrets. Do not add payment details or purchase credits for this free-only setup.

## API routes

- `GET /api/health` — checks whether the free Space URL and token are configured.
- `POST /api/generate` — queues a Gradio generation call with validated settings.
- `GET /api/status/:id` — retrieves the completed video URL.

Cloudflare Git integration: root directory `/`, build command `npm install && npm run check`, deploy command `npm run deploy`.

## Important limitations

- Free ZeroGPU access is limited, shared, and queue-based.
- CogVideoX-2b may be slow and may need compatibility fixes after a real Space build.
- The current free model is not a 1080p/4K production upscaler.
- This starter does not include user accounts, per-user limits, persistent job history, or production abuse protection.
- The Worker contains no paid-provider fallback.

## Automated validation

GitHub Actions runs on pull requests and pushes to `main`. The checks install the existing development dependencies, verify Worker JavaScript syntax, check every browser JavaScript file for syntax errors, and validate that local JavaScript assets and in-page navigation targets referenced by `public/index.html` exist. Run the same checks locally with `npm test`.
