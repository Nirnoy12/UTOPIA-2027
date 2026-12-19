# UTOPIA 2K27

Official website for **UTOPIA 2K27**, the annual cultural program of **MCKV Institute of Engineering, Liluah, Howrah, West Bengal** (scheduled for **29–30 January 2027**). Built with Next.js App Router, Tailwind CSS, GSAP, Framer Motion, Three.js (with non-WebGL fallbacks), and Nodemailer SMTP contact handling.

- **Live URL:** [https://www.utopiamckvie.site](https://www.utopiamckvie.site)
- **Repository:** [Nirnoy12/UTOPIA-2027](https://github.com/Nirnoy12/UTOPIA-2027)
- **Maintainer / GitHub:** [@Nirnoy12](https://github.com/Nirnoy12)

---

## Quick Start

```bash
npm install
cp .env.example .env.local   # On Windows PowerShell: Copy-Item .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

To verify linting and the production static build locally:

```bash
npm run lint
npm run build
npm run start
```

---

## Teammate Setup & Collaboration Guide

For collaborators with access to `Nirnoy12/UTOPIA-2027`:

### 1. Prerequisites
- **Node.js `20.x` or `22.x`** (`node -v`)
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
> **Never commit `.env.local`.** It stays git-ignored via `.gitignore`. Update `.env.example` only when adding documented public config variables.

### 3. Branching & Pull Request Workflow
1. Always sync `main` before starting new work:
   ```bash
   git checkout main
   git pull origin main
   ```
2. Create a descriptive branch (`feat/...`, `fix/...`, `content/...`).
3. Edit `/data/*.ts` for content or `/lib/skins/*.ts` for theme tweaks rather than hardcoding values into components.
4. Run `npm run lint` and `npm run build` before committing.
5. Push your branch and open a Pull Request targeting `main` so Vercel generates an automatic Preview URL for phone & desktop review.

### 4. Local Dev Tools (Automatically Hidden in Production)
- **Theme presets:** Choose one of the following values for the server build variable `THEME_PRESET` and rebuild. Visitors see the configured theme:
  - `tradition-meets-tomorrow` *(Heritage Modern + generative Tomorrow layer, `Fraunces` + `Figtree`)*
  - `beyond-the-ordinary` *(`Syne` + `Plus Jakarta Sans`)*
  - `echoes-of-euphoria` *(Default, `Bricolage Grotesque` + `DM Sans`)*
  - `retro-reimagined` *(`BioRhyme` + `Work Sans`)*
  - `a-symphony-of-dreams` *(`Cormorant Garamond` + `Plus Jakarta Sans`)*
- **Motion Director HUD (`?motion=debug`):** Scrub timelines, adjust global speed (`0.1x–2.0x`), inspect live FPS & long tasks, monitor the 16-beat *Taal* `BeatClock`, toggle motion layers, and preview active skin Bezier curves.
- **Design QA Inspector:** Visit `http://localhost:3000/dev/design-qa` during `npm run dev` to check typography scales, HSL 60-30-10 color tokens, elevations `0–4`, and all 5 `<ImageWithText />` variants (`404` in production).
- **Grayscale Structural Review:** Append `?grayscale=1` locally to evaluate hierarchy and spacing without color.

---

## Folder Structure

```text
├── app/
│   ├── globals.css               # 5 ThemeSkin HSL token sets, elevations 0–4, paper grain
│   ├── layout.tsx                # Multi-skin Google Fonts setup, SkinProvider, MotionProvider, JSON-LD
│   ├── template.tsx              # Direction-aware route entrance wipe
│   ├── icon.svg                  # Placeholder icon driven from /data/brand.ts
│   ├── opengraph-image.tsx       # Dynamic OG images synchronized to active ThemeSkin & BRAND_ASSETS
│   └── ...routes                 # /, /sponsors, /events, /schedule, /gallery, /team, /contact, /not-found
├── components/
│   ├── brand/Logo.tsx            # Unified <Logo /> placeholder slot (Navbar, Preloader, Hero, Footer)
│   ├── hero/                     # HomeHero (3-layer depth), CountdownTimer, HeroWebGLCanvas
│   ├── motion/                   # MotionProvider, BeatClock sync, Preloader/Audio Gate, MotionDebugHUD
│   ├── skins/SkinProvider.tsx    # Active ThemeSkin React Context & CSS variable hydration
│   ├── motifs/                   # Original vector FestivalMotifs & Courtyard illustrations
│   ├── sections/                 # Page-level experiences
│   └── ui/                       # Button, Card, Badge, Tabs, Modal, TBA, ImageWithText
├── data/
│   ├── brand.ts                  # BRAND_ASSETS logo swap flag & /public/brand/ asset paths
│   ├── site.ts                   # Site routes, date and venue
│   └── ...content.ts             # sponsors.ts, events.ts, schedule.ts, gallery.ts, team.ts, contact.ts
├── docs/                         # art-direction-bible, theme-briefs, logo-integration, motion-treatment, storyboard, wow-audit
├── lib/
│   ├── skins/                    # config.ts, fonts, motifs and 5 theme presets
│   ├── motion/                   # easings.ts, beatClock.ts, primitives.ts, capabilities.ts, audioEngine.ts
│   └── env.ts                    # Shared site environment config
└── public/
    ├── brand/                    # Drop competition-winning SVGs here (see /docs/logo-integration.md)
    ├── docs/                     # Placeholder sponsor brochure PDF
    └── images/                   # Local SVG placeholders & real-photos/ staging directory
```

---

## Changing Theme, Sponsors & Content

- **Set the active theme:** Set `THEME_PRESET=echoes-of-euphoria` in `.env.local` (or Vercel Environment Variables).
- **Events & competitions:** Edit [data/events.ts](data/events.ts) for on-stage, off-stage, and live performance details.
- **Site config, team, gallery & production quotation:** Edit [data/site.ts](data/site.ts) and [data/team.ts](data/team.ts).
- **Sponsorship:** Edit tiers and partnership links in [data/sponsors.ts](data/sponsors.ts).

---

## Deploying to Vercel

1. **Import Repository:** Open [Vercel](https://vercel.com/new), import `Nirnoy12/UTOPIA-2027` with default **Next.js** settings (no `vercel.json` needed).
2. **Environment Variables (Production & Preview):**
   - `NEXT_PUBLIC_SITE_URL` → `https://www.utopiamckvie.site` (or custom domain)
   - `NEXT_PUBLIC_SPONSOR_FORM_URL` → live Google Form URL
   - `THEME_PRESET` → `echoes-of-euphoria`
   - `NEXT_PUBLIC_ENABLE_ANALYTICS` → `false` *(flip `true` after enabling `@vercel/analytics` & `@vercel/speed-insights`)*
   - `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM`, `CONTACT_RECEIVER_EMAIL` → SMTP credentials for `/api/contact`
3. **Preview Deployments:** Every push to a feature branch / PR generates an isolated Vercel Preview URL for QA before merging to `main`.
4. **Rollback:** Under **Deployments**, click `...` on a healthy build and select **Instant Rollback**.

---

## Maintainers & Contributors

- **Nirnoy Chatterjee** — GitHub: [@Nirnoy12](https://github.com/Nirnoy12)
- **Debayan Ghosh** — Contributor
