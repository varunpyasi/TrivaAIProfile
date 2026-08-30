# TRIVA AI

Official coming soon website for **TRIVA AI** — Tactical Robotic Intelligence & Vision Assistant.

**See. Think. Act.**

## Local development

```bash
npm install
npm run dev
```

## Cloudflare Workers deployment

Use these settings when connecting the repository in Cloudflare Workers Builds:

- Build command: `npm run build`
- Deploy command: `npm run deploy`
- Root directory: `/`

The production build generates the Worker configuration at `dist/server/wrangler.json`.
