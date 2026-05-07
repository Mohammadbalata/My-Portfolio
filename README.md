# Portfolio

A modern, production-ready personal portfolio built with Next.js 15, TypeScript, Tailwind CSS v4, Framer Motion, and Resend. Single-page site, dark/light theme, accessible, and ready to deploy to Vercel.

## Tech stack

- **Next.js 15** (App Router, React 19, TypeScript strict)
- **Tailwind CSS v4** with CSS-first `@theme` tokens
- **Framer Motion** for page-load and scroll-triggered animations
- **lucide-react** icons, **Geist** + **Geist Mono** fonts via `next/font`
- **react-hook-form** + **zod** for the contact form (shared client/server schema)
- **Resend** to deliver contact-form email
- **next-themes** for dark/light/system theme with persistence

## Getting started

```bash
pnpm install
cp .env.example .env.local   # fill in Resend keys + email
pnpm dev                     # http://localhost:3000
```

### Required environment variables

```
RESEND_API_KEY=re_xxxxxxxxxxxx
CONTACT_TO_EMAIL=you@example.com
CONTACT_FROM_EMAIL=portfolio@yourdomain.com
NEXT_PUBLIC_SITE_URL=https://yourdomain.com
```

`CONTACT_FROM_EMAIL` must be a verified sender on a domain you've added to Resend.

## Editing your content

All content lives in typed data files — you should never need to touch component files to change copy:

| What | File |
|---|---|
| Name, role, bio, email, socials, hero copy, about paragraphs, stats | `data/site.ts` |
| Projects (cover, description, tech, links) | `data/projects.ts` |
| Experience timeline | `data/experience.ts` |
| Skills categories | `data/skills.ts` |

Drop your real project covers into `public/` and update the `image` paths in `data/projects.ts`. Placeholders use `placehold.co`.

## Project structure

```
app/
  layout.tsx           # fonts, theme provider, metadata
  page.tsx             # single-page composition
  globals.css          # Tailwind v4 + @theme tokens
  api/contact/route.ts # POST handler, validates + sends via Resend
  opengraph-image.tsx  # dynamic OG image
  icon.tsx             # favicon
  sitemap.ts robots.ts
components/
  nav.tsx              # sticky nav + mobile drawer
  theme-provider.tsx theme-toggle.tsx
  eyebrow.tsx
  motion/              # FadeIn + Stagger reusable wrappers
  sections/            # hero, about, skills, projects, experience, contact, footer
data/
  site.ts projects.ts experience.ts skills.ts
lib/
  utils.ts schemas.ts resend.ts
```

## Deploying to Vercel

1. Push this repo to GitHub.
2. On [vercel.com/new](https://vercel.com/new), import the repo. Vercel auto-detects Next.js — keep all defaults.
3. Add the environment variables from the section above under **Settings → Environment Variables**.
4. Click **Deploy**. Your site is live with HTTPS in ~1 minute.
5. To use a custom domain: **Settings → Domains → Add**. Set the DNS records Vercel shows you. Update `NEXT_PUBLIC_SITE_URL` to the production domain so OG images and the sitemap use it.

### Resend setup checklist

- Create a Resend account → add your sending domain → verify DNS records.
- Generate an API key, paste into `RESEND_API_KEY`.
- Set `CONTACT_FROM_EMAIL` to an address on your verified domain.
- Set `CONTACT_TO_EMAIL` to wherever you want inquiries delivered.

## Scripts

```bash
pnpm dev        # local dev
pnpm build      # production build
pnpm start      # serve the built app
pnpm lint       # next lint
pnpm typecheck  # tsc --noEmit
```

## Accessibility & performance

- WCAG AA contrast in both themes, visible focus rings everywhere
- Keyboard-trap mobile menu, Escape to close
- `prefers-reduced-motion` disables all motion
- Images via `next/image`, fonts self-hosted via `next/font`
- All animations use `transform` / `opacity` only

## What's intentionally not here

No blog, no CMS, no auth, no analytics, no i18n. Single page. Add as needed.
