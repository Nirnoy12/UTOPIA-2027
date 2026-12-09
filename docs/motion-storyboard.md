# UTOPIA 2027 — Cinematic Motion Storyboard (Home + Every Main Page)

> **Notation Key:**
> - **Easings:** Drawn strictly from `/lib/motion/easings.ts` (`press`, `settle`, `whip`, `inkSpread`, `drift`, `elasticStep`) and parameterized by `ThemeSkin.motion`.
> - **Beat Position:** Expressed in UTOPIA's **16-beat *Taal* Clock** (`Beat 01` = *Sam* downbeat, `05/09/13` = quarter accents).
> - **Sound-Off Rule:** Every shot reads identically well in silent visual rhythm without needing Web Audio enabled.

---

## PART A — HOME: FIRST 10 SECONDS (`0.0s → 10.0s`, Desktop vs. Mobile)

| Time | Shot / Film Unit | What Moves (Exact Targets) | Easing | Depth Layer | Beat Position | Mobile Variant (`390×844`) | Sound-Off Equivalent |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **`0.00s – 1.25s`** | **Cold Open: Woodblock Press Loader** | `<Logo variant="monogram" />` ink stamp pulls focus (`scale 1.06 -> 1.0`), `TaalChakra` `strokeDraw` traces beats `01–16` synced to real asset progress (`0% → 100%`), subtle paper grain ticks at `10fps`. | `press` + `strokeDraw` | `fg` Title Card over flat cotton rag | Cycle 1: Beats `01 → 09` (accelerating into `100%`) | Compact `0.75s` press card; immediate `"Skip"` pill reachable by thumb | Radial 16-beat ring fills ink clockwise visually marking exact loading tempo |
| **`1.25s – 2.20s`** *(or wait on Entry Gate)* | **Audio Opt-In Gate Hold** | Card locks crisp at `100%`, surfacing tactile pill pair **`Enter with sound`** + **`Enter without sound`** (plus **`Skip`**). Hover/focus pulls subtle `magneticHover` lift on primary choice. | `settle` | `fg` Interactive Gate Plate | Beat `09` hold until user gesture (auto-bypassed for crawlers / revisit session) | Full-width thumb-friendly stacked pills near lower third | Silent rhythm wave gently oscillates beneath CTA pills showing sound is optional |
| **`2.20s – 2.95s`** | **Match-Cut Handoff (Zero Cut to Blank)** | Entry Gate's central circular motif expands via `clipPathReveal(circle)` match-cut directly into the Hero's live `InteractiveRing` as top press curtain curls upward (`polygon` peel). | `inkSpread` (`680ms`) | Shared `mid` Bridge Layer (`preloader` → `hero`) | Triggers cleanly ON next **`Beat 01` (*Sam*)** | Brisk `320ms` upward paper wipe straight into Hero (`clipPath` rect) | Circular motif ring briefly flashes Vermilion accent trace on *Sam* handoff |
| **`2.95s – 4.10s`** | **Establishing Shot + Masked Type Reveal** | **3 Depth Planes enter:** `bg` warm horizon tone + `HeroArtwork` (`slow push-in` `1.04 -> 1.0`), `mid` courtyard pavilion rack-focuses (`blur 5px -> 0`), `fg` SplitType masked lines `UTOPIA / 2027` (`14vw`) rise (`yPercent: 100 -> 0`, `stagger: 65ms`). | `press` (type) + `drift` (bg) | All 3 (`bg 0.25x` / `mid 0.6x` / `fg 1.0x`) | `UTOPIA` hits Beat `01`; `2027` locks Beat `03` | Tighter `18vw` display stack; zero rack-focus blur for crisp Android rendering | Registration bracket & coordinate marks snap cleanly into hairline rule Alignment |
| **`4.10s – 5.20s`** | **Follow-Through & CTA Stamp Land** | Secondary eyebrow (`20 JAN 2027 • TENTATIVE`, `VENUE: TBA`), rotated edition spine, and **`Become a Sponsor`** CTA execute anticipation (`scale 1.12 -> 0.98 -> 1.0` shadow collapse `stampLand`) + hairline paper micro-shake. | `settle` + `stampLand` | `fg` Action Layer | Stamp thuds solidly ON **`Beat 05`** | Top persistent `"Sponsor ↗"` pill + bottom floating Sponsor bar settle immediately (`0ms` block) | Vermilion ink outline pulses once around button border on *Sam/Khali* tick |
| **`5.20s – 10.00s`** | **Idle Living Canvas + Beat Countdown** | Idle ambient state keeps stage alive: continuous gentle push-in breathing (`1.00 -> 1.022`), `InteractiveRing` rotates cleanly synced to `BeatClock`, cursor tilt shifts depth planes (`desktop` `quickTo`), Countdown flips digits ON Beat subdivisions. | `drift` (continuous) + `press` (digits) | `bg` (grain step) + `mid` (motif) + `fg` (timer) | Continuous `Beat 09 → 16 → 01` loop | Gyro/subtle CSS ambient horizon sway (`<= 6px`); zero heavy shader load | Countdown separator ticks visually in exact BPM sync + rotating *Taal* indicator |

---

## PART B — HOME: 6-CHAPTER SCENE-BASED FILM (`01/06` → `06/06`)

*(Desktop uses pinned ScrollTrigger scenes where marked; Mobile uses native scroll with clean vertical snap rhythms—zero pinned scroll traps.)*

| Scroll / Time Window | Chapter / Transition | What Moves (Choreography & Film Technique) | Easing | Depth Layer | Beat Position | Mobile Variant (`390×844`) | Sound-Off Equivalent |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **`0% – 16%`** | **Ch `01/06`: The Invitation (Hero)** | Establishing shot settles; scroll velocity subtly shears (`velocityType`) hero ticker strip (`20 JAN 2027 • TENTATIVE • VENUE TBA`) & lifts vertical coordinate spine out toward margins. | `press` + `velocityType` | 3-plane parallax (`0.25x / 0.6x / 1.0x`) | Beats `01–16` live tick | Native vertical hero + sticky bottom Sponsor pill appears past fold | Visual beat pip in running header locks tempo visually |
| *Cut `01 → 02`* | **Transition: Cotton Paper Curl** | Diagonal `clipPathReveal(polygon)` peels top-right edge revealing `02 / Essence` broadsheet beneath. | `whip` (`420ms`) | Scene Boundary | Fires across Beat `09` threshold | `240ms` upward card slide-in | Corner fold shadow brightens cleanly on reveal edge |
| **`16% – 38%`** | **Ch `02/06`: Courtyard Day-to-Night *(Money Shot · Pinned Desktop)*** | **Scrubbed transformation + ONE Dolly-Zoom:** Afternoon sunlit paper shifts color-grade subtly into warm marigold dusk then lampblack stage night while foreground pavilion motif scales `1.0 -> 0.94` vs expanding `bg` silhouette arches `1.0 -> 1.12`. Narrative lines reveal mask-by-mask. | Scrubbed linear scroll progress driving `settle` curves per beat | Pinned 3-plane stage + `fg` scrubbed text track | Narrative beat marks trigger on scroll crossings (`01`, `05`, `09`) | **No pinning:** 3 crisp horizontal `scroll-snap-x` story cards (*Afternoon Dhol*, *Golden Hour Cypher*, *Midnight Stage*) | Sun-arc dial morphs smoothly from afternoon sun icon to twilight stage lamp |
| *Cut `02 → 03`* | **Transition: Whip Sweep** | Fast horizontal ink-rule sweep clears typography offscreen right while sliding the instrument deck in from left. | `whip` (`280ms`) | Full viewport bridge | Beat `13` → `01` transition | Clean vertical rule wipe | Double hairline divider expands across full container width |
| **`38% – 58%`** | **Ch `03/06`: The Playable Rhythm Stage *(Full-Screen Pinned Interactive)*** | Skin-adapted **Rhythm Bench** (`SpringStrings` + `BeatPad`). Hover/drag deflects strings with physics & triggers damped oscillation; pad clicks emit theme ripples & trigger Web Audio notes quantized cleanly if enabled. Idle mode gently pulses Beat `01` visually. | Spring physics (`stiffness 340, damping 28`) | `mid` interactive instrument canvas + `fg` hint strip | Driven directly by `BeatClock` (`16-beat` visualizer bar) | **Thumb Play Pad:** 2-row tactile drum/chord pads + swipeable horizontal string strip (`<= 48px` tap targets) | Expanding concentric rings + waveform amplitude bars + glow highlight show every note silently |
| *Cut `03 → 04`* | **Transition: Radial Iris Wipe** | Circle mask closes gently from instrument center orb and re-opens (`clipPathReveal(circle)`) framing featured stages. | `inkSpread` (`540ms`) | Shared focal seal | Beat `01` downbeat | Clean diagonal card enter | Central iris rim traces dotted woodblock seal |
| **`58% – 76%`** | **Ch `04/06`: Stages & Featured Events** | Asymmetric horizontal stage strip (desktop subtle X-drift on scroll scrub); cards lift slightly (`translateY(-4px)`) with cultural title + **plain-language category subtitle**, magnetic cursor morphs to `"OPEN"`. | `press` + spatial distance stagger | `mid` ticket cards + `fg` marigold price/date stamps | Staggered `60ms` along spatial cursor axis | Smooth horizontal `scroll-snap-x` swipe deck with dot indicators | Dotted ticket perforation teeth animate sequentially down card edge |
| *Cut `04 → 05`* | **Transition: Cloth / Selvedge Sweep** | Horizontal selvedge border motif draws left-to-right across screen pulling Gallery strip behind it. | `strokeDraw` + `whip` | Edge divider layer | Beat `05` accent | Vertical section margin reveal | Woven *chhapa* pattern glides cleanly across seam |
| **`76% – 90%`** | **Ch `05/06`: Archive & Schedule Pulse** | Dual collage photo strip (`<ImageWithText variant="floorFade" />`) counter-drifts smoothly while compact 3-row **Schedule Teaser (`Venue: TBA`)** ticks into frame with ink-spread badge tags. | `settle` + counter-scroll `drift` | `mid` photos + `fg` schedule list | Beat `09` entry lock | Stacked compact 2-photo peek + scannable 3-slot schedule teaser | Gentle monochrome-to-sepia paper warmth tone settle |
| *Cut `05 → 06`* | **Transition: Match-Cut + Beat Smash Cut** | Closing divider snaps cleanly on Beat `01` into high-contrast Patronage ink/paper frame (`1` clean state cut, zero strobe). | `whip` instant snap (`180ms`) | Full Section Boundary | Beat `01` (*Sam*) | Instant high-contrast card boundary | Bold horizontal rule locks framing CTA cleanly |
| **`90% – 100%`** | **Ch `06/06`: The Patronage Call (Closing)** | Proof counters (`15,000+ Footfall`, `45+ Colleges`, `₹5L+ Prize Pool`) tick up cleanly **ON `BeatClock` quarter-beats (`counterOnBeat`)**; decisive **`Become a Sponsor`** CTA arrives via crisp `stampLand` (never gated or hidden). Ink Footer anchors frame. | `counterOnBeat` + `stampLand` | `fg` Conversion Block | Final CTA stamp locks Beat `01` | Immediate readable Sponsor card (`0ms` delay) + full-width thumb CTA | Counters flash subtle tabular accent underline on each ticked step |

---

## PART C — MAIN PAGE SHORT FILMS *(Consistent System, Distinct Rooms)*

### 1. `/sponsors` — *The Patronage Prospectus* *(Persuasive, Un-Delayed, Credible)*
| Timing / Trigger | Shot | What Moves | Easing | Depth Layer | Beat Position | Mobile Variant | Sound-Off Equivalent |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **`t=0.0s` (Immediate)** | Opening Pitch + Proof Fold | Hero pitch headline + **`Become a Sponsor`** + Brochure download visible at **`t=0`** (no blocking curtain!). Left pitch locks sticky cleanly. | `press` (`320ms`) | `fg` Sticky Pitch + `mid` Paper Folio | Immediately aligned to current Beat phase | Direct stacked Sponsor Hero + instant CTA pill (`0ms` block) | Bold editorial rule anchors left persuasion rail |
| **Scroll Enter** | Audience Reach Counters | Projected reach digits (`15,000+`, `45+`, `30+`) tick upward in discrete quantized steps synced to `BeatClock` (`counterOnBeat`). | `counterOnBeat` (`settle`) | `mid` Ledger Grid | Advances strictly on quarter-beats (`01, 05, 09, 13`) | Fast `350ms` count settle on intersection | Tabular underline tick flashes subtly as count finishes |
| **Scroll + Hover** | Tier Pedestals (`Title → Associate`) | Five pedestal cards rise in stepped depth tiers (`elevation-1` to `elevation-4`); hovering Title tier lifts top edge slightly & stamps corner endorsement seal. | `stampLand` + `spring` | Tiered `elevation` depth stack | Staggered by step (`75ms`) | Horizontal `scroll-snap` pedestal deck (with full collapsible matrix below) | Tier border contrast intensifies cleanly on active focus |
| **Click CTA** | Conversion Stamp Moment | Clicking `"Become a Sponsor"` triggers tactile downward stamp compression before opening `SPONSOR_FORM_URL` cleanly in a new tab. | `press` (`120ms`) | `fg` Action Seal | Instant tactile response (no delay on navigation) | Native `active:scale-[0.97]` haptic press | Subtle shadow collapse + ink border pulse |

### 2. `/events` & `/events/[slug]` — *The Ticket Counter*
| Trigger | Shot | What Moves | Easing | Depth Layer | Beat Position | Mobile Variant | Sound-Off Equivalent |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Page Enter** | Folio Stub Stack | Ticket-stub event cards slide into grid via spatial distance stagger from top-left folio box (`subtitle + category badge` always legible). | `press` | `mid` Ticket Grid | Enters across Beats `01–04` | Single-column clean vertical stack | Perforated edge serrations trace in crisp vector ink |
| **Category Filter** | FLIP Filter Reflow | Filtering (`Dance / Music / Fashion / Literary / Gaming / Other`) smoothly morphs surviving stubs into new grid coordinates via GSAP Flip / shared-layout physics (zero jumpy pop). | `settle` (`340ms`) | `mid` Reordered Grid | Snaps to next 8th-beat | Horizontal sticky filter stub-chips | Filter pill ink slider glides cleanly |
| **Event Select** | Ticket Unfold to `[slug]` | Tapped stub tilts slightly on anticipation, tears clean along perforation notch, and expands into full rulebook broadsheet via shared-element geometry. | `whip` + `inkSpread` | Shared Card → Page Bridge | Fires on click / Beat snap (`<= 420ms`) | Crisp vertical broadsheet slide-up drawer/page transition | Serial stamp (`#01..#09`) settles cleanly onto `[slug]` header |

### 3. `/schedule` — *The Stage Almanac*
| Trigger | Shot | What Moves | Easing | Depth Layer | Beat Position | Mobile Variant | Sound-Off Equivalent |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Page Enter** | Day Tab Switch | Day tabs (`Day 01 / Day 02 / Main Courtyard`) wipe entries horizontally along hairline time rails. | `whip` (`280ms`) | `mid` Almanac Rail | Quarter-beat snap | Instant tab swap | Day indicator underline snaps cleanly |
| **Desktop Scroll** | Clock-Hand Almanac Rule | Sticky left monumental time marker & horizontal vermilion time-needle sweep down schedule slots with gentle **damped overshoot (`elasticStep`)** whenever crossing active/next/TBA slots. | `elasticStep` | `fg` Needle over `mid` Time Rows | Slot highlights flash cleanly ON Beat `05`/`09`/`13` ticks | **No dial & no pinning:** Clean, scannable vertical time cards + sticky Day/Venue filter bar | Active time badge illuminates in crisp accent tint |

### 4. `/gallery` — *The Clothesline Exhibition*
| Trigger | Shot | What Moves | Easing | Depth Layer | Beat Position | Mobile Variant | Sound-Off Equivalent |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Page Enter & Drag** | Clothesline Inertia Rail | Desktop two-row counter-moving rails drag freely with damped inertia & **scroll/drag velocity `skewX` (`<= ±3.5deg`)**. | `spring` + `velocityType` | 2 `mid` rails (`0.8x` & `-0.6x`) | Free continuous drag, snaps gently on release | Native `scroll-snap-x` edition strips (`2026`, `2025`, `2024`) | Hairline twine sways cleanly above top frame pins |
| **Hover / Focus** | Rack Focus Pull | Hovered photograph snaps razor-sharp (`1.04` micro-lift) while sibling frames softly recede contrast/focus. | `settle` | Selected `fg` vs `mid` peers | Spatial focus | Direct tap highlight | Woodcut corner brackets bracket hovered artwork |
| **Click Photo** | Thumbnail Match-Cut Lightbox | Selected gallery card zooms directly from exact bounding coordinates into paper-framed Lightbox (`←/→/Esc` & drag swipe supported). | `inkSpread` (`380ms`) | Shared Modal Overlay (`elev-4`) | Snap to Beat `01` on full open | Fullscreen swipe carousel Lightbox | Warm paper mat fades gently behind frame |

### 5. `/team` — *The Guild Masthead*
| Trigger | Shot | What Moves | Easing | Depth Layer | Beat Position | Mobile Variant | Sound-Off Equivalent |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Scroll Enter** | Two-Plate Risograph Registration | Member portraits enter with slightly offset vermilion + lampblack registration plates (`±6px`) that **snap cleanly into crisp alignment**, staggered by spatial distance from section anchor (all names & roles visible at `t=0`). | `stampLand` (lightweight) | 2-layer Print Plate (`offset` -> `0`) | Spatial stagger (`45ms` steps) | Horizontal swipeable cohort decks per team section | Plate edges align flush with crosshair ticks |
| **Hover / Tap** | Plate Offset Reveal | Hover shifts registration shadow `4px` delicately and unlocks social links smoothly without shifting typography geometry. | `settle` | `mid` Portrait Card | Instant response | Tap expands subtle social pill drawer cleanly inside card | Crisp border color swap |

### 6. `/contact` — *The Postcard Desk (Calm Contrast)*
| Trigger | Shot | What Moves | Easing | Depth Layer | Beat Position | Mobile Variant | Sound-Off Equivalent |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Page Enter** | Unhurried Paper Settle | Intentionally slower tempo (`1.3×` calm pace), wide margins, underline fields draw smoothly left-to-right (`strokeDraw`), custom cursor hides automatically over inputs. | `drift` (`780ms`) | `mid` Postcard Sheet | Gentle Beat `01` settle | Calm single-column dispatch flow + direct tap email/phone chips | Clean focus ink-line underlines |
| **Form Valid Submit** | `"DISPATCHED"` Postmark Stamp | Circular ink postmark SVG anticipates (`scale 1.35`, `rotate -18deg`), then thuds flush onto top-right postcard corner (`stampLand`) showing calm confirmation summary. | `stampLand` | `fg` Stamp Seal | Strikes squarely ON next Beat `01` / `05` | Centered compact stamped badge above confirmation message | Rotating postmark ink grain locks crisply |

### 7. `404` (`not-found.tsx`) — *Off-Register Misprint*
| Trigger | Shot | What Moves | Easing | Depth Layer | Beat Position | Mobile Variant | Sound-Off Equivalent |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Mount & Pointer** | Misregistered Print Plate Fix | Oversized `404` enters split into offset color plates; moving desktop pointer toward center pulls plates into crisp print registration, locking satisfyingly on Beat `01` with instant `"Back Home"` & `"View Sponsors"` stamps. | `elasticStep` | 2-plate Overlay | Locks cleanly ON `Sam` | Tap/auto-pulse snaps plates cleanly every 2 cycles | Crosshair registration target turns green/vermilion aligned |

---

## PART D — ROUTE TRANSITIONS (`app/template.tsx` + `TransitionLink.tsx`)

- **Direction-Aware Choreography:** Tracking navigation history depth distinguishes **Forward** (`/` → `/events` → `/events/[slug]`) from **Back** (`popstate` / back links): Forward wipes sweep left-to-right or upward paper peel (`<= 640ms` total); Back sweeps reverse smoothly cleanly preserving native Next.js scroll restoration.
- **Skin-Driven Mask Geometry:** *Tradition* uses a two-tone cotton/vermilion selvedge wipe; *Beyond* uses a sharp diagonal chamfer polygon; *Euphoria* uses a radial coral iris; *Retro* tears cleanly along a serrated perforation; *Symphony* draws horizontal musical stave curtains.
- **100% Interruptible & Fast:** Max transition lock capped strictly under **`700ms`** (`<= 380ms` on mobile); clicking another link mid-flight interrupts smoothly without white screens or stuck overlays.
