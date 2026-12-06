# UTOPIA 2027 — Checklist When Theme & Final Logistics Are Decided

Use this checklist when locking in the 2027 theme, real festival dates, venue, lineup, and real sponsorship deck.

---

## 1. Visual Theme & Brand Reskin
- [ ] Update or add a theme preset in [globals.css](file:///c:/Users/nirno/Codes/utopia-2027/app/globals.css) (`--bg-h`, `--bg-s`, `--accent-h`, `--accent-s`, `--accent-l` HSL tokens) and set `NEXT_PUBLIC_THEME_PRESET` in `.env.local` + Vercel Environment Variables.
- [ ] If adopting a culture-led display font for the 2027 theme, swap `Space_Grotesk` in [layout.tsx](file:///c:/Users/nirno/Codes/utopia-2027/app/layout.tsx) (keep strictly **2 font families max**, <= 3 weights each per `/docs/design-principles.md`).
- [ ] Check all text/accent pairs for WCAG AA (`>= 4.5:1`) contrast across the new preset.

## 2. Site Config, Tentative Date & Venue
- [ ] Update `NEXT_PUBLIC_SPONSOR_FORM_URL` in `.env.local` and Vercel Project Settings with the live Google Form URL (and update default fallback in [env.ts](file:///c:/Users/nirno/Codes/utopia-2027/lib/env.ts) if desired).
- [ ] Update `NEXT_PUBLIC_SITE_URL` to your production Vercel / custom domain URL.
- [ ] Replace `tentativeDateISO`, `dateLabel`, `isDateTentative`, `venue`, `venueShort`, `isVenueTBA`, `themeStatus`, `about`, and real `stats` inside [site.ts](file:///c:/Users/nirno/Codes/utopia-2027/data/site.ts).

## 3. Replace Placeholder Data Files (`/data/`)
- [ ] [sponsors.ts](file:///c:/Users/nirno/Codes/utopia-2027/data/sponsors.ts): Real tier pricing, deliverables, confirmed 2027 sponsor logos, and FAQ answers.
- [ ] Replace placeholder PDF at `/public/docs/utopia-2027-sponsor-brochure.pdf` with the designed sponsorship pitch deck PDF.
- [ ] [events.ts](file:///c:/Users/nirno/Codes/utopia-2027/data/events.ts): Real event descriptions, rules, prize pools, venues, timings, and live registration form URLs.
- [ ] [schedule.ts](file:///c:/Users/nirno/Codes/utopia-2027/data/schedule.ts): Confirmed Day 01 / Day 02 timings, stage names, and headliner reveal.
- [ ] [gallery.ts](file:///c:/Users/nirno/Codes/utopia-2027/data/gallery.ts): Replace placeholder SVGs with compressed real festival photography (`< 300KB` WebP/AVIF per image in `/public/images/gallery/`).
- [ ] [team.ts](file:///c:/Users/nirno/Codes/utopia-2027/data/team.ts): Real committee names, roles, portrait photos, and approved social links.
- [ ] [contact.ts](file:///c:/Users/nirno/Codes/utopia-2027/data/contact.ts): Real coordinator emails/numbers and replace campus map placeholder with final venue coordinates/embed.

## 4. Optional Post-Launch Upgrades
- [ ] Connect Contact form to a Next.js Route Handler + Resend/Formspree if backend email delivery is needed.
- [ ] Enable `@vercel/analytics` & `@vercel/speed-insights` in [layout.tsx](file:///c:/Users/nirno/Codes/utopia-2027/app/layout.tsx) and set `NEXT_PUBLIC_ENABLE_ANALYTICS=true` on Vercel.
