// FAKE DATA — Replace placeholder copy, metrics, dates, and URLs before launch.
import { ENV } from "@/lib/env";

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
  edition: "2027 Edition",
  tagline: "Where Youth Culture, Sound & Stage Collide.",
  description:
    "Official website for UTOPIA 2027 — flagship annual college cultural, music, and dance festival. Partner with us to reach thousands of students and creators.",
  url: ENV.siteUrl,
  // Tentative date — update ISO + display string together when finalized
  tentativeDateISO: "2027-01-20T09:00:00+05:30",
  dateLabel: "20 January 2027",
  isDateTentative: true,
  venue: "Venue TBA — Main Campus & Open-Air Amphitheatre",
  venueShort: "TBA",
  isVenueTBA: true,
  themeStatus: "2027 Theme Announcing Soon",
  brochureUrl: "/docs/utopia-2027-sponsor-brochure.pdf",
  contactEmail: "partnerships@utopiafest.edu.example",
  hostInstitute: "MCKV Institute of Engineering (Placeholder Campus)",
  hero: {
    eyebrow: "Annual Cultural, Music & Dance Festival",
    headlineLines: ["UTOPIA", "2027"],
    subheadline:
      "Two high-voltage days of flagship dance battles, live headliners, fashion showcases, and youth culture — built for brands that want unmissable campus presence.",
    primaryCta: "Become a Sponsor",
    secondaryCta: "Explore Sponsorships",
    tertiaryCta: "View Events",
  },
  about: {
    eyebrow: "The Opportunity",
    heading: "A flagship campus stage engineered for high-recall youth engagement.",
    body: "UTOPIA brings together performers, creators, and competitive college contingents across music, dance, fashion, gaming, and literary arts. With the 2027 theme currently under wraps, brand partnerships open early for Title, Platinum, and activation sponsors.",
  },
  stats: [
    {
      id: "footfall",
      prefix: "",
      value: 15000,
      suffix: "+",
      label: "Expected Footfall",
      detail: "Two-day campus & external student attendance (projected)",
    },
    {
      id: "colleges",
      prefix: "",
      value: 45,
      suffix: "+",
      label: "Participating Colleges",
      detail: "Inter-college contingents across the region",
    },
    {
      id: "events",
      prefix: "",
      value: 30,
      suffix: "+",
      label: "Curated Events",
      detail: "Flagship pro-shows, battles & workshops",
    },
    {
      id: "prize",
      prefix: "₹",
      value: 5,
      suffix: "L+",
      label: "Prize Pool",
      detail: "Cash awards, trophies & partner hampers",
    },
  ] satisfies HighlightStat[],
  navItems: [
    { label: "Home", href: "/" },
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
