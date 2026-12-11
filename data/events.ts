// FAKE DATA — Replace placeholder event descriptions, rules, prizes, venues, and links before launch.

export type EventCategory =
  | "Dance"
  | "Music"
  | "Fashion"
  | "Literary"
  | "Gaming"
  | "Other";

export type EventDayTrack = "day-1" | "day-2" | "offstage";

export interface EventItem {
  id: string;
  slug: string;
  serial: string;
  title: string;
  /** Plain-language subtitle kept visible on every card and detail view */
  subtitle: string;
  category: EventCategory;
  /** Day grouping for the Choose Your Day / Combined Off-Stage experience */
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
  "Dance",
  "Music",
  "Fashion",
  "Literary",
  "Gaming",
  "Other",
];

export const EVENTS_DATA: EventItem[] = [
  // ======================== DAY 1 STAGE (20 JAN 2027) ========================
  {
    id: "ev-1",
    slug: "nritya-sangram",
    serial: "#01",
    title: "Nritya Sangram",
    subtitle: "Group Dance Showcase",
    category: "Dance",
    dayTrack: "day-1",
    tagline: "Inter-college choreographed crew battle under full courtyard stage lighting.",
    description:
      "Our flagship street, folk-fusion, and contemporary crew dance showcase. Teams bring tightly rehearsed formations, storytelling, and rhythmic footwork before guest choreographers.",
    rules: [
      "Team size between 6 and 18 dancers plus 1 backstage sound lead.",
      "Performance duration: 5 to 8 minutes including stage setup.",
      "Pre-submitted audio track required 48 hours prior to opening morning.",
      "No pyrotechnics, glass, or floor-damaging props permitted.",
    ],
    prizePool: "₹85,000 + Trophy",
    teamSize: "6 – 18 Members",
    dateLabel: "20 Jan 2027 (Tentative)",
    timeLabel: "05:30 PM",
    venue: "Main Amphitheatre (TBA)",
    registrationUrl: "https://forms.gle/REPLACE_EVENT_REG",
    featured: true,
    image: "/images/art/dance-nritya.jpg",
  },
  {
    id: "ev-2",
    slug: "alaap-and-distortion",
    serial: "#02",
    title: "Alaap & Distortion",
    subtitle: "Battle of Bands",
    category: "Music",
    dayTrack: "day-1",
    tagline: "Original compositions, classical crossovers, and live college band sets.",
    description:
      "College bands take over the main concert rig with full backline support. Judged on live musicianship, vocal presence, original arrangement, and audience pulse.",
    rules: [
      "Minimum 3 and maximum 7 performing musicians on stage.",
      "Total slot of 15 minutes (including 4 minutes soundcheck).",
      "At least one original composition strongly encouraged.",
      "Standard drum kit, guitar amps, and vocal mics provided.",
    ],
    prizePool: "₹90,000 + Studio Session",
    teamSize: "3 – 7 Members",
    dateLabel: "20 Jan 2027 (Tentative)",
    timeLabel: "07:15 PM",
    venue: "Main Amphitheatre (TBA)",
    registrationUrl: "https://forms.gle/REPLACE_EVENT_REG",
    featured: true,
    image: "/images/art/music-alaap.jpg",
  },
  {
    id: "ev-4",
    slug: "mudra-cypher",
    serial: "#03",
    title: "Mudra Cypher",
    subtitle: "1v1 Freestyle Cypher",
    category: "Dance",
    dayTrack: "day-1",
    tagline: "Knockout hip-hop, popping, krump & classical fusion floor face-offs.",
    description:
      "Raw 1-on-1 knockouts spun live at center circle. Dancers improvise on the spot across genres and tempos in electric 45-second exchanges.",
    rules: [
      "Solo entry only; preliminary cypher selects top 16 movers.",
      "Live percussion and DJ tracks cued randomly.",
      "Zero physical contact or circle obstruction allowed.",
    ],
    prizePool: "₹35,000",
    teamSize: "Solo",
    dateLabel: "20 Jan 2027 (Tentative)",
    timeLabel: "02:00 PM",
    venue: "Central Courtyard (TBA)",
    registrationUrl: "https://forms.gle/REPLACE_EVENT_REG",
    featured: false,
    image: "/images/art/dance-cypher.jpg",
  },
  {
    id: "ev-10",
    slug: "nukkad-natak",
    serial: "#04",
    title: "Nukkad Natak",
    subtitle: "Street Theatre Ensemble",
    category: "Other",
    dayTrack: "day-1",
    tagline: "High-energy open-circle acoustic street plays tackling youth & civic themes.",
    description:
      "Visiting theatre societies gather an unamplified 360-degree courtyard audience using live dholak cues, chorus formations, and razor-sharp satire.",
    rules: [
      "Team size: 10 to 20 performers including percussionists.",
      "Strictly acoustic — no microphones or pre-recorded tracks.",
      "Performance window: 12 minutes maximum.",
    ],
    prizePool: "₹45,000",
    teamSize: "10 – 20 Members",
    dateLabel: "20 Jan 2027 (Tentative)",
    timeLabel: "03:45 PM",
    venue: "South Courtyard Circle (TBA)",
    registrationUrl: "https://forms.gle/REPLACE_EVENT_REG",
    featured: false,
    image: "/images/art/gallery-theatre.jpg",
  },
  {
    id: "ev-11",
    slug: "taal-yatra",
    serial: "#05",
    title: "Taal-Yatra",
    subtitle: "Rhythm & Percussion Duel",
    category: "Music",
    dayTrack: "day-1",
    tagline: "Live tabla, dholak, beatbox, and drum-kit improvisational face-offs.",
    description:
      "Classical percussion meets campus beatboxing in timed tempo challenges calibrated around syncopated laykari and crowd energy.",
    rules: [
      "Solo or Duo instrumental/vocal-percussion acts.",
      "Acoustic miking provided; artists bring handheld percussion.",
      "Maximum set length: 6 minutes.",
    ],
    prizePool: "₹30,000",
    teamSize: "1 – 2 Members",
    dateLabel: "20 Jan 2027 (Tentative)",
    timeLabel: "01:00 PM",
    venue: "Courtyard Pavilion (TBA)",
    registrationUrl: "https://forms.gle/REPLACE_EVENT_REG",
    featured: false,
    image: "/images/art/hero-courtyard.jpg",
  },

  // ======================== DAY 2 STAGE (21 JAN 2027) ========================
  {
    id: "ev-3",
    slug: "vastra-katha",
    serial: "#06",
    title: "Vastra-Katha",
    subtitle: "Concept Fashion Walk",
    category: "Fashion",
    dayTrack: "day-2",
    tagline: "Campus couture walk weaving regional handloom inspiration with modern silhouettes.",
    description:
      "Where college fashion collectives present themed capsule lines built around sustainable textiles, sculptural silhouettes, and theatrical lighting cues.",
    rules: [
      "8 to 14 models plus optional designer & cue coordinator.",
      "Stage walk limit: 9 minutes maximum.",
      "Concept note (150 words) must be submitted before prelims.",
      "Props must clear the stage within 60 seconds after exit.",
    ],
    prizePool: "₹70,000 + Portfolio Shoot",
    teamSize: "8 – 14 Members",
    dateLabel: "21 Jan 2027 (Tentative)",
    timeLabel: "06:00 PM",
    venue: "Main Amphitheatre (TBA)",
    registrationUrl: "https://forms.gle/REPLACE_EVENT_REG",
    featured: true,
    image: "/images/art/fashion-vastra.jpg",
  },
  {
    id: "ev-5",
    slug: "baithak-unplugged",
    serial: "#07",
    title: "Baithak Unplugged",
    subtitle: "Acoustic Sessions",
    category: "Music",
    dayTrack: "day-2",
    tagline: "Intimate afternoon vocals, strings, and hand percussion under open skies.",
    description:
      "Stripped-back musicality spotlighting songwriting, harmonies, and acoustic strings in an open-lawn listening circle.",
    rules: [
      "Solo or Duo (maximum 2 performers).",
      "Acoustic or semi-acoustic instruments only; no pre-recorded backing tracks.",
      "Maximum stage time: 6 minutes.",
    ],
    prizePool: "₹30,000",
    teamSize: "1 – 2 Members",
    dateLabel: "21 Jan 2027 (Tentative)",
    timeLabel: "12:30 PM",
    venue: "Acoustic Lawn (TBA)",
    registrationUrl: "https://forms.gle/REPLACE_EVENT_REG",
    featured: false,
    image: "/images/art/baithak-dusk.jpg",
  },
  {
    id: "ev-12",
    slug: "dastak-solo",
    serial: "#08",
    title: "Dastak Solo",
    subtitle: "Classical & Contemporary Solo",
    category: "Dance",
    dayTrack: "day-2",
    tagline: "Expressive solo storytelling across classical idioms and modern floorwork.",
    description:
      "Individual dancers command the Day 2 stage with emotive abhinaya, classical geometry, or experimental contemporary choreography.",
    rules: [
      "Solo performer only.",
      "Duration: 3.5 to 5 minutes.",
      "Live accompaniment or clean digital track permitted.",
    ],
    prizePool: "₹28,000",
    teamSize: "Solo",
    dateLabel: "21 Jan 2027 (Tentative)",
    timeLabel: "03:30 PM",
    venue: "Central Courtyard (TBA)",
    registrationUrl: "https://forms.gle/REPLACE_EVENT_REG",
    featured: false,
    image: "/images/art/dance-nritya.jpg",
  },
  {
    id: "ev-9",
    slug: "raat-mehfil",
    serial: "#09",
    title: "Raat-Mehfil",
    subtitle: "Closing Pro-Show Headliner (TBA)",
    category: "Music",
    dayTrack: "day-2",
    tagline: "Headline artist reveal locked until the official 2027 theme launch.",
    description:
      "Full details for our closing night live headline set will be unveiled right alongside the 2027 festival theme and Title sponsorship announcement.",
    rules: [
      "Entry via official UTOPIA 2027 festival pass / partner invites.",
      "Headline artist & final stage schedule announcing soon.",
    ],
    prizePool: "Pro-Show",
    teamSize: "Open Audience",
    dateLabel: "21 Jan 2027 (Tentative)",
    timeLabel: "TBA",
    venue: "Main Amphitheatre (TBA)",
    registrationUrl: "https://forms.gle/REPLACE_EVENT_REG",
    featured: false,
    image: "/images/art/sponsor-stage.jpg",
    isTBA: true,
  },

  // ======================== COMBINED OFF-STAGE (DAY 1 & DAY 2) ========================
  {
    id: "ev-6",
    slug: "tarkash",
    serial: "#10",
    title: "Tarkash",
    subtitle: "Parliamentary Debate",
    category: "Literary",
    dayTrack: "offstage",
    tagline: "Rapid-rebuttal policy, culture, and arts debate for razor-sharp speakers.",
    description:
      "Two-member college teams clash across contemporary society, cultural stewardship, and ethics motions with live floor interjections.",
    rules: [
      "Teams of 2 speakers per visiting college.",
      "Motion announced 20 minutes prior to each knockout round.",
      "4 minutes constructive speech + 2 minutes rebuttal.",
    ],
    prizePool: "₹25,000",
    teamSize: "2 Members",
    dateLabel: "20 Jan 2027 (Day 1 · Off-Stage)",
    timeLabel: "11:00 AM",
    venue: "Seminar Hall A (TBA)",
    registrationUrl: "https://forms.gle/REPLACE_EVENT_REG",
    featured: false,
    image: "/images/art/gallery-theatre.jpg",
  },
  {
    id: "ev-7",
    slug: "chakravyuh",
    serial: "#11",
    title: "Chakravyuh",
    subtitle: "Esports & Arena Cup",
    category: "Gaming",
    dayTrack: "offstage",
    tagline: "5v5 tactical arena bracket across both days with live casting.",
    description:
      "Competitive inter-college esports tournament broadcast live beside sponsor gear stalls and bracket knockout boards.",
    rules: [
      "5 active players + 1 optional substitute per squad.",
      "Valid college ID mandatory for all registered players.",
      "Match lobby rulings enforced by arena stewards.",
    ],
    prizePool: "₹60,000 + Gear",
    teamSize: "5 Members",
    dateLabel: "20–21 Jan 2027 (Both Days)",
    timeLabel: "10:00 AM",
    venue: "Esports Arena (TBA)",
    registrationUrl: "https://forms.gle/REPLACE_EVENT_REG",
    featured: false,
    image: "/images/art/gallery-crowd.jpg",
  },
  {
    id: "ev-8",
    slug: "chalachitra",
    serial: "#12",
    title: "Chalachitra",
    subtitle: "48-Hour Campus Film",
    category: "Other",
    dayTrack: "offstage",
    tagline: "Short festival reel capture & editing sprint premiered before closing night.",
    description:
      "Student filmmakers shoot, score, and cut a 90-second documentary story around UTOPIA grounds, screened on the amphitheatre LED wall.",
    rules: [
      "Teams of 1 to 3 creators.",
      "90-second final cut in vertical or widescreen format.",
      "All footage must be original and filmed during festival hours.",
    ],
    prizePool: "₹25,000",
    teamSize: "1 – 3 Members",
    dateLabel: "20–21 Jan 2027 (Both Days)",
    timeLabel: "03:00 PM",
    venue: "Media Lab (TBA)",
    registrationUrl: "https://forms.gle/REPLACE_EVENT_REG",
    featured: false,
    image: "/images/art/gallery-craft.jpg",
  },
  {
    id: "ev-13",
    slug: "rangreza",
    serial: "#13",
    title: "Rangreza",
    subtitle: "Live Street Mural & Folk Canvas",
    category: "Other",
    dayTrack: "offstage",
    tagline: "Two-day courtyard painting & tactile mixed-media installation sprint.",
    description:
      "Visual artists transform 6ft campus panels over both days using eco-pigments, stencil craft, and narrative brushwork.",
    rules: [
      "Teams of 2 to 4 artists.",
      "Base panel & eco-primers supplied; personal brushes encouraged.",
      "All murals complete by 04:00 PM on Day 2.",
    ],
    prizePool: "₹22,000",
    teamSize: "2 – 4 Members",
    dateLabel: "20–21 Jan 2027 (Both Days)",
    timeLabel: "10:30 AM",
    venue: "Craft Promenade (TBA)",
    registrationUrl: "https://forms.gle/REPLACE_EVENT_REG",
    featured: false,
    image: "/images/art/gallery-craft.jpg",
  },
  {
    id: "ev-14",
    slug: "shabda-kala",
    serial: "#14",
    title: "Shabda-Kala",
    subtitle: "Slam Poetry & Bilingual Open Mic",
    category: "Literary",
    dayTrack: "offstage",
    tagline: "Original verse in English, Hindi, and regional languages in the amphitheatre steps.",
    description:
      "Poets, storytellers, and lyricists share original spoken word pieces judged on cadence, imagery, and delivery.",
    rules: [
      "Solo entry; strictly original writing.",
      "4 minutes maximum per round.",
      "Zero backing tracks or props.",
    ],
    prizePool: "₹18,000",
    teamSize: "Solo",
    dateLabel: "21 Jan 2027 (Day 2 · Off-Stage)",
    timeLabel: "01:30 PM",
    venue: "Reading Stepwell (TBA)",
    registrationUrl: "https://forms.gle/REPLACE_EVENT_REG",
    featured: false,
    image: "/images/art/baithak-dusk.jpg",
  },
];
