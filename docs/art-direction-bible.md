# UTOPIA 2027 — Art Direction & Motion Bible

> **Creative Mandate:** Transform UTOPIA 2027 from a dark tech-styled site into a **contemporary Indian cultural festival with avant-garde editorial poster energy** — tactile like hand-printed risograph and woodblock broadsheets on sun-warmed cotton paper, structurally anchored by Swiss asymmetric grids, and unmistakably celebratory. Zero near-black default pages. Zero corporate SaaS copy. Zero resemblance to the 2K26 site.

---

## 1. Visual Tension & Layout System

### Asymmetric Swiss-Broadsheet Grid
- **12-Column Editorial Canvas (`max-w-[84rem]`):** Layouts intentionally break symmetric centered-stack templates. Hero and section openers anchor oversized display headers flush left (`cols 1–8`) against tight tabular metadata, vertical rotated edition spines (`writing-mode: vertical-rl`), and generous open cotton-paper margins (`cols 9–12` or diagonal rule breaks).
- **Double Whitespace & Breathing Room:** Minimum `py-24 sm:py-32` between major sections; `60–75ch` max measure for prose; generous gutters (`gap-6 sm:gap-10`) so oversized woodblock type and motifs have room to breathe like exhibition prints.
- **Hairline Editorial Dividers:** Crisp `1px` ink rules (`--color-border`) and hand-cut block-print selvedge lines divide sections rather than glowing boxes or heavy dark drop-shadows.

### Oversized Editorial Typography Scale (Max 2 Open-License Families, <= 3 Weights Each)
- **Display Font — `Fraunces` (`next/font/google`, weights `600`, `700`, `800`):** A high-character soft-serif with woodblock-inspired curves and warm calligraphic ink swells. Used exclusively for display posters, `h1`–`h2` titles, and monumental festival numbers.
  - Hero Display Scale: `clamp(3.75rem, 14vw, 11.5rem)` (`~14vw` on desktop), tight line-height **`0.88`**, negative letter-spacing **`-0.04em`**.
- **UI & Body Font — `Figtree` (`next/font/google`, weights `400`, `500`, `600`):** Clean, open, effortlessly readable on mid-range Indian Android screens for rules, schedules, forms, and sponsor tables.
- **Up-Pop / Down-Pop Rule:** Only page titles (`display` / `h1`) use full up-pop scale + weight. Subheads, eyebrows, and tabular badges balance scale against lighter weight or wide uppercase tracking (`0.18em`), and hover states **never** change size, weight, or case.

### Light/Warm Color Discipline (Max 3 Core Colors + Subtle Risograph Paper Grain)
Every preset uses strict **60-30-10** proportions over a `2.8%` opacity SVG `feTurbulence` paper-grain texture. No near-black default backgrounds (`#09090b` is completely retired).

- **Default Preset — Direction B: Heritage Modern (*Chhapa / Woodblock Press*):**
  1. **60% Dominant Warm Canvas:** Unbleached Cotton Paper `hsl(38, 42%, 94%)` (`#F6EFE2`) & Card Rag `hsl(36, 36%, 90%)`.
  2. **30% Primary Ink & Structure:** Lampblack Charcoal Ink `hsl(20, 18%, 10%)` (`#1D1916`, `> 14:1` contrast) + Muted Sepia-Ink `hsl(22, 12%, 35%)` (`> 6.5:1` AA+). *(Dark Lampblack appears only in deliberate contrast moments such as the Footer ink block.)*
  3. **10% Celebratory Accent + Sparse Youth Highlight:** Sindoor Vermilion `hsl(8, 76%, 43%)` (`#C23522`) reserved for `"Become a Sponsor"` and primary focal stamps, paired sparingly with a bright **Marigold** (`hsl(36, 92%, 50%)` `#F59E0B` with Lampblack ink) highlight on event tickets, tentative badges, and youthful accents so the festival feels vibrant, not museum-like.
- **Alternate Preset 1 — Direction A: Folk Canvas (*Kagaz & Clay*):** Khadi Ivory `hsl(42, 48%, 95%)` + Raw Indigo Ink `hsl(222, 45%, 16%)` + Fired Terracotta `hsl(16, 68%, 45%)`.
- **Alternate Preset 2 — Direction C: Festival Bazaar (*Mela & Marigold*):** Chalk Cream `hsl(48, 55%, 95%)` + Deep Plum-Charcoal Ink `hsl(268, 22%, 14%)` + Festive Marigold-Saffron `hsl(32, 92%, 44%)` (paired with Deep Ink or Peacock Ink accents).

### Image Treatment Over Warm Paper
Photography and illustrated placeholders never drop raw onto paper. Every visual frame uses our refactored `<ImageWithText variant="overlay|box|blur|floorFade|scrim" />` enhanced with subtle paper-print framing (hairline ink border, warm sepia/duotone print tone filter, and high-contrast ink/paper overlays) so real fest photos look curated on arrival.

---

## 2. The Global Signature Moment

### **"The Living Woodblock Press & Taal-Chakra Reveal"**
- **What It Is:** Every page visit begins with the tactile sensation of **hand-printed broadsheet craftsmanship**:
  1. On first entry, a cotton-paper press sheet locks briefly with an ink-stamped **`U'27` Utsav Seal** and a live **SVG `stroke-dashoffset` drawing of the 16-beat *Taal-Chakra* acoustic ring** (`~1.05s` desktop / `~0.55s` mobile, skippable, bypassed on `prefers-reduced-motion`).
  2. Rather than fading out, the press sheet **peels upward via a sharp diagonal/vertical `clip-path` lift**, directly triggering the `14vw` SplitType headline (`UTOPIA / 2027`) rising cleanly out of baseline masks while the vermilion ink fills the motif behind it.
  3. Throughout the entire site, route navigation echoes a **broadsheet cloth/paper turn**, and desktop pointer interaction sweeps a **printmaker's seal cursor** over tactile paper elevations.
- **Why It Fits UTOPIA 2027:** Indian college cultural fests are sensory, physical, poster-plastered affairs — street murals, festival banners, stamped entry bands, and rhythmic *taal* beats. Treating the browser screen as a **freshly pulled woodblock print** makes the site unmistakably cultural before a single paragraph is read.

---

## 3. Narrative Pacing & Choreography

### Emotional Rhythm (0s → Scroll End)
1. **0.0s – 1.0s (The Stamp & Lift):** Tight, deliberate press-plate lock → upward cloth/paper peel (`emphasized`: `cubic-bezier(0.76, 0, 0.24, 1)`).
2. **1.0s – 2.2s (Monumental Arrival):** `14vw` SplitType lines rise smoothly out of `overflow: hidden` baseline masks (`stagger: 0.06s`) with heavy deceleration (`enter`: `cubic-bezier(0.16, 1, 0.3, 1)`). Immediate visibility of Date (`20 January 2027 • Tentative`), Countdown, and `"Become a Sponsor"` stamp CTA.
3. **Idle State (Living Paper):** Subtle ambient life without jitter — slow continuous drift (`~3%`) on the paper-grain canvas, slow `32s` concentric rotation of the *Taal-Chakra* SVG ring, and soft pointer-reactive print parallax on desktop (`gsap.quickTo`).
4. **Mid-Scroll (Storytelling Cadence):** Sections enter via crisp `clip-path: inset(...)` curtain wipes and staggered parallax depth layers — **never** lazy generic `opacity: 0` fade-ins.
5. **Footer Finale (The Ink Impression):** Contrasting Lampblack Ink footer block anchors the page with clear navigation and final Sponsor callout.

### Physical Weight & Centralized Easing Set
- **`enter` (`[0.16, 1, 0.3, 1]` / `power4.out`):** Heavy print-press settle for headlines, cards, and modals.
- **`emphasized` (`[0.76, 0, 0.24, 1]` / `power4.inOut`):** Decisive paper-sheet wipes, route transitions, and mask reveals.
- **`exit` (`[0.4, 0, 1, 1]` / `power2.in`):** Crisp withdrawal for closing drawers and dismissals.
- **`spring` (`stiffness: 340, damping: 28`):** Tactile card detents, magnetic pulls, and draggable gallery rail rebound.
- **Strict GPU Rule:** Only `transform`, `clip-path`, `stroke-dashoffset`, and `opacity` animate.

---

## 4. Micro-Interactions (3 Tactile Details)

1. **Woodcut Stamp Press Buttons:** Primary buttons carry a tight ink offset shadow (`3px 3px 0` lampblack/vermilion offset); desktop hover subtly pulls magnetically toward the cursor (`gsap.quickTo`), while clicking physically depresses the stamp flush onto the paper (`translate(2px, 2px)`).
2. **Scroll-Velocity Ribbon Marquee:** Between Home sections, a crisp hand-ruled festival ticker (*"20 JAN 2027 • TENTATIVE • DANCE • MUSIC • THEATRE • LITERATURE • FASHION"*) reverses direction or accelerates gently in proportion to Lenis scroll velocity (`ScrollTrigger` `getVelocity()`).
3. **Printmaker Seal Cursor (Desktop Only):** A minimal vermilion ink dot morphs contextually into small geometric motif seals: diamond `VIEW` seal on stages/photos, circular `DRAG` spool on the Gallery rail, and disappears cleanly over form inputs.

---

## 5. Page Personality Map (8 Distinct Festival Rooms)

| Page | Room & Mood | Distinct Layout Skeleton | ONE Signature Interaction | Enter / Exit Transition | Mobile Choreography |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Home (`/`)** | *The Courtyard Poster Wall* — Celebratory, bold, sunlit. | Asymmetric 12-col Swiss poster hero (`14vw` type + vertical rotated spine) → Festival-First story sequence → Event tickets → Gallery strip → Schedule glimpse → Compact Sponsor band. | **Self-Drawing Taal-Chakra + 3-Beat Scroll Story:** Desktop pins a narrative canvas transitioning *"Courtyard Morning → Stage Dusk → Encore Night"* on scroll. | Upward cotton-sheet peel from Preloader; outgoing cloth-wipe. | Instant `320ms` masked type arrival, native scroll-snap story cards (zero pinning), thumb-first bottom Sponsor bar. |
| **Events (`/events` & `[slug]`)** | *The Ticket Counter* — Playful, rhythmic, competitive. | Perforated **Festival Ticket Folio** with notched ticket-stub cards, serial stamps (`#01–#09`), and warm cultural event names (*Nritya, Baithak, Roopkatha, Alaap, Tarkash, Chakravyuh, Katha*). | **Paper-Ticket Unfold:** Hovering tilts & lifts the stub edge; selecting an event triggers a shared-element expansion into the `/events/[slug]` broadsheet rulebook. | Perforated stub slide-in (`x: 24 -> 0`) with crisp ink rule draw. | Horizontal category stub-chips + vertical single-column ticket stack with tactile press detent. |
| **Schedule (`/schedule`)** | *The Stage Almanac* — Ordered, musical, day-anchored. | **Dual-Rail Time Ledger (Desktop):** Sticky left monumental hour dial (`09:30 → TBA`) paired with multi-stage right rows (`Main Stage`, `Courtyard`, `Lawn`). | **Scroll-Driven Almanac Rule (Desktop Only):** A vermilion time needle travels vertically down the ledger with scroll progress, spotlighting the active/next slot. | Vertical column blind-wipe (`clip-path` left-to-right). | **Plain, Scannable List (No Dial):** Sticky Day tabs + venue filter dropdown + crisp, directly scannable vertical time cards. |
| **Gallery (`/gallery`)** | *The Clothesline Exhibition* — Nostalgic, airy, tactile. | **Asymmetric Horizontal Exhibition Wall:** Variable-height hand-cut/deckle-edged frames hung across two counter-moving rails. | **Physics-Feeling Draggable Rail + Velocity Skew:** Pointer/wheel drag moves the exhibition wall with inertia & subtle tilt (`skewX`); clicking zooms into a paper-framed Lightbox. | Frame shutter open (`clip-path: inset(8%) -> inset(0%)`). | Native momentum `scroll-snap-x` edition strips (`2026`, `2025`, `2024`) + touch swipe inside Lightbox. |
| **Team (`/team`)** | *The Guild Masthead* — Proud, human, grounded. | **Editorial Cast Ledger:** Monumental numbered cohort headers (`01`–`04`) with asymmetric woodcut-framed portraits and always-visible names/roles in clean paper boxes below each portrait. | **Two-Plate Risograph Offset:** Desktop hover gently shifts a vermilion second-plate registration shadow behind the portrait and surfaces social links (zero hidden text!). | Staggered upward plate slide per cohort row. | Horizontal swipeable cohort decks so each department reads cleanly on phones without endless vertical scrolling. |
| **Sponsors (`/sponsors`)** | *The Patronage Prospectus* — Persuasive, proud, crystal-clear. | **Split Broadsheet Prospectus:** Un-delayed sticky left editorial pitch + `"Become a Sponsor"` CTA + Brochure PDF alongside right scrollable proof cards, stepped **Tier Pedestals** (`Title → Associate`), Comparison Ledger, and FAQ. | **Stepped Elevation Pedestals & Ink-Roll Reach Counters:** Tier cards step physically forward (`elevation 2 -> 4`) with a corner stamp seal on hover; audience metrics count up cleanly on scroll while CTAs stay visible at `t=0`. | Crisp prospectus cover lift (`240ms` immediate arrival, zero CTA delay). | Immediate stacked Hero with Sponsor CTA & Brochure button, horizontal snap Tier Pedestals, and collapsible Comparison Matrix. |
| **Contact (`/contact`)** | *The Dak / Postcard Desk* — Quiet, warm, personal. | **Centered Postcard Dispatch Layout** with `2×` whitespace: left postcard form with ink-underline fields; right coordinator directory & **illustrated campus vector map** (`Venue: TBA`). | **Animated Postmark Stamp (`"DISPATCHED"`):** Valid submission stamps a rotating circular ink postmark SVG onto the postcard corner with calm confirmation. | Gentle paper-settle (`opacity` + `12px` settle, deliberately quiet). | Single calm vertical flow with direct tap-to-mail / tap-to-call chips. |
| **404 (`not-found`)** | *Lost in the Mela* — Charming misprint surprise. | **Off-Register Risograph Misprint Poster:** Oversized `404` split into slightly shifted lampblack and vermilion print plates. | **Cursor-Reactive Registration Alignment:** Moving the pointer pulls the misregistered vermilion `404` plate back into crisp print alignment. | Quick paper flutter + instant recovery CTAs (`Home`, `Sponsors`). | Tap or gentle periodic drift snaps the print plates cleanly into alignment. |

---

## 6. Mobile Choreography (Touch-First, Designed Separately)

- **No Scroll-Jacking, No Pinned Traps:** Lenis smooth scroll and GSAP pinning are strictly disabled below `1024px` or on `pointer: coarse` devices. Native iOS/Android momentum scroll stays untouched.
- **No Custom Cursor, No Hover-Dependent Information:** All names, event titles, sponsor tiers, and controls are 100% readable at rest. Touch feedback uses crisp `scale(0.975)` + pushed-in ink-shadow collapse.
- **Thumb-First Navigation & Persistent Sponsor Access:** Compact top header + full-screen cotton-paper menu with staggered ink reveals + bottom thumb-reachable floating pill (`Tiers` + `Become a Sponsor`) kept safely out of text flow (`pb-24`).
- **Lightweight Ambient Fallback:** Desktop WebGL/heavy shaders never load on mobile; mobile uses GPU-only CSS paper texture + subtle ambient drift (`150–380ms` fast transitions) for `85+` mobile Lighthouse Performance.

---

## 7. Cultural Integrity & Originality Guardrails

- **Culturally Grounded, Secular Craft Vocabulary:** Motifs draw respectfully from **Indian woodblock printing (*chhapa*), textile selvedge geometry, stepwell architectural cadence (*kund*), *taal* rhythmic notation, and traditional lamp seals** — never mixing unrelated religious iconography or tourist clichés.
- **100% Original Inline SVG System:** All 6 core motifs (`TaalChakra`, `ChhapaBorder`, `ToranFrame`, `UtsavStamp`, `KundGrid`, and `FestivalIcons`) will be authored as lightweight, scalable inline SVG components inheriting `--color-text` and `--color-accent`.
- **Anti-2K26 Differentiation:** Zero cream-with-side-alpona clutter, zero neon magenta (`#ff00ff`), zero WhatsApp flyer thumbnails, zero Pinterest/AdobeStock watermarks, zero splash dial wall, zero dark near-black tech aesthetic.

---

## 8. Naming & Copy Reset (Human, Celebratory, Zero Corporate Jargon)

- **Banned Words Across Public Pages:** *"engineered", "high-recall", "conversion", "synergy", "impressions" (in headlines), "activation" (except sponsor deliverables detail), "monolith", "velocity", "apex".*
- **Event Rename Mapping (Fake Data, Culturally Authentic):**
  - *Velocity Crew Showdown* → **Nritya Sangram (Group Dance Showcase)**
  - *Decibel: Battle of Bands* → **Alaap & Distortion (Battle of Bands)**
  - *Runway Monolith* → **Vastra-Katha (Concept Fashion Walk)**
  - *1v1 All-Style Cypher* → **Mudra Cypher (1v1 Freestyle)**
  - *Unplugged Acoustic* → **Baithak Unplugged (Acoustic Sessions)**
  - *Crossfire: Youth Parliament* → **Tarkash (Parliamentary Debate)**
  - *Campus LAN Showdown* → **Chakravyuh (Esports & Arena Cup)**
  - *Frame-by-Frame Reel Challenge* → **Chalachitra (48-Hour Campus Film)**
  - *Closing Pro-Show Headliner* → **Raat-Mehfil: Closing Headliner (TBA)**

---

## 9. Theme Skin System (Theme-Proof Shortlist Architecture & Logo Slot)

Because the 2027 festival theme (5 shortlisted candidates) and official competition logo are still pending, all theme-specific visual, sonic, typographic, motif, and copy decisions live strictly inside **typed Skin modules** (`/lib/skins/*.ts`). Pages, routes, UI primitives, and `/data` structures remain 100% theme-neutral. Switching active themes for launch or dev preview is a **one-line config change** (`ACTIVE_SKIN_ID` in `data/site.ts`, with `?skin=` / dev switcher panel when `NEXT_PUBLIC_ENABLE_THEME_SWITCHER=true`).

### A. Typed `ThemeSkin` Contract (`/lib/skins/contract.ts`)

```ts
export type ThemeSkinId =
  | "tradition-meets-tomorrow"
  | "beyond-the-ordinary"
  | "echoes-of-euphoria"
  | "retro-reimagined"
  | "a-symphony-of-dreams";

export interface ThemeSkin {
  id: ThemeSkinId;
  label: string;
  tagline: string;

  /** Strict max 3 core HSL color roles (60-30-10) + optional sparse highlight + grain */
  palette: {
    canvas: {
      h: number; s: number; l: number;        // 60% ground paper/stone
      surfaceL: number; elevatedL: number;
      borderHsl: string; borderStrongHsl: string;
    };
    ink: {
      h: number; s: number; l: number;        // 30% ink (>= 11:1 vs canvas)
      mutedHsl: string; subtleHsl: string; invertedHsl: string;
    };
    accent: {
      h: number; s: number; l: number;        // 10% primary CTA / focal accent
      hoverL: number; onAccentHsl: string; softHsla: string;
    };
    highlight?: {
      hsl: string; onHighlightHsl: string; softHsla: string; // Optional sparse ticket/badge accent
    };
    grain: {
      enabled: boolean;
      opacity: number;                        // 0.018 – 0.036
      blendMode: "multiply" | "soft-light" | "overlay";
      textureType: "cotton-risograph" | "limestone" | "linen-weave" | "halftone-pulp" | "cold-press-vellum";
    };
  };

  /** <= 2 open-license families per skin loaded statically in lib/skins/fonts.ts */
  fonts: {
    displayVar: string;
    bodyVar: string;
    displayWeights: [number, number, number];
    bodyWeights: [number, number, number];
    displayLeading: number;                   // 0.86 – 0.95
    displayTracking: string;                  // e.g. "-0.04em"
  };

  /** Swappable artwork slots (no invented festival logo inside motifs) */
  motifs: {
    Crest: React.ComponentType<{ className?: string }>;
    Divider: React.ComponentType<{ className?: string }>;
    CornerFrame: React.ComponentType<{ className?: string }>;
    InteractiveRing: React.ComponentType<{ className?: string; reactiveEnergy?: number }>;
    HeroArtwork: React.ComponentType<{ className?: string; interactive?: boolean }>;
  };

  /** Pluggable treatment inside <ImageWithText /> */
  imageTreatment: {
    frameStyle: "deckle-woodblock" | "chamfer-gallery" | "sunlit-halo" | "zine-perforation" | "vellum-mat";
    cssFilter: string;
    duotoneInkVar: string;
    duotonePaperVar: string;
  };

  /** Shared-physics cultural instrument adapter (visuals + Web Audio sound kit) */
  playable: {
    instrumentTitle: string;
    instrumentSubtitle: string;
    strings: {
      count: number;
      labels: string[];
      tuningHz: number[];
      waveProfile: "plucked-tanpura-fm" | "crystalline-bell" | "warm-supersaw-pad" | "analog-tape-key" | "concert-harp";
      strokeStyle: "spun-cotton" | "laser-hairline" | "glow-filament" | "cassette-ribbon" | "brass-wire";
    };
    pads: {
      count: number;
      labels: string[];
      shape: "circular-drum" | "faceted-tile" | "radial-wave" | "vinyl-cue" | "key-hammer";
      synthPreset: "tabla-dhol-membrane" | "kinetic-modular-perc" | "euphoric-sub-chime" | "lofi-break-kit" | "timpani-celesta";
      rippleStyle: "ink-ring" | "geometric-echo" | "aurora-bloom" | "concentric-groove" | "staff-wave";
    };
  };

  /** GPU-safe motion personality overrides mapped onto central MOTION_TOKENS */
  motion: {
    tempo: "measured-press" | "elastic-precision" | "buoyant-flow" | "snappy-analog" | "legato-drift";
    weight: "heavy" | "crisp" | "weightless" | "tactile" | "lyrical";
    durations: { fast: number; base: number; slow: number };
    easings: { enter: readonly [number, number, number, number]; emphasized: readonly [number, number, number, number] };
    spring: { stiffness: number; damping: number; mass: number };
    staggerLine: number;
    cursorShape: "seal-dot" | "crosshair-diamond" | "halo-ring" | "vinyl-needle" | "baton-tip";
  };

  /** Copy tokens kept inside skin & /data — zero copy hardcoded inside components */
  copy: {
    themeName: string;
    themeBadge: string;
    heroEyebrow: string;
    subheadline: string;
    marqueeLine: string;
    sectionIntros: {
      about: string;
      playable: string;
      events: string;
      sponsors: string;
    };
  };

  /** Central brand logo presentation config reading from data/brand.ts */
  logoSlot: {
    preferredPlacement: "editorial-left" | "diagonal-portal" | "orbit-center" | "broadsheet-stamp" | "stave-rest";
    defaultVariant: "lockup" | "wordmark" | "compact" | "monogram";
  };
}
```

### B. Default Skin Upgrade: `"Tradition Meets Tomorrow"`
- Preserves 100% of our approved **Heritage Modern** foundation (Cotton Paper `#F6EFE2`, Lampblack Ink `#1D1916`, Sindoor Vermilion `#C23522`, sparse Marigold ticket pulse `#F59E0B`, `Fraunces` + `Figtree`), labeled cleanly as **`Tradition Meets Tomorrow`**.
- **Added `"Tomorrow"` Graphic & Kinetic Layer (strictly inside the skin):**
  - *Kinetic Alignment Grid & Coordinate Spine:* Hairline `1px` phase rulers, coordinate markers (`22.6°N / 88.3°E`), and beat tick indices flanking woodblock motifs.
  - *Generative Phase Ring:* `InteractiveRing` overlays an active GPU-animated harmonic modulation arc around the 16-beat *Taal-Chakra* synced to cursor speed and Web Audio playback amplitude.
  - *Velocity Ticker Shear:* Marquee headlines skew lightly (`skewX` capped `<= ±4deg`) in response to desktop Lenis scroll velocity (`ScrollTrigger` `getVelocity()`).
- **Theme-Neutral Default Copy:** Placeholder copy across `/data/site.ts` and the default fallback uses neutral fest copy (`"A celebration of culture, art and expression"`) until the final theme copy lock.

### C. Theme-Proof Playable Instrument Engine & Opt-In Audio Rules
- **Single Shared Physics Core (`/components/playables/`):** Spring-damped plucked strings (Verlet/damped-harmonic displacement on hover/drag/touch + pointer impulse) AND a velocity-reactive percussion/chord tap pad (`A–L` / `1–8` keyboard shortcuts + touch/click).
- **Sound-Off Equality & Web Audio Discipline:** Sound starts **OFF by default**, activates **only** via explicit user gesture on `"Enter with sound"` at the Entry Gate or toggling the persistent Header `Sound` control, never autoplays, remembers choice in `sessionStorage`/`localStorage`, caps polyphony (`<= 8` voices, master limiter `-12dB`), and renders crisp synthesized/original Web Audio tones (zero external copyright samples). With sound muted or under `prefers-reduced-motion`, every string ripple, beat pulse, and amplitude meter remains 100% expressive visually.

### D. Unified `<Logo />` Placeholder & Handoff Contract
- Full specification in [`/docs/logo-integration.md`](./logo-integration.md): one `<Logo />` component reading `/data/brand.ts` renders across `Navbar`, `Preloader`, `HomeHero`, `Footer`, dynamic `icon.svg`, and `opengraph-image.tsx`. Currently uses a clearly marked `"UTOPIA 2027"` placeholder wordmark with zero invented mascot/shield.

---

## 10. Benchmark Integration Architecture *(Applies to Phase 2+)*

Translating measurable craft lessons from our benchmark teardown (`design2027.zensciences.com`, Desktop Ch01–Ch06 audited; Mobile/Closing & live `utopia-2027.vercel.app` comparison queued upon Chrome DevTools reconnection) into UTOPIA's light editorial world without copying assets, layouts, jokes, or dark styles:

1. **Chaptered Home Narrative (`01 / 06` Cadence):** Home flows across six numbered chapters printed along crisp running hairline headers and a desktop-only collapsible margin index rail:
   - `01 / Invitation` — Preloader & Hero (`UTOPIA 2027`, Date `20 Jan 2027 • Tentative`, Venue `TBA`, Countdown, `"Become a Sponsor"`).
   - `02 / Essence` — Tactile reading chapter: what UTOPIA feels like + student/cultural proof points.
   - `03 / Rhythm Bench` — Full-screen interactive playable (*Spring Strings + Rhythm Pads* rendered per active `ThemeSkin`).
   - `04 / Stages` — Curated interactive festival highlights & category showcase.
   - `05 / Archive & Pulse` — Courtyard atmosphere strip + schedule teaser (`Venue: TBA` clarity).
   - `06 / Patronage` — High-clarity Sponsor prospectus teaser + final `"Become a Sponsor"` conversion moment.
2. **Real-Progress Loader + Opt-In Audio Entry Gate (`<= 2.5s`):**
   - Loads skin fonts & initial hero vector/SVG assets deterministically (`0% → 100%`), capped cleanly (`<= 2.5s` max, skippable via Escape/Skip, `sessionStorage`-remembered per session), then presents a tactile choice: **`Enter with sound`** (unlocks Web Audio synthesizer context), **`Enter without sound`**, or **`Skip`**. Crawlers & reduced-motion bypass directly to the accessible DOM hero.
3. **Scroll-Scrubbed Multi-Plane Depth (Desktop Home Only) & Mobile Purity:**
   - Pinned chapter transitions and scrubbed parallax stay scoped strictly to Desktop Home (`>= 1024px`, `pointer: fine`).
   - `Sponsors`, `Events`, `Schedule`, `Gallery`, `Team`, and `Contact` stay unpinned, direct, scannable, and conversion-focused; Mobile swaps all pinning for native touch scroll + swipe/tap playable pads; `"Become a Sponsor"` stays sticky/instant on every route at all times.
4. **What We Deliberately Did NOT Copy From Zensciences:**
   - Zero white/black cat illustrations, cat Mona Lisa jokes, wizard cats, owls/snitches, or AI-meme imagery.
   - Zero 487-frame upfront WebP video-sequence payloads (which cause heavy mobile bloat); we achieve depth via GPU-light SVG stroke/mask choreography and <= 1 lazy-loaded canvas layer.
   - Zero piano keyboard, crystal violin bow, optical discs, or retro 80s skeuomorphic synth UI — UTOPIA's playables belong authentically to each festival `ThemeSkin`.
   - Zero hidden native cursor on touchscreens or broken focus over inputs.

