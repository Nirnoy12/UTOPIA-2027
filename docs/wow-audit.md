# UTOPIA 2027 — Awwwards Juror Self-Critique (`Phase 2: Preloader + Hero`)

Audited live at `http://localhost:3077` across **Desktop (`1440×900`)** and **Mobile (`390×844`, touch emulation)** in two complete build-and-inspect iterations.

---

## Iteration 1 (Initial Heritage Modern Preloader + Hero)

### Harsh Juror Scores
- **Design:** `6.5 / 10` — Cotton-paper typography (`Fraunces` + `Figtree`) and color discipline felt strongly cultural, but desktop `items-end` created a `~300px` blank void above the fold and pushed every Hero CTA and Countdown below `900px`. Courtyard triangles felt overly minimal.
- **Usability:** `5.5 / 10` — **Critical failures:** (1) Invalid Tailwind opacity syntax (`bg-bg/95`) over `hsl(...)` CSS vars caused sticky header and mobile bottom bar backgrounds to vanish over the dark footer (`1.2:1` contrast); (2) Mobile drawer `X` close button disappeared when opened while scrolled down; (3) Desktop `DIRECTION` switcher overlapped the left spine and footer email; (4) Mobile floating bar sliced stats at `y=0`.
- **Creativity:** `6.5 / 10` — Good woodblock press preloader idea, but `U'27` seal collided directly with the marigold center dot inside `TaalChakra`, and `TaalChakra` cut across mobile body copy.
- **Content:** `7.5 / 10` — Warm, celebratory, non-corporate copy and clear tentative/TBA signaling, though 3 top pills wasted vertical height on `390px`.

### Changes Executed Before Iteration 2
1. Rebuilt Hero grid as a single asymmetric 12-col composition (`lg:col-span-7` + `lg:col-span-5`) fitting **100% of the headline, story, CTAs, stats, Courtyard illustration, Countdown, and Marigold ticker above the 900px fold**.
2. Fixed header and mobile bottom bar backgrounds to solid `bg-bg` / `bg-surface-elevated` (eliminating CSS `hsl(...) / 0.95` invalid color drops), and moved the drawer `X` close header inside the fixed drawer panel so closing works at every scroll depth.
3. Replaced the always-on mobile bottom bar at `y=0` with a persistent `"Sponsor ↗"` pill in the mobile top header + scroll-triggered bottom thumb bar (`scrollY > 240`), preventing stats overlap at `y=0`.
4. Removed `showCenterDot` inside the Preloader `TaalChakra` + added solid cotton backing to `FestivalSeal` + locked document scroll while Preloader runs.
5. Upgraded `CourtyardPosterArt` with triple colonnade arches, halftone marigold sun, hanging stage lanterns, spotlight cones, acoustic soundwaves, and percussionist ensemble silhouettes.
6. Shifted `TaalChakra` cleanly behind the `UTOPIA` corner on mobile (`opacity-35`) and repositioned the dev `ThemeRuntime` switcher to `bottom-4 right-4`.

---

## Iteration 2 (Verified Result + Final Micro-Fixes)

### Juror Scores (Post-Iteration 2 Audit)
- **Design:** **`8.4 / 10`** — Confident Swiss broadsheet asymmetry on warm cotton paper; `Fraunces` (`-0.04em` tracking, `0.86` leading) pairs vibrantly with vermilion woodcut stamp CTAs and sparse marigold highlights.
- **Usability:** **`9.0 / 10`** — Zero console errors, zero horizontal overflow (`1440px` & `390px`), `100` Accessibility / `100` Best Practices / `100` SEO on both desktop and mobile Lighthouse audits, `CLS 0.00` mobile / `0.02` desktop, `LCP ~809–824 ms`, persistent Sponsor CTA reachable at every scroll depth, and working drawer close at footer scroll depth.
- **Creativity:** **`7.9 / 10`** — Tactile self-drawing `TaalChakra` press-plate preloader (`< 1.7s`, skippable, `sessionStorage`-gated), `SplitType` baseline masks, scroll-scrubbed marigold marquee, and bespoke woodcut stage artwork cleanly differentiate UTOPIA 2027 from both dark tech fests and 2K26.
- **Content:** **`8.2 / 10`** — Celebratory, sensory festival voice (`"Dhol and brass in the afternoon courtyard..."`) with clear `20 January 2027 • Tentative` and `Venue: TBA` signals.

### Final Micro-Polish Applied After Iteration 2 Screenshot Inspection
- Shortened mobile navbar date subtitle to `20 Jan 2027 • Tentative` (`< sm`) so it no longer truncates (`...TE...`) next to the mobile `"Sponsor ↗"` pill.
- Added `whitespace-nowrap` and `20 JAN 2027 (TENTATIVE)` on the desktop left vertical rail so `(TENTATIVE)` never wraps onto a second vertical line.
- Increased desktop footer bottom padding (`lg:pb-16`) so the dev preset switcher never overlaps the footer email when scrolled to the bottom.

### Verified Browser Capture References
- **Desktop Iteration 2 (`1440×900`):** Preloader (`steps/316/media_0.png`), Settled Hero (`steps/428/media_0.png`), Full Page (`steps/321/media_0.png`), Footer (`steps/433/media_0.png`).
- **Mobile Iteration 2 (`390×844`):** Preloader (`steps/349/media_0.png`), Hero (`steps/417/media_0.png`), Scrolled Card + Bottom Bar (`steps/365/media_0.png`), Footer (`steps/370/media_0.png`), Scrolled Drawer (`steps/380/media_0.png`).
- **Session Recordings:** `2b7e457d-b90f-40f0-9da6-a03828120c62/recording.mp4` through `recording_16.mp4`.
