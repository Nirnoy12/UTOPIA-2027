export type EventCategory =
  | "Singing Competition"
  | "Dance Competition"
  | "Fashion Show"
  | "Live Band Performance"
  | "Non-Fire Cooking"
  | "Cosplay"
  | "Art from Waste"
  | "Live Performance";

export type EventDayTrack = "day-1" | "day-2" | "offstage";

export interface EventItem {
  id: string;
  slug: string;
  serial: string;
  title: string;
  /** Plain-language subtitle kept visible on every card and detail view */
  subtitle: string;
  category: EventCategory;
  /** Track grouping for On-Stage, Live Performances, and Off-Stage */
  dayTrack: EventDayTrack;
  tagline: string;
  description: string;
  rules: string[];
  prizePool: string;
  teamSize: string;
  dateLabel: string;
  timeLabel: string;
  venue: string;
  registrationUrl: string;
  featured: boolean;
  image: string;
  isTBA?: boolean;
}

export const EVENT_CATEGORIES: Array<"All" | EventCategory> = [
  "All",
  "Singing Competition",
  "Dance Competition",
  "Fashion Show",
  "Live Band Performance",
  "Non-Fire Cooking",
  "Cosplay",
  "Art from Waste",
  "Live Performance",
];

export const EVENTS_DATA: EventItem[] = [
  // ======================== ON-STAGE EVENTS (4 COMPETITIONS) ========================
  {
    id: "ev-on-1",
    slug: "octet",
    serial: "#01",
    title: "OCTET",
    subtitle: "Singing Competition",
    category: "Singing Competition",
    dayTrack: "day-1",
    tagline: "A platform for talented singers to showcase their vocal abilities and musical creativity.",
    description:
      "A platform for talented singers to showcase their vocal abilities and musical creativity.",
    rules: [
      "Detailed rules, judging criteria, and registration guidelines will be announced soon.",
    ],
    prizePool: "Announcing Soon",
    teamSize: "Announcing Soon",
    dateLabel: "29 – 30 January 2027",
    timeLabel: "Announcing Soon",
    venue: "Main Stage · MCKV Institute of Engineering",
    registrationUrl: "/revealing-soon",
    featured: true,
    image: "/images/art/baithak-dusk.jpg",
  },
  {
    id: "ev-on-2",
    slug: "flight-of-feet",
    serial: "#02",
    title: "FLIGHT OF FEET",
    subtitle: "Dance Competition",
    category: "Dance Competition",
    dayTrack: "day-1",
    tagline: "A celebration of rhythm, movement, choreography, and dance talent.",
    description:
      "A celebration of rhythm, movement, choreography, and dance talent.",
    rules: [
      "Detailed rules, judging criteria, and registration guidelines will be announced soon.",
    ],
    prizePool: "Announcing Soon",
    teamSize: "Announcing Soon",
    dateLabel: "29 – 30 January 2027",
    timeLabel: "Announcing Soon",
    venue: "Main Stage · MCKV Institute of Engineering",
    registrationUrl: "/revealing-soon",
    featured: true,
    image: "/images/art/dance-nritya.jpg",
  },
  {
    id: "ev-on-3",
    slug: "l-allure",
    serial: "#03",
    title: "L'ALLURE",
    subtitle: "Fashion Show",
    category: "Fashion Show",
    dayTrack: "day-1",
    tagline: "A fashion showcase celebrating style, confidence, creativity, and individuality.",
    description:
      "A fashion showcase celebrating style, confidence, creativity, and individuality.",
    rules: [
      "Detailed rules, judging criteria, and registration guidelines will be announced soon.",
    ],
    prizePool: "Announcing Soon",
    teamSize: "Announcing Soon",
    dateLabel: "29 – 30 January 2027",
    timeLabel: "Announcing Soon",
    venue: "Main Stage · MCKV Institute of Engineering",
    registrationUrl: "/revealing-soon",
    featured: true,
    image: "/images/art/fashion-vastra.jpg",
  },
  {
    id: "ev-on-4",
    slug: "band-performance",
    serial: "#04",
    title: "BAND PERFORMANCE",
    subtitle: "Live Band Performance",
    category: "Live Band Performance",
    dayTrack: "day-1",
    tagline: "A musical platform showcasing the talent, instrumental skills, and stage presence of musical bands.",
    description:
      "A musical platform showcasing the talent, instrumental skills, and stage presence of musical bands.",
    rules: [
      "Detailed rules, judging criteria, and registration guidelines will be announced soon.",
    ],
    prizePool: "Announcing Soon",
    teamSize: "Announcing Soon",
    dateLabel: "29 – 30 January 2027",
    timeLabel: "Announcing Soon",
    venue: "Main Stage · MCKV Institute of Engineering",
    registrationUrl: "/revealing-soon",
    featured: false,
    image: "/images/art/music-alaap.jpg",
  },

  // ======================== LIVE PERFORMANCES (3 ATTRACTIONS) ========================
  {
    id: "ev-live-1",
    slug: "artist-performance",
    serial: "#05",
    title: "ARTIST PERFORMANCE",
    subtitle: "Guest Artist · Announcing Soon",
    category: "Live Performance",
    dayTrack: "day-2",
    tagline: "One guest artist performing live at UTOPIA 2K27. Identity undisclosed until official announcement.",
    description:
      "UTOPIA 2K27 will feature a major live performance by one guest artist. The artist's identity remains undisclosed until officially announced.",
    rules: [
      "Guest artist identity and performance schedule will be announced soon.",
    ],
    prizePool: "Live Attraction",
    teamSize: "Guest Artist",
    dateLabel: "29 – 30 January 2027",
    timeLabel: "Announcing Soon",
    venue: "MCKV Institute of Engineering, Liluah, Howrah",
    registrationUrl: "/revealing-soon",
    featured: true,
    image: "/images/art/music-alaap.jpg",
    isTBA: true,
  },
  {
    id: "ev-live-2",
    slug: "live-band-attraction",
    serial: "#06",
    title: "BAND PERFORMANCE",
    subtitle: "Musical Band · Announcing Soon",
    category: "Live Performance",
    dayTrack: "day-2",
    tagline: "One musical band performing live at UTOPIA 2K27. Identity undisclosed until official announcement.",
    description:
      "UTOPIA 2K27 will feature a major live performance by one musical band. The band's identity remains undisclosed until officially announced.",
    rules: [
      "Musical band identity and performance schedule will be announced soon.",
    ],
    prizePool: "Live Attraction",
    teamSize: "Musical Band",
    dateLabel: "29 – 30 January 2027",
    timeLabel: "Announcing Soon",
    venue: "MCKV Institute of Engineering, Liluah, Howrah",
    registrationUrl: "/revealing-soon",
    featured: false,
    image: "/images/art/hero-courtyard.jpg",
    isTBA: true,
  },
  {
    id: "ev-live-3",
    slug: "dj-performance",
    serial: "#07",
    title: "DJ PERFORMANCE",
    subtitle: "DJ Night · Announcing Soon",
    category: "Live Performance",
    dayTrack: "day-2",
    tagline: "One DJ performing live at UTOPIA 2K27. Identity undisclosed until official announcement.",
    description:
      "UTOPIA 2K27 will feature a major live performance by one DJ. The DJ's identity remains undisclosed until officially announced.",
    rules: [
      "DJ identity and performance schedule will be announced soon.",
    ],
    prizePool: "Live Attraction",
    teamSize: "DJ Set",
    dateLabel: "29 – 30 January 2027",
    timeLabel: "Announcing Soon",
    venue: "MCKV Institute of Engineering, Liluah, Howrah",
    registrationUrl: "/revealing-soon",
    featured: false,
    image: "/images/art/sponsor-stage.jpg",
    isTBA: true,
  },

  // ======================== OFF-STAGE EVENTS (3 COMPETITIONS) ========================
  {
    id: "ev-off-1",
    slug: "raw-and-relish",
    serial: "#08",
    title: "RAW AND RELISH",
    subtitle: "Non-Fire Cooking",
    category: "Non-Fire Cooking",
    dayTrack: "offstage",
    tagline: "A culinary competition where participants showcase their creativity and cooking skills without using fire.",
    description:
      "A culinary competition where participants showcase their creativity and cooking skills without using fire.",
    rules: [
      "Detailed rules, judging criteria, and registration guidelines will be announced soon.",
    ],
    prizePool: "Announcing Soon",
    teamSize: "Announcing Soon",
    dateLabel: "29 – 30 January 2027",
    timeLabel: "Announcing Soon",
    venue: "MCKV Institute of Engineering, Liluah, Howrah",
    registrationUrl: "/revealing-soon",
    featured: false,
    image: "/images/art/gallery-craft.jpg",
  },
  {
    id: "ev-off-2",
    slug: "fandom-forge",
    serial: "#09",
    title: "FANDOM FORGE",
    subtitle: "Cosplay",
    category: "Cosplay",
    dayTrack: "offstage",
    tagline: "A celebration of fandom and imagination where participants bring their favourite fictional characters to life through costumes and performances.",
    description:
      "A celebration of fandom and imagination where participants bring their favourite fictional characters to life through costumes and performances.",
    rules: [
      "Detailed rules, judging criteria, and registration guidelines will be announced soon.",
    ],
    prizePool: "Announcing Soon",
    teamSize: "Announcing Soon",
    dateLabel: "29 – 30 January 2027",
    timeLabel: "Announcing Soon",
    venue: "MCKV Institute of Engineering, Liluah, Howrah",
    registrationUrl: "/revealing-soon",
    featured: false,
    image: "/images/art/gallery-theatre.jpg",
  },
  {
    id: "ev-off-3",
    slug: "scrap-culture",
    serial: "#10",
    title: "SCRAP CULTURE",
    subtitle: "Art from Waste",
    category: "Art from Waste",
    dayTrack: "offstage",
    tagline: "An artistic competition encouraging participants to transform discarded materials into creative and meaningful artwork.",
    description:
      "An artistic competition encouraging participants to transform discarded materials into creative and meaningful artwork.",
    rules: [
      "Detailed rules, judging criteria, and registration guidelines will be announced soon.",
    ],
    prizePool: "Announcing Soon",
    teamSize: "Announcing Soon",
    dateLabel: "29 – 30 January 2027",
    timeLabel: "Announcing Soon",
    venue: "MCKV Institute of Engineering, Liluah, Howrah",
    registrationUrl: "/revealing-soon",
    featured: false,
    image: "/images/art/gallery-crowd.jpg",
  },
];
