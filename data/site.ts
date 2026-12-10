// FAKE DATA — Replace placeholder copy, dates, and URLs before launch.
import { ENV } from "@/lib/env";

export const SPONSOR_FORM_URL = ENV.sponsorFormUrl;

export interface NavItem {
  label: string;
  href: string;
}

export interface HighlightStat {
  id: string;
  value: number;
  suffix: string;
  prefix?: string;
  label: string;
  detail: string;
}

export interface SocialLink {
  label: string;
  href: string;
  handle: string;
}

export const SITE_CONFIG = {
  name: "UTOPIA 2027",
  shortMark: "U'27",
  edition: "2027 Edition",
  tagline: "A celebration of culture, art and expression",
  description:
    "Official website for UTOPIA 2027, an annual Indian college cultural, music, and dance festival. Tentative date: 29–30 January 2027.",
  url: ENV.siteUrl,
  tentativeDateISO: "2027-01-29T09:00:00+05:30",
  dateLabel: "29–30 January 2027",
  isDateTentative: true,
  venue: "Venue TBA — Main Courtyard & Open-Air Stage",
  contactEmail: "partnerships@utopiafest.edu.example",
  brochureUrl: "/docs/utopia-2027-sponsor-brochure.pdf",
  hero: {
    eyebrow: "Annual College Cultural, Music & Dance Festival",
    subheadline:
      "Dhol and brass in the afternoon courtyard, crew dance battles under warm floodlights, acoustic baithaks at dusk, and forty-five colleges gathering under one sky.",
  },
  about: {
    heading: "Hand-painted banners, packed steps, and live sound from noon past midnight.",
    body: "Each winter, UTOPIA turns the campus into an open-air celebration of movement, song, street theatre, and craft. The 2027 theme is still under wraps, and partners can claim early space on our stages and courtyards.",
  },
  stats: [
    { id: "footfall", value: 15000, suffix: "+", label: "Festival Footfall", detail: "Students, artists and alumni across two days (projected)" },
    { id: "colleges", value: 45, suffix: "+", label: "Visiting Colleges", detail: "Cultural contingents from across the city and state" },
    { id: "events", value: 30, suffix: "+", label: "Live Stages & Contests", detail: "Dance battles, acoustic sets, fashion and theatre" },
    { id: "prize", prefix: "₹", value: 5, suffix: "L+", label: "Awards & Honors", detail: "Cash prizes, studio time and trophies" },
  ] satisfies HighlightStat[],
  navItems: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Events", href: "/events" },
    { label: "Schedule", href: "/schedule" },
    { label: "Sponsors", href: "/sponsors" },
    { label: "Gallery", href: "/gallery" },
    { label: "Team", href: "/team" },
    { label: "Contact", href: "/contact" },
  ] satisfies NavItem[],
  socials: [
    { label: "Instagram", href: "https://instagram.com", handle: "@utopia.fest.official" },
    { label: "YouTube", href: "https://youtube.com", handle: "UTOPIA Live" },
    { label: "LinkedIn", href: "https://linkedin.com", handle: "UTOPIA Cultural Fest" },
  ] satisfies SocialLink[],
} as const;
