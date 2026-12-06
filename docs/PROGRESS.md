# UTOPIA 2027 — Rebuild Progress Log

## Phase 1: Art Direction & Motion Bible — Complete
- Audited 2K26 site (`utopia-rhythm-forge.vercel.app`) in `/docs/previous-site-audit.md`.
- Authored `/docs/art-direction-bible.md`, `/docs/design-direction.md`, and `/docs/assets-needed.md`.
- Approved Direction: **Direction B (Heritage Modern)** with `Fraunces` + `Figtree`, Cotton Paper + Lampblack Ink + Vermilion Accent + sparse Marigold Highlight, 8-room Page Personality Map, inclusive secular UI labels, and Phase 3 build order `Sponsors → Events → Schedule → Gallery → Team → Contact → 404`.

## Phase 2: Preloader + Hero ONLY — Complete (Pending Inspection)
- Replaced dark tech presets with 3 warm/light HSL cultural presets (`heritage-press` default, `folk-canvas`, `festival-bazaar`) + subtle risograph cotton-paper grain overlay in `app/globals.css`.
- Built 6 original secular inline SVG motifs (`TaalChakra`, `ChhapaBorder`, `ToranFrame`, `FestivalSeal`, `KundGrid`, `CourtyardPosterArt`) in `components/motifs/FestivalMotifs.tsx`.
- Built `Preloader` (`~1.6s` desktop / `~0.95s` mobile, skippable, `sessionStorage`-gated, `stroke-dashoffset` self-drawing `TaalChakra` + upward cotton-sheet peel) and `HomeHero` (`SplitType` masked lines, pointer parallax, upgraded Courtyard woodblock stage illustration, live Countdown, scroll-scrubbed Marigold marquee).
- Updated Navbar & Footer with solid Heritage Modern paper/ink contrast, persistent `"Sponsor ↗"` mobile top pill + scroll-activated bottom Sponsor bar, and drawer-internal `X` close header.
- Completed 2 live browser critique iterations at `1440×900` and `390×844` (documented in `/docs/wow-audit.md`; `100` Accessibility / Best Practices / SEO, `0` console errors, `LCP ~809–824 ms`).

## Phase 3: Remaining Rooms (Queued — Builds One Page at a Time on `"next"`)
1. [ ] **Sponsors (`/sponsors`)** — Split broadsheet prospectus, plain-language reach proof, stepped tier pedestals, comparison ledger, brochure, FAQ.
2. [ ] **Events (`/events` & `/events/[slug]`)** — Perforated festival ticket folio, cultural names with plain-language category subtitles, paper-ticket unfold detail page.
3. [ ] **Schedule (`/schedule`)** — Desktop dual-rail almanac with scroll needle; plain scannable list on mobile.
4. [ ] **Gallery (`/gallery`)** — Draggable exhibition clothesline rail + velocity skew + lightbox.
5. [ ] **Team (`/team`)** — Editorial masthead cohort ledger with two-plate risograph hover and mobile swipe decks.
6. [ ] **Contact (`/contact`)** — Calm postcard dispatch desk with illustrated `Venue: TBA` map and animated `"DISPATCHED"` postmark stamp.
7. [ ] **404 (`not-found.tsx`)** — Interactive misregistered risograph print recovery poster.
