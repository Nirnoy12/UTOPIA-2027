// FAKE DATA — Replace placeholder copy, dates, and URLs before launch.
import { ENV } from "@/lib/env";
import type { ThemeSkinId } from "@/lib/skins/contract";

// One-line skin selector (overrideable via NEXT_PUBLIC_THEME_PRESET in env)
export const ACTIVE_SKIN_ID: ThemeSkinId = ENV.themePreset;

// Single source of truth for all "Become a Sponsor" CTAs across the site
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
  activeSkinId: ACTIVE_SKIN_ID,
  edition: "2027 Edition",
  tagline: "A celebration of culture, art and expression",
  description:
    "Official website for UTOPIA 2027 — an annual Indian college cultural, music, and dance festival. Tentative date: 29–30 January 2027.",
  url: ENV.siteUrl,
  tentativeDateISO: "2027-01-29T09:00:00+05:30",
  dateLabel: "29–30 January 2027",
  isDateTentative: true,
  venue: "Venue TBA — Main Courtyard & Open-Air Stage",
  venueShort: "TBA",
  isVenueTBA: true,
  themeStatus: "2027 Theme Announcing Soon",
  brochureUrl: "/docs/utopia-2027-sponsor-brochure.pdf",
  contactEmail: "partnerships@utopiafest.edu.example",
  hostInstitute: "MCKV Institute of Engineering (Placeholder Campus)",
  hero: {
    eyebrow: "Annual College Cultural, Music & Dance Festival",
    headlineLines: ["UTOPIA", "2027"],
    subheadline:
      "Dhol and brass in the afternoon courtyard, crew dance battles under warm floodlights, acoustic baithaks at dusk, and forty-five colleges gathering under one sky.",
    marqueeLine:
      "29–30 JANUARY 2027 (TENTATIVE) • VENUE TBA • DANCE • MUSIC • FASHION • THEATRE • LITERATURE • ART",
    primaryCta: "Become a Sponsor",
    secondaryCta: "Explore Sponsors",
    tertiaryCta: "View Events",
    posterCaption: "UTOPIA 2027 Print Broadsheet • Courtyard & Main Stage",
  },
  about: {
    eyebrow: "What UTOPIA Feels Like",
    heading: "Hand-painted banners, packed steps, and live sound from noon past midnight.",
    body: "Each winter, UTOPIA turns the campus into an open-air celebration of movement, song, street theatre, and craft. While the 2027 festival theme is still under wraps, brands and partners can claim early space on our stages and courtyards.",
  },
  stats: [
    {
      id: "footfall",
      prefix: "",
      value: 15000,
      suffix: "+",
      label: "Festival Footfall",
      detail: "Students, artists & alumni across two days (projected)",
    },
    {
      id: "colleges",
      prefix: "",
      value: 45,
      suffix: "+",
      label: "Visiting Colleges",
      detail: "Cultural contingents from across the city and state",
    },
    {
      id: "events",
      prefix: "",
      value: 30,
      suffix: "+",
      label: "Live Stages & Contests",
      detail: "Dance battles, acoustic sets, fashion & theatre",
    },
    {
      id: "prize",
      prefix: "₹",
      value: 5,
      suffix: "L+",
      label: "Awards & Honors",
      detail: "Cash prizes, studio time & trophies",
    },
  ] satisfies HighlightStat[],
  navItems: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Sponsors", href: "/sponsors" },
    { label: "Events", href: "/events" },
    { label: "Schedule", href: "/schedule" },
    { label: "Gallery", href: "/gallery" },
    { label: "Team", href: "/team" },
    { label: "Contact", href: "/contact" },
  ] satisfies NavItem[],
  socials: [
    {
      label: "Instagram",
      href: "https://instagram.com",
      handle: "@utopia.fest.official",
    },
    {
      label: "YouTube",
      href: "https://youtube.com",
      handle: "UTOPIA Live",
    },
    {
      label: "LinkedIn",
      href: "https://linkedin.com",
      handle: "UTOPIA Cultural Fest",
    },
  ] satisfies SocialLink[],
} as const;
