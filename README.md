# MishGene AI

MishGene AI is a mobile-friendly AI video creation studio. The website runs on Cloudflare Workers and uses a user-owned Hugging Face ZeroGPU Space for limited free video generation.

## No paid video provider

This project does not call Replicate or any paid video API. The Worker only calls the Hugging Face Space URL configured by the owner. If the free service is not configured or is unavailable, generation fails closed; it never falls back to a paid provider.

Hugging Face currently documents **5 minutes of daily ZeroGPU time for free accounts**. This quota is shared across ZeroGPU Spaces used by that account, resets 24 hours after first use, and GPU queues may be busy. See https://huggingface.co/docs/hub/spaces-zerogpu. Free personal accounts in good standing can host up to two ZeroGPU Spaces; Hugging Face says the account needs a verified email and must be at least 30 days old.

## Free video model Space

The `hf-space/` folder contains a Gradio Space using the open `THUDM/CogVideoX-2b` text-to-video model.

1. Create or sign in to a **free** account at https://huggingface.co/join.
2. Create a new Space at https://huggingface.co/new-space.
3. Choose the Gradio SDK and select ZeroGPU hardware. Keep the Space public so its API can be reached.
4. Upload the files from this repository's `hf-space/` folder to the Space: `app.py`, `README.md`, and `requirements.txt`.
5. Wait for the Space to build. Its runtime URL should look like `https://your-space-name.hf.space`.

The model can be slow and the free daily quota is small. A generation may use much of the daily allowance; there is no unlimited-free promise.

## Connect the Space to Cloudflare

In Cloudflare Dashboard → Workers & Pages → `mishgene-ai` → Settings → Variables and Secrets, add these as **secrets**:

- `HF_SPACE_URL`: your Space runtime URL, for example `https://your-space-name.hf.space`.
- `HF_TOKEN`: a Hugging Face access token with permission to call your Space. Create one at https://huggingface.co/settings/tokens.

Use a free Hugging Face account and do not add a payment method or purchase credits if you want to avoid charges. Do not use a PRO account with prepaid credits for this zero-billing setup. Never put the token in frontend code, GitHub, or chat. Redeploy the Worker after adding the secrets.

If the old `REPLICATE_API_TOKEN` secret exists in Cloudflare, remove it. The current code does not use it, but removing it avoids confusion.

## API routes

- `GET /api/health` — checks whether the free Space URL and token are configured.
- `POST /api/generate` — queues a Gradio generation call.
- `GET /api/status/:id` — waits for and returns the completed video URL.

## Local development

Requires Node.js 20 or newer.

```bash
npm install
npm run dev
```

## Deploy

```bash
npm install
npm run check
npm run deploy
```

Cloudflare Git integration: root directory `/`, build command `npm install && npm run check`, deploy command `npm run deploy`.

## Important limitations

- Free ZeroGPU access is limited, shared, and queue-based.
- The demo Space uses CogVideoX-2b; performance and availability depend on Hugging Face.
- This starter does not yet include user accounts, per-user limits, persistent job history, or production abuse protection.
- The Worker contains no paid-provider fallback.
