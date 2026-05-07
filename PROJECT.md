# Portfolio Website — Project Specification

> **Instructions for Claude Code:** Read this entire file before writing any code. This is the single source of truth. When in doubt, follow this spec exactly. Ask before deviating.

---

## 1. Project Overview

**Goal:** Build a modern, production-ready personal portfolio website that helps me **land freelance / contract clients**.

**Primary visitor:** A potential client (founder, CTO, hiring manager) evaluating whether to hire me for a project. They will spend 30–90 seconds on the site. The site must answer three questions immediately:

1. Who is this person and what do they build?
2. Is the work high quality?
3. How do I contact them?

**Success criteria:**
- Lighthouse performance score ≥ 95 (mobile + desktop)
- Lighthouse SEO score ≥ 95
- Loads in under 1.5s on 4G
- Looks polished enough that a client would pay $5K+ based on the site alone
- Deployable to Vercel with one click

---

## 2. Tech Stack (Required — do not substitute)

| Layer | Choice | Notes |
|---|---|---|
| Framework | **Next.js 15+** (App Router) | TypeScript, strict mode |
| Styling | **Tailwind CSS v4** | No CSS-in-JS libraries |
| UI primitives | **shadcn/ui** | Install components as needed |
| Icons | **lucide-react** | Default icon set |
| Animations | **Framer Motion** | See animation spec in §6 |
| Fonts | **Geist Sans** + **Geist Mono** (via `next/font`) | Self-hosted |
| Email | **Resend** | For contact form |
| Form validation | **react-hook-form** + **zod** | Required |
| Deployment | **Vercel** | Include `vercel.json` if needed |
| Package manager | **pnpm** | Use `pnpm` everywhere |

**Do NOT add:** Redux, Zustand, tRPC, Prisma, a database, auth, i18n libraries (English-only for now), or any CMS. Keep dependencies minimal.

---

## 3. Design System

The aesthetic is **modern SaaS** — think Linear, Vercel, Stripe, Resend. Clean, confident, technical, premium. Not playful, not corporate, not retro.

### 3.1 Color Tokens (Tailwind v4 `@theme` in `globals.css`)

```css
@theme {
  /* Light mode (default) */
  --color-background: oklch(1 0 0);              /* white */
  --color-foreground: oklch(0.145 0 0);          /* near-black */
  --color-muted: oklch(0.97 0 0);                /* very light gray */
  --color-muted-foreground: oklch(0.45 0 0);     /* mid gray */
  --color-border: oklch(0.92 0 0);               /* light border */
  --color-accent: oklch(0.55 0.22 263);          /* blue-violet, vibrant */
  --color-accent-foreground: oklch(1 0 0);       /* white on accent */

  /* Typography */
  --font-sans: "Geist", system-ui, sans-serif;
  --font-mono: "Geist Mono", ui-monospace, monospace;
}

[data-theme="dark"] {
  --color-background: oklch(0.09 0 0);           /* near-black */
  --color-foreground: oklch(0.98 0 0);           /* near-white */
  --color-muted: oklch(0.16 0 0);                /* dark gray */
  --color-muted-foreground: oklch(0.65 0 0);     /* mid gray */
  --color-border: oklch(0.2 0 0);                /* subtle border */
  --color-accent: oklch(0.65 0.2 263);           /* slightly lighter blue-violet */
  --color-accent-foreground: oklch(0.09 0 0);    /* dark on accent */
}
```

### 3.2 Typography Scale

- **Hero headline:** `text-5xl md:text-7xl`, `font-semibold`, `tracking-tight`, `leading-[1.05]`
- **Section heading (h2):** `text-3xl md:text-4xl`, `font-semibold`, `tracking-tight`
- **Subsection (h3):** `text-xl md:text-2xl`, `font-medium`
- **Body:** `text-base md:text-lg`, `leading-relaxed`, `text-muted-foreground` for secondary text
- **Small / labels:** `text-sm`, `font-mono`, `uppercase`, `tracking-wider`

### 3.3 Layout Rules

- **Max content width:** `max-w-6xl` for sections, `max-w-3xl` for prose
- **Section vertical padding:** `py-24 md:py-32`
- **Horizontal padding:** `px-6 md:px-8`
- **Grid gap:** `gap-6 md:gap-8`
- **Border radius:** `rounded-xl` for cards, `rounded-lg` for buttons, `rounded-full` for badges/pills

### 3.4 Visual Signature Elements

These are what make it feel like a SaaS site, not a generic portfolio:

1. **Subtle grid background** in the hero (radial fade to transparent at edges) — use a CSS background pattern, not an image.
2. **Gradient accent text** on one keyword in the hero headline (the word that describes what I do, e.g. "developer" or "build").
3. **Bordered cards with hover lift** for project cards (`border` + `hover:-translate-y-1` + `hover:shadow-xl` transition).
4. **Mono-font labels** for section eyebrows ("PROJECTS", "ABOUT", "GET IN TOUCH").
5. **Sticky nav** with backdrop blur (`backdrop-blur-md bg-background/80`) that becomes opaque on scroll.

---

## 4. Site Structure

Single-page site (one route: `/`) with smooth-scroll anchor links between sections. Each section is its own component.

```
Hero → About → Skills → Projects → Experience → Contact → Footer
```

### 4.1 Sticky Navigation

- Logo / name on the left (text only, no image)
- Anchor links: About, Skills, Projects, Experience, Contact
- Theme toggle (sun/moon icon) on the right
- "Hire me" CTA button (filled accent color) — scrolls to Contact
- On mobile: hamburger menu that slides in from the right

### 4.2 Hero Section

- **Eyebrow** (mono, small): "AVAILABLE FOR FREELANCE WORK" with a green pulsing dot
- **Headline** (h1): "I build [accent-gradient]production-grade[/] web apps for ambitious teams." — placeholder text, I will edit
- **Subheadline:** One sentence about what I do and who I help (placeholder)
- **CTAs:** Primary "View my work" (scrolls to Projects) + Secondary "Get in touch" (scrolls to Contact)
- **Background:** Subtle radial grid pattern, fades out at edges
- Min height: `min-h-[90vh]`, centered content vertically

### 4.3 About Section

- Eyebrow: "ABOUT"
- 2–3 short paragraphs (max 4 lines each). Placeholder copy I will edit.
- A small stats row: "X+ projects shipped", "Y years building", "Z happy clients" (3 stat cards in a row, mono numbers)

### 4.4 Skills Section

- Eyebrow: "SKILLS"
- Heading: "The stack I work with"
- Grid of skill cards (4 columns on desktop, 2 on tablet, 1 on mobile). Each card:
  - Icon (lucide-react)
  - Category name (e.g. "Frontend", "Backend", "Database", "DevOps")
  - List of 4–6 technologies as small monospace pills
- Categories to include (placeholder content, I will edit):
  1. **Frontend** — React, Next.js, TypeScript, Tailwind CSS, Framer Motion
  2. **Backend** — Node.js, Python, REST APIs, GraphQL
  3. **Database** — PostgreSQL, Supabase, Redis
  4. **DevOps & Tools** — Vercel, Docker, Git, GitHub Actions

### 4.5 Projects Section

- Eyebrow: "SELECTED WORK"
- Heading: "Projects I'm proud of"
- 3–6 project cards in a responsive grid (2 columns on desktop, 1 on mobile)
- Each project card contains:
  - Cover image (16:9 ratio, rounded top corners, lazy-loaded with `next/image`)
  - Project name (h3)
  - One-line description
  - Tech stack tags (mono pills)
  - Two links: "Live demo" (external icon) + "Source" (GitHub icon) — either can be omitted per project
- Project data lives in `data/projects.ts` as a typed array. Easy for me to edit.
- Use placeholder images from `https://placehold.co/1280x720` — I'll swap these later
- Include 4 placeholder projects so the grid looks full

### 4.6 Experience Section

- Eyebrow: "EXPERIENCE"
- Heading: "Where I've worked"
- Vertical timeline layout:
  - Left side: company name + role + dates (mono font for dates)
  - Right side: 2–3 bullet points describing impact + tech used
- Data lives in `data/experience.ts` as a typed array
- Include 3 placeholder entries

### 4.7 Contact Section

- Eyebrow: "GET IN TOUCH"
- Heading: "Have a project in mind?"
- Subheading: One line invitation
- Contact form with these fields:
  - Name (required, min 2 chars)
  - Email (required, valid email)
  - Project type (select: "Freelance project", "Full-time role", "Just saying hi")
  - Budget range (select: "<$5K", "$5K–$15K", "$15K–$50K", "$50K+", "Not sure yet") — only show if "Freelance project" is selected
  - Message (required, min 20 chars)
  - Submit button (full width on mobile)
- On submit: send via Resend API to `MY_EMAIL` env var
- Validation: react-hook-form + zod, show inline errors
- Loading state on submit button (spinner)
- Success state: replace form with a confirmation message + a button to send another
- Error state: inline error above form, keep field values
- Below the form: my email address (mailto link), GitHub, LinkedIn, X/Twitter icons

### 4.8 Footer

- Left: "© 2026 [My Name]. Built with Next.js and Tailwind."
- Right: Same social icons as Contact section
- Top border, subtle, `py-8`

---

## 5. File Structure

Create exactly this structure:

```
.
├── app/
│   ├── layout.tsx              # Root layout, fonts, theme provider, metadata
│   ├── page.tsx                # Single-page site, imports all sections
│   ├── globals.css             # Tailwind v4 + theme tokens + grid pattern
│   ├── api/
│   │   └── contact/
│   │       └── route.ts        # POST handler, calls Resend
│   ├── opengraph-image.tsx     # Dynamic OG image generator
│   └── icon.tsx                # Favicon generator
├── components/
│   ├── nav.tsx
│   ├── theme-toggle.tsx
│   ├── theme-provider.tsx
│   ├── sections/
│   │   ├── hero.tsx
│   │   ├── about.tsx
│   │   ├── skills.tsx
│   │   ├── projects.tsx
│   │   ├── experience.tsx
│   │   ├── contact.tsx
│   │   └── footer.tsx
│   ├── ui/                     # shadcn components live here
│   └── motion/
│       ├── fade-in.tsx         # Reusable scroll fade-in wrapper
│       └── stagger.tsx         # Reusable stagger children wrapper
├── data/
│   ├── projects.ts             # Typed project array
│   ├── experience.ts           # Typed experience array
│   ├── skills.ts               # Typed skills array
│   └── site.ts                 # Site-wide config (name, email, socials, headline)
├── lib/
│   ├── utils.ts                # cn() helper from shadcn
│   └── resend.ts               # Resend client
├── public/
│   └── (placeholder images go here later)
├── .env.example                # Template with required env vars
├── .gitignore
├── next.config.ts
├── tailwind.config.ts          # If needed; v4 prefers CSS-first
├── tsconfig.json
├── package.json
└── README.md                   # Setup, env vars, deployment instructions
```

---

## 6. Animation Specification

Use Framer Motion. The animations should feel premium, not gimmicky. Reference: Linear's homepage.

### 6.1 Page-Load Animations

- Hero content: stagger children. Eyebrow → headline → subheadline → CTAs. Each fades up (`y: 20 → 0`, `opacity: 0 → 1`) with 80ms delay between elements. Total animation completes in <1s.

### 6.2 Scroll-Triggered Animations

- Every section title and content block uses a reusable `<FadeIn>` wrapper that triggers when the element enters the viewport (use `useInView` with `once: true` and `margin: "-100px"`).
- Animation: `y: 30 → 0`, `opacity: 0 → 1`, duration `0.6s`, easing `[0.22, 1, 0.36, 1]` (smooth ease-out).
- Project cards stagger: each card delays by `index * 0.08s`.

### 6.3 Hover Animations

- Project cards: `whileHover={{ y: -4 }}` + shadow grows
- Buttons: `whileTap={{ scale: 0.97 }}`
- Nav links: underline grows from left on hover (CSS, no Framer needed)

### 6.4 Theme Toggle

- Icon morphs (sun ↔ moon) with rotation, 300ms

### 6.5 Performance Rules

- **No infinite-loop animations** (no perpetual spinning, no parallax on every section).
- **Respect `prefers-reduced-motion`** — disable all motion when set.
- Use `transform` and `opacity` only. Never animate `width`, `height`, or `top`/`left`.

---

## 7. Environment Variables

```
# .env.local (do not commit)
RESEND_API_KEY=re_xxxxxxxxxxxx
CONTACT_TO_EMAIL=your@email.com
CONTACT_FROM_EMAIL=portfolio@yourdomain.com
```

`.env.example` should mirror this with empty values.

---

## 8. SEO & Metadata Requirements

- `app/layout.tsx` exports `metadata` with: title template, description, OG image, Twitter card, canonical URL
- Dynamic OG image at `app/opengraph-image.tsx` (use `next/og`) — shows my name + tagline on a branded background
- `robots.txt` and `sitemap.ts` (Next.js conventions)
- `<html lang="en">` set on root
- Semantic HTML: `<main>`, `<section>` with proper aria-labels, `<h1>` only once (in hero)
- All images have `alt` text
- All links have descriptive text (no "click here")

---

## 9. Accessibility Requirements

- Color contrast WCAG AA minimum (test both themes)
- Keyboard navigation works for everything (tab order, focus rings visible)
- Focus rings: `focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2`
- Form errors announced via `aria-live="polite"`
- Theme toggle has `aria-label`
- Mobile menu trap focus when open, close on Escape

---

## 10. Build Phases (Do These In Order)

Work through these phases sequentially. **Stop after each phase and tell me what was built before moving on.** This prevents going too far in the wrong direction.

### Phase 1 — Foundation (do this first)
1. Initialize Next.js 15 + TypeScript + Tailwind v4 + pnpm
2. Set up the file structure from §5 (empty placeholder files OK)
3. Configure `globals.css` with theme tokens from §3.1
4. Install fonts via `next/font` (Geist Sans + Geist Mono)
5. Set up theme provider + theme toggle (working light/dark switch with localStorage persistence)
6. Set up `data/site.ts` with placeholder name "Your Name", email, socials
7. Create the `<FadeIn>` and `<Stagger>` motion wrappers
8. Verify: `pnpm dev` runs, theme toggle works, no console errors

**STOP. Report back.**

### Phase 2 — Layout Shell
1. Build the sticky nav with backdrop blur + scroll-aware opacity
2. Build the mobile menu (slide-in from right, focus trap, escape to close)
3. Build the footer
4. Wire up smooth-scroll anchor navigation between sections (CSS `scroll-behavior: smooth` + section ids)

**STOP. Report back.**

### Phase 3 — Content Sections (one at a time)
Build in this order, each as its own component, each with scroll-triggered animations:
1. Hero (with grid background pattern + gradient accent text)
2. About (with stats row)
3. Skills (4-card grid)
4. Projects (load from `data/projects.ts`, 4 placeholder entries)
5. Experience (timeline, load from `data/experience.ts`, 3 placeholder entries)

After each section, **STOP and report**, so I can review before the next one.

### Phase 4 — Contact Form
1. Build the form UI with react-hook-form + zod
2. Conditional budget field (only shows when "Freelance project" is selected)
3. Build the `/api/contact/route.ts` POST handler — validates input server-side with the same zod schema, calls Resend
4. Wire up loading / success / error states
5. Test the full flow with a real Resend test send

**STOP. Report back.**

### Phase 5 — SEO + Deployment
1. Add `metadata` exports, OG image generator, sitemap, robots.txt
2. Run Lighthouse, fix any issue dropping score below 95
3. Write `README.md` with: setup steps, env vars, how to edit content (which files to change), how to deploy
4. Verify build passes with zero TypeScript errors and zero ESLint warnings: `pnpm build && pnpm lint`
5. Provide step-by-step Vercel deployment instructions in the README, including env var setup and custom domain

**STOP. Final report with: dev server URL, list of files I should edit to add my real content, and deployment checklist.**

---

## 11. Coding Standards

- **TypeScript strict mode.** No `any`. No `@ts-ignore`. If a type is genuinely unknown, use `unknown` and narrow.
- **Server Components by default.** Add `"use client"` only when needed (interactivity, hooks, browser APIs).
- **No barrel exports** (`index.ts` re-exports). Import from the source file.
- **No magic numbers in styles.** Use Tailwind tokens. If a one-off value is needed, justify it in a comment.
- **Components are functions, not arrow consts**, for better stack traces:
  ```tsx
  export default function Hero() { ... }
  ```
- **Props are typed inline** for components with <5 props, or via a `Props` type above the component for more.
- **No `console.log` in committed code** (use `console.error` for genuine error reporting only).
- **All async server code is wrapped in try/catch** with proper error responses.
- **Form schemas are exported** from `lib/schemas.ts` and shared between client and server validation.

---

## 12. What "Done" Looks Like

When the project is complete, I should be able to:

1. Clone the repo, run `pnpm install && pnpm dev`, and see the site at `localhost:3000`
2. Edit `data/site.ts`, `data/projects.ts`, `data/experience.ts`, `data/skills.ts` to plug in my real content — without touching any component files
3. Replace placeholder images by dropping files into `public/` and updating data file paths
4. Add my Resend API key + email to `.env.local` and have the contact form work
5. Push to GitHub, import to Vercel, set 3 env vars, click deploy → site is live with HTTPS
6. Score 95+ on Lighthouse for Performance, Accessibility, Best Practices, and SEO

---

## 13. Things to Explicitly NOT Do

- ❌ Do not add a blog (will be added later as a separate task)
- ❌ Do not add internationalization / i18n — English only
- ❌ Do not add a CMS, database, auth, or analytics yet
- ❌ Do not use `pages/` router — App Router only
- ❌ Do not add stock photo libraries (use `placehold.co` URLs for now)
- ❌ Do not generate AI images for project covers
- ❌ Do not add cookie banners, popups, or newsletter modals
- ❌ Do not add an "all projects" page or any other route — single page only

---

## 14. First Action

Begin with **Phase 1**. Initialize the project, scaffold the file structure, set up the theme system, and verify everything runs. Then stop and report what's working before continuing.

If anything in this spec is ambiguous, ask before guessing.