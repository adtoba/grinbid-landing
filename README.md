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
