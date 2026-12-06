# UTOPIA 2027 — Design & Motion Rulebook (Acceptance Checklist)

This document is the binding acceptance checklist for every page, component, and theme preset in **UTOPIA 2027**.

---

## Conflicts Resolved & Changes From Earlier Prototype

1. **Typography Limit (Rule A.7):** Reduced webfont families from 3 (`Space Grotesk`, `Plus Jakarta Sans`, `JetBrains Mono`) to **2 families** (`Space Grotesk` for display/headings + `Figtree` for UI/body, 3 weights each). Tabular numerals use CSS `tabular-nums` + system monospace fallback so zero extra webfont requests occur.
2. **HSL Theme Presets (Rule A.2 & A.3):** Replaced raw hex design tokens with HSL-derived CSS variables and presets (`obsidian-amber`, `midnight-crimson`, `slate-emerald`) following **60-30-10** color discipline.
3. **Sky-Lit Elevation System (Rule A.1):** Replaced ad-hoc shadows with strict elevation levels `--elevation-0` through `--elevation-4` featuring a subtle lighter top edge (`inset 0 1px 0`) and layered contact + ambient drop shadows.
4. **Text Over Images (Rule A.5):** Introduced `<ImageWithText variant="overlay|box|blur|floorFade|scrim" />` so no raw text is ever placed directly on imagery.
5. **Grayscale Review Override:** Per explicit user instruction (*"no need for the grayscale thing you can add colours how you prefer going to look best"*), full-color presets are shipped immediately while retaining an optional `?grayscale=1` structural inspection mode in dev/preview.
6. **Vercel & GitHub Readiness:** Added `.env.example`, `.env.local` (git-ignored), `NEXT_PUBLIC_SITE_URL` metadata/sitemap/OG integration, security/caching headers in `next.config.ts`, teammate setup instructions in `README.md`, and prepared repo for `Nirnoy12/UTOPIA-2027`.

---

## A. Visual UI Rules

1. **Light Comes From the Sky (Elevation 0–4):**
   - Consistent overhead light direction everywhere.
   - Tops of cards, buttons, modals, and inputs carry a subtle lighter highlight; undersides carry layered contact + ambient shadows (`--elevation-0` to `--elevation-4`).
   - Pressed states look physically pushed in (`translateY(1px)` + compressed shadow).
   - Never invent one-off `box-shadow` values outside elevation tokens.
2. **Structure First & HSL Presets:**
   - Layout, spacing, and visual hierarchy work in grayscale (`?grayscale=1` toggle available) before relying on color.
   - All theme presets derive darks, surfaces, borders, inks, and accents from HSL scales (`--h`, `--s`, `--l`), never arbitrary one-off hex codes.
3. **Color Discipline (60-30-10):**
   - **60%** dominant neutral dark background (`bg`), **30%** elevated neutral surfaces & muted hierarchy (`surface`, `ink-muted`), **10%** single primary accent reserved for `"Become a Sponsor"` and primary focal highlights.
   - Semantic colors (`success`, `warning`, `error`) are used strictly for status feedback.
   - WCAG AA (`>= 4.5:1` normal text, `>= 3:1` large text/UI) verified across every preset.
4. **Double the Whitespace:**
   - Generous section padding (`py-20` to `py-32`), strict 4/8px spacing rhythm, clear breathing room between groups, and readable prose measure (`60–75ch`).
5. **Text Over Images (`<ImageWithText />`):**
   - Never place raw text on unguarded imagery.
   - Always use `<ImageWithText variant="overlay|box|blur|floorFade|scrim" />` and verify contrast across breakpoints.
6. **Text Hierarchy (Up-Pop / Down-Pop) & Zero Hover Shift:**
   - Only page titles (`h1` / `display`) are styled fully up-pop.
   - Secondary headings, labels, and metadata mix up-pop and down-pop (e.g., large + medium weight; small + uppercase + wide tracking).
   - Strict scale tokens: `display`, `h1`, `h2`, `h3`, `h4`, `body`, `caption`, `overline`.
   - Hover and active states NEVER alter font size, font weight, or letter-casing (zero layout shift).
7. **Fonts (Max 2 Families, Max 3 Weights Each):**
   - Preset default: `Space Grotesk` (`500`, `600`, `700`) for display/headings + `Figtree` (`400`, `500`, `600`) for body/UI via `next/font/google`.
   - Slight negative tracking on large bold headings; avoid ultra-light (`100–300`) body weights.
8. **Steal Like an Artist (Never Clone 2K26):**
   - Study best-in-class principles documented in `/docs/references.md` while passing the Differentiation Checklist against UTOPIA 2K26.

---

## B. UX Principles Enforced

- **Dual Audience Empathy:** Fast-loading, thumb-friendly Android phone UX for students; high-trust metrics, tiers, brochure, and instant `"Become a Sponsor"` access for brand managers.
- **Clear Focal Point & Composition:** Z-pattern for Hero/CTA bands, F-pattern for dense tier/rules/FAQ reading, rule-of-thirds balance.
- **Progressive Disclosure & Zero Dead Ends:** Tabs, filters, accordions, `<TBA />` empty states, instant validation/success feedback, and custom 404 recovery.
- **Conventional Navigation, Bold Execution:** Familiar top nav, bottom thumb bar, and standard forms paired with bold typography and motion choreography.

---

## C. Motion Toolkit Rules

- Use **GSAP + ScrollTrigger + Lenis** on capable desktops (`pointer: fine`), and native momentum scroll + fast `150–400ms` transitions on mobile (`gsap.matchMedia()`).
- Named easing tokens (`enter`, `exit`, `emphasized`, `spring`) shared globally in `lib/motion.ts`; **zero linear easing** for UI motion.
- Text splitting preserves real crawlable DOM text (`aria-label` / accessible structure).
- WebGL (`ogl`) is strictly lazy-loaded on the Home Hero for capable desktop devices only, with a CSS atmospheric fallback elsewhere.

---

## D. Non-Negotiable Guardrails

- Animate `transform`, `opacity`, and `clip-path` only (`60fps`).
- Respect `prefers-reduced-motion` and `Save-Data` / low-core devices cleanly.
- Sponsor CTA remains immediately visible and clickable on every route and scroll position (never gated behind scroll or hover).
- Lighthouse targets: **Performance 85+ Mobile / 95+ Desktop**, **Accessibility 95+**, **SEO 95+**.
