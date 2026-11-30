# MishGene AI

A Cloudflare Workers-powered AI video creation studio. See the setup guide below.

## Development

```bash
npm install
npm run dev
```

## Deploy

```bash
npm run deploy
```

Set `VIDEO_PROVIDER_URL` and `VIDEO_PROVIDER_API_KEY` as Worker secrets to connect a compatible asynchronous video-generation provider. Without provider credentials, the app runs in demo mode and clearly labels generated jobs as demos.
