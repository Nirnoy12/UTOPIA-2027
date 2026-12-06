# UTOPIA-2027

Official website for **UTOPIA 2027**, an annual college cultural, music, and dance festival. Built with a sponsor-first conversion architecture, theme-agnostic HSL design tokens, sky-lit elevation surfaces, and tailored desktop/mobile motion choreography (`GSAP + ScrollTrigger`, `Lenis`, `Framer Motion`, and lazy-loaded `OGL` WebGL).

> **Current Phase:** Structure, UX, motion, and sponsor funnel are production-ready using clearly marked placeholder data (`/data/*`) while the **2027 festival theme**, **final venue (`TBA`)**, and **exact date (`20 January 2027 — Tentative`)** are finalized.

---

## Quick Start

```bash
npm install
cp .env.example .env.local   # On Windows PowerShell: Copy-Item .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

To run a production build locally (matching Vercel):

```bash
npm run lint
npm run build
npm run start
```

---

## Teammate Setup & Collaboration Guide

For collaborators with access to `Nirnoy12/UTOPIA-2027`:

### 1. Prerequisites
- **Node.js `20.x` or `22.x`** (`node -v` — built and verified with Node `v22.23.5` and npm `10.9.9`)
- **Git** configured with your GitHub account
- Recommended editor: **VS Code** with ESLint + Tailwind CSS IntelliSense extensions

### 2. First-Time Local Setup
```bash
git clone https://github.com/Nirnoy12/UTOPIA-2027.git
cd UTOPIA-2027
npm install
Copy-Item .env.example .env.local   # macOS/Linux: cp .env.example .env.local
npm run dev
```
> **Never commit `.env.local`.** It is already git-ignored via `.gitignore`. Only `.env.example` should be updated if you add new public config keys.

### 3. Branching & Pull Request Workflow
1. Always sync `main` before starting new work:
   ```bash
   git checkout main
   git pull origin main
   ```
2. Create a short, descriptive feature branch:
   ```bash
   git checkout -b feat/update-sponsor-tiers
   # or: fix/gallery-mobile-spacing, content/2027-events
   ```
3. Make edits (prefer updating `/data/*.ts` for content changes instead of editing UI components).
4. Before pushing, verify code quality and the static build locally:
   ```bash
   npm run lint
   npm run build
   ```
5. Commit cleanly and push your branch:
   ```bash
   git add .
   git commit -m "feat: update real 2027 sponsor tiers"
   git push -u origin feat/update-sponsor-tiers
   ```
6. Open a **Pull Request** targeting `main` on GitHub. Vercel automatically generates a **Preview Deployment URL** on the PR so teammates can test on phones before merging!

### 4. Local Dev Tools
- **Design QA Inspector:** Visit `http://localhost:3000/dev/design-qa` during `npm run dev` to inspect the typography scale, color roles, elevation `0–4` levels, form/button states, and all 5 `<ImageWithText />` variants. *(Automatically returns `404` in production builds.)*
- **Grayscale Structural Review:** Append `?grayscale=1` to any URL locally to review hierarchy and spacing without color.
- **Theme Preset Switcher:** Set `NEXT_PUBLIC_ENABLE_THEME_SWITCHER=true` in `.env.local` to preview presets (`obsidian-amber`, `midnight-crimson`, `slate-emerald`) from the floating bottom-left switcher. Keep it `false` in production.

---

## Folder Structure

```text
├── app/
│   ├── globals.css               # HSL theme presets, elevation 0–4 tokens, spacing & motion vars
│   ├── layout.tsx                # 2-font setup (Space Grotesk + Figtree), metadataBase, JSON-LD
│   ├── template.tsx              # Lightweight route entrance transition
│   ├── page.tsx                  # Home (/)
│   ├── sponsors/page.tsx         # Sponsors money page (/sponsors) + opengraph-image.tsx
│   ├── events/page.tsx           # Events directory (/events) + /events/[slug]/page.tsx
│   ├── schedule/page.tsx         # Day-wise schedule timeline (/schedule)
│   ├── gallery/page.tsx          # Masonry archive + keyboard lightbox (/gallery)
│   ├── team/page.tsx             # Grouped committee cards (/team)
│   ├── contact/page.tsx          # Validated inquiry form + coordinators (/contact)
│   ├── dev/design-qa/page.tsx    # Dev-only Design QA board (404 in production)
│   ├── not-found.tsx             # Custom 404 recovery page
│   ├── opengraph-image.tsx       # Dynamic OG card via next/og
│   ├── sitemap.ts & robots.ts    # SEO crawl config using NEXT_PUBLIC_SITE_URL
├── components/
│   ├── hero/                     # HomeHero, HeroWebGLCanvas (lazy OGL), CountdownTimer
│   ├── layout/                   # Navbar (desktop + mobile thumb bar), Footer
│   ├── motion/                   # MotionProvider (Lenis + curtain), Preloader, CustomCursor, ScrollReveal
│   ├── sections/                 # Page-level interactive experiences
│   └── ui/                       # Button, Card, Badge, Tabs, Modal, TBA, ImageWithText, SectionHeading
├── data/                         # All editable site content (typed, clearly marked FAKE DATA)
│   ├── site.ts                   # SPONSOR_FORM_URL, fest dates, venue, hero/about copy, stats
│   ├── sponsors.ts               # Tiers, comparison matrix, past partners, sponsor FAQ
│   ├── events.ts                 # Event catalog & rules
│   ├── schedule.ts               # Day 01 / Day 02 slots & TBA markers
│   ├── gallery.ts                # Masonry archive items
│   ├── team.ts                   # Organizing committee groups
│   └── contact.ts                # Coordinators & inquiry topics
├── docs/                         # Audit, motion spec, design rulebook, references, compliance & TODOs
├── lib/                          # env.ts, motion.ts, useDeviceTier.ts, utils.ts
├── public/
│   ├── docs/                     # Placeholder brochure PDF
│   └── images/                   # Lightweight local SVG placeholders (< 3KB each)
├── .env.example                  # Documented environment variable template
└── next.config.ts                # Security headers, static asset caching, SVG/AVIF/WebP image config
```

---

## Editing Content (`/data` & `SPONSOR_FORM_URL`)

All copy, stats, events, schedule timings, sponsors, gallery frames, and team members live in `/data/*.ts`. Components do not hardcode fest copy.

- **Change `SPONSOR_FORM_URL`:**
  - Set `NEXT_PUBLIC_SPONSOR_FORM_URL=https://forms.gle/YOUR_REAL_FORM` in `.env.local` (and in Vercel Environment Variables), **or** update the default fallback inside [lib/env.ts](lib/env.ts).
  - Every `"Become a Sponsor"` button across the navbar, mobile bottom bar, hero, `/sponsors`, and footer reads from `SPONSOR_FORM_URL` in [data/site.ts](data/site.ts) and opens in a new tab with `rel="noopener noreferrer"`.
- **Update Date, Venue & Stats:** Edit [data/site.ts](data/site.ts) (`tentativeDateISO`, `dateLabel`, `isDateTentative`, `venue`, `venueShort`, `stats`).
- **Update Events, Schedule, Sponsors, Gallery, Team, Contact:** Edit the matching typed file under `/data/`.

---

## Re-Theming When 2027 Theme Is Finalized

1. Open [app/globals.css](app/globals.css) and update or add a `[data-theme="..."]` block using HSL scales (`--bg-h`, `--bg-s`, `--accent-h`, `--accent-s`, `--accent-l`).
2. Keep the **60-30-10** balance (60% neutral canvas, 30% surface/ink, 10% accent reserved for primary Sponsor CTAs and highlights).
3. Update `NEXT_PUBLIC_THEME_PRESET` in `.env.local` and Vercel.
4. Optionally swap the display font (`Space_Grotesk`) in [app/layout.tsx](app/layout.tsx) while staying at **2 font families maximum** (`display` + `sans`).
5. See [docs/todo-when-theme-decided.md](docs/todo-when-theme-decided.md) for the full launch checklist.

---

## Optional Future Contact Backend

The `/contact` form currently performs client-side validation and displays a polished confirmation state without requiring a server or database. If you want emails delivered directly later:

1. Create `app/api/contact/route.ts` accepting a `POST` JSON payload (`name`, `email`, `topic`, `message`).
2. Validate fields server-side (e.g., with `zod`) and add basic rate limiting / Turnstile spam protection.
3. Forward the email using a transactional provider such as **Resend** (`RESEND_API_KEY` stored only as a server-side secret in Vercel, **never** prefixed with `NEXT_PUBLIC_`).
4. Update `handleSubmit` in [components/sections/ContactExperience.tsx](components/sections/ContactExperience.tsx) to `fetch("/api/contact", { method: "POST", ... })`.

---

## Deploying to Vercel

1. **Import Repository:** Go to [Vercel](https://vercel.com/new), select `Nirnoy12/UTOPIA-2027`, and click **Import**.
2. **Framework Preset:** Leave as **Next.js** (auto-detected; no `vercel.json` is needed). Build command: `npm run build`, Output directory: `.next`.
3. **Environment Variables:** Add these in **Project Settings → Environment Variables** (Production & Preview):
   - `NEXT_PUBLIC_SITE_URL` → `https://your-production-domain.vercel.app` (or custom domain)
   - `NEXT_PUBLIC_SPONSOR_FORM_URL` → your live Sponsor Google Form URL
   - `NEXT_PUBLIC_THEME_PRESET` → `obsidian-amber` (or your finalized preset)
   - `NEXT_PUBLIC_ENABLE_THEME_SWITCHER` → `false`
   - `NEXT_PUBLIC_ENABLE_ANALYTICS` → `false` (enable later after installing `@vercel/analytics` & `@vercel/speed-insights` and uncommenting them in [app/layout.tsx](app/layout.tsx))
4. **Preview Deployments:** Every push to a non-`main` branch or Pull Request creates an isolated Preview URL automatically so teammates can review changes safely. Merging into `main` triggers the Production deployment.
5. **Custom Domain:** Add your fest domain under **Project Settings → Domains** and update `NEXT_PUBLIC_SITE_URL` to match so `sitemap.xml`, `robots.txt`, canonical links, and Open Graph tags point to the live domain.
6. **Rollback:** Under **Deployments**, click the `...` menu on any previous healthy Production deployment and select **Instant Rollback**.
