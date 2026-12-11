import { ENV } from "@/lib/env";
import type { ThemeSkinId } from "@/lib/skins/contract";

// One-line skin selector (overrideable via NEXT_PUBLIC_THEME_PRESET in env)
export const ACTIVE_SKIN_ID: ThemeSkinId = ENV.themePreset;

// Single source of truth for all "Become a Sponsor" CTAs across the site
export const SPONSOR_FORM_URL = ENV.sponsorFormUrl;

export const MCKVIE_MAPS_URL =
  "https://www.google.com/maps/place/MCKV+Institute+of+Engineering/@22.619495,88.3456607,17z/data=!4m14!1m7!3m6!1s0x39f89d65da7b3775:0x30915f7e98f1b0d5!2sMCKV+Institute+of+Engineering!8m2!3d22.619495!4d88.3482356!16s%2Fm%2F03y9bjs!3m5!1s0x39f89d65da7b3775:0x30915f7e98f1b0d5!8m2!3d22.619495!4d88.3482356!16s%2Fm%2F03y9bjs?entry=ttu&g_ep=EgoyMDI2MTIwOC4wIKXMDSoASAFQAw%3D%3D";

export interface NavItem {
  label: string;
  href: string;
}

export interface HighlightStat {
  id: string;
  displayValue: string;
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
    "Official website for UTOPIA 2027 — the annual college cultural, music, and dance festival of MCKV Institute of Engineering, Liluah, Howrah, on 29 & 30 January 2027 featuring two nights of headline live artists.",
  url: ENV.siteUrl,
  tentativeDateISO: "2027-01-29T09:00:00+05:30",
  dateLabel: "29 – 30 January 2027",
  shortDateLabel: "29–30 Jan 2027",
  isDateTentative: false,
  venue: "MCKV Institute of Engineering Campus — 243, G. T. Road (North), Liluah, Howrah, West Bengal – 711204",
  venueAddress: "243, G. T. Road (North), Liluah, Howrah, West Bengal – 711204",
  venueShort: "MCKVIE Campus, Liluah",
  mapsUrl: MCKVIE_MAPS_URL,
  isVenueTBA: false,
  themeStatus: "Tradition Meets Tomorrow · 2027 Edition",
  brochureUrl: "/docs/utopia-2027-sponsor-brochure.pdf",
  contactEmail: "utopiaculturalfestmckvie@gmail.com",
  hostInstitute: "MCKV Institute of Engineering",
  footerDescription:
    "UTOPIA 2027 is the annual cultural fest of MCKV Institute of Engineering, celebrating the fusion of technology, creativity, and the vibrant spirit of Indian culture through competitions, celebrity headliner nights, performances, and collaborative experiences.",
  hero: {
    eyebrow: "Annual College Cultural, Music & Dance Festival",
    headlineLines: ["UTOPIA", "2027"],
    subheadline:
      "Two electric winter days at MCKVIE Liluah — afternoon courtyard dhol and dance battles, golden-hour acoustic baithaks, and two nights of celebrity headline artists on the Main Amphitheatre stage.",
    marqueeLine:
      "29 & 30 JANUARY 2027 • MCKVIE CAMPUS, LILUAH, HOWRAH • TWO HEADLINE ARTISTS • DANCE • MUSIC • FASHION • THEATRE • ART",
    primaryCta: "Become a Sponsor",
    secondaryCta: "Explore Sponsors",
    tertiaryCta: "View Events",
    posterCaption: "UTOPIA 2027 · MCKVIE Campus, Liluah, Howrah",
  },
  about: {
    eyebrow: "What UTOPIA Feels Like",
    heading: "Hand-painted banners, packed steps, and live sound from noon past midnight.",
    body: "Every January, UTOPIA transforms the MCKV Institute of Engineering campus in Liluah into an open-air celebration of movement, song, street theatre, and craft—culminating in two headline concerts featuring acclaimed national artists across both festival nights.",
  },
  headliners: [
    {
      night: "Night 01 · 29 Jan 2027",
      artist: "Aarav Sen & The Indie Collective",
      genre: "Playback & Folk-Fusion Live",
      stage: "Main Amphitheatre, MCKVIE Campus",
      time: "08:30 PM",
      image: "/images/art/music-alaap.jpg",
    },
    {
      night: "Night 02 · 30 Jan 2027",
      artist: "Zoya Kapoor Live",
      genre: "Pop, Sufi & Electronic Arena Set",
      stage: "Main Amphitheatre, MCKVIE Campus",
      time: "08:30 PM",
      image: "/images/art/sponsor-stage.jpg",
    },
  ],
  stats: [
    {
      id: "dates",
      displayValue: "29–30 Jan",
      label: "Festival Dates",
      detail: "Two full winter days of culture, music & dance in 2027",
    },
    {
      id: "headliners",
      displayValue: "2 Artists",
      label: "Headline Pro-Shows",
      detail: "Two celebrity live concerts across both festival nights",
    },
    {
      id: "campus",
      displayValue: "MCKVIE",
      label: "Liluah Campus",
      detail: "243, G. T. Road (North), Liluah, Howrah – 711204",
    },
    {
      id: "stages",
      displayValue: "Day & Night",
      label: "Cultural Stages",
      detail: "Music, dance, fashion, theatre & off-stage contests",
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
      href: "https://www.instagram.com/utopia.mckvie?igsh=MTExNWdhdWY3ZzExMg==",
      handle: "instagram.com/utopia.mckvie",
    },
    {
      label: "WhatsApp",
      href: "https://whatsapp.com/channel/0029Vb1611T8fewpIkWGQs0Z",
      handle: "whatsapp.com/channel/utopia",
    },
    {
      label: "Email",
      href: "mailto:utopiaculturalfestmckvie@gmail.com",
      handle: "utopiaculturalfestmckvie@gmail.com",
    },
  ] satisfies SocialLink[],
} as const;
