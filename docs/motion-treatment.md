# UTOPIA 2027 — Motion Director's Treatment & Engine Spec

> **Role & Lens:** Every viewport on UTOPIA 2027 is directed like a title sequence cut to a live percussive score—never a brochure sprinkled with CSS fade-ins. Motion carries **physical weight**, **cultural cadence**, and **clear dramatic intent**, adapting automatically to the active `ThemeSkin` while strictly defending 60fps performance, accessibility, and sponsor conversion.

---

## 1. The Global Heartbeat: **The *Taal* Clock (`BeatClock`)**

Just as a live *tabla*, *dhol*, or stage conductor unites dancers and lighting engineers, UTOPIA 2027 runs on one global **16-beat rhythmic clock** (`BeatClock`, inspired by the secular *Teental* 4×4 pulse structure):

- **Cycle Structure:** `16 matras` divided into `4 vibhags` (`01–04`, `05–08`, `09–12`, `13–16`).
  - **Beat `01` (*Sam*):** Primary structural downbeat — preloader-to-hero handoff lock, hero `stampLand` CTA settle, chapter climax cuts.
  - **Beats `05`, `09`, `13`:** Quarter-cycle subdivisions — `counterOnBeat` stat ticks, ticker pulse nudges, active schedule highlight shifts, secondary badge lands.
  - **Sub-beat (`8th` / `16th`):** Micro-interactions, string harmonic shimmer, stepped grain frames.
- **Skin-Driven Tempo (`ThemeSkin.motion.beatClock`):** Changing themes transforms the musical pulse as well as the palette:
  - *Tradition Meets Tomorrow (Default):* **`108 BPM`** (`555ms/beat`) — measured woodblock groove.
  - *Beyond The Ordinary:* **`116 BPM`** (`517ms/beat`) — taut architectural pulse.
  - *Echoes of Euphoria:* **`120 BPM`** (`500ms/beat`) — sunlit celebratory drive.
  - *Retro Reimagined:* **`96 BPM`** (`625ms/beat`) — relaxed analog pocket.
  - *A Symphony of Dreams:* **`76 BPM`** (`789ms/beat`) — lyrical twilight nocturne.
- **Dual-Channel Expression (Sound On & Sound Off Parity):**
  - **Sound Off (Default / Muted):** `BeatClock` stays 100% visible — the hairline header's mini-beat pip breathes on `01/05/09/13`, Hero countdown colons and stat counters tick cleanly on beat subdivisions, and stage motifs trace real-time phase arcs.
  - **Sound On (Opt-In via Entry Gate or Header Toggle):** The same `BeatClock` phase schedules clean synthesized Web Audio lookahead chimes, plucked strings, and percussion pulses (`AudioContext.currentTime`) so sight and sound lock to zero drift.

---

## 2. Film Grammar Applied With Intent

Every cinematic technique appears for a specific storytelling job—never as visual wallpaper:

| Technique | Physical Mechanics | Exact Planned Placements |
| :--- | :--- | :--- |
| **Establishing Shot** | 3-plane depth framing (`bg` atmosphere, `mid` motif/illustration, `fg` `14vw` display title + persistent CTA) | Home Ch01 opener; Sponsors top broadsheet fold |
| **Slow Push-In** | Dual-rate foreground/background scale drift (`1.00 -> 1.055` vs `1.00 -> 1.018`, never a flat CSS zoom) | Home Ch01 idle settle & Ch02 opening courtyard |
| **Rack Focus** | Brief focal sharpness shift (`blur(6px) -> blur(0px)` strictly on single depth card/focal plane) | Home Ch01 Hero motif lock; Gallery thumbnail focus pull & Lightbox open |
| **Match Cut (Shape-Match)** | Shared circular geometry/motif continuity across a scene boundary (zero cut to blank) | Entry Gate circular seal morphing seamlessly into Home Hero `InteractiveRing`; Event ticket punch unfolding into `[slug]` detail crest |
| **Whip Transition** | High-velocity asymmetric directional sweep (`whip` curve, `240–320ms`) | Home Ch02→Ch03 transition into Playable Stage; horizontal category swaps |
| **Iris / Circle Mask Wipe** | Expanding/contracting radial `clip-path: circle(...)` centered on pointer/focal seal | Home Ch03→Ch04 exit from Rhythm Bench; dev Theme Skin switch preview |
| **Smash Cut (Restrained)** | Instant 1-beat snap into inverted Lampblack Ink / Accent contrast band (`>= 800ms` settle, zero strobe/flicker) | Home Ch05→Ch06 closing Sponsor band arrival on Beat `01` (*Sam*) |
| **Dolly-Zoom Feel *(ONE Moment Only)*** | Foreground motif shrinks (`1.0 -> 0.94`) while deep courtyard scenery expands (`1.0 -> 1.12`) in scrub sync | Strictly ONE signature beat inside Home **Ch02 ("Morning → Dusk → Night" scroll sequence)** |
| **Light-Leak & Grain Flicker** | Stepped `10fps` grain offset shifts + warm corner tint sweep driven by scroll scrub (desktop GPU only) | Courtyard Ch02 lighting transition edges & Retro skin frame transitions |
| **3-Layer Depth Stage** | Every Hero composition splits strictly into `layer-bg` (`0.25x`), `layer-mid` (`0.6x`), and `layer-fg` (`1.0x`) | Home Ch01, Events Folio opener, Gallery Wall, Sponsors Broadsheet |

---

## 3. Core Animation Principles Adapted to UI

1. **Anticipation:** Before stamps land or drawers launch, targets briefly counter-pull (`3–5%` shrink or `4px` inverse shift over `45ms`) before releasing velocity.
2. **Overshoot & Settle:** Schedule almanac clock needle (`overshoot: ~7%` before resting cleanly on slot), stepped Sponsor pedestals, and Preloader stamp entry.
3. **Follow-Through & Drag:** Rotated spines, category tags, and subtitle decks lag behind primary `14vw` headlines by `65–110ms` with slightly looser spring damping.
4. **Spatial Distance Stagger (Never Raw DOM Index):** Grid reveals (`Team`, `Events` stubs, `Gallery` plates) calculate stagger offset dynamically from Euclidean distance `hypot(dx, dy)` to the user's cursor entry point (or viewport center on mobile).
5. **Restrained Squash & Stretch:** Strictly capped at `<= 5%` (`scaleX: 1.045, scaleY: 0.955` for `95ms`) exclusively on percussion pad strike and `stampLand` impact.
6. **Motion Along Arcs:** Floating chord particles, ticket unfold edges, and decorative sparks follow sinusoidal/quadratic Bézier trajectories, never robotic linear paths.
7. **Custom Slow-In / Slow-Out:** Every primitive draws from a centralized custom easing dictionary.

---

## 4. Material & Weight Semantics

- **Paper (`Fold`, `Curl`, `Slide`, `Peel`):** Hinges around crisp perspective axes (`perspective: 1000px`), subtly brightening top surfaces as pages tilt toward the sky light source (`Design Rule #1`) before sliding smoothly with dry friction deceleration.
- **Ink (`Spread`):** Uses irregular SVG/polygon `clip-path` expansions radiating organically from contact origin (zero washed-out blur swells).
- **Woodblock Stamp (`Stamp Land`):** Drops rapidly (`140ms`, `scale: 1.18 -> 0.985`), collapses contact elevation shadow from `elev-3` flush onto `elev-0` paper, triggers one micro-oscillation (`±1.5px` horizontal settle, `90ms`), and locks crisp.

*(Per-skin weight mapping scales these rules natively via `ThemeSkin.motion`: heavy letterpress in **Tradition**, architectural chamfer slate in **Beyond**, buoyant silk cushion in **Euphoria**, perforated cassette card in **Retro**, and featherweight vellum + taut brass strings in **Symphony**.)*

### Strictly Forbidden Patterns
- Plain `opacity: 0 -> 1` fades used as primary choreography.
- Default `ease`, `ease-in`, `ease-out`, `ease-in-out`, or linear UI motion curves.
- Identical card reveals copy-pasted across different festival rooms.
- Everything moving at once (monolithic reveals) or animation that delays CTA clickability.

---

## 5. `/lib/motion` Engine Architecture & `?motion=debug` Dev Tools

Built centrally in `/lib/motion/` before any page refactors:

- **Named Easing Library (`lib/motion/easings.ts`):** Skin-overridable curve registry:
  - `press`: `cubic-bezier(0.16, 1, 0.3, 1)` (`power4.out`) — heavy broadsheet settle.
  - `settle`: `cubic-bezier(0.22, 1, 0.36, 1)` (`power3.out`) — secondary labels & calm contact rests.
  - `whip`: `cubic-bezier(0.85, 0, 0.15, 1)` (`expo.inOut`) — brisk directional chapter & drawer wipes.
  - `inkSpread`: `cubic-bezier(0.19, 1, 0.22, 1)` (`expo.out`) — rapid expanding radial ink/iris reveals.
  - `drift`: `cubic-bezier(0.37, 0, 0.63, 1)` (`sine.inOut`) — ambient idle loops & atmospheric breathing.
  - `elasticStep`: `back.out(1.45)` — damped overshoot for schedule almanac needle & tier step locks.
- **Reusable Motion Primitives (`lib/motion/primitives.ts`):**
  - `maskLineReveal` · `splitReveal` *(SplitType keeping intact screen-reader DOM text)* · `clipPathReveal` *(`rect` | `circle` | `polygon` | `organic-ink`)* · `depthParallax` *(3-layer scroll + pointer)* · `sceneTransition` *(match-cut / iris / curtain)* · `velocityType` *(skew + tracking from Lenis velocity)* · `magneticHover` · `strokeDraw` · `inkSpread` · `stampLand` · `counterOnBeat` · `tickerWithVelocity`.
- **Global `BeatClock` Service (`lib/motion/beatClock.ts`):** Runs inside a single shared `gsap.ticker` callback; supports dynamic skin BPM changes, pause/scrub synchronization for `?motion=debug`, and queued `onNextBeat(callback)` callbacks.
- **`gsap.matchMedia()` & Capability Tiers (`lib/motion/capabilities.ts`):**
  - **High Tier (`>= 1024px`, `pointer: fine`, >4 cores, not Save-Data):** Full desktop film grammar, Lenis synced to ScrollTrigger, 1 lazy-loaded OGL WebGL Hero atmosphere, custom cursor morphs, pinned 6-chapter Home film.
  - **Mid Tier (Laptops <=4 cores / tablets):** No WebGL, simplified 2-layer parallax, snappy wipes without heavy pixel shaders.
  - **Mobile / Touch Tier (`< 1024px` or `pointer: coarse`):** Native momentum scroll (zero Lenis hijacking, zero pinned traps), tap & swipe mechanics, `<= 400ms` brisk timelines.
  - **Low / `Save-Data` / `prefers-reduced-motion`:** Zero WebGL, zero pinning, zero audio, calm immediate static composition preserving 100% layout & visual polish.
- **Dev Inspector HUD (`?motion=debug`, suppressed in production builds):**
  - Floating bottom-left translucent control drawer featuring:
    1. Global `timeScale` slider (`0.1x` slow-mo inspection to `2.0x`).
    2. Master Play / Pause + Scrub transport bar for active hero/pinned timeline.
    3. Live FPS meter & PerformanceObserver long-task (`> 50ms`) counter.
    4. Live **16-Beat *Taal* Matrix visualizer** showing beat `01–16` + *Sam* downbeat flash.
    5. Timeline duration badges & layer isolation toggles (`Grain`, `Ambient Idle`, `Depth Parallax`, `Custom Cursor`, `WebGL`).
    6. Interactive **"Show Easing Curves"** drawer plotting active `ThemeSkin` Bezier tangents visually.

---

## 6. Non-Negotiable Execution Guardrails

1. **GPU-Only Compositing:** Animate `transform`, `clip-path`, `stroke-dashoffset`, `opacity`, and *very sparingly* short `filter: blur()` rack pulls. Zero `top/left/width/height` animation; zero layout thrash.
2. **Performance & Accessibility Floor:** Hold Lighthouse **Mobile Performance `85+`**, **Desktop Performance `95+`**, **Accessibility `95+`**, **SEO `95+`**. If an effect hurts frame pacing, simplify the effect—never lower the Lighthouse target.
3. **Max One WebGL Canvas Site-Wide:** Lazy-loaded on Desktop High-tier Home Hero only, cleanly falling back to crisp SVG/CSS paper art.
4. **Sponsor & Navigation Inviolability:** `"Become a Sponsor"` stays immediately interactive on `t=0` across every view; browser native back/forward scroll restoration, focus rings, and anchor links stay intact through Lenis & pinning.
5. **Opt-In Sound Only & Zero Cloning:** Zero autoplay, persistent visible Sound toggle, zero reference assets/code/concepts copied from external sites.
