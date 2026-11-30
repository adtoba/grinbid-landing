# Grinbid Landing Page

A static marketing landing page for [Grinbid](https://grinbid.com) — the social marketplace to buy for less and sell for free.

## Tech stack

- [Next.js](https://nextjs.org) (App Router)
- TypeScript
- Tailwind CSS v4
- Static export (`output: "export"`)

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to preview the site.

## Build for production

```bash
npm run build
```

Static files are output to the `out/` directory and can be deployed to any static host (Vercel, Netlify, Cloudflare Pages, S3, etc.).

## Project structure

```
app/           # Next.js app router (layout, page, styles)
components/    # Landing page sections (Header, Hero, Features, etc.)
public/        # Static assets
```

## Brand

Colors and copy are aligned with the Grinbid Flutter app:

- Primary: `#0F172A`
- Secondary: `#FF9F29`
- Tagline: *Buy for Less, Sell for Free*

## Seller plans page (`/subscribe`)

Seller plans are sold only here, never in the mobile apps (App Store 3.1.1 / Google Play Payments policy). The page signs sellers in (password or a one-time email link), takes their ID/CAC details, and takes payment through Monnify or the Grinbid wallet via the Grinbid API.

- API base: `NEXT_PUBLIC_API_BASE_URL` (default `https://api.grinbid.com/api/v1`), set at build time.
- The static export writes `out/subscribe.html`; make sure the host serves it at `/subscribe`.
- ID/CAC images are uploaded straight to the storage bucket with presigned URLs, so the bucket's CORS must allow `PUT` from this site's origin.
