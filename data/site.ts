import { ENV } from "@/lib/utils";
import type { EventCategory } from "./events";

// ============================================================================
// 1. SITE & NAVIGATION CONFIG
// ============================================================================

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
  tagline: "Annual Cultural Program of MCKV Institute of Engineering",
  description:
    "Official website for UTOPIA 2K27 — the annual cultural program of MCKV Institute of Engineering, Liluah, Howrah, West Bengal on 29 & 30 January 2027, celebrating music, dance, art, fashion, creativity, and student talent.",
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
  themeStatus: "Theme: Echoes of Euphoria · MCKV Institute of Engineering",
  brochureUrl: "/docs/utopia-2027-sponsor-brochure.pdf",
  contactEmail: "utopiaculturalfestmckvie@gmail.com",
  hostInstitute: "MCKV Institute of Engineering",
  footerDescription:
    "UTOPIA 2K27 is the annual cultural program of MCKV Institute of Engineering, Liluah, Howrah, West Bengal, celebrating music, dance, art, fashion, creativity, and student talent.",
  hero: {
    eyebrow: "Annual Cultural Program · MCKV Institute of Engineering",
    headlineLines: ["UTOPIA", "2K27"],
    subheadline:
      "UTOPIA 2K27 is the annual cultural program of MCKV Institute of Engineering, celebrating music, dance, art, fashion, creativity, and student talent.",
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
    body: "UTOPIA 2K27 is the annual cultural program of MCKV Institute of Engineering, Liluah, Howrah, West Bengal — bringing together seven on-stage and off-stage competitions alongside three major live performances.",
  },
  headliners: [
    {
      night: "Day 01 · 29 Jan 2027",
      artist: "BAND PERFORMANCE",
      genre: "One Musical Band · Identity Undisclosed (Announcing Soon)",
      stage: "Main Stage · MCKVIE Campus",
      time: "Announcing Soon",
      image: "/gallery/1.svg",
    },
    {
      night: "Day 02 · 30 Jan 2027 · Singer",
      artist: "ARTIST PERFORMANCE",
      genre: "One Guest Artist · Identity Undisclosed (Announcing Soon)",
      stage: "Main Stage · MCKVIE Campus",
      time: "Announcing Soon",
      image: "/gallery/11.svg",
    },
    {
      night: "Day 02 · 30 Jan 2027 · DJ",
      artist: "DJ PERFORMANCE",
      genre: "One DJ · Identity Undisclosed (Announcing Soon)",
      stage: "Main Stage · MCKVIE Campus",
      time: "Announcing Soon",
      image: "/gallery/8.svg",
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

// ============================================================================
// 2. BRAND ASSETS
// ============================================================================

export interface BrandAssetsConfig {
  isFinalLogo: boolean;
  wordmarkPrimary: string;
  wordmarkYear: string;
  monogramText: string;
  placeholderAriaLabel: string;
  placeholderNotice: string;
  assets: {
    logoColorSvg: string;
    logoMonoInkSvg: string;
    logoMonoLightSvg: string;
    markColorSvg: string;
    markMonoSvg: string;
    favicon512Png: string;
    ogBadgeSvg: string;
    officialLogoJpg: string;
  };
  clearSpaceRatio: number;
  minWidthPx: {
    lockup: number;
    monogram: number;
  };
}

export const BRAND_ASSETS: BrandAssetsConfig = {
  isFinalLogo: true,
  wordmarkPrimary: "UTOPIA",
  wordmarkYear: "2K27",
  monogramText: "U2K27",
  placeholderAriaLabel: "UTOPIA 2K27 — MCKV Institute of Engineering Official Logo",
  placeholderNotice: "Theme: Echoes of Euphoria · 29–30 January 2027",
  assets: {
    logoColorSvg: "/brand/utopia-logo.webp",
    logoMonoInkSvg: "/brand/utopia-logo.webp",
    logoMonoLightSvg: "/brand/utopia-logo.webp",
    markColorSvg: "/brand/utopia-logo.webp",
    markMonoSvg: "/brand/utopia-logo.webp",
    favicon512Png: "/brand/favicon.png",
    ogBadgeSvg: "/brand/utopia-logo.webp",
    officialLogoJpg: "/brand/utopia-logo.webp",
  },
  clearSpaceRatio: 0.5,
  minWidthPx: {
    lockup: 112,
    monogram: 24,
  },
};

// Sampled from the approved UTOPIA 2K27 logo. Ember ink is a darker UI tint.
export const FESTIVAL_COLORS = {
  cocoa: "#2f1e17",
  ember: "#ef4136",
  parchment: "#f2eae1",
  emberInk: "#9c3027",
} as const;

// ============================================================================
// 3. SPONSORS & HOME MARQUEE
// ============================================================================

export interface HomeSponsorLogo {
  id: string;
  name: string;
  tier?: string;
  logo: string;
  href?: string;
}

export const HOME_SPONSORS: HomeSponsorLogo[] = [
  { id: "hs-1", name: "JCI", tier: "Previous Sponsor", logo: "/images/sponsors/jci.png" },
  { id: "hs-2", name: "ZenWays Tours & Travels", tier: "Previous Sponsor", logo: "/images/sponsors/zenways.png" },
  { id: "hs-3", name: "HDFC Bank", tier: "Previous Sponsor", logo: "/images/sponsors/hdfc-bank.jpg" },
  { id: "hs-4", name: "Ardent Computech Pvt. Ltd.", tier: "Previous Sponsor", logo: "/images/sponsors/ardent.jpg" },
];

export const SPONSOR_TIERS = [
  {
    id: "title-program",
    name: "Title Program",
    title: "Title Program Sponsor",
    group: "program",
    benefits: [
      "Logo on the front of the festival T-shirt (exact position negotiable)",
      "Logo on the gate pass, if issued",
      "Logo above the program title on posters and/or banners",
      "Brand visibility on the on-stage LED backdrop 10 times per day",
      "Free stall at the event venue",
      "Seminar publicity, if requested",
      "Anchor announcements during event breaks five times per day plus once per event",
      "Domain-specific students’ database, if requested",
      "Special brand showcasing on campus (to be decided)",
      "Promotion across social media platforms, including the institute’s social media",
      "Promotion through the institute website",
      "Dedicated team of 12–14 members for the Fashion Show",
    ],
  },
  {
    id: "associate-title-program",
    name: "Associate Title Program",
    title: "Associate Title Program Sponsor",
    group: "program",
    benefits: [
      "Logo on the back of the festival T-shirt (exact position negotiable)",
      "Logo below the program title on posters and/or banners",
      "Brand visibility on the on-stage LED backdrop seven times per day",
      "Free stall at the event venue",
      "Seminar publicity, if requested",
      "Anchor announcements during event breaks three times per day plus once per event",
      "Domain-specific students’ database, if requested",
      "Special brand showcasing on campus (to be decided)",
      "Promotion across social media platforms",
      "Promotion through the institute website",
      "Dedicated team of 6–8 members for the Fashion Show",
    ],
  },
  {
    id: "platinum",
    name: "Platinum",
    title: "Platinum Event Sponsor",
    group: "event",
    benefits: [
      "Logo on the right sleeve of the festival T-shirt",
      "Logo directly below Associate Title Sponsor logos on the stage backdrop, posters, and/or banners",
      "Free stall at the event venue",
      "Two anchor announcements during breaks in the sponsored event",
      "Brand display on the on-stage LED backdrop four times during the sponsored event",
      "Seminar publicity twice per day plus once per event, if required",
      "Domain-specific students’ database, if required",
    ],
  },
  {
    id: "gold",
    name: "Gold",
    title: "Gold Event Sponsor",
    group: "event",
    benefits: [
      "Logo below Platinum Event Sponsor logos on the stage backdrop, posters, and/or banners",
      "Free stall at the event venue",
      "Logo on the left sleeve of the festival T-shirt",
      "Two anchor announcements during breaks in the sponsored event",
      "Brand display on the on-stage LED backdrop twice during the sponsored event",
      "Seminar publicity, if required",
    ],
  },
  {
    id: "silver",
    name: "Silver",
    title: "Silver Event Sponsor",
    group: "event",
    benefits: [
      "Logo below Gold Event Sponsor logos on the stage backdrop, posters, and/or banners",
      "Free stall at the event venue",
      "Publicity during event-break announcements",
      "Brand display on the on-stage LED backdrop once during the sponsored event",
    ],
  },
] as const;

export const MAIN_SPONSOR_EVENTS = [
  {
    id: "fashion",
    name: "L’ALLURE",
    type: "Fashion show",
    image: "/images/drive/fashion-runway.webp",
    description: "A natural fit for jewellery and clothing brands looking to connect with an audience drawn to fashion and design.",
  },
  {
    id: "flight",
    name: "FLIGHT OF FEET",
    type: "Dance competition",
    image: "/images/drive/dance-folk.webp",
    description: "Back student dancers as they share the choreography and movement they’ve made their own.",
  },
  {
    id: "octet",
    name: "OCTET",
    type: "Singing competition",
    image: "/images/drive/singing-vocalist.webp",
    description: "Support student vocalists as they bring their own interpretations to the stage.",
  },
  {
    id: "band",
    name: "BAND PERFORMANCE",
    type: "Live music",
    image: "/gallery/1.svg",
    description: "Bring your brand to a live set that gives festivalgoers a reason to gather around the stage.",
  },
] as const;

export const SIDE_SPONSOR_EVENTS = [
  { id: "raw-and-relish", name: "Raw and Relish", type: "Non-fire cooking" },
  { id: "fandom-forge", name: "Fandom Forge", type: "Cosplay" },
  { id: "scrap-culture", name: "Scrap Culture", type: "Art from waste" },
] as const;

export const SPONSOR_STATS = [
  { id: "footfall", value: 3000, suffix: "+", label: "Festival footfall", detail: "Across UTOPIA 2027" },
  { id: "colleges", value: 40, suffix: "+", label: "Visiting colleges", detail: "An intercollege audience" },
  {
    id: "events",
    value: MAIN_SPONSOR_EVENTS.length + SIDE_SPONSOR_EVENTS.length,
    suffix: "",
    label: "Total events",
    detail: "Main and side events",
  },
] as const;

export const SPONSOR_SUBMISSION_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSdE7wkvlkS7R-B-pNTvhk5Dp-1tI93pCIxUNC0RbC3za3Fe5A/viewform";

// ============================================================================
// 4. SCHEDULE
// ============================================================================

export interface ScheduleSlot {
  id: string;
  day: "day-1" | "day-2";
  time: string;
  title: string;
  subtitle?: string;
  category: EventCategory | "Ceremony";
  venue: string;
  description: string;
  isFeatured?: boolean;
  isTBA?: boolean;
}

export interface ScheduleDay {
  id: "day-1" | "day-2";
  label: string;
  dateLabel: string;
  subtitle: string;
}

export const SCHEDULE_DAYS: ScheduleDay[] = [
  {
    id: "day-1",
    label: "Day 01",
    dateLabel: "29 January 2027",
    subtitle: "Day 01 at MCKV Institute of Engineering. Detailed event-wise timings will be announced soon.",
  },
  {
    id: "day-2",
    label: "Day 02",
    dateLabel: "30 January 2027",
    subtitle: "Day 02 at MCKV Institute of Engineering. Detailed event-wise timings will be announced soon.",
  },
];

export const SCHEDULE_SLOTS: ScheduleSlot[] = [];

// ============================================================================
// 5. TEAM
// ============================================================================

export type TeamGroup =
  | "Lead"
  | "Website"
  | "Organizers"
  | "Volunteers"
  | "Media Team";

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  group: TeamGroup;
  department?: string;
  image: string;
  email?: string;
  phone?: string;
  linkedin?: string;
  github?: string;
  instagram?: string;
  facebook?: string;
  whatsapp?: string;
}

export const TEAM_GROUPS: TeamGroup[] = [
  "Lead",
  "Website",
  "Organizers",
  "Volunteers",
  "Media Team",
];

export const TEAM_DATA: TeamMember[] = [
  {
    "id": "tm-1",
    "name": "Argha Kamal Saha",
    "role": "Overall Organizer",
    "group": "Lead",
    "department": "4th Year · CSE",
    "image": "/images/team/argha-kamal-saha-v2.webp",
    "email": "arghakamal.527@gmail.com",
    "phone": "+91 78907 35867",
    "instagram": "https://www.instagram.com/pushan_argha/"
  },
  {
    "id": "tm-2",
    "name": "Avinandan Chakraborty",
    "role": "Overall Organizer",
    "group": "Lead",
    "department": "4th Year · IT",
    "image": "/images/team/avinandan-chakraborty.webp",
    "email": "avinandan011@gmail.com",
    "phone": "+91 91239 80172",
    "instagram": "https://www.instagram.com/avinandan_04?fqnt=bTB3NDRhem9idWc0",
    "facebook": "https://www.facebook.com/share/19VjDaDKbv/"
  },
  {
    "id": "tm-3",
    "name": "Mr. Ratul Khan",
    "role": "Overall Organizer",
    "group": "Lead",
    "department": "2nd Year · MBA",
    "image": "/images/team/ratul-khan.webp",
    "email": "khanratul8777@gmail.com",
    "phone": "+91 87775 23220",
    "instagram": "https://www.instagram.com/__ratulkhan4?bqrl=MWxqZndwaHNxMGti"
  },
  {
    "id": "tm-4",
    "name": "Anirudha Patra",
    "role": "Overall Organizer",
    "group": "Lead",
    "department": "4th Year · ECE",
    "image": "/images/team/anirudha-patra-v2.webp",
    "email": "patraanirudha9@gmail.com",
    "phone": "+91 98749 28126",
    "instagram": "https://www.instagram.com/kyzo0.0/?hl=en"
  },
  {
    "name": "Megha Bhattacharjee",
    "role": "Overall Organizer",
    "group": "Lead",
    "department": "4th Year · CSE",
    "image": "/images/team/megha-bhattacharjee.webp",
    "email": "studmb5@gmail.com",
    "phone": "+91 74391 34600",
    "id": "tm-5",
    "instagram": "https://www.instagram.com/silencio_txt?gwpx=a20zMXZ6NTk1cTl1"
  },
  {
    "id": "tm-6",
    "name": "Debayan Ghosh",
    "role": "Website Team",
    "group": "Website",
    "department": "4th Year · CSE-AIML",
    "image": "/images/team/debayan-ghosh.webp",
    "email": "2005debayan@gmail.com",
    "phone": "+91 62918 73010",
    "linkedin": "https://www.linkedin.com/in/myself-debayan-ghosh/",
    "github": "https://github.com/Debayan-Ghosh2005"
  },
  {
    "id": "tm-7",
    "name": "Nirnoy Chatterjee",
    "role": "Website Team",
    "group": "Website",
    "department": "4th Year · CSE-AIML",
    "image": "/images/team/nirnoy-chatterjee.webp",
    "email": "nirnoychatterjee2004@gmail.com",
    "phone": "+91 70448 60121",
    "linkedin": "https://www.linkedin.com/in/nirnoy-chatterjee-2265a9418",
    "github": "https://github.com/Nirnoy12"
  },
  {
    "id": "tm-8",
    "name": "Indrajit Biswas",
    "role": "Website Team",
    "group": "Website",
    "department": "4th Year · CSE",
    "image": "/images/team/indrajit-biswas.webp",
    "email": "indrajit232004@gmail.com",
    "phone": "+91 86172 04007",
    "linkedin": "https://www.linkedin.com/in/indrajit-biswas404"
  },
  {
    "id": "tm-9",
    "name": "Soumyajit Chatterjee",
    "role": "Website Team",
    "group": "Website",
    "department": "4th Year · CSE-DS",
    "image": "/images/team/soumyajit-chatterjee.webp",
    "email": "soumyajitdevelopers@gmail.com",
    "phone": "+91 89102 29698",
    "linkedin": "https://www.linkedin.com/in/soumyajit-chatterjee-ad"
  },
  {
    "id": "tm-10",
    "name": "Atul Kumar Sharma",
    "role": "Website Team",
    "group": "Website",
    "department": "3rd Year · CSE",
    "image": "/images/team/atul-kumar-sharma.webp",
    "linkedin": "https://www.linkedin.com/in/atul-sharma3982?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    "instagram": "https://www.instagram.com/atul_sensei_?jplx=MmRmMG1qemp1em92"
  },
  {
    "id": "tm-11",
    "name": "Abhishekh Pathak",
    "role": "Organizer",
    "group": "Organizers",
    "department": "2nd Year · MBA",
    "image": "/images/team/abhishekh-pathak.webp",
    "linkedin": "https://www.linkedin.com/in/abhishekh-pathak-944526282?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    "instagram": "https://www.instagram.com/abhishekhpathakk?knvt=MTk0anNyOG5xZjhlZg=="
  },
  {
    "id": "tm-12",
    "name": "Abhrojit Sarkar",
    "role": "Organizer",
    "group": "Organizers",
    "department": "4th Year · CSE-DS",
    "image": "/images/team/abhrojit-sarkar.webp",
    "instagram": "https://www.instagram.com/as_official.05?dmpr=Yzk0dGppZTY3dnhk"
  },
  {
    "id": "tm-13",
    "name": "Anirudha Patra",
    "role": "Lead Organizer",
    "group": "Organizers",
    "department": "4th Year · ECE",
    "image": "/images/team/anirudha-patra-v2.webp",
    "email": "patraanirudha9@gmail.com",
    "phone": "+91 98749 28126",
    "instagram": "https://www.instagram.com/kyzo0.0/?hl=en"
  },
  {
    "id": "tm-14",
    "name": "Anish Das",
    "role": "Media Team - Organizer",
    "group": "Organizers",
    "department": "4th Year · CSE",
    "image": "/images/team/anish-das.webp",
    "email": "ad9344108@gmail.com",
    "phone": "+91 62893 23434",
    "linkedin": "https://www.linkedin.com/in/anish-das-07905b319",
    "instagram": "https://www.instagram.com/bulletproof.anish?bqrl=MW45cDh3b3ZpdXUwNg=="
  },
  {
    "id": "tm-15",
    "name": "Arfa Ahmed Ansari",
    "role": "Organizer",
    "group": "Organizers",
    "department": "4th Year · IT",
    "image": "/images/team/arfa-ahmed-ansari.webp",
    "linkedin": "https://www.linkedin.com/in/arfaahmedansari/",
    "instagram": "https://www.instagram.com/arfaliebe/"
  },
  {
    "id": "tm-16",
    "name": "Argha Kamal Saha",
    "role": "Lead Organizer",
    "group": "Organizers",
    "department": "4th Year · CSE",
    "image": "/images/team/argha-kamal-saha-v2.webp",
    "email": "arghakamal.527@gmail.com",
    "phone": "+91 78907 35867",
    "instagram": "https://www.instagram.com/pushan_argha/"
  },
  {
    "id": "tm-17",
    "name": "Aritra Chattopadhyay",
    "role": "Organizer",
    "group": "Organizers",
    "department": "4th Year · EE",
    "image": "/images/team/aritra-chattopadhyay.webp",
    "github": "https://github.com/Ari200506"
  },
  {
    "id": "tm-18",
    "name": "Arunanshu Paul",
    "role": "Organizer",
    "group": "Organizers",
    "department": "4th Year · CSE",
    "image": "/images/team/arunanshu-paul.webp",
    "instagram": "https://www.instagram.com/paularunanshu?avpt=MWhpa2NyajFtNHp0aQ==",
    "facebook": "https://www.facebook.com/share/1K43dF95rh/"
  },
  {
    "id": "tm-19",
    "name": "Asim Dasgupta",
    "role": "Organizer",
    "group": "Organizers",
    "department": "4th Year · CSE",
    "image": "/images/team/asim-dasgupta.webp",
    "linkedin": "https://www.linkedin.com/in/asim-dasgupta-975131303",
    "instagram": "https://www.instagram.com/wish_master_ash?avpt=MTVhYncxdjRxeTBmNg=="
  },
  {
    "id": "tm-20",
    "name": "Avinandan Chakraborty",
    "role": "Lead Organizer",
    "group": "Organizers",
    "department": "4th Year · IT",
    "image": "/images/team/avinandan-chakraborty.webp",
    "email": "avinandan011@gmail.com",
    "phone": "+91 91239 80172",
    "instagram": "https://www.instagram.com/avinandan_04?fqnt=bTB3NDRhem9idWc0",
    "facebook": "https://www.facebook.com/share/19VjDaDKbv/"
  },
  {
    "id": "tm-21",
    "name": "Ayush Samanta",
    "role": "L'Allure Coordinator",
    "group": "Organizers",
    "department": "4th Year · IT",
    "image": "/images/team/ayush-samanta.webp",
    "phone": "+91 70034 59443",
    "instagram": "https://www.instagram.com/turbine_582?lqvp=MWNrM2d6azB4cDgxdQ=="
  },
  {
    "id": "tm-22",
    "name": "Bhargab Banerjee",
    "role": "Organizer",
    "group": "Organizers",
    "department": "4th Year · CSE-AIML",
    "image": "/images/team/bhargab-banerjee.webp",
    "linkedin": "https://www.linkedin.com/in/bhargab-banerjee-45b0b62b5?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    "instagram": "https://www.instagram.com/bhargab9192?lqvp=eWtibjVnOGR3NTZq"
  },
  {
    "id": "tm-23",
    "name": "Biswajit Roy",
    "role": "Organizer",
    "group": "Organizers",
    "department": "2nd Year · MBA",
    "image": "/images/team/biswajit-roy.webp",
    "instagram": "https://www.instagram.com/roybiswajit02?lqvp=aXVuYWt1eHQ1ajl5"
  },
  {
    "id": "tm-24",
    "name": "Debayan Ghosh",
    "role": "Website Team - Organizer",
    "group": "Organizers",
    "department": "4th Year · CSE-AIML",
    "image": "/images/team/debayan-ghosh.webp",
    "email": "2005debayan@gmail.com",
    "phone": "+91 62918 73010",
    "linkedin": "https://www.linkedin.com/in/myself-debayan-ghosh/",
    "github": "https://github.com/Debayan-Ghosh2005"
  },
  {
    "id": "tm-25",
    "name": "Debi Naskar",
    "role": "Flight of Feet Coordinator",
    "group": "Organizers",
    "department": "4th Year · IT",
    "image": "/images/team/debi-naskar.webp",
    "phone": "+91 8100030287",
    "instagram": "https://www.instagram.com/_melloniaa_?jplx=N204YmFieXQ1bnN3",
    "facebook": "https://www.facebook.com/share/1CULS6b6Us/"
  },
  {
    "id": "tm-26",
    "name": "Hindola Ghosh",
    "role": "Octet & Band Coordinator",
    "group": "Organizers",
    "department": "4th Year · CSE",
    "image": "/images/team/hindola-ghosh.webp",
    "phone": "+91 9547096134",
    "instagram": "https://www.instagram.com/ghoshhindrola?gwpx=MWkyejE2amM0cWF2eQ==",
    "facebook": "https://www.facebook.com/share/1CxdBQ4Ai3/"
  },
  {
    "id": "tm-27",
    "name": "Indrajit Biswas",
    "role": "Website Team - Organizer",
    "group": "Organizers",
    "department": "4th Year · CSE",
    "image": "/images/team/indrajit-biswas.webp",
    "email": "indrajit232004@gmail.com",
    "phone": "+91 86172 04007",
    "linkedin": "https://www.linkedin.com/in/indrajit-biswas404"
  },
  {
    "id": "tm-28",
    "name": "Joyita Chakraborty",
    "role": "Octet & Band Coordinator",
    "group": "Organizers",
    "department": "4th Year · CSE-AIML",
    "image": "/images/team/joyita-chakraborty.webp",
    "phone": "+91 8240688097",
    "instagram": "https://www.instagram.com/miss_jc_25?evlk=MXJncDVpdzk3M2Z0dQ=="
  },
  {
    "id": "tm-29",
    "name": "Kaushani Chandra",
    "role": "Flight of Feet Coordinator",
    "group": "Organizers",
    "department": "4th Year · IT",
    "image": "/images/team/kaushani-chandra.webp",
    "phone": "+91 8240362076",
    "instagram": "https://www.instagram.com/just_kaushani?hvrq=MWd4MzNsemcyOG5yOQ==",
    "facebook": "https://www.facebook.com/share/1HrQHhWTVW/"
  },
  {
    "id": "tm-30",
    "name": "Kevin Steve Domingo",
    "role": "Organizer",
    "group": "Organizers",
    "department": "4th Year · CSE-AIML",
    "image": "/images/team/kevin-steve-domingo.webp",
    "instagram": "https://www.instagram.com/kevindomingo1800?knvt=a3RwOWtxZnQxeXV5"
  },
  {
    "id": "tm-31",
    "name": "Khaunish Mitra",
    "role": "Organizer",
    "group": "Organizers",
    "department": "4th Year · EE",
    "image": "/images/team/khaunish-mitra.webp",
    "linkedin": "https://www.linkedin.com/in/khaunish-mitra-1a0824283?utm_source=share_via&utm_content=profile&utm_medium=member_android"
  },
  {
    "id": "tm-32",
    "name": "Kishalay Das",
    "role": "Organizer",
    "group": "Organizers",
    "department": "4th Year · CSE",
    "image": "/images/team/kishalay-das.webp",
    "linkedin": "https://www.linkedin.com/in/kishalay-das-4937a5324",
    "instagram": "https://www.instagram.com/itz_kishalay?fqnt=MWJ4dzR3YzJ3dXdmaw=="
  },
  {
    "id": "tm-33",
    "name": "Megha Bhattacharjee",
    "role": "Lead Organizer",
    "group": "Organizers",
    "department": "4th Year · CSE",
    "image": "/images/team/megha-bhattacharjee.webp",
    "email": "studmb5@gmail.com",
    "phone": "+91 74391 34600",
    "instagram": "https://www.instagram.com/silencio_txt?gwpx=a20zMXZ6NTk1cTl1"
  },
  {
    "id": "tm-34",
    "name": "Neeraj Kumar Vishwakarma",
    "role": "Organizer",
    "group": "Organizers",
    "department": "4th Year · AUE",
    "image": "/images/team/neeraj-kumar-vishwakarma.webp"
  },
  {
    "id": "tm-35",
    "name": "Nirnoy Chatterjee",
    "role": "Website Team - Organizer",
    "group": "Organizers",
    "department": "4th Year · CSE-AIML",
    "image": "/images/team/nirnoy-chatterjee.webp",
    "email": "nirnoychatterjee2004@gmail.com",
    "phone": "+91 70448 60121",
    "linkedin": "https://www.linkedin.com/in/nirnoy-chatterjee-2265a9418",
    "github": "https://github.com/Nirnoy12"
  },
  {
    "id": "tm-36",
    "name": "Preet Ghosh",
    "role": "Organizer",
    "group": "Organizers",
    "department": "4th Year · CSE-DS",
    "image": "/images/team/preet-ghosh.webp",
    "instagram": "https://www.instagram.com/notpreet_?jplx=aGJkZHphbTVwd2U0"
  },
  {
    "id": "tm-37",
    "name": "Pritha Pal",
    "role": "Organizer",
    "group": "Organizers",
    "department": "4th Year · CSE-DS",
    "image": "/images/team/pritha-pal.webp",
    "instagram": "https://www.instagram.com/moye_ong?jplx=MW1pMGVrdW5xdHpqYw=="
  },
  {
    "id": "tm-38",
    "name": "Priyanjan Majumder",
    "role": "Organizer",
    "group": "Organizers",
    "department": "4th Year · AUE",
    "image": "/images/team/priyanjan-majumder.webp",
    "instagram": "https://www.instagram.com/_dark_waver?cnvx=MWljMHZsM25nbDhmZQ=="
  },
  {
    "id": "tm-39",
    "name": "Rajashree Saha",
    "role": "Organizer",
    "group": "Organizers",
    "department": "4th Year · CSE-DS",
    "image": "/images/team/rajashree-saha.webp",
    "linkedin": "https://www.linkedin.com/in/rajashree-saha-a75452248?utm_source=share_via&utm_content=profile&utm_medium=member_android"
  },
  {
    "id": "tm-40",
    "name": "Rajnish Pandey",
    "role": "Organizer",
    "group": "Organizers",
    "department": "4th Year · CSE",
    "image": "/images/team/rajnish-pandey.webp",
    "instagram": "https://www.instagram.com/mr.rajnish_garg?evlk=MWtwMzhyOWQ4cjF3aw==",
    "facebook": "https://www.facebook.com/share/1DDgJtwY5f/"
  },
  {
    "id": "tm-41",
    "name": "Mr. Ratul Khan",
    "role": "Lead Organizer",
    "group": "Organizers",
    "department": "2nd Year · MBA",
    "image": "/images/team/ratul-khan.webp",
    "email": "khanratul8777@gmail.com",
    "phone": "+91 87775 23220",
    "instagram": "https://www.instagram.com/__ratulkhan4?bqrl=MWxqZndwaHNxMGti"
  },
  {
    "id": "tm-42",
    "name": "Ritika Barui",
    "role": "L'Allure Coordinator",
    "group": "Organizers",
    "department": "4th Year · IT",
    "image": "/images/team/ritika-barui.webp",
    "phone": "+91 78902 52582",
    "linkedin": "https://www.linkedin.com/in/ritika-barui-bbb11b28b/",
    "instagram": "https://www.instagram.com/ayoritikaa?gwpx=YnQ3d3drZmliY3Jn"
  },
  {
    "id": "tm-43",
    "name": "Ronit Bhattacherjee",
    "role": "Organizer",
    "group": "Organizers",
    "department": "4th Year · ECE",
    "image": "/images/team/ronit-bhattacherjee.webp",
    "instagram": "https://www.instagram.com/_khyapa_?lqvp=MWdwd2E4b3IycDdhNQ=="
  },
  {
    "id": "tm-44",
    "name": "Saraswat Chatterjee",
    "role": "Organizer",
    "group": "Organizers",
    "department": "4th Year · ECE",
    "image": "/images/team/saraswat-chatterjee.webp",
    "instagram": "https://www.instagram.com/saraswat.jpg?evlk=NXlraWI5Z3VkZ2U1"
  },
  {
    "id": "tm-45",
    "name": "Sarnendu Chakraborty",
    "role": "Organizer",
    "group": "Organizers",
    "department": "4th Year · EE",
    "image": "/images/team/sarnendu-chakraborty.webp",
    "instagram": "https://www.instagram.com/cool_sarnendu007?evlk=Yml0ODVtMnlsOGZz",
    "facebook": "https://www.facebook.com/share/1AAUz1jwJM/"
  },
  {
    "id": "tm-46",
    "name": "Sayantika Nayak",
    "role": "Organizer",
    "group": "Organizers",
    "department": "4th Year · CSE-DS",
    "image": "/images/team/sayantika-nayak.webp",
    "instagram": "https://www.instagram.com/sayantika.04?knvt=MXJlaTBsZm40OHV1dA=="
  },
  {
    "id": "tm-47",
    "name": "Shreyanshu Mishra",
    "role": "Media Team - Organizer",
    "group": "Organizers",
    "department": "4th Year · ECE",
    "image": "/images/team/shreyanshu-mishra.webp",
    "email": "shreyanshumishra29@gmail.com",
    "phone": "+91 62909 97980",
    "instagram": "https://www.instagram.com/lakshya_cinematics?hvrq=OG4xbDR5OWNldDVs"
  },
  {
    "id": "tm-48",
    "name": "Soham Dasgupta",
    "role": "Organizer",
    "group": "Organizers",
    "department": "4th Year · ECE",
    "image": "/images/team/soham-dasgupta.webp",
    "linkedin": "https://www.linkedin.com/in/soham-dasgupta-688a922b4?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    "instagram": "https://www.instagram.com/soham1178?bqrl=MXczNjJzd3hkcTd2Zg=="
  },
  {
    "id": "tm-49",
    "name": "Soumyajit Chatterjee",
    "role": "Website Team - Organizer",
    "group": "Organizers",
    "department": "4th Year · CSE-DS",
    "image": "/images/team/soumyajit-chatterjee.webp",
    "email": "soumyajitdevelopers@gmail.com",
    "phone": "+91 89102 29698",
    "linkedin": "https://www.linkedin.com/in/soumyajit-chatterjee-ad"
  },
  {
    "id": "tm-50",
    "name": "Srijanee Manna",
    "role": "Flight of Feet Coordinator",
    "group": "Organizers",
    "department": "4th Year · ECE",
    "image": "/images/team/srijanee-manna.webp",
    "phone": "+91 9903990490",
    "instagram": "https://www.instagram.com/__srijanee__?knvt=MWVicmt3d3BlandxcA==",
    "facebook": "https://www.facebook.com/share/1Cr8hC5wbs/"
  },
  {
    "id": "tm-51",
    "name": "Subhronil Chakraborty",
    "role": "Octet & Band Coordinator",
    "group": "Organizers",
    "department": "4th Year · EE",
    "image": "/images/team/subhronil-chakraborty.webp",
    "phone": "+91 8961630142",
    "instagram": "https://www.instagram.com/subhronil12?hvrq=cmxpNWg4OTlrOXJr",
    "whatsapp": "https://wa.me/918961630142?s=t"
  },
  {
    "id": "tm-52",
    "name": "Sudipa Acharya",
    "role": "Organizer",
    "group": "Organizers",
    "department": "4th Year · CSE",
    "image": "/images/team/sudipa-acharya.webp",
    "instagram": "https://www.instagram.com/sudixoxo._?dmpr=dmN0Z2pjOWcybGhh"
  },
  {
    "id": "tm-53",
    "name": "Susmita Sadhu",
    "role": "Organizer",
    "group": "Organizers",
    "department": "2nd Year · MBA",
    "image": "/images/team/susmita-sadhu.webp",
    "instagram": "https://www.instagram.com/shining_sus.04?lqvp=aWE5dGRybmFvYWxk",
    "facebook": "https://www.facebook.com/share/19AtAk1btg/"
  },
  {
    "id": "tm-54",
    "name": "Swapnonil Banerjee",
    "role": "Organizer",
    "group": "Organizers",
    "department": "4th Year · ECE",
    "image": "/images/team/swapnonil-banerjee.webp",
    "instagram": "https://www.instagram.com/_swapnoxd_?fqnt=Yml5ZXdiZTUzajA4"
  },
  {
    "id": "tm-55",
    "name": "Tamojit Hatua",
    "role": "Octet & Band Coordinator",
    "group": "Organizers",
    "department": "4th Year · ECE",
    "image": "/images/team/tamojit-hatua.webp",
    "phone": "+91 8420925735",
    "instagram": "https://www.instagram.com/aryanwtvr?dmpr=MTFlYzhjeG82anVqbw=="
  },
  {
    "id": "tm-56",
    "name": "Aarushi Gupta",
    "role": "Media Team - Volunteer",
    "group": "Volunteers",
    "department": "3rd Year · ECE",
    "image": "/images/team/aarushi-gupta.webp",
    "linkedin": "https://www.linkedin.com/in/aarushi-gupta-b33468325/",
    "instagram": "https://www.instagram.com/aarushihihi._?dmpr=bTVlZnBzcndyNjdl"
  },
  {
    "id": "tm-57",
    "name": "Aditi Datta",
    "role": "Volunteer",
    "group": "Volunteers",
    "department": "3rd Year · CSE-DS",
    "image": "/images/team/aditi-datta.webp",
    "linkedin": "https://www.linkedin.com/in/aditi-datta-a43a2a382?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    "instagram": "https://www.instagram.com/aditidatta12?bqrl=aGFpOWsycmJ2b2E2"
  },
  {
    "id": "tm-58",
    "name": "Akash Dhal",
    "role": "Volunteer",
    "group": "Volunteers",
    "department": "3rd Year · ME",
    "image": "/images/team/akash-dhal.webp",
    "instagram": "https://www.instagram.com/adakash1061/"
  },
  {
    "id": "tm-59",
    "name": "Amitava Banerjee",
    "role": "Volunteer",
    "group": "Volunteers",
    "department": "3rd Year · ECE",
    "image": "/images/team/amitava-banerjee.webp",
    "instagram": "https://www.instagram.com/_brillo_ilimitado_?fqnt=MW1jazZiNWNxOTdxbw=="
  },
  {
    "id": "tm-60",
    "name": "Anirban Naskar",
    "role": "Media Team - Volunteer",
    "group": "Volunteers",
    "department": "3rd Year · IT",
    "image": "/images/team/anirban-naskar.webp",
    "instagram": "https://www.instagram.com/darr.ick3352?jplx=MzBxMzdldGZ5cGgy"
  },
  {
    "id": "tm-61",
    "name": "Ankesha Goswami",
    "role": "Volunteer",
    "group": "Volunteers",
    "department": "3rd Year · CSE",
    "image": "/images/team/ankesha-goswami.webp",
    "linkedin": "https://www.linkedin.com/in/ankesha-goswami-09778433b?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    "instagram": "https://www.instagram.com/purple_orchid_04?knvt=MXJyYXZscHExdmRuMg=="
  },
  {
    "id": "tm-62",
    "name": "Archishmaan Banerjee",
    "role": "Volunteer",
    "group": "Volunteers",
    "department": "3rd Year · ECE",
    "image": "/images/team/archishmaan-banerjee.webp",
    "instagram": "https://www.instagram.com/wintersoldier__10?fqnt=MWZyMjl5NDBxOXB3MQ=="
  },
  {
    "id": "tm-63",
    "name": "Arna Chatterjee",
    "role": "Volunteer",
    "group": "Volunteers",
    "department": "3rd Year · ECE",
    "image": "/images/team/arna-chatterjee.webp",
    "linkedin": "https://www.linkedin.com/in/arna-chatterjee-25a92a373?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    "instagram": "https://www.instagram.com/brahmadaitya_?jplx=MWx5NXRtdTZrMTgybA=="
  },
  {
    "id": "tm-64",
    "name": "Arunima Hazra",
    "role": "Volunteer",
    "group": "Volunteers",
    "department": "3rd Year · IT",
    "image": "/images/team/arunima-hazra.webp",
    "instagram": "https://www.instagram.com/hi_its_arunima?hvrq=MXdtbXdxcmExbjlzMw=="
  },
  {
    "id": "tm-65",
    "name": "Ashmit Pandey",
    "role": "Volunteer",
    "group": "Volunteers",
    "department": "3rd Year · EE",
    "image": "/images/team/ashmit-pandey.webp",
    "instagram": "https://www.instagram.com/_ashmit._.pandey_/"
  },
  {
    "id": "tm-66",
    "name": "Asmit Mukherjee",
    "role": "Volunteer",
    "group": "Volunteers",
    "department": "3rd Year · CSE-AIML",
    "image": "/images/team/asmit-mukherjee.webp",
    "instagram": "https://www.instagram.com/asmit_mukherjee_?lqvp=MW9qeDl0c2kybDRyNQ=="
  },
  {
    "id": "tm-67",
    "name": "Atmadeep Samadder",
    "role": "Volunteer",
    "group": "Volunteers",
    "department": "3rd Year · CSE-AIML",
    "image": "/images/team/atmadeep-samadder.webp",
    "linkedin": "https://www.linkedin.com/in/atmadeep-samadder-11b291302?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    "instagram": "https://www.instagram.com/atmadeeeep?evlk=Znh2NHF3dzdvdG1m"
  },
  {
    "id": "tm-68",
    "name": "Atul Kumar Sharma",
    "role": "Website Team - Volunteer",
    "group": "Volunteers",
    "department": "3rd Year · CSE",
    "image": "/images/team/atul-kumar-sharma.webp",
    "linkedin": "https://www.linkedin.com/in/atul-sharma3982?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    "instagram": "https://www.instagram.com/atul_sensei_?jplx=MmRmMG1qemp1em92"
  },
  {
    "id": "tm-69",
    "name": "Ayesha Saha",
    "role": "Volunteer",
    "group": "Volunteers",
    "department": "3rd Year · CSE-DS",
    "image": "/images/team/ayesha-saha.webp",
    "linkedin": "https://www.linkedin.com/in/ayesha-saha-a22821457?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    "instagram": "https://www.instagram.com/glxsyy.ayesha?dmpr=ZzZwenBibnpuaWd4"
  },
  {
    "id": "tm-70",
    "name": "Dhiraj Ghosh",
    "role": "Volunteer",
    "group": "Volunteers",
    "department": "3rd Year · IT",
    "image": "/images/team/dhiraj-ghosh.webp",
    "instagram": "https://www.instagram.com/dhiraj.ghosh.2006/"
  },
  {
    "id": "tm-71",
    "name": "Hetabrata Biswas",
    "role": "Volunteer",
    "group": "Volunteers",
    "department": "3rd Year · IT",
    "image": "/images/team/hetabrata-biswas.webp",
    "instagram": "https://www.instagram.com/kazue3_12/"
  },
  {
    "id": "tm-72",
    "name": "Indrajit Pahari",
    "role": "Volunteer",
    "group": "Volunteers",
    "department": "3rd Year · CSE",
    "image": "/images/team/indrajit-pahari.webp",
    "instagram": "https://www.instagram.com/indrajit3434?evlk=aDN2aDBua2JneXRl",
    "facebook": "https://www.facebook.com/share/1URpZjV3RT/"
  },
  {
    "id": "tm-73",
    "name": "Ishan Das",
    "role": "Volunteer",
    "group": "Volunteers",
    "department": "3rd Year · ECE",
    "image": "/images/team/ishan-das.webp",
    "instagram": "https://www.instagram.com/vividishan_?knvt=NTY5emI3eWpmZ2s="
  },
  {
    "id": "tm-74",
    "name": "Jeebak Dho",
    "role": "Media Team - Volunteer",
    "group": "Volunteers",
    "department": "3rd Year · AUE",
    "image": "/images/team/jeebak-dho.webp",
    "instagram": "https://www.instagram.com/jeebakdho06?lqvp=ZW1taXZ6cXh2NG00",
    "facebook": "https://www.facebook.com/share/1JdUWSeFkg/"
  },
  {
    "id": "tm-75",
    "name": "Pabitra Jana",
    "role": "Volunteer",
    "group": "Volunteers",
    "department": "3rd Year · CSE",
    "image": "/images/team/pabitra-jana.webp",
    "linkedin": "https://www.linkedin.com/in/pabitra-jana-058929324?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    "instagram": "https://www.instagram.com/yaa.itz_sjplyr?lqvp=MjR0ZnR1ZWlrN2Mw"
  },
  {
    "id": "tm-76",
    "name": "Pritam Khanra",
    "role": "Volunteer",
    "group": "Volunteers",
    "department": "3rd Year · IT",
    "image": "/images/team/pritam-khanra.webp",
    "instagram": "https://www.instagram.com/preetkhanra2005?dmpr=eHp0MmdkMXgyMGJi"
  },
  {
    "id": "tm-77",
    "name": "Prithwijit Pal",
    "role": "Volunteer",
    "group": "Volunteers",
    "department": "3rd Year · CSE-DS",
    "image": "/images/team/prithwijit-pal.webp",
    "instagram": "https://www.instagram.com/jeet__prithvi?utm_source=qr&bqrl=cWs2NWFuODJzbmU0"
  },
  {
    "id": "tm-78",
    "name": "Priyashree Purakayet",
    "role": "Volunteer",
    "group": "Volunteers",
    "department": "3rd Year · ECE",
    "image": "/images/team/priyashree-purakayet.webp",
    "instagram": "https://www.instagram.com/___pistachio_06?avpt=MWU1a3EzemRrbWdodg=="
  },
  {
    "id": "tm-79",
    "name": "Rai Dalui",
    "role": "Volunteer",
    "group": "Volunteers",
    "department": "3rd Year · CSE-AIML",
    "image": "/images/team/rai-dalui.webp",
    "linkedin": "https://www.linkedin.com/in/rai-dalui-334122325?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    "instagram": "https://www.instagram.com/rai_648?hvrq=NjkxaXpwNmg4cm5m"
  },
  {
    "id": "tm-80",
    "name": "Ritambhar Roy",
    "role": "Media Team - Volunteer",
    "group": "Volunteers",
    "department": "3rd Year · AUE",
    "image": "/images/team/ritambhar-roy.webp",
    "linkedin": "https://www.linkedin.com/in/ritambhar-roy-engg"
  },
  {
    "id": "tm-81",
    "name": "Rohit Patra",
    "role": "Volunteer",
    "group": "Volunteers",
    "department": "3rd Year · ME",
    "image": "/images/team/rohit-patra.webp",
    "instagram": "https://www.instagram.com/r_o_h_i_t__p_a_t_r_a?dmpr=MWs3c3VienE5bTZsOA==",
    "facebook": "https://www.facebook.com/share/1CeA9KeRSX/"
  },
  {
    "id": "tm-82",
    "name": "Rongit Paul",
    "role": "Volunteer",
    "group": "Volunteers",
    "department": "3rd Year · ME",
    "image": "/images/team/rongit-paul.webp",
    "linkedin": "https://www.linkedin.com/in/rongit-paul-2002rp",
    "instagram": "https://www.instagram.com/irongitpaul/"
  },
  {
    "id": "tm-83",
    "name": "Ronit Chakraborty",
    "role": "Volunteer",
    "group": "Volunteers",
    "department": "3rd Year · ME",
    "image": "/images/team/ronit-chakraborty.webp",
    "linkedin": "https://www.linkedin.com/in/ronit-chakraborty-260907437",
    "instagram": "https://www.instagram.com/ronitchakraborty4?dmpr=ZW1ucDgydnl4MDZ2"
  },
  {
    "id": "tm-84",
    "name": "Sayantani Ghosal",
    "role": "Volunteer",
    "group": "Volunteers",
    "department": "3rd Year · ECE",
    "image": "/images/team/sayantani-ghosal.webp",
    "instagram": "https://www.instagram.com/l_amour_de_ma.vie?fqnt=bGFvbGNpeDNwcXZm"
  },
  {
    "id": "tm-85",
    "name": "Sharanya Ghosh",
    "role": "Volunteer",
    "group": "Volunteers",
    "department": "3rd Year · CSE",
    "image": "/images/team/sharanya-ghosh.webp",
    "linkedin": "https://www.linkedin.com/in/espressodrivendevelopment56?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    "instagram": "https://www.instagram.com/shaaranyaa_?fqnt=d2duMzQ2cTVsYWI4"
  },
  {
    "id": "tm-86",
    "name": "Shilpa Sanki",
    "role": "Volunteer",
    "group": "Volunteers",
    "department": "3rd Year · IT",
    "image": "/images/team/shilpa-sanki.webp",
    "instagram": "https://www.instagram.com/shilpa.sanki_05?lqvp=cGloaTFqZmprd2Yz"
  },
  {
    "id": "tm-87",
    "name": "Sijha Das",
    "role": "Volunteer",
    "group": "Volunteers",
    "department": "3rd Year · EE",
    "image": "/images/team/sijha-das.webp",
    "facebook": "https://www.facebook.com/share/1FdwUdzsgA/"
  },
  {
    "id": "tm-88",
    "name": "Snehamoy Dinda",
    "role": "Media Team - Volunteer",
    "group": "Volunteers",
    "department": "3rd Year · CSE-DS",
    "image": "/images/team/snehamoy-dinda.webp",
    "instagram": "https://www.instagram.com/snehamoy_005?hvrq=MWdqdjJlb2s4cDBtaA=="
  },
  {
    "id": "tm-89",
    "name": "Srestha Ghosh",
    "role": "Volunteer",
    "group": "Volunteers",
    "department": "3rd Year · ECE",
    "image": "/images/team/srestha-ghosh.webp",
    "instagram": "https://www.instagram.com/sreg1047"
  },
  {
    "id": "tm-90",
    "name": "Swapnaneel Chakrabarty",
    "role": "Volunteer",
    "group": "Volunteers",
    "department": "3rd Year · CSE-AIML",
    "image": "/images/team/swapnaneel-chakrabarty.webp",
    "instagram": "https://www.instagram.com/rick.x_.x?utm_source=ig_web_button_share_sheet&cnvx=ZDNlZDc0MzIxNw=="
  },
  {
    "id": "tm-91",
    "name": "Swarnavo Maji",
    "role": "Volunteer",
    "group": "Volunteers",
    "department": "3rd Year · ME",
    "image": "/images/team/swarnavo-maji.webp",
    "instagram": "https://www.instagram.com/ss_1952022?lqvp=MXA0dzhxdmY2MHI3bw==",
    "facebook": "https://www.facebook.com/share/1MZW8aq4Lu/"
  },
  {
    "id": "tm-92",
    "name": "Trisa Deshmukh",
    "role": "Media Team - Volunteer",
    "group": "Volunteers",
    "department": "3rd Year · CSE",
    "image": "/images/team/trisa-deshmukh.webp",
    "instagram": "https://www.instagram.com/trisadeshmukh?hvrq=Y3FhZGF2YWhmajBy"
  },
  {
    "id": "tm-93",
    "name": "Viraj Gupta",
    "role": "Volunteer",
    "group": "Volunteers",
    "department": "3rd Year · EE",
    "image": "/images/team/viraj-gupta.webp",
    "instagram": "https://www.instagram.com/guptaviraj93?fqnt=MXFtZ3Bwend0OWxlZA=="
  },
  {
    "id": "tm-94",
    "name": "Shreyanshu Mishra",
    "role": "Media Team",
    "group": "Media Team",
    "department": "4th Year · ECE",
    "image": "/images/team/shreyanshu-mishra.webp",
    "email": "shreyanshumishra29@gmail.com",
    "phone": "+91 62909 97980",
    "instagram": "https://www.instagram.com/lakshya_cinematics?hvrq=OG4xbDR5OWNldDVs"
  },
  {
    "id": "tm-95",
    "name": "Anish Das",
    "role": "Media Team",
    "group": "Media Team",
    "department": "4th Year · CSE",
    "image": "/images/team/anish-das.webp",
    "email": "ad9344108@gmail.com",
    "phone": "+91 62893 23434",
    "linkedin": "https://www.linkedin.com/in/anish-das-07905b319",
    "instagram": "https://www.instagram.com/bulletproof.anish?bqrl=MW45cDh3b3ZpdXUwNg=="
  },
  {
    "id": "tm-96",
    "name": "Anirban Naskar",
    "role": "Media Team",
    "group": "Media Team",
    "department": "3rd Year · IT",
    "image": "/images/team/anirban-naskar.webp",
    "instagram": "https://www.instagram.com/darr.ick3352?jplx=MzBxMzdldGZ5cGgy"
  },
  {
    "id": "tm-97",
    "name": "Trisa Deshmukh",
    "role": "Media Team",
    "group": "Media Team",
    "department": "3rd Year · CSE",
    "image": "/images/team/trisa-deshmukh.webp",
    "instagram": "https://www.instagram.com/trisadeshmukh?hvrq=Y3FhZGF2YWhmajBy"
  },
  {
    "id": "tm-98",
    "name": "Jeebak Dho",
    "role": "Media Team",
    "group": "Media Team",
    "department": "3rd Year · AUE",
    "image": "/images/team/jeebak-dho.webp",
    "instagram": "https://www.instagram.com/jeebakdho06?lqvp=ZW1taXZ6cXh2NG00",
    "facebook": "https://www.facebook.com/share/1JdUWSeFkg/"
  },
  {
    "id": "tm-99",
    "name": "Snehamoy Dinda",
    "role": "Media Team",
    "group": "Media Team",
    "department": "3rd Year · CSE-DS",
    "image": "/images/team/snehamoy-dinda.webp",
    "instagram": "https://www.instagram.com/snehamoy_005?hvrq=MWdqdjJlb2s4cDBtaA=="
  },
  {
    "id": "tm-100",
    "name": "Ritambhar Roy",
    "role": "Media Team",
    "group": "Media Team",
    "department": "3rd Year · AUE",
    "image": "/images/team/ritambhar-roy.webp",
    "linkedin": "https://www.linkedin.com/in/ritambhar-roy-engg"
  },
  {
    "id": "tm-101",
    "name": "Aarushi Gupta",
    "role": "Media Team",
    "group": "Media Team",
    "department": "3rd Year · ECE",
    "image": "/images/team/aarushi-gupta.webp",
    "linkedin": "https://www.linkedin.com/in/aarushi-gupta-b33468325/",
    "instagram": "https://www.instagram.com/aarushihihi._?dmpr=bTVlZnBzcndyNjdl"
  }
];

// ============================================================================
// 6. GALLERY ARCHIVE
// ============================================================================

export type GalleryCategory = "Stage" | "Dance" | "Music" | "Crowd" | "Backstage";

export interface GalleryItem {
  id: string;
  title: string;
  year: "2026" | "2025" | "2024";
  category: GalleryCategory;
  caption: string;
  src: string;
  alt: string;
  aspect: "portrait" | "landscape" | "square";
  width: number;
  height: number;
}

export interface GalleryCluster {
  id: string;
  title: string;
  year: "2026" | "2025" | "2024";
  category: GalleryCategory;
  tags: string[];
  summary: string;
  frames: Array<{
    src: string;
    label: string;
  }>;
}

export const GALLERY_YEARS: Array<"All" | "2026" | "2025" | "2024"> = ["All", "2026", "2025", "2024"];

export const GALLERY_CATEGORIES: Array<"All" | GalleryCategory> = [
  "All",
  "Stage",
  "Dance",
  "Music",
  "Crowd",
  "Backstage",
];

export const GALLERY_DATA: GalleryItem[] = [
  {
    id: "gal-1",
    title: "Main Stage Opening Beam",
    year: "2026",
    category: "Stage",
    caption: "Full-width lighting rig & opening night crowd countdown.",
    src: "/gallery/1.svg",
    alt: "Main stage glowing crimson beams above live student band performance",
    aspect: "landscape",
    width: 1200,
    height: 800,
  },
  {
    id: "gal-2",
    title: "Classical & Folk Soloist",
    year: "2026",
    category: "Dance",
    caption: "Mandala-lit classical solo performance at UTOPIA.",
    src: "/gallery/14.svg",
    alt: "Classical dancer illuminated under stage lights with warm mandala projection",
    aspect: "portrait",
    width: 800,
    height: 1050,
  },
  {
    id: "gal-3",
    title: "Neon Guitar & Encore",
    year: "2026",
    category: "Music",
    caption: "Midnight live band performance closing Day 01.",
    src: "/gallery/10.svg",
    alt: "Electric guitarist performing under vibrant stage concert spotlights",
    aspect: "square",
    width: 900,
    height: 900,
  },
  {
    id: "gal-4",
    title: "Campus Courtyard Gathering",
    year: "2025",
    category: "Crowd",
    caption: "Students and visitors gathering at the MCKVIE campus courtyard.",
    src: "/gallery/29.svg",
    alt: "Daytime MCKVIE courtyard amphitheatre steps filled with festival students",
    aspect: "landscape",
    width: 1200,
    height: 800,
  },
  {
    id: "gal-5",
    title: "Greenroom & Crew Victory",
    year: "2025",
    category: "Backstage",
    caption: "Pre-show line check and stage crew celebration.",
    src: "/gallery/5.svg",
    alt: "Student organizing crew celebrating backstage at UTOPIA",
    aspect: "portrait",
    width: 800,
    height: 1050,
  },
  {
    id: "gal-6",
    title: "Closing Night Crowd",
    year: "2024",
    category: "Crowd",
    caption: "Closing night anthem with visiting college contingents.",
    src: "/gallery/8.svg",
    alt: "Night festival audience facing dramatic concert smoke jets and amber stage lighting",
    aspect: "landscape",
    width: 1200,
    height: 800,
  },
  {
    id: "gal-7",
    title: "Cypher Crew Choreography",
    year: "2026",
    category: "Dance",
    caption: "Street freestyle & synchronized crew finals under backlit stage rigs.",
    src: "/gallery/20.svg",
    alt: "Backlit dance crew performing synchronized street choreography on stage",
    aspect: "square",
    width: 900,
    height: 900,
  },
  {
    id: "gal-8",
    title: "Percussion & Stage Rig",
    year: "2024",
    category: "Stage",
    caption: "Live percussionist under stage lighting rig.",
    src: "/gallery/13.svg",
    alt: "Drummer performing close-up under live festival spotlights",
    aspect: "portrait",
    width: 800,
    height: 1050,
  },
];

/** Serves pre-optimized local WebP gallery photos (`public/images/gallery/*.webp`) directly via Vercel Edge CDN. */
const cld = (name: string) => `/images/gallery/${name}.webp`;

export const GALLERY_CLUSTERS: GalleryCluster[] = [
  {
    id: "cl-1",
    title: "Main Stage & Live Bands",
    year: "2026",
    category: "Stage",
    tags: ["LIVE BANDS", "LIGHT RIG", "PRO-SHOW"],
    summary: "Crimson floodlights, live band sets, and high-voltage stage energy across the main UTOPIA stage.",
    frames: [
      { src: cld("01-band-wide-red-stage-ritambhar"), label: "Red Stage Live Band" },
      { src: cld("04-band-crowd-phones-red-beams-anish"), label: "Crowd Lights & Red Beams" },
      { src: cld("12-vocalist-reaching-to-crowd-anish"), label: "Vocalist Reaching Crowd" },
      { src: cld("10-guitarist-neon-backdrop-archishman"), label: "Neon Backdrop Guitarist" },
      { src: cld("13-drummer-closeup-prarthona"), label: "Drummer Live Closeup" },
      { src: cld("31-band-wide-stage-blue-lights-abhrojit"), label: "Blue Wash Full Band" },
    ],
  },
  {
    id: "cl-2",
    title: "Classical & Folk Dance",
    year: "2026",
    category: "Dance",
    tags: ["CLASSICAL", "FOLK", "CHOREOGRAPHY"],
    summary: "Classical soloists and folk performers commanding the mandala-lit stage.",
    frames: [
      { src: cld("14-classical-dancer-mandala-wide-ritambhar"), label: "Mandala Classical Wide" },
      { src: cld("15-classical-dancer-closeup-abhrojit"), label: "Classical Expression Closeup" },
      { src: cld("16-dancer-gold-saree-jeebak"), label: "Gold Saree Stage Grace" },
      { src: cld("38-classical-dancer-blue-costume-ritambhar"), label: "Classical In Blue" },
      { src: cld("40-folk-dance-couple-yellow-abhrojit"), label: "Folk Duo In Yellow" },
      { src: cld("24-solo-dancer-swirl-backdrop-archishman"), label: "Swirl Backdrop Solo" },
    ],
  },
  {
    id: "cl-3",
    title: "Headline Vocals",
    year: "2026",
    category: "Music",
    tags: ["LIVE MUSIC", "VOCALS", "STAGE"],
    summary: "Starry blue stage lighting, confetti, smoke jets, and energetic live vocal moments.",
    frames: [
      { src: cld("06-singer-blue-starry-lights-jeebak"), label: "Blue Starry Stage Lights" },
      { src: cld("07-singer-confetti-prarthona"), label: "Confetti Encore Drop" },
      { src: cld("08-singer-smoke-jets-crowd-anish"), label: "Smoke Jets & Crowd" },
      { src: cld("09-singer-blue-stage-snehamoy"), label: "Blue Stage Vocalist" },
      { src: cld("11-vocalist-pointing-pink-stage-anirban"), label: "Pink Stage Vocalist" },
      { src: cld("03-singer-light-beams-wide-abhrojit"), label: "Spotlight Beam Solo" },
    ],
  },
  {
    id: "cl-4",
    title: "Fashion Showcase Runway",
    year: "2026",
    category: "Stage",
    tags: ["FASHION WALK", "STYLE", "FINALE"],
    summary: "Student models walking the UTOPIA fashion showcase.",
    frames: [
      { src: cld("26-fashion-walk-gold-lehenga-prarthona"), label: "Gold Lehenga Runway Walk" },
      { src: cld("27-fashion-walk-couple-dip-jeebak"), label: "Couple Runway Dip" },
      { src: cld("28-fashion-show-group-finale-jeebak"), label: "Fashion Finale Lineup" },
      { src: cld("45-fashion-walk-duo-dresses-jeebak"), label: "Runway Duo In Dresses" },
      { src: cld("46-fashion-walk-white-kurta-jeebak"), label: "White Kurta Walk" },
      { src: cld("47-fashion-walk-couple-lehenga-jeebak"), label: "Lehenga Couple Walk" },
    ],
  },
  {
    id: "cl-5",
    title: "Crew Choreography",
    year: "2026",
    category: "Dance",
    tags: ["HIP-HOP", "CONTEMPORARY", "CREW"],
    summary: "Midair leaps, backlit hip-hop formations, and full-crew group choreography.",
    frames: [
      { src: cld("02-group-dance-wide-stage-lights-abhrojit"), label: "Wide Stage Crew Lights" },
      { src: cld("18-duo-dance-midair-ritambhar"), label: "Midair Duo Leap" },
      { src: cld("19-duo-dance-arms-raised-trisa"), label: "Synchronized Duo Arms" },
      { src: cld("20-hiphop-crew-backlit-prarthona"), label: "Backlit Hip-Hop Crew" },
      { src: cld("23-group-dance-expressive-archishman"), label: "Expressive Group Formation" },
      { src: cld("44-group-dance-pink-backdrop-archishman"), label: "Pink Backdrop Group Dance" },
    ],
  },
  {
    id: "cl-6",
    title: "Saree Ensembles & Solos",
    year: "2026",
    category: "Dance",
    tags: ["SAREE", "SOLO", "ENSEMBLE"],
    summary: "Saree ensembles, solo performers, and smiling stage moments.",
    frames: [
      { src: cld("22-group-dance-sarees-pose-abhrojit"), label: "Saree Ensemble Pose" },
      { src: cld("41-dancers-sarees-blue-backdrop-archishman"), label: "Sarees On Blue Backdrop" },
      { src: cld("42-dancers-black-sarees-jeebak"), label: "Black Saree Dancers" },
      { src: cld("17-dancer-green-lehenga-anish"), label: "Green Lehenga Spin" },
      { src: cld("21-dancer-smiling-skull-backdrop-abhrojit"), label: "Backdrop Solo Smile" },
      { src: cld("43-solo-dancer-black-outfit-jeebak"), label: "Solo In Black" },
    ],
  },
  {
    id: "cl-7",
    title: "Guitar, Bass & Drums",
    year: "2026",
    category: "Music",
    tags: ["GUITAR", "PERCUSSION", "VOCALS"],
    summary: "Guitar and bass riffs, drum silhouettes, and solo singers under concert beams.",
    frames: [
      { src: cld("32-vocalist-guitarist-spotlights-archishman"), label: "Vocalist & Guitarist Spotlights" },
      { src: cld("33-guitarist-city-backdrop-jeebak"), label: "City Backdrop Guitarist" },
      { src: cld("34-bassist-painted-backdrop-jeebak"), label: "Bassist On Painted Backdrop" },
      { src: cld("37-drummer-silhouette-backdrop-ritambhar"), label: "Drummer Silhouette" },
      { src: cld("35-singer-red-top-abhrojit"), label: "Singer In Red" },
      { src: cld("36-singer-white-dress-trisa"), label: "Singer In White" },
    ],
  },
  {
    id: "cl-8",
    title: "Campus & Crew Spirit",
    year: "2026",
    category: "Backstage",
    tags: ["VOLUNTEERS", "TEAM", "CAMPUS"],
    summary: "Organizers, performers, and daytime campus crowds making every moment of UTOPIA happen.",
    frames: [
      { src: cld("05-crew-celebration-on-stage-archishman"), label: "Stage Crew Victory" },
      { src: cld("48-volunteers-group-candid-prarthona"), label: "Volunteers Together" },
      { src: cld("30-candid-volunteer-smile-shreyanshu-mishra"), label: "Volunteer Candid Smile" },
      { src: cld("29-crowd-daytime-campus-ritambhar"), label: "Daytime Campus Crowd" },
      { src: cld("25-trio-on-stage-snow-backdrop-jeebak"), label: "Trio On Stage" },
      { src: cld("39-duo-dance-pose-gold-backdrop-ritambhar"), label: "Duo Pose Gold Backdrop" },
    ],
  },
];

// ============================================================================
// 7. CONTACT
// ============================================================================

export interface CoordinatorContact {
  id: string;
  name: string;
  role: string;
  email: string;
  phone?: string;
  focus?: string;
}

export const COORDINATOR_CONTACTS: CoordinatorContact[] = [
  {
    id: "cc-1",
    name: "UTOPIA 2K27 Official Desk",
    role: "Cultural Program Committee",
    email: "utopiaculturalfestmckvie@gmail.com",
    focus: "General queries, event participation, sponsorships & campus coordination",
  },
  {
    id: "cc-2",
    name: "Mr. Argha Kamal Saha",
    role: "Program Coordinator",
    email: "arghakamal.527@gmail.com",
    phone: "+91 78907 35867",
  },
  {
    id: "cc-3",
    name: "Mr. Avinandan Chakraborty",
    role: "Program Coordinator",
    email: "avinandan011@gmail.com",
    phone: "+91 91239 80172",
  },
  {
    id: "cc-4",
    name: "Mr. Ratul Khan",
    role: "Program Coordinator",
    email: "khanratul8777@gmail.com",
    phone: "+91 87775 23220",
  },
  {
    id: "cc-5",
    name: "Mr. Anirudha Patra",
    role: "Program Coordinator",
    email: "patraanirudha9@gmail.com",
    phone: "+91 98749 28126",
  },
  {
    id: "cc-6",
    name: "Ms. Megha Bhattacharjee",
    role: "Program Coordinator",
    email: "studmb5@gmail.com",
    phone: "+91 74391 34600",
  },
];

export const INQUIRY_TOPICS = [
  "Event Participation",
  "Sponsorship / Partnership",
  "Media / Press Pass",
  "General Question",
] as const;

export interface FacultyCoordinator {
  id: string;
  name: string;
  role: string;
  phone: string;
}

export const FACULTY_COORDINATORS: FacultyCoordinator[] = [
  {
    id: "fc-1",
    name: "Mr. Surojit Bhattacharyya",
    role: "Faculty Coordinator",
    phone: "+91 98747 34389",
  },
  {
    id: "fc-2",
    name: "Mr. Soham Goswami",
    role: "Faculty Coordinator",
    phone: "+91 93314 84398",
  },
];

export const PRODUCTION_QUOTATION = {
  badge: "Official Production Notice · UTOPIA 2K27",
  title: "Production & Stage Quotation",
  subtitle:
    "Event production companies interested in stage, sound, lighting, and event production for UTOPIA 2K27 at MCKV Institute of Engineering may review the quotation document and submit their proposal below.",
  documentUrl:
    "https://drive.google.com/uc?export=download&id=1Oj5Bgsb1A9VRbUX5nRAWj6G8Gmdeo-Nn",
  documentLabel: "Download Quotation Document",
  email: "utopia@mckvie.edu.in",
  instructions: [
    "Open and review the official quotation Google Document carefully for complete production requirements and specifications.",
    "Prepare an itemized quotation covering stage, sound, lighting, power/setup, taxes, and on-site technical support.",
    "Submit your quotation and email official correspondence or soft copies to utopia@mckvie.edu.in.",
    "For any technical or site-visit queries, please email utopia@mckvie.edu.in.",
  ],
} as const;

export const CONTACT_META = {
  responseTime: "Official Cultural Program Correspondence",
  officeHours: "MCKV Institute of Engineering, Liluah, Howrah",
  campusLabel: "MCKV Institute of Engineering",
  campusAddress: "243, G. T. Road (North), Liluah, Howrah, West Bengal – 711204",
  collegeWebsiteUrl: "https://www.mckvie.edu.in/",
  mapsUrl: MCKVIE_MAPS_URL,
};
