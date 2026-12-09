# UTOPIA 2027 — Phase 2 Motion Dailies Audit (`2026-12-09`)

> **Review Scope:** Phase 2 (`lib/skins/*` + `lib/motion/*` + `?motion=debug` HUD + `<Logo />` + Cold-Open Preloader/Audio Entry Gate + Home Hero `01/06`). Inspected across `1440×900` (Desktop) and `390×844` (Mobile) at `~210ms` frame intervals in `/docs/screenshots/2026-12-09-motion/`.
> **Deployment Environment Note:** Branch `feat/phase-2-skin-motion` deployed cleanly on Vercel (`https://utopia-2027-git-feat-phase-2-7c82ac-nirnoy-chatterjees-projects.vercel.app`), which currently enforces Vercel Deployment Protection (`Login – Vercel`) for unauthenticated requests. To respect browser profile isolation (`no logged-in personal Chrome session`), all live frame captures, FPS/Long-Task traces, and Lighthouse audits were run in an **isolated headless Chromium instance** against the identical local production build (`next start`).

---

## Measured Telemetry & Lighthouse Results

| Metric | Desktop (`1440×900`) | Mobile (`390×844`) | Target | Status |
| :--- | :---: | :---: | :---: | :--- |
| **Lighthouse Performance** | **96** | **92** | `>= 95` Desktop / `>= 85` Mobile | Pass |
| **Lighthouse Accessibility** | **96** | **96** | `>= 95` | Pass |
| **Lighthouse Best Practices / SEO** | **100 / 100** | **100 / 100** | `>= 95` | Pass |
| **FCP / LCP** | `0.2s` / `0.6s` | `0.9s` / `3.2s` | Minimal blocking | Mobile LCP flag (below) |
| **Total Blocking Time (TBT)** | **0 ms** | **100 ms** | `< 200 ms` | Pass |
| **Cumulative Layout Shift (CLS)** | **0.019** | **0.043** | `< 0.1` | Pass |
| **Measured FPS (2.4s window)** | **180 fps** (`0` slow frames) | **180 fps** (`0` slow frames) | `60 fps+` | Pass |
| **Long Tasks (`> 50ms`)** | **0** (`0 ms` max) | **0** (`0 ms` max) | `0` | Pass |
| **Horizontal Overflow / Console Errors** | `1440 === 1440` / **0 errs** | `390 === 390` / **0 errs** | Zero | Pass |

---

## Harsh Awwwards Jury Critique (`<= 7` Unless Genuinely Earned)

| Criterion | Score (1–10) | Candid Assessment |
| :--- | :---: | :--- |
| **Motion** | **6.5 / 10** | The 16-beat *Taal* `BeatClock` architecture, `?motion=debug` slow-mo HUD + live Bezier curve drawer, `SplitType` baseline masks, `stampLand` thud, and localized React subscriptions are engineered well and hold 180fps with 0 long tasks. However, **Phase 2 currently ends at the Hero**: without Chapters `02–06` (pinned courtyard dusk scrub, match-cut transitions, and the playable *Taal & Tantri* instrument yet built), the hero still resolves quickly like an opening card rather than a full interactive film sequence. |
| **Design** | **6.8 / 10** | Warm Cotton Paper, Lampblack Ink, Vermilion/Marigold hierarchy, vertical coordinate margin spine, and crisp multi-skin support (`Tradition`, `Beyond`, `Euphoria`, `Retro`, `Symphony`) avoid every 2K26 dark-neon cliché. Weak spots remain around Hero negative space density and SVG courtyard illustration flat fills relative to true photographic print depth. |
| **Usability** | **7.5 / 10** | *(Earns >7 strictly for clarity & sponsor path)* `"Become a Sponsor"` is visible and interactive on `t=0` across Navbar, Hero, and mobile scrolled thumb bar; audio is strictly opt-in (`Enter with sound / without sound / Skip`); Lighthouse Accessibility hits `96`, SEO `100`, with zero overflow at `390px`. |
| **Creativity** | **6.5 / 10** | The `"Tomorrow"` registration ticks atop the woodblock *Taal-Chakra* and `BeatClock` BPM switching across skins establish a strong thesis, but true Site-of-the-Day originality depends on rolling out the skin-adapted playable rhythm stage in Ch03. |
| **Content** | **6.2 / 10** | Copy is warm, free of corporate SaaS jargon, and theme-neutral (`"A celebration of culture, art and expression"`), yet clearly placeholder/minimal until event showcases, schedule times, and real festival photography arrive. |

---

## 5 Weakest Moments & Proposed Concrete Fixes

1. **Mobile Preloader Gate Delays Lighthouse Mobile LCP to `3.2 s`:**
   - **Observed:** Even after trimming load time and cutting context re-renders, the full-screen `fixed inset-0 z-[85]` Preloader overlay briefly delays headless Lighthouse's largest-contentful paint calculation on 4× throttled mobile (`3.2 s` vs `0.6 s` desktop).
   - **Proposed Fix:** Render the Cold Open / Audio Entry Gate as a **docked elevated Title Card (`max-w-lg`) over the visible, rendered Hero surface** (with subtle dim scrim backdrop) or reveal `<h1>` immediately behind a transparent iris frame so `<h1>` registers first paint immediately (`~1.0–1.4 s` mobile LCP) while preserving the Entry Gate experience.
2. **One Remaining Micro Color-Contrast Audit in Lighthouse (`Accessibility: 96` vs `100`):**
   - **Observed:** Despite strengthening `text-ink-subtle` (`L: 34%`) and `accent` (`L: 37%`), Lighthouse still flagged a minor `color-contrast` check (likely `bg-accent-soft` + subtle text overlay on Countdown seconds badge or SVG/pill tint).
   - **Proposed Fix:** Run Lighthouse's JSON DOM selector inspection on the exact `color-contrast` node and bump badge text to full `text-ink` over soft neutral pills (`border-accent` outline + crisp Lampblack ink).
3. **Preloader → Hero `InteractiveRing` Match-Cut Is Spatial/Conceptually Coupled Rather Than True Shared Coordinate Morph:**
   - **Observed:** Between `desktop-seq-05.png` (center screen ring) and `desktop-seq-10.png` (top-center Hero `InteractiveRing`), the top polygon curtain wipes up nicely, but the ring does not physically translate/scale from center `(50vw, 50vh)` into the Hero column slot (`FLIP` transform), losing true match-cut continuity.
   - **Proposed Fix:** Compute Hero `InteractiveRing`'s bounding box on mount and execute a `0.48s` GSAP `Flip`/transform bridge cleanly from center viewport directly into Hero's mid-layer coordinate.
4. **Idle Hero WebGL Layer Is Too Subtle on Warm Cotton Paper:**
   - **Observed:** In `HeroWebGLCanvas`, clamping the shader wash `mix(uBg, uAccent, clamp(..., 0, 0.14))` creates a gentle warm blush, which looks tasteful, but at `1440×900` (`desktop-hero-idle.png`) barely registers interactive cursor fluid motion over the grid.
   - **Proposed Fix:** Add delicate paper-contour iso-lines or responsive ink-ripple turbulence fading smoothly at cursor proximity (`<= 0.16` delta contrast) while retaining 100% WCAG contrast underneath `<h1>`.
5. **Dual Floating Dev Pills Overlay Noticeability (`MotionDebugHUD` over CTA Band when Open):**
   - **Observed:** When `?motion=debug` is explicitly toggled open (`desktop-motion-debug.png`), its `20.5rem` panel covers the left portion of the Hero `"Become a Sponsor"` button at `1440×900`.
   - **Proposed Fix:** Add a small `min-h` collapsible accordion or dock `?motion=debug` to top-right / collapsible drawer header so inspectors can view the entire Hero CTA unobstructed while scrubbing.
