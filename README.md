# Polycolor Website

Next.js (App Router, TypeScript, Tailwind CSS v4) site for PT Polycolor Prima Perkasa, built from the Figma file "Polycolor - Design" and the website structure outline.

## Run

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
```

## Routes

Every page lives under a locale prefix (`/en`, `/id`); `src/proxy.ts` redirects `/` to the visitor's language.

| Path | Page |
| --- | --- |
| `/` | Home |
| `/about-us` | About Us: intro video, vision/mission/values tabs, why Polycolor, 7-step process, distribution map, gallery |
| `/products` | All three product lines with anchor tabs |
| `/products/polymaster`, `/polydry`, `/polyadd` | Product pages (Figma nodes 101:1599, 330:2013, 330:2156) |
| `/careers` | Job search and filters |
| `/careers/[job-slug]` | Job detail with sticky section nav and application form (static hero photo, no video) |
| `/contact-us` | Inquiry form, WhatsApp / Email / WeChat, address |

## Where to change things

- **Hero videos and photos**: `src/lib/media.ts`. Put the file in `public/videos`, set `src` (and a `poster`) for the page. Pages without a video show the poster or a brand gradient placeholder. Every playback option (`autoPlay`, `muted`, `loop`, `playsInline`) is a prop of `HeroVideo`.
- **Copy**: `src/i18n/dictionaries/en.json`. Keys missing from `id.json` fall back to English, so pages can be translated key by key.
- **Job openings**: `src/content/jobs.ts` (sample data).
- **Form delivery**: `src/lib/delivery.ts`. The inquiry and application forms validate on the server but only log submissions until these functions are connected to email, a CRM or an HR system.
- **Contact details**: `src/lib/contact.ts` (WhatsApp number, WeChat ID, emails are placeholders).
- **Links and Company Profile PDF**: `src/lib/site.ts`.

## Structure

- `src/app/globals.css`: design tokens (colors, type scale, radius, shadows, gradients, motion)
- `src/app/[lang]/layout.tsx`: fonts, navbar, footer and floating chat shared by every page
- `src/components/layout`: navbar (product links, EN/ID switcher; no Company Profile button), footer, floating WhatsApp/WeChat
- `src/components/sections`: page hero, hero video, CTA banner, homepage sections
- `src/components/{products,about,contact,careers,forms}`: page-specific components
- `src/actions`: Server Actions for the two forms
