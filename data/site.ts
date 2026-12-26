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

export type TeamGroup = "Program Coordinators" | "Event Coordinators";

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
}

export const TEAM_GROUPS: TeamGroup[] = [
  "Program Coordinators",
  "Event Coordinators",
];

export const TEAM_DATA: TeamMember[] = [
  {
    id: "tm-1",
    name: "Mr. Argha Kamal Saha",
    role: "Program Coordinator",
    group: "Program Coordinators",
    department: "UTOPIA 2K27",
    image: "",
    email: "arghakamal.527@gmail.com",
    phone: "+91 78907 35867",
  },
  {
    id: "tm-2",
    name: "Mr. Avinandan Chakraborty",
    role: "Program Coordinator",
    group: "Program Coordinators",
    department: "UTOPIA 2K27",
    image: "",
    email: "avinandan011@gmail.com",
    phone: "+91 91239 80172",
  },
  {
    id: "tm-3",
    name: "Mr. Ratul Khan",
    role: "Program Coordinator",
    group: "Program Coordinators",
    department: "UTOPIA 2K27",
    image: "",
    email: "khanratul8777@gmail.com",
    phone: "+91 87775 23220",
  },
  {
    id: "tm-4",
    name: "Debi Naskar",
    role: "Flight of Feet Coordinator",
    group: "Event Coordinators",
    department: "4th Year, IT",
    image: "",
    phone: "+91 8100030287",
  },
  {
    id: "tm-5",
    name: "Kaushani Chandra",
    role: "Flight of Feet Coordinator",
    group: "Event Coordinators",
    department: "4th Year, IT",
    image: "",
    phone: "+91 8240362076",
  },
  {
    id: "tm-6",
    name: "Srijani Manna",
    role: "Flight of Feet Coordinator",
    group: "Event Coordinators",
    department: "4th Year, ECE",
    image: "",
    phone: "+91 9903990490",
  },
  {
    id: "tm-7",
    name: "Ritika Barui",
    role: "L'Allure Coordinator",
    group: "Event Coordinators",
    department: "Fashion Show",
    image: "",
    phone: "+91 78902 52582",
  },
  {
    id: "tm-8",
    name: "Ayush Samanta",
    role: "L'Allure Coordinator",
    group: "Event Coordinators",
    department: "Fashion Show",
    image: "",
    phone: "+91 70034 59443",
  },
  {
    id: "tm-9",
    name: "Hindola Ghosh",
    role: "Octet & Band Coordinator",
    group: "Event Coordinators",
    department: "Music Competition",
    image: "",
    phone: "+91 9547096134",
  },
  {
    id: "tm-10",
    name: "Joyita Chakraborty",
    role: "Octet & Band Coordinator",
    group: "Event Coordinators",
    department: "Music Competition",
    image: "",
    phone: "+91 8240688097",
  },
  {
    id: "tm-11",
    name: "Subhronil Chakraborty",
    role: "Octet & Band Coordinator",
    group: "Event Coordinators",
    department: "Music Competition",
    image: "",
    phone: "+91 8961630142",
  },
  {
    id: "tm-12",
    name: "Tamojit Hatua",
    role: "Octet & Band Coordinator",
    group: "Event Coordinators",
    department: "Music Competition",
    image: "",
    phone: "+91 8420925735",
  },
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
