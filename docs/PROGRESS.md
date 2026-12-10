# UTOPIA 2027 — Build Progress Log

## Phase 1: Art Direction, Motion Treatment & Shortlist Architecture — Complete
- Audited 2K26 baseline (`utopia-rhythm-forge.vercel.app`) in `/docs/previous-site-audit.md` and documented reference craft rules in `/docs/references.md` and `/docs/design-principles.md`.
- Authored `/docs/art-direction-bible.md`, `/docs/theme-briefs.md` (5 shortlist themes ranked for campus & sponsor fit), `/docs/logo-integration.md` (competition handoff spec), `/docs/motion-treatment.md`, and `/docs/motion-storyboard.md`.

## Phase 2: 5-Skin Engine + `lib/motion` + `?motion=debug` + `<Logo />` + Entry Gate & Home (`01/06–06/06`) — Complete
- Built typed `ThemeSkin` architecture (`/lib/skins/*`) with `Tradition Meets Tomorrow` default + *Tomorrow* kinetic layer, plus *Beyond The Ordinary*, *Echoes of Euphoria*, *Retro Reimagined*, and *A Symphony of Dreams*.
- Unified `<Logo />` placeholder wordmark wired through `/data/brand.ts` across Navbar, Preloader, Hero, Footer, and dynamic OpenGraph routes.
- Built `/lib/motion/` (`BeatClock` 16-beat pulse degrading gracefully on mute/reduced-motion/hidden tabs/low-end, opt-in synthesized Web Audio, 12 GPU primitives, and `?motion=debug` HUD).
- Built full 6-chapter Home film (`01 Invitation` Hero, `02` Pinned Desktop Courtyard Day-to-Night + Dolly-Zoom & Mobile snap cards, `03` Theme-Proof Interactive `<RhythmBench />` playable, `04` Featured Tickets, `05` Archive & Schedule TBA Glimpse, `06` BeatClock Patronage Call + `ChapterRail`).

## Phase 3: All Main Pages Refactored & Verified — Complete
1. **Sponsors (`/sponsors`)** — *Patronage Prospectus*: immediate `t=0` CTA + PDF brochure, `counterOnBeat` metrics, stepped pedestals, comparison ledger, warm SVG partner marks, and FAQ accordion.
2. **Events (`/events` & `/events/[slug]`)** — *Ticket Counter*: culturally named events (*Nritya Sangram*, *Alaap & Distortion*, *Vastra-Katha*, *Mudra Cypher*, *Baithak Unplugged*, *Tarkash*, *Chakravyuh*, *Chalachitra*, *Raat-Mehfil TBA*) with plain-language subtitles, layout-reflow category filtering, search, and detailed rulebook broadsheets.
3. **Schedule (`/schedule`)** — *Stage Almanac*: Desktop sticky clock-hand scroll dial (`elasticStep`), plain scannable list on mobile, day tabs, and category/stage filters.
4. **Gallery (`/gallery`)** — *Clothesline Exhibition*: Pointer-draggable rail with velocity skew + rack-focus hover, year/category filters, and keyboard-accessible `<Modal>` Lightbox.
5. **Team (`/team`)** — *Guild Masthead*: Two-plate risograph cards, always-visible names/roles, and mobile swipeable cohort decks.
6. **Contact (`/contact`)** — *Postcard Desk*: Calm underline fields, validated inquiry form with animated `"DISPATCHED"` stamp confirmation, coordinator cards, and illustrated `Venue: TBA` map placeholder.
7. **404 (`not-found.tsx`)** — *Off-Register Misprint*: Interactive off-register print plates snapping into alignment on Beat `01` / hover / tap alongside direct recovery CTAs.
8. **Placeholder Artwork Upgrade:** Regenerated all 33 SVG event/gallery/team/sponsor illustrations in warm Heritage Modern woodblock palette (zero dark obsidian/grey leftover gradients).
