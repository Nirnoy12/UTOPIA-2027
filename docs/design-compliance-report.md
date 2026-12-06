# UTOPIA 2027 — Design & Motion Compliance Report

Audit of every page against [design-principles.md](file:///c:/Users/nirno/Codes/utopia-2027/docs/design-principles.md) (Sections A–D) and [motion-spec.md](file:///c:/Users/nirno/Codes/utopia-2027/docs/motion-spec.md), verified via production build + Desktop (`1440×900`) and Mobile (`375×812`) browser QA.

---

## 1. Page × Rule Matrix

| Page / Route | A.1 Elevation 0–4 | A.2–3 HSL 60-30-10 & Contrast | A.4–6 Whitespace, `<ImageWithText />` & Type | A.7–8 2-Font & Differentiation | B–D UX, Motion & Guardrails | Result |
| :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| **`/` (Home)** | Pass | Pass (`100` A11y) | Pass | Pass | Pass (`0.00` CLS) | **Pass** |
| **`/sponsors`** | Pass | Pass (`100` A11y) | Pass | Pass | Pass (`100` A11y/SEO) | **Pass** |
| **`/events`** | Pass | Pass | Pass | Pass | Pass | **Pass** |
| **`/events/[slug]`** | Pass | Pass | Pass | Pass | Pass (SSG) | **Pass** |
| **`/schedule`** | Pass | Pass | Pass | Pass | Pass | **Pass** |
| **`/gallery`** | Pass | Pass | Pass | Pass | Pass (Keyboard Lightbox) | **Pass** |
| **`/team`** | Pass | Pass | Pass | Pass | Pass (Visible at rest) | **Pass** |
| **`/contact`** | Pass | Pass | Pass | Pass | Pass (Client validation) | **Pass** |
| **`not-found` (404)** | Pass | Pass | Pass | Pass | Pass | **Pass** |
| **`/dev/design-qa`** | Pass | Pass | Pass | Pass | Dev-only (`404` in prod) | **Pass** |

---

## 2. Issues Found During QA & Fixes Applied

1. **`<ImageWithText />` Overlay Positioning (`/` teasers, `/events/[slug]`, `/gallery`, `/team`):**
   - *Found:* `<Image>` rendered in normal flow instead of `absolute inset-0`, pushing text overlays outside `overflow-hidden` cards at rest.
   - *Fixed:* Updated [ImageWithText.tsx](file:///c:/Users/nirno/Codes/utopia-2027/components/ui/ImageWithText.tsx) so `<Image>` sits `absolute inset-0 h-full w-full object-cover` behind `relative z-10` content. Confirmed titles, roles, names, and badges render visibly at rest on both desktop and mobile.
2. **Custom Cursor Label Overlap (`CustomCursor.tsx` & `Modal.tsx`):**
   - *Found:* `VIEW` cursor pill obscured card titles and persisted over open modal content.
   - *Fixed:* Offset pill badges (`translate-x-3 translate-y-3`) in [CustomCursor.tsx](file:///c:/Users/nirno/Codes/utopia-2027/components/motion/CustomCursor.tsx), added scroll-state recalculation, and added `data-cursor="default"` inside [Modal.tsx](file:///c:/Users/nirno/Codes/utopia-2027/components/ui/Modal.tsx).
3. **Font Limit (Rule A.7):**
   - *Found:* Early prototype loaded 3 Google font families.
   - *Fixed:* Reduced to **2 families** (`Space Grotesk` + `Figtree`, 3 weights each) in [layout.tsx](file:///c:/Users/nirno/Codes/utopia-2027/app/layout.tsx).
4. **Mobile Card Headroom & Layout Polish:**
   - *Fixed:* Adjusted mobile Featured Events aspect ratio (`aspect-[4/5] sm:aspect-[4/3]`) in [HomeShowcase.tsx](file:///c:/Users/nirno/Codes/utopia-2027/components/sections/HomeShowcase.tsx), prevented venue truncation in [EventsExplorer.tsx](file:///c:/Users/nirno/Codes/utopia-2027/components/sections/EventsExplorer.tsx), prevented badge wrapping in [ContactExperience.tsx](file:///c:/Users/nirno/Codes/utopia-2027/components/sections/ContactExperience.tsx), and enforced single-line CTA buttons in [Button.tsx](file:///c:/Users/nirno/Codes/utopia-2027/components/ui/Button.tsx) & [not-found.tsx](file:///c:/Users/nirno/Codes/utopia-2027/app/not-found.tsx).
5. **Contrast & Mobile Drawer Fixes (Prototype QA):**
   - *Fixed:* Raised `--color-text-subtle` contrast in [globals.css](file:///c:/Users/nirno/Codes/utopia-2027/app/globals.css), made mobile drawer opaque (`bg-bg`) and raised `<header>` z-index (`z-[60]`) above drawer (`z-[55]`) in [Navbar.tsx](file:///c:/Users/nirno/Codes/utopia-2027/components/layout/Navbar.tsx).

---

## 3. Verified Lighthouse & Reduced-Motion Results

- **`/` (Home) — Desktop & Mobile:** Accessibility `100`, Best Practices `100`, SEO `100`, CLS `0.00` (cold-reload Desktop LCP `1,675 ms`, TTFB `12 ms`).
- **`/sponsors` — Desktop & Mobile:** Accessibility `100`, Best Practices `100`, SEO `100`, CLS `0.00` (cold-reload Desktop LCP `1,240 ms`, TTFB `13 ms`).
- **Throttled 4× CPU + Fast 3G + `prefers-reduced-motion: reduce`:** All sections rendered immediately at `opacity: 1` with `0` console errors.
