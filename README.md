# MishGene AI

MishGene AI is a responsive AI video creation studio for Cloudflare Workers, integrated with Replicate official MiniMax Video-01 text-to-video model.

## Features
- Responsive prompt-based video creation UI.
- Real asynchronous video generation through Replicate.
- Live status polling and generated video preview.
- API token stored only as a Cloudflare Worker secret.
- No frontend framework or database required.

## Model behavior
The default model is `minimax/video-01`. It generates six-second videos from text prompts. The current interface reflects the model fixed six-second landscape workflow; unsupported duration and aspect-ratio controls are not offered.

Replicate currently lists MiniMax Video-01 at **$0.50 per generated output video**. Pricing can change; check the live model page before use: https://replicate.com/minimax/video-01

## Configure Replicate
1. Create or sign in to a Replicate account: https://replicate.com/
2. Create an API token: https://replicate.com/account/api-tokens
3. In Cloudflare Dashboard, open Workers & Pages → mishgene-ai → Settings → Variables and Secrets.
4. Add a secret named `REPLICATE_API_TOKEN` with your Replicate token.
5. Optionally add a plain-text variable named `REPLICATE_MODEL` with value `minimax/video-01`.
6. Redeploy the Worker.

Never put the token in frontend code, GitHub, or chat.

## API routes
- `GET /api/health` — checks whether the Replicate secret is configured.
- `POST /api/generate` — creates an asynchronous Replicate prediction.
- `GET /api/status/:id` — retrieves prediction status and output.

The browser polls the status endpoint while generation runs and previews the returned MP4 URL when successful.

## Local development
Requires Node.js 20 or newer.

```bash
npm install
npx wrangler secret put REPLICATE_API_TOKEN
npm run dev
```

## Deploy
```bash
npm install
npm run check
npm run deploy
```

Cloudflare Git integration settings: root directory `/`, build command `npm install && npm run check`, deploy command `npm run deploy`.

## Production readiness
Add authentication, per-user quotas, rate limiting, abuse prevention, and persistent job history before opening this publicly. Replicate inference is paid; the studio UI does not make model usage free. Generated file URL availability and retention follow Replicate policies.