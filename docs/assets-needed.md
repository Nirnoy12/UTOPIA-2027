# UTOPIA 2027 — Real Assets & Photography Supply Checklist

Place real festival assets under `/public/images/real-photos/` (keeping each compressed image under `350 KB` in `.webp` or `.avif`, and any ambient video clip under `1 MB`). Until supplied, custom illustrated print-style SVGs fill every slot cleanly.

---

## 1. Required Photography & Media (`/public/images/real-photos/`)

| Slot / Usage | Recommended Filename | Ideal Dimensions / Aspect | Format & Target Size | Where It Appears |
| :--- | :--- | :--- | :--- | :--- |
| **Hero Poster / Stage Backdrop** | `hero-stage.webp` | `1920 × 1200` (16:10 landscape) | WebP / AVIF (`< 280 KB`) | Home (`/`) Hero layer behind split-type & Toran frame |
| **Story Beat 1 (Courtyard)** | `story-courtyard.webp` | `1200 × 1500` (4:5 portrait) | WebP (`< 180 KB`) | Home (`/`) Story section beat 1 |
| **Story Beat 2 (Stage Dusk)** | `story-stage-dusk.webp` | `1200 × 1500` (4:5 portrait) | WebP (`< 180 KB`) | Home (`/`) Story section beat 2 |
| **Story Beat 3 (Encore Night)** | `story-encore.webp` | `1200 × 1500` (4:5 portrait) | WebP (`< 180 KB`) | Home (`/`) Story section beat 3 |
| **Event Cards (8–9 competitions)** | `event-<slug>.webp` | `1200 × 800` (3:2 landscape) | WebP (`< 160 KB` each) | `/events`, `/events/[slug]`, Home featured highlights |
| **Gallery Archive (12–20 photos)** | `gallery-2026-01.webp` … | Mixed (`4:5`, `3:2`, `1:1`) | WebP (`< 180 KB` each) | `/gallery` exhibition rail & Home gallery strip |
| **Team Portraits** | `team-<member>.webp` | `800 × 960` (5:6 portrait, centered face) | WebP (`< 90 KB` each) | `/team` cohort cards (faces cleanly cropped top-third) |

---

## 2. Official Brand & Sponsorship Assets

| Asset | Path | Specs | Where It Appears |
| :--- | :--- | :--- | :--- |
| **Official 2027 Fest Wordmark / Emblem** *(once theme locks)* | `/public/images/real-photos/utopia-2027-logo.svg` | Crisp single/two-color vector SVG (`viewBox` tight) | Navbar, Preloader stamp, Footer, OG cards |
| **Past Sponsor Brand Logos** *(transparent SVG/PNG, no white stickers)* | `/public/images/sponsors/<brand>.svg` | Monochrome or clean SVG (`280 × 80`) | Home sponsor strip & `/sponsors` Past Partners |
| **Official Sponsorship Brochure PDF** | `/public/docs/utopia-2027-sponsor-brochure.pdf` | Compressed PDF (`< 2 MB`) | `/sponsors` `"Download Brochure"` button |
| **Optional Pro-Show Teaser Loop** | `/public/media/proshow-loop.mp4` | `720p`, muted, `6–8s` (`< 950 KB`, lazy-loaded) | Optional desktop Home backdrop (never blocks LCP) |
