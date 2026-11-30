# MishGene AI

MishGene AI is a responsive AI video creation studio built for Cloudflare Workers. It includes a prompt-based creator, format and duration controls, a Worker API, and a provider adapter that keeps API credentials server-side.

## Features

- Responsive creative studio UI for desktop and mobile.
- Prompt, negative prompt, duration (3–15 seconds), and aspect-ratio controls.
- Worker API routes: `GET /api/health`, `POST /api/generate`, and optional `GET /api/status/:id`.
- Demo mode when no provider credentials are configured.
- Server-side provider credentials; secrets are never sent to the browser.
- No database or frontend framework required.

## Run locally

Requires Node.js 20 or newer.

```bash
npm install
npm run dev
```

## Connect a video-generation provider

The generic adapter sends a bearer-authenticated JSON request containing `prompt`, `negative_prompt`, `duration`, and `aspect_ratio` to the configured provider endpoint.

Configure Worker secrets (never commit API keys):

```bash
npx wrangler secret put VIDEO_PROVIDER_URL
npx wrangler secret put VIDEO_PROVIDER_API_KEY
```

Optionally set `VIDEO_PROVIDER_STATUS_URL` as a Worker secret if the provider supports `GET {base}/{job_id}`. The app exposes this through `GET /api/status/:id`.

**Important:** A compatible provider must be connected before real video files can be generated. Without it, the app intentionally returns a clearly labeled demo request instead of pretending to create a video. Provider APIs differ, so adapt the request and response mapping to the provider's official documentation before production use.

## Deploy to Cloudflare Workers

```bash
npm install
npm run check
npm run deploy
```

Cloudflare Git integration settings: root directory `/`, build command `npm install && npm run check`, deploy command `npm run deploy`.

## Production checklist

- Keep provider credentials in Worker secrets.
- Add authentication, quotas/rate limiting, and abuse controls before opening generation publicly.
- Review provider terms, costs, content policy, and data retention.
- Third-party video inference may incur charges; the studio UI itself does not make inference free.
