# UTOPIA 2027 — Logo Slot Contract & Winning Logo Handoff Guide

> **Current Status:** The official fest logo will be selected via a student logo competition after site architecture is underway. Until the winning design arrives, the site renders a clean, honest placeholder `<Logo />` component framed by skin-specific decorative motifs — never an invented shield, mascot, or fake emblem passed off as final.

---

## 1. Unified `<Logo />` Component Contract

All brand identity surfaces consume **one component** (`components/brand/Logo.tsx`) backed by **one asset registry** (`data/brand.ts` + `/public/brand/`). Zero inline brand SVGs may be hardcoded inside Navbar, Preloader, Footer, Hero, Favicon, or OG generators.

### Supported Variants & Surfaces
- **`variant="lockup"`** *(Navbar desktop, Hero, Footer)* — Emblem slot + `UTOPIA 2027` primary wordmark + optional subtle `"PLACEHOLDER MARK"` metadata badge (suppressed once `BRAND_ASSETS.isFinalLogo === true`).
- **`variant="wordmark"`** *(Editorial headers, OG templates, Sponsors Prospectus)* — Typography-first wordmark (`UTOPIA` + `2027` in `var(--font-display)`).
- **`variant="compact"`** *(Mobile Navbar, Preloader header)* — Tight horizontal fit (`U'27` / emblem + short title) guaranteed safe at `320px`.
- **`variant="monogram"`** *(Preloader centerpiece, Favicon source, Ticket stamps, Watermarks)* — `1:1` square mark (`<= 48px` stamp slot).
- **`surface="paper" | "ink" | "accent"`** — Selects high-contrast ink or inverted paper SVG automatically via props or `currentColor`.

### Placeholder vs. Final Asset Wiring (`data/brand.ts`)
- **Today (`isFinalLogo: false`):** `<Logo />` renders clean typographic placeholder mark (`UTOPIA` / `2027` / `U'27` monogram) strictly styled with `aria-label="UTOPIA 2027 (placeholder mark pending logo competition)"`. Surrounding theme skins may pair decorative motifs (`skin.motifs.Crest`) separately without conflating them with the fest logo.
- **After Competition (`isFinalLogo: true`):** `<Logo />` swaps cleanly to the official `/public/brand/logo-*.svg` / `mark-*.svg` assets with zero layout or route changes.

### Required Integration Touchpoints (All Read From `data/brand.ts`)
1. `components/layout/Navbar.tsx` (`variant="compact"` on mobile, `"lockup"` on desktop)
2. `components/motion/Preloader.tsx` (`variant="monogram"` + Entry Gate header lockup)
3. `components/hero/HomeHero.tsx` (`variant="wordmark"` / editorial lockup anchor)
4. `components/layout/Footer.tsx` (`variant="lockup" surface="ink"`)
5. `app/icon.svg` + `app/apple-icon.png` (favicon & mobile home-screen shortcut)
6. `app/opengraph-image.tsx` + `/events/opengraph-image.tsx` + `/sponsors/opengraph-image.tsx`

---

## 2. Deliverables Required From the Winning Logo Designer

Collect these exact files before running the integration checklist:

| Asset | Filename Target | Technical Spec |
| :--- | :--- | :--- |
| **1. Full Color Horizontal Lockup** | `/public/brand/logo-color.svg` | Vector SVG, clean integer `viewBox`, outlined text paths (`Create Outlines`), zero embedded PNGs/filters. |
| **2. Monochrome Dark-Ink Lockup** | `/public/brand/logo-mono-ink.svg` | Single-color vector using pure lampblack/ink (`#1D1916` or `currentColor`) for light paper surfaces. |
| **3. Reversed Light/White Lockup** | `/public/brand/logo-mono-light.svg` | Single-color vector (`#F6EFE2` / `#FFFFFF`) for the dark Footer block & dark overlays. |
| **4. Standalone Symbol / Monogram (Color)** | `/public/brand/mark-color.svg` | Centered inside a `1:1` square `viewBox="0 0 256 256"`, readable down to `24px × 24px`. |
| **5. Standalone Symbol / Monogram (Mono)** | `/public/brand/mark-mono.svg` | Single-color `1:1` mark for ticket perforations, stamps, and monochrome watermarks. |
| **6. App Icon / Favicon Master Raster** | `/public/brand/icon-512.png` & `apple-icon-180.png` | `512×512px` + `180×180px` transparent PNG (and optional `1024×1024px` OG card mark). |
| **7. Brand Spec Sheet (PDF / Note)** | `/docs/brand-spec.md` | Exact Primary, Secondary, and Neutral Hex codes + font name if display mark differs from body typography. |

### Clear-Space & Minimum-Size Rules
- **Minimum Clear Space:** Reserve at least `0.5 × H` (`H` = height of the `"U"` or monogram) of open background around all four sides of the logo — no nav links, badges, or motif lines inside this perimeter.
- **Minimum Rendered Width:** Full horizontal lockup `>= 112px` wide (`96px` floor on `320px` mobile); standalone monogram `>= 24px × 24px` (`16px` favicon fallback must remain recognizable).
- **Prohibited Modifications:** Never stretch non-proportionally, apply CSS drop-shadow glows, place over busy un-scrimmed photography (`<ImageWithText />` required if layered over media), or recolor outside the three official skin roles.

---

## 3. Deriving the Final 3-Color + Grain Skin From the Winning Logo

Once the winning designer supplies the primary hex code(s), derive the final production skin preset mechanically using HSL luminance anchoring so cultural character **and** WCAG AA accessibility both hold:

1. **Set the 10% Accent (`--accent-h/s/l`):** Use the logo's hero/signature chromatic color as `--color-accent`. Test a white/cream label vs. dark-ink label over it; tweak lightness by at most `±4%` if needed to lock `>= 4.5:1` WCAG AA contrast on `"Become a Sponsor"` CTAs.
2. **Anchor the 60% Warm/Light Canvas (`--paper-h/s/l`):** Derive the background paper at `92%–96%` lightness (`S: 18%–45%`) warmed slightly toward paper/cream (or complementary neutral of the logo) so the site retains its sunlit editorial atmosphere and zero near-black defaults.
3. **Anchor the 30% Structural Ink (`--ink-h/s/l`):** Set primary ink to `10%–16%` lightness (`S: 15%–35%`) tinted cleanly toward the logo's deep hue family (`>= 11:1` contrast against Canvas; `>= 4.5:1` for muted text).
4. **Calibrate Paper Grain & Image Treatment:** Match grain opacity (`2.0%–3.2%`) and update `--duotone-ink` / `--duotone-paper` vars so photography integrates harmoniously with the logo's palette.

---

## 4. 30-Minute Swap-In Checklist (Post-Competition Handoff)

- [ ] **01 · Drop Assets (3 min):** Save `logo-color.svg`, `logo-mono-ink.svg`, `logo-mono-light.svg`, `mark-color.svg`, `mark-mono.svg`, and `icon-512.png` into `/public/brand/`.
- [ ] **02 · Flip Registry Flag (2 min):** Open `data/brand.ts`, set `isFinalLogo: true`, verify `width`/`height`/`alt` proportions, and update `aspectRatio`.
- [ ] **03 · Derive Skin Tokens (8 min):** Pick the matching shortlist skin in `/lib/skins/` (or create `final-2027.ts`), paste derived 3-color HSL tokens (`canvas`, `ink`, `accent` + grain opacity), and set `ACTIVE_SKIN_ID` in `data/site.ts`.
- [ ] **04 · Sync Favicon & OG (5 min):** Replace `app/icon.svg` with `mark-color.svg` (or `icon-512.png`), check `app/opengraph-image.tsx` embeds `<Logo />` assets cleanly, and set `viewport.themeColor` in `app/layout.tsx`.
- [ ] **05 · Remove Placeholder Copy Badges (2 min):** Update `SITE_CONFIG.themeName` and `SITE_CONFIG.themeStatus` in `data/site.ts` from `"Theme Announcing Soon"` to the winning title.
- [ ] **06 · QA & Build Verification (10 min):** Run `npm run lint && npm run build`, inspect `/dev/design-qa` (`NEXT_PUBLIC_ENABLE_THEME_SWITCHER=true`) for contrast/clear-space, test Navbar/Preloader/Hero/Footer/OG card at `390×844` and `1440×900`, then reset `NEXT_PUBLIC_ENABLE_THEME_SWITCHER=false` for production deploy.
