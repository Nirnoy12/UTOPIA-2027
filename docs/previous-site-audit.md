# Previous Site Audit — UTOPIA 2K26 (`utopia-rhythm-forge.vercel.app`)

Audit conducted across **Desktop (`1440×900`)** and **Mobile (`375×812`)** viewports, covering the homepage, all secondary routes, interactive flows, network/performance trace, and Lighthouse checks.

---

## 1. Snapshot & Measured Metrics

- **Stack Observed:** React 18 SPA (Vite) on Vercel, Google Fonts (`Playfair Display`, `Space Grotesk`), SheetDB API (`sheetdb.io`), external image hosts (`i.postimg.cc`, `i.pinimg.com`, `widgetmag.com`, Google Drive thumbnails).
- **Lighthouse (observed):** Best Practices `100`, SEO `100`, Accessibility `89` (missing button names on audio toggle & mobile hamburger, skipped heading level `h4` after `h2`, `1.97:1` low-contrast orange-on-white heading).
- **Performance Trace (Desktop):**
  - TTFB: `54 ms`, LCP: `913 ms`, CLS: `0.0308`.
  - Max Critical Path Latency: `1,273 ms` due to eagerly fetching `sheetdb.io` on `/` even though team data is only rendered on `/teams`.
  - `260 ms` forced reflow inside the main JS bundle.
  - Initial homepage load preloads/streams 3 heavy media assets (`playback.mp4`, `song.mpeg`, `THUNDER.mp3`) and renders 25 duplicate logo DOM nodes in the splash screen.
- **Privacy / Data Exposure:** Client-side `sheetdb.io` response exposes organisers' and volunteers' personal emails, class roll numbers, and t-shirt sizes in plaintext JSON on every page load.
- **Console Errors:** `/sponsors` returns a 404 page and logs `[error] 404 Error: User attempted to access non-existent route: /sponsors`.

---

## 2. What Works Well

- **Editorial Typography & Art Direction:** Pairing `Playfair Display` + `Space Grotesk` with custom cultural illustrations (`ABOUT.webp`, `Gallery.webp`, `contactus.webp`, Kathakali sketch) establishes a distinct festival mood rather than a generic SaaS look.
- **Mobile Navigation Drawer:** Clean full-screen mobile drawer with well-spaced navigation links.
- **FAQ & Contact Stacking:** FAQ accordions expand smoothly, and `/contact` + mobile `/schedule` stack into readable cards with minimal horizontal overflow on `375px`.
- **Fast Edge Hosting:** Low TTFB (`54 ms`) on Vercel.

---

## 3. What Feels Weak, Slow, Cluttered, or Generic

1. **Splash Gate Blocks Above-the-Fold Value:** First visit lands on an `EXPLORE` dial screen (`25` duplicate `<img>` logos) before revealing a video hero (`text 1.png`) that lacks an `<h1>`, dates, venue, primary CTA, or sponsor pitch.
2. **Scroll-Opacity Trap (`opacity: 0`):** Sections below the fold remain invisible until scrolled directly into view, making scanning feel sluggish.
3. **Inconsistent Page Patterns:**
   - `/day-1` uses vertical showcase cards while `/day-2` switches to an unrelated Polaroid scroll deck where cards aren't in the initial accessibility tree and leave grey gaps on mobile.
   - `/about` and `/aboututopia` are duplicate routes with inconsistent nav/footer links.
4. **Desktop Layout & Overlap Bugs:**
   - Mandala background overlaps `"BEYOND THE MAIN STAGE"` eyebrow on `/`.
   - `"THE EXPERIENCE AWAITS"` on `/event` is left-aligned on desktop instead of centered.
   - `/schedule` desktop overlaps `"Play the Instrument"` onto the sitar SVG and introduces nested dual scrollbars.
5. **Contrast & Color Clashes:**
   - Neon magenta (`#ff00ff`) `"Utopia 2K26"` next to orange on white in Headlining Acts.
   - `"Indian Culture"` heading (`#ffa500` on `#ffffff`) fails WCAG contrast at `1.97:1`.
   - White `"DAY 1"` text over pale yellow/orange art on `/day-1` mobile.
   - Dark-on-dark hero title on mobile while video loads/dims.
6. **Unprofessional / Unlicensed Media & Placeholder Leaks:**
   - Off-stage event thumbnails are busy WhatsApp QR-code flyers from `i.postimg.cc`.
   - Hotlinked Pinterest images, an AdobeStock-prefixed URL, and a visible photographer watermark (`© www.DavidSimchock.com`) on Day 2 `"Band Performances"`.
   - Clicking `Know More` on Day 1 `Inauguration` shows truncated placeholder copy (`"Step into the grand beginning of UTOPIA 2K26!..."`) with a mismatched T-shirt thumbnail and an unstyled `"Close"` link.
   - Typo `"Dias"` instead of `"Dais"` on `/schedule`.
7. **Broken Touch Experience on `/teams`:** Member names and roles are hidden behind `:hover`. On mobile (`375px`), users only see 50+ unlabeled portraits. Section headings concatenate counts without spacing (`Lead Organiser2`).
8. **Gallery & Contact Limitations:** `/gallery` is an auto-scrolling marquee with no lightbox, keyboard controls, or filters; `/contact` has no interactive inquiry form.

---

## 4. Sponsor Conversion Gaps (Critical for 2027)

1. **No `/sponsors` Page & No Persistent Sponsor CTA:** `/sponsors` 404s; navbar, hero, and footer have zero `"Become a Sponsor"` path.
2. **Zero Proof of Scale / ROI:** No footfall numbers, participating college counts, audience demographics, event volume, or prize-pool highlights anywhere on the site.
3. **No Tiers, Benefits, or Brochure:** No Title / Platinum / Gold / Silver / Associate breakdown, comparison matrix, or downloadable sponsorship deck.
4. **Trust-Eroding Details:**
   - Host college (`MCKV`) is listed inside the sponsor marquee alongside commercial brands.
   - Below the sponsor marquee sits a vendor production ticker with an expired March 2026 deadline linking to an editable Google Doc (`/edit`).
   - All 5 FAQs are student-only; none answer sponsor questions (deliverables, booth space, GST/invoicing, custom packages).

---

## 5. Key Directives for UTOPIA 2027

- **Immediate Above-the-Fold Clarity:** Eliminate the splash gate. Hero immediately communicates fest name, tentative date (`20 Jan 2027 — Tentative`), venue (`TBA`), primary `"Become a Sponsor"` CTA, and secondary `"View Events"` CTA.
- **Sponsor-First Conversion Funnel:** Persistent `"Become a Sponsor"` navbar CTA + dedicated `/sponsors` money page with metrics, tiers, comparison table, brochure download, sponsor FAQ, and single-source `SPONSOR_FORM_URL`.
- **Theme-Agnostic Dark Design System:** Neutral, high-contrast dark festival palette with one crisp accent color and centralized CSS-variable + Tailwind tokens so the 2027 visual theme can be swapped in minutes.
- **Consistent, Accessible Components:** Unified Events directory + detail view, accessible tabs/filters on Schedule, real Lightbox on Gallery, always-visible names/roles on Team cards, validated Contact form, and tasteful `<TBA />` empty states.
- **Zero External Hotlink / PII Debt:** Local/self-contained SVG & curated placeholder assets via `next/image`, static typed `/data/*.ts` files with no client-side PII leaks.
