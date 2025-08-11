# AI Creative Studio — Next.js + Tailwind (Security-First)

A high-converting, security-first marketing site for an AI Creative Studio / AI Content Agency.
Built with Next.js (App Router), Tailwind, TypeScript, Framer Motion, and hardened with CSP/HSTS, input validation, and simple rate limiting.

## Quick Start

```bash
pnpm i # or npm i / yarn
pnpm dev
```

Visit http://localhost:3000

## Deploy

- One-click deploy to Vercel or build in your CI:
  - `pnpm build` then `pnpm start`.
- Set environment variables (see `.env.example`).

## Features

- Conversion-focused sections (hero, social proof, services, process, case studies, testimonials, FAQ, contact)
- Animated UI with Framer Motion
- SEO metadata, OpenGraph image
- Security headers via `middleware.ts` (CSP, HSTS, X-Frame-Options, Referrer-Policy, Permissions-Policy)
- API contact form with Zod validation, honeypot, and in-memory IP-based rate limiting
- Type-safe components, strict TypeScript
- Robots.txt + sitemap generation via `next-sitemap` (optional)

## Environment

Copy `.env.example` to `.env.local` and fill values as needed.

- `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` — if you wire up Nodemailer or another provider
- `CONTACT_TO_EMAIL` — receiving address
- `NEXT_PUBLIC_SITE_URL` — for SEO/sitemap

By default, the contact route will no-op (log to server) if SMTP is not configured.

## Notes

- All copy is original and meant as a placeholder—you should replace with brand voice and real work.
- CSP is intentionally strict; update allowed sources if embedding third-party scripts.


### Hardening CSP

The default CSP is permissive enough for Next.js dev. In production, tighten:

- Replace `script-src 'unsafe-inline'` with nonces or hashes for scripts you control.
- If adding analytics or fonts, add their origins explicitly.
- Consider `frame-ancestors 'none'` if you don't need embedding.
