# UTOPIA 2027 — Checklist When Theme, Logo & Final Logistics Are Decided

Use this checklist when locking the winning 2027 theme, official competition logo, real festival dates, venue, lineup, and sponsorship deck.

---

## 1. Lock the Winning `ThemeSkin`
- [ ] Review all 5 shortlist themes in [theme-briefs.md](file:///c:/Users/nirno/Codes/utopia-2027/docs/theme-briefs.md) using the dev HUD (`NEXT_PUBLIC_ENABLE_THEME_SWITCHER=true` and `?skin=tradition-meets-tomorrow|beyond-the-ordinary|echoes-of-euphoria|retro-reimagined|a-symphony-of-dreams`).
- [ ] Change `NEXT_PUBLIC_THEME_PRESET` in `.env.local` + Vercel Project Settings (or `ACTIVE_SKIN_ID` in [data/site.ts](file:///c:/Users/nirno/Codes/utopia-2027/data/site.ts)) — this one-line change swaps palette, fonts, SVG motifs, hero artwork, motion rhythm, BeatClock BPM, and playable instrument skin.
- [ ] Tune copy tokens (`tagline`, `heroEyebrow`, `subheadline`, `marqueeLine`, `sectionIntros`) inside the chosen skin file (`/lib/skins/*.ts`) and fallback defaults in [data/site.ts](file:///c:/Users/nirno/Codes/utopia-2027/data/site.ts).

## 2. Swap In the Competition-Winning Logo (`< 30 Minutes`)
- [ ] Follow the exact checklist in [logo-integration.md](file:///c:/Users/nirno/Codes/utopia-2027/docs/logo-integration.md):
  - Collect color, monochrome ink, reversed light SVGs, 1:1 monogram mark, 512px PNG favicon, and hex/HSL spec sheet.
  - Drop assets into `/public/brand/`.
  - Flip `BRAND_ASSETS.isFinalLogo = true` inside [data/brand.ts](file:///c:/Users/nirno/Codes/utopia-2027/data/brand.ts).
  - Derive the finalized 60-30-10 HSL tokens from the winning logo mark and update `[data-skin]` / skin file palette + [app/icon.svg](file:///c:/Users/nirno/Codes/utopia-2027/app/icon.svg) + [app/opengraph-image.tsx](file:///c:/Users/nirno/Codes/utopia-2027/app/opengraph-image.tsx).
  - Check WCAG AA (`>= 4.5:1`) contrast across light/dark surfaces in `/dev/design-qa`.

## 3. Site Config, Tentative Date & Venue
- [ ] Update `NEXT_PUBLIC_SPONSOR_FORM_URL` in `.env.local` and Vercel Environment Variables with the live Google Form URL (and update fallback in [lib/env.ts](file:///c:/Users/nirno/Codes/utopia-2027/lib/env.ts)).
- [ ] Update `NEXT_PUBLIC_SITE_URL` to your production domain URL.
- [ ] Replace `tentativeDateISO`, `dateLabel`, `isDateTentative`, `venue`, `venueShort`, `isVenueTBA`, `themeStatus`, `about`, and real `stats` inside [data/site.ts](file:///c:/Users/nirno/Codes/utopia-2027/data/site.ts).

## 4. Replace Placeholder Data Files (`/data/`)
- [ ] [sponsors.ts](file:///c:/Users/nirno/Codes/utopia-2027/data/sponsors.ts): Real tier pricing, deliverables, confirmed 2027 sponsor logos, and FAQ answers.
- [ ] Replace placeholder PDF at `/public/docs/utopia-2027-sponsor-brochure.pdf` with the designed sponsorship pitch deck PDF.
- [ ] [events.ts](file:///c:/Users/nirno/Codes/utopia-2027/data/events.ts): Real event descriptions, rules, prize pools, venues, timings, and live registration URLs.
- [ ] [schedule.ts](file:///c:/Users/nirno/Codes/utopia-2027/data/schedule.ts): Confirmed Day 01 / Day 02 timings, stage names, and headliner reveal.
- [ ] [gallery.ts](file:///c:/Users/nirno/Codes/utopia-2027/data/gallery.ts): Replace placeholder SVGs with compressed real photography (`< 300KB` WebP/AVIF per image in `/public/images/real-photos/` or `/public/images/gallery/`).
- [ ] [team.ts](file:///c:/Users/nirno/Codes/utopia-2027/data/team.ts): Real committee names, roles, portrait photos, and approved social links.
- [ ] [contact.ts](file:///c:/Users/nirno/Codes/utopia-2027/data/contact.ts): Real coordinator emails/numbers and replace venue map placeholder with confirmed coordinates/embed.

## 5. Production Guardrails Before Launch
- [ ] Confirm `NEXT_PUBLIC_ENABLE_THEME_SWITCHER=false` in Vercel Production.
- [ ] Optionally enable `@vercel/analytics` & `@vercel/speed-insights` and set `NEXT_PUBLIC_ENABLE_ANALYTICS=true`.
- [ ] Verify `/dev/design-qa` and `?motion=debug` remain disabled/inactive in production.
