# UTOPIA 2027 — Design References & Differentiation Checklist

## 1. Benchmark Patterns Studied (Principles Applied, Zero Cloning)

| Reference Archetype | Principle Extracted | How UTOPIA 2027 Applies It |
| :--- | :--- | :--- |
| **Awwwards Cultural & Music Festivals** (e.g., Sónar, Dekmantel, Mutek editorial builds) | Confident oversized display type paired with restrained tabular metadata (`date`, `venue`, `edition`) and generous negative space rather than busy background clutter. | Giant `UTOPIA 2027` split headline paired with clean `mono`/`tabular-nums` metadata badges (`Tentative`, `Venue: TBA`) and generous 4/8 whitespace. |
| **Independent Design Studios & Creative Agencies** (e.g., Locomotive, Studio Freight / Darkroom Engineering) | Smooth inertial desktop scroll (`Lenis`) synced to `ScrollTrigger`, directional custom cursor with contextual labels (`VIEW`, `DRAG`), and crisp curtain route transitions without breaking Back/Forward. | Desktop-only `Lenis` + `CustomCursor` + masked curtain wipe in `MotionProvider`, decoupled completely from touch/mobile native scroll. |
| **Modern Sponsorship & Conference Pitch Pages** (e.g., Figma Config, Stripe Sessions) | Immediate above-the-fold authority, scannable reach numbers, transparent tier comparison tables, and zero-friction conversion CTAs above and below the fold. | Dedicated `/sponsors` money page with 5 structured tiers, comparison matrix, brochure download, sponsor FAQ, and single-config `SPONSOR_FORM_URL`. |
| **Editorial Photography Portfolios & Archives** | Clean masonry / rail cadence, contrast-protected captions, and distraction-free keyboard/gesture lightboxes. | `<ImageWithText variant="floorFade|box" />` on gallery cards + accessible Lightbox with `Esc`, arrow keys, and touch swipe. |

---

## 2. Differentiation Checklist vs. UTOPIA 2K26 (`utopia-rhythm-forge.vercel.app`)

| Dimension | UTOPIA 2K26 (Previous Site) | UTOPIA 2027 (This Build) | Status |
| :--- | :--- | :--- | :--- |
| **First Fold / Entry** | `EXPLORE` splash screen with 25 duplicate logo nodes hiding dates, venue, and CTAs. | Immediate hero (`h1`, tentative date, `Venue: TBA`, countdown, `"Become a Sponsor"` CTA) after a brief skippable curtain. | **Passed** |
| **Sponsor Conversion** | `/sponsors` returns 404; no CTA in nav; college listed as sponsor; expired `/edit` Google Doc ticker. | Dedicated `/sponsors` money page, persistent nav + mobile thumb-bar CTA, `SPONSOR_FORM_URL` constant, 5 tiers, matrix, brochure, FAQ. | **Passed** |
| **Visual System** | Cream/terracotta mixed with neon `#ff00ff` and `1.97:1` orange-on-white contrast fails. | Theme-agnostic HSL dark presets (`60-30-10`), strict sky-lit elevation `0–4`, WCAG AA+ contrast verified across all presets. | **Passed** |
| **Media & Assets** | WhatsApp QR flyers, Pinterest/AdobeStock hotlinks, photographer watermark (`DavidSimchock.com`), eager MP3/MP4 preload. | Optimized local assets via `next/image`, `<ImageWithText />` scrims/fades, lazy WebGL on desktop only, zero watermarks or hotlinks. | **Passed** |
| **Team & Events UX** | `/teams` names hidden on hover (invisible on mobile); `/day-1` vs `/day-2` use mismatched UIs & truncated modal copy. | Always-visible team names/roles, unified Events filter grid + `/events/[slug]` detail pages, accessible Day tabs on `/schedule`. | **Passed** |
| **Privacy & Performance** | Client-side `sheetdb.io` fetch (`1,273 ms`) leaking student personal emails & roll numbers on `/`. | Static typed `/data/*.ts` files (SSG), zero external PII API calls, 2 webfonts max. | **Passed** |
