import { ENV } from "@/lib/env";
export const SPONSORS_PATH = "/sponsors";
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
  name: "UTOPIA 2K27",
  shortMark: "U'27",
  edition: "2K27 Edition",
  tagline: "Annual Cultural Festival of MCKV Institute of Engineering",
  description:
    "Official website for UTOPIA 2K27 — the annual cultural festival of MCKV Institute of Engineering, Liluah, Howrah, West Bengal on 29 & 30 January 2027, celebrating music, dance, art, fashion, creativity, and student talent.",
  url: ENV.siteUrl,
  tentativeDateISO: "2027-01-29T13:00:00+05:30",
  dateLabel: "29 – 30 January 2027",
  shortDateLabel: "29–30 Jan 2027",
  isDateTentative: false,
  venue: "MCKV Institute of Engineering — 243, G. T. Road (North), Liluah, Howrah, West Bengal – 711204",
  venueAddress: "243, G. T. Road (North), Liluah, Howrah, West Bengal – 711204",
  venueShort: "MCKVIE, Liluah, Howrah",
  mapsUrl: MCKVIE_MAPS_URL,
  collegeWebsiteUrl: "https://www.mckvie.edu.in/",
  isVenueTBA: false,
  themeStatus: "MCKV Institute of Engineering · UTOPIA 2K27",
  brochureUrl: "/docs/utopia-2027-sponsor-brochure.pdf",
  contactEmail: "utopiaculturalfestmckvie@gmail.com",
  hostInstitute: "MCKV Institute of Engineering",
  footerDescription:
    "UTOPIA 2K27 is the annual cultural festival of MCKV Institute of Engineering, Liluah, Howrah, West Bengal, celebrating music, dance, art, fashion, creativity, and student talent.",
  hero: {
    eyebrow: "Annual Cultural Festival · MCKV Institute of Engineering",
    headlineLines: ["UTOPIA", "2K27"],
    subheadline:
      "UTOPIA 2K27 is the annual cultural festival of MCKV Institute of Engineering, celebrating music, dance, art, fashion, creativity, and student talent.",
    marqueeLine:
      "29 & 30 JANUARY 2027 • MCKV INSTITUTE OF ENGINEERING, LILUAH, HOWRAH • MUSIC • DANCE • ART • FASHION • CREATIVITY • STUDENT TALENT",
    primaryCta: "Become a Sponsor",
    secondaryCta: "Explore Sponsors",
    tertiaryCta: "View Events",
    posterCaption: "UTOPIA 2K27 · MCKV Institute of Engineering, Liluah, Howrah",
  },
  about: {
    eyebrow: "About UTOPIA 2K27",
    heading: "Celebrating music, dance, art, fashion, creativity, and student talent.",
    body: "UTOPIA 2K27 is the annual cultural festival of MCKV Institute of Engineering, Liluah, Howrah, West Bengal — bringing together seven on-stage and off-stage competitions alongside three major live performances.",
  },
  headliners: [
    {
      night: "Day 01 · 29 Jan 2027",
      artist: "BAND PERFORMANCE",
      genre: "One Musical Band · Identity Undisclosed (Announcing Soon)",
      stage: "Main Stage · MCKVIE Campus",
      time: "Announcing Soon",
      image: "/images/art/hero-courtyard.jpg",
    },
    {
      night: "Day 02 · 30 Jan 2027 · Singer",
      artist: "ARTIST PERFORMANCE",
      genre: "One Guest Artist · Identity Undisclosed (Announcing Soon)",
      stage: "Main Stage · MCKVIE Campus",
      time: "Announcing Soon",
      image: "/images/art/music-alaap.jpg",
    },
    {
      night: "Day 02 · 30 Jan 2027 · DJ",
      artist: "DJ PERFORMANCE",
      genre: "One DJ · Identity Undisclosed (Announcing Soon)",
      stage: "Main Stage · MCKVIE Campus",
      time: "Announcing Soon",
      image: "/images/art/sponsor-stage.jpg",
    },
  ],
  stats: [
    {
      id: "dates",
      displayValue: "29–30 Jan",
      label: "29 & 30 January 2027",
      detail: "MCKV Institute of Engineering, Liluah, Howrah, West Bengal",
    },
    {
      id: "live",
      displayValue: "3 Live Acts",
      label: "Live Performances",
      detail: "Guest Artist, Musical Band & DJ — identities announcing soon",
    },
    {
      id: "onstage",
      displayValue: "4 On-Stage",
      label: "On-Stage Events",
      detail: "Octet, Flight of Feet, L'Allure & Band Performance",
    },
    {
      id: "offstage",
      displayValue: "3 Off-Stage",
      label: "Off-Stage Events",
      detail: "Raw and Relish, Fandom Forge & Scrap Culture",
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
