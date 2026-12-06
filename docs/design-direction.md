# UTOPIA 2027 — Design Direction & Swappable Presets

Documents the visual identity pairing across all three light/warm festival presets. All presets derive colors via HSL variables in `app/globals.css` so the team can preview via the dev switcher (`NEXT_PUBLIC_ENABLE_THEME_SWITCHER=true`) or swap presets in one line when the 2027 theme locks.

---

## 1. Typography Pairing (Max 2 Families, <= 3 Weights Each)

| Role | Font Family | Weights | Tracking & Leading | License |
| :--- | :--- | :--- | :--- | :--- |
| **Display & Headings (`--font-display`)** | `Fraunces` (Google Fonts) | `600`, `700`, `800` | `-0.04em` on hero (`0.88` leading); `-0.025em` on section titles (`1.04` leading) | SIL Open Font License |
| **Body, UI & Tabular Metadata (`--font-sans`)** | `Figtree` (Google Fonts) | `400`, `500`, `600` | `0em` on prose (`1.65` leading, `60–75ch` measure); `+0.18em` on uppercase overlines (`11px`) | SIL Open Font License |

*Why this pairing:* `Fraunces` carries expressive woodblock-inspired organic weight and joyful curved terminals that command an editorial poster at `14vw`, while `Figtree` keeps dense rules, timetables, and sponsorship matrices effortless to read on mid-range phones.

---

## 2. Three Cultural Presets (All Warm/Light Default — Zero Near-Black Pages)

| Preset ID | Direction | Dominant Canvas (60%) | Ink & Surface (30%) | Accent Ink (10%) | Vibe |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`heritage-press` (Default)** | **B: Heritage Modern** (*Chhapa / Woodblock Broadsheet*) | Cotton Paper `#F6EFE2` (`hsl(38, 42%, 94%)`) | Lampblack Ink `#1D1916` (`hsl(20, 18%, 10%)`), Rag Card `#EFE6D5` | Sindoor Vermilion `#C63522` (`hsl(8, 76%, 44%)`) | Crisp hand-printed poster press; bold, timeless, editorial. |
| **`folk-canvas`** | **A: Folk Canvas** (*Kagaz & Clay*) | Sun-Baked Khadi `#F7F1E6` (`hsl(42, 48%, 95%)`) | Raw Indigo Ink `#17223B` (`hsl(222, 45%, 16%)`), Woven Linen `#EDE4D3` | Fired Terracotta `#C24D27` (`hsl(16, 66%, 45%)`) | Handloom textile & pottery warmth; grounded indigo-on-cream contrast. |
| **`festival-bazaar`** | **C: Festival Bazaar** (*Mela & Marigold*) | Chalk Ivory `#FAF6E8` (`hsl(48, 55%, 95%)`) | Deep Plum Charcoal `#221B2B` (`hsl(268, 22%, 14%)`), Pale Ochre `#F1E9D2` | Deep Peacock Teal `#116A7B` (`hsl(190, 76%, 27%)`) / Marigold Highlight `#D9820B` | Vibrant daytime mela pavilion; celebratory yet WCAG AA legible. |

---

## 3. Six Original Inline SVG Motifs (`components/motifs/`)

1. **`TaalChakra`:** 16-beat concentric acoustic rhythm ring; self-draws via `stroke-dashoffset` in the Hero & animates subtly on scroll.
2. **`ChhapaBorder`:** Repeating block-print geometric diamond/triangle selvedge divider separating broadsheet sections.
3. **`ToranFrame`:** Architectural scalloped pandal arch framing hero and stage photography cleanly.
4. **`UtsavStamp`:** Hand-cut circular celebratory wax/ink seal marking `"20 Jan 2027 • Tentative"` and form confirmations.
5. **`KundGrid`:** Subtle stepwell/warp-and-weft architectural hairlines behind asymmetric Swiss poster layouts.
6. **`FestivalIcons`:** Cohesive `1.5px` ink-stroke vector icon set for Dance, Music, Fashion, Literary, Gaming, Film, and Ticket Stubs.
