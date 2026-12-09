# UTOPIA 2027 — Rebuild Progress Log

## Phase 1: Art Direction, Benchmark, Skin System & Motion Treatment — Pending Approval
- Audited 2K26 site (`utopia-rhythm-forge.vercel.app`) in `/docs/previous-site-audit.md`.
- Authored `/docs/art-direction-bible.md`, `/docs/design-direction.md`, `/docs/assets-needed.md`, `/docs/theme-briefs.md`, `/docs/logo-integration.md`, `/docs/motion-treatment.md`, and `/docs/motion-storyboard.md`.
- Defined the **5-Theme Skin System (`ThemeSkin`)** keeping Heritage Modern as default **`"Tradition Meets Tomorrow"`** (enhanced with a kinetic/generative tomorrow layer) plus complete 1-page briefs and audience/sponsor fit rankings for *Beyond The Ordinary*, *Echoes of Euphoria*, *Retro Reimagined*, and *A Symphony of Dreams*.
- Defined the **Unified `<Logo />` Placeholder Slot** and 30-minute post-competition handoff checklist.
- Defined the **Film-Directed Motion Language**: 16-beat global `BeatClock` (*Taal* heartbeat driving both visual pulse & opt-in audio), `/lib/motion` engine primitives, `?motion=debug` slow-mo HUD + easing visualizer, First 10s + 6-Chapter Home Storyboard, and distinct Short-Film storyboards per route (`Sponsors`, `Events`, `Schedule`, `Gallery`, `Team`, `Contact`, `404`).
- Captured Desktop (`1440×900`) teardown data for benchmark `design2027.zensciences.com` through Chapter 06 (`01ea2fb5`) and queued final Mobile + live `utopia-2027.vercel.app` comparison for Chrome reconnection prior to Phase 2 build.

## Phase 2: Skin System + Motion Engine + `?motion=debug` + `<Logo />` + Preloader Gate + Home Hero — Built (Ready for Inspection)
- **Branch & Checkpoint:** Tagged pre-redesign state at `v0-pre-redesign` (`main` untouched) and built all Phase 2 work cleanly in staged commits (`2a` → `2b` → `2c` → Pass 2–4 audit polish) on `feat/phase-2-skin-motion`.
- **2a · 5-Theme `ThemeSkin` Contract + `<Logo />`:** Typed `ThemeSkin` contract (`/lib/skins/contract.ts`) with open fonts, HSL 60-30-10 palettes + grain, SVG motif packs, `HeroArtwork`, and copy tokens across all 5 shortlisted themes (*Tradition Meets Tomorrow* default + *Tomorrow* kinetic grid/phase ring layer, *Beyond The Ordinary*, *Echoes of Euphoria*, *Retro Reimagined*, *A Symphony of Dreams*). Unified `<Logo />` wordmark placeholder across Navbar, Preloader, Hero, Footer, and OG cards; updated `README.md`, `.env.example`, and `/docs/todo-when-theme-decided.md`.
- **2b · `/lib/motion` Engine & `?motion=debug` HUD:** Implemented 16-beat `BeatClock` (pauses smoothly on hidden tab, degrades gracefully on reduced motion/low-end, zero root rAF re-renders via `useBeatClock`), opt-in synthesized Web Audio engine, 12 GSAP/SplitType primitives, direction-aware curtain wipes, and interactive `?motion=debug` inspector HUD (`0.1x–2.0x` time-scale, scrub, live FPS/Long-Task counter, 16-beat *Taal* matrix, layer toggles, and SVG easing curve visualizer).
- **2c · Preloader Audio Entry Gate & Home Hero (`01/06`):** Real-progress Cold Open (`Enter with sound / Enter without sound / Skip`), persistent Navbar Sound toggle, 3-layer depth Home Hero, deferred lightweight WebGL paper shader, BeatClock-ticked countdown & stats, and `stampLand` primary Sponsor CTA.
- **Verification & Dailies (`/docs/wow-audit.md`):** Isolated production verification at `1440×900` & `390×844` hit **180 FPS (`0` long tasks, `0` console errors, `0` horizontal overflow)**, Mobile Lighthouse **92 Perf / 96 A11y / 100 BP / 100 SEO**, Desktop Lighthouse **96 Perf / 96 A11y / 100 BP / 100 SEO**; live Vercel Preview deployed to `https://utopia-2027-git-feat-phase-2-7c82ac-nirnoy-chatterjees-projects.vercel.app` (protected by Vercel Auth).

## Phase 3: Remaining Rooms (Queued — Builds One Page at a Time on `"next"`)
1. [ ] **Sponsors (`/sponsors`)** — Split broadsheet prospectus, plain-language reach proof, stepped tier pedestals, comparison ledger, brochure, FAQ.
2. [ ] **Events (`/events` & `/events/[slug]`)** — Perforated festival ticket folio, cultural names with plain-language category subtitles, paper-ticket unfold detail page.
3. [ ] **Schedule (`/schedule`)** — Desktop dual-rail almanac with scroll needle; plain scannable list on mobile.
4. [ ] **Gallery (`/gallery`)** — Draggable exhibition clothesline rail + velocity skew + lightbox.
5. [ ] **Team (`/team`)** — Editorial masthead cohort ledger with two-plate risograph hover and mobile swipe decks.
6. [ ] **Contact (`/contact`)** — Calm postcard dispatch desk with illustrated `Venue: TBA` map and animated `"DISPATCHED"` postmark stamp.
7. [ ] **404 (`not-found.tsx`)** — Interactive misregistered risograph print recovery poster.
