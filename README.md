# UTOPIA-2027

Official website for **UTOPIA 2027**, an annual Indian college cultural, music, and dance festival. Built on a theme-proof 5-skin editorial architecture (`ThemeSkin`), a centralized `<Logo />` brand slot ready for the competition winner, a film-directed *Taal* `BeatClock` motion engine (`GSAP + ScrollTrigger`, `Lenis`, `SplitType`, `Framer Motion`), and a clear sponsor conversion funnel.

> **Current Phase:** Structure, Theme Skin System, `<Logo />` slot, and Home Phase 2 choreography are built using clearly marked placeholder copy (`/data/*`) while the **winning 2027 theme**, **official competition logo**, **venue (`TBA`)**, and **exact date (`29–30 January 2027 — Tentative`)** are locked.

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
- **Theme Skin Switcher (`NEXT_PUBLIC_ENABLE_THEME_SWITCHER=true`):** Preview all 5 shortlisted festival themes live from the floating bottom-right HUD pill or by appending `?skin=<id>`:
  - `tradition-meets-tomorrow` *(Default — Heritage Modern + generative Tomorrow layer, `Fraunces` + `Figtree`)*
  - `beyond-the-ordinary` *(`Syne` + `Plus Jakarta Sans`)*
  - `echoes-of-euphoria` *(`Bricolage Grotesque` + `DM Sans`)*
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
│   ├── site.ts                   # ACTIVE_SKIN_ID, SPONSOR_FORM_URL, date/venue, placeholder stats
│   └── ...content.ts             # sponsors.ts, events.ts, schedule.ts, gallery.ts, team.ts, contact.ts
├── docs/                         # art-direction-bible, theme-briefs, logo-integration, motion-treatment, storyboard, wow-audit
├── lib/
│   ├── skins/                    # contract.ts, fonts.ts, motifs.tsx, 5 ThemeSkin files, index.ts
│   ├── motion/                   # easings.ts, beatClock.ts, primitives.ts, capabilities.ts, audioEngine.ts
│   └── env.ts                    # Environment config & ThemeSkinId normalization
└── public/
    ├── brand/                    # Drop competition-winning SVGs here (see /docs/logo-integration.md)
    ├── docs/                     # Placeholder sponsor brochure PDF
    └── images/                   # Local SVG placeholders & real-photos/ staging directory
```

---

## Changing Skins, Sponsor URL & Winning Logo

- **Switch Active Theme Skin (1-Line Change):** Set `NEXT_PUBLIC_THEME_PRESET=<skin-id>` in `.env.local` / Vercel **or** update `ACTIVE_SKIN_ID` in [data/site.ts](file:///c:/Users/nirno/Codes/utopia-2027/data/site.ts). Read [docs/theme-briefs.md](file:///c:/Users/nirno/Codes/utopia-2027/docs/theme-briefs.md) and [docs/todo-when-theme-decided.md](file:///c:/Users/nirno/Codes/utopia-2027/docs/todo-when-theme-decided.md).
- **Swap in Winning Competition Logo (`< 30 min`):** Follow [docs/logo-integration.md](file:///c:/Users/nirno/Codes/utopia-2027/docs/logo-integration.md) — drop exported SVGs into `/public/brand/`, flip `isFinalLogo: true` in [data/brand.ts](file:///c:/Users/nirno/Codes/utopia-2027/data/brand.ts), and sync derived HSL tokens.
- **Change `SPONSOR_FORM_URL`:** Update `NEXT_PUBLIC_SPONSOR_FORM_URL` in `.env.local` / Vercel (or default fallback in [lib/env.ts](file:///c:/Users/nirno/Codes/utopia-2027/lib/env.ts)). Every `"Become a Sponsor"` button across the site reads from `SPONSOR_FORM_URL` in [data/site.ts](file:///c:/Users/nirno/Codes/utopia-2027/data/site.ts).

---

## Deploying to Vercel

1. **Import Repository:** Open [Vercel](https://vercel.com/new), import `Nirnoy12/UTOPIA-2027` with default **Next.js** settings (no `vercel.json` needed).
2. **Environment Variables (Production & Preview):**
   - `NEXT_PUBLIC_SITE_URL` → `https://utopia-2027.vercel.app` (or custom domain)
   - `NEXT_PUBLIC_SPONSOR_FORM_URL` → live Google Form URL
   - `NEXT_PUBLIC_THEME_PRESET` → `tradition-meets-tomorrow` *(or winning shortlisted skin ID)*
   - `NEXT_PUBLIC_ENABLE_THEME_SWITCHER` → `false`
   - `NEXT_PUBLIC_ENABLE_ANALYTICS` → `false` *(flip `true` after enabling `@vercel/analytics` & `@vercel/speed-insights`)*
3. **Preview Deployments:** Every push to a feature branch / PR (such as `feat/phase-2-skin-motion`) generates an isolated Vercel Preview URL for QA before merging to `main`.
4. **Rollback:** Under **Deployments**, click `...` on a healthy build and select **Instant Rollback**.
