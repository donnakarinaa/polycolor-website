# Polycolor Website

Next.js (App Router, TypeScript, Tailwind CSS v4) build of the Polycolor homepage from the Figma file "Polycolor - Design" (node `design/home-page`).

## Run

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
```

## Structure

- `src/app/globals.css`: design tokens (colors, type scale, radius, shadows, gradients, motion) in the Tailwind `@theme`
- `src/app/layout.tsx`: Helixa (local, `public/fonts`) and Inter (Google) via `next/font`
- `src/components/layout`: navbar, footer, floating WeChat/WhatsApp buttons
- `src/components/sections`: hero (background video), about, products, Indonesia map, CTA
- `src/components/ui`: product card, text link, section heading
- `src/components/motion`: load stagger and scroll reveal (Motion), both respect `prefers-reduced-motion`
- `src/lib/site.ts`: link targets (placeholders until the other pages exist)
