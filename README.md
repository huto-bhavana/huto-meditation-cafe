# HUTO Meditation Cafe Website

Informational website for HUTO Meditation Cafe in Chiang Mai.

This version is intentionally read-only for visitors:

- Course information and course detail pages
- Thai / English language selection
- No online booking form
- No payment slip upload
- No online date/time scheduling
- All contact and appointment discussion goes through LINE: `@huto.bhavana`

## Run locally

```bash
pnpm install
pnpm dev
```

Open `http://localhost:3000`.

## Build

```bash
pnpm build
```

## Netlify

Use these settings:

```text
Build command: pnpm build
Publish directory: .next
```

No email, Supabase, payment, or booking environment variables are required for this version.
