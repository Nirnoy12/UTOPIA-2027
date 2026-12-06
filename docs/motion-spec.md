# UTOPIA 2027 — Motion & Experience Specification

> **Goal:** Deliver an Awwwards-caliber interactive festival experience without compromising sponsor conversion, accessibility (`95+`), SEO (`95+`), or mobile/desktop performance (`85+` mobile / `95+` desktop). All motion is theme-agnostic and driven by centralized tokens in `lib/motion.ts` and CSS custom properties in `app/globals.css`.

---

## 1. Core Motion Principles

1. **Purposeful Pacing, Never Friction:** Motion directs attention to hierarchy, date/venue status, and the `"Become a Sponsor"` funnel. The preloader is brief (`~1.0s` max on first visit, skipped on `prefers-reduced-motion` and subsequent internal route changes, with a visible Skip button).
2. **GPU-Only Compositing:** Animate `transform` (`translate3d`, `scale`, `rotate`), `opacity`, and `clip-path` only. Avoid animating `width`, `height`, `top`, `left`, or layout-thrashing properties.
3. **SSR-First & Crawlable:** Every headline, metric, event, and CTA exists in semantic HTML from the server (`aria-label` / real DOM text preserved during any split-text animation).
4. **Named Easing Set (Zero Linear UI Motion):**
   - `enter`: `[0.16, 1, 0.3, 1]` / `"power4.out"` (decisive deceleration into rest)
   - `exit`: `[0.4, 0, 1, 1]` / `"power2.in"` (clean, brisk exit)
   - `emphasized`: `[0.76, 0, 0.24, 1]` / `"power4.inOut"` (curtain wipes, SVG masks, hero split lines)
   - `spring`: `{ stiffness: 360, damping: 28, mass: 0.8 }` (tab pills, tactile press/drag snaps)
5. **Tiered Capability & Reduced Motion (`useDeviceTier`):**
   - **Desktop Tier (`>= 1024px`, `pointer: fine`):** OGL WebGL hero shader, Lenis smooth scroll, custom magnetic cursor, GSAP ScrollTrigger choreography, curtain route transitions.
   - **Mobile / Touch Tier (`< 1024px` or `pointer: coarse`):** Native momentum scroll, swipe/scroll-snap rails, tap press-scale (`active:scale-[0.97]`), lighter `150–380ms` transitions, lightweight CSS ambient hero fallback.
   - **Reduced / Low-End Tier (`prefers-reduced-motion: reduce`, `Save-Data`, or `<= 2` CPU cores):** Disables preloader delay, WebGL, Lenis, parallax, and scroll animations while preserving instant clarity.

---

## 2. Motion Toolkit Usage Per Page

| Route | Toolkit Techniques Applied | Signature Moment & Purpose |
| :--- | :--- | :--- |
| **`/` (Home)** | Preloader curtain + `ogl` WebGL hero (desktop) + masked split-text + `ScrollTrigger` counter & section reveals + pointer parallax | Curated curtain opens into WebGL stage + countdown; scrolling drives impact counters, featured event teaser rail, gallery teaser, and high-contrast sponsor CTA band. |
| **`/sponsors`** | Instant un-delayed Hero + `ScrollTrigger` impact counters + depth-layered Tier cards + Framer Motion FAQ accordion | Highest-polish commercial conversion page: animated reach counters, Title → Associate tier depth hover (horizontal swipe cards on mobile), comparison table, brochure, and prominent `"Become a Sponsor"` band. |
| **`/events` & `/events/[slug]`** | Framer Motion `layoutId` category tabs + staggered grid reveals + smooth detail entrance | Instant search & category filtering (`Dance`, `Music`, `Fashion`, `Literary`, `Gaming`, `Other`) with rich `/events/[slug]` specification view (rules, prize, team size, venue, registration). |
| **`/schedule`** | Framer Motion Day tabs + `ScrollTrigger` vertical timeline progress spine (`scaleY`) | Timeline "plays" down the day on scroll, spotlighting current/next or `TBA` slots cleanly on both desktop and mobile. |
| **`/gallery`** | Filterable masonry grid + SVG clip reveal + Framer Motion drag/keyboard Lightbox | Editorial masonry archive with `<ImageWithText variant="floorFade" />` captions and keyboard (`Esc`, `←`, `→`) + touch-swipe lightbox. |
| **`/team`** | Staggered editorial portrait reveal + subtle desktop card lift / mobile tap-focus | Always-visible names and roles (fixing the 2026 hover trap) grouped by Faculty Coordinators, Core Committee, Department Heads, and Developers & Design. |
| **`/contact`** | Calm entrance + crisp focus-ring elevation + SVG checkmark confirmation state | Deliberately quieter surface with instant client-side validation and tactile success feedback. |
| **`not-found` (404)** | Playful kinetic typography + magnetic recovery CTAs | On-brand `"Off-Stage / 404"` moment routing visitors smoothly back to Sponsors, Events, or Home. |

---

## 3. Desktop vs. Mobile Behavior Matrix

| Dimension | Desktop (`>= 1024px`, `pointer: fine`) | Mobile (`< 1024px` or `pointer: coarse`) |
| :--- | :--- | :--- |
| **Scroll Engine** | Lenis smooth scroll synced with GSAP `ScrollTrigger`. | Native browser momentum scroll (`lenis` disabled, no scroll-jacking). |
| **Hero Background** | Lazy-loaded `ogl` WebGL shader responding gently to pointer movement + subtle mouse parallax. | Lightweight GPU CSS radial/grid atmosphere (static/ambient, zero WebGL overhead). |
| **Preloader** | Crisp `~1.05s` monogram & counter curtain reveal into hero split-text entrance (first session visit; skippable). | Fast `~0.50s` reveal or instant fade-up so mobile users see CTAs within `< 1s`. |
| **Pointer & Cursor** | Custom morphing cursor (`default`, `link`, `view`, `drag`, `magnetic`, hidden over form inputs). | Disabled completely. Touch tap-scale (`scale(0.97)`) and pushed-in elevation feedback. |
| **Navigation & Sponsor CTA** | Sticky top bar with magnetic `"Become a Sponsor"` button and `layoutId` active pill. | Compact top header + thumb-first **bottom-reachable persistent Sponsor CTA bar** + solid staggered full-screen mobile drawer. |
| **Rails & Galleries** | Hover elevation lifts, image zoom inside `<ImageWithText />` masks, desktop comparison tables. | Native horizontal `scroll-snap-x` swipeable rails / stacked mobile cards (no pinning traps). |
| **Page Transitions** | Full-viewport masked curtain wipe (`clip-path`) preserving browser scroll restoration. | Fast `220ms` cross-fade + subtle vertical slide (`8px`). |
