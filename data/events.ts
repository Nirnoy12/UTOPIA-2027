// FAKE DATA — Replace placeholder event descriptions, rules, prizes, venues, and links before launch.

export type EventCategory =
  | "Dance"
  | "Music"
  | "Fashion"
  | "Literary"
  | "Gaming"
  | "Other";

export interface EventItem {
  id: string;
  slug: string;
  title: string;
  category: EventCategory;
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
  {
    id: "ev-1",
    slug: "velocity-crew-showdown",
    title: "Velocity Crew Showdown",
    category: "Dance",
    tagline: "Inter-college choreographed crew battle under full concert lighting.",
    description:
      "Our flagship street and contemporary crew dance championship. Teams bring high-impact storytelling, precision formations, and live stage energy to compete before industry choreographers.",
    rules: [
      "Team size between 6 and 18 dancers plus 1 backstage tech lead.",
      "Performance duration: 5 to 8 minutes including stage setup.",
      "Pre-submitted MP3 audio track required 48 hours prior to event.",
      "No pyrotechnics, glass, or floor-damaging props permitted.",
    ],
    prizePool: "₹85,000 + Trophy",
    teamSize: "6 – 18 Members",
    dateLabel: "20 Jan 2027 (Tentative)",
    timeLabel: "05:30 PM",
    venue: "Main Amphitheatre (TBA)",
    registrationUrl: "https://forms.gle/REPLACE_EVENT_REG",
    featured: true,
    image: "/images/events/dance-crew.svg",
  },
  {
    id: "ev-2",
    slug: "decibel-battle-of-bands",
    title: "Decibel: Battle of Bands",
    category: "Music",
    tagline: "Original compositions and live rock, fusion & indie arrangements.",
    description:
      "College bands take over the main concert rig with full backline support. Judged on tight live musicianship, vocal dynamics, originality, and crowd command.",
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
    image: "/images/events/battle-bands.svg",
  },
  {
    id: "ev-3",
    slug: "runway-monolith",
    title: "Runway Monolith",
    category: "Fashion",
    tagline: "Concept-led campus couture showcase judged on styling and walk.",
    description:
      "Where campus fashion collectives unveil bold capsule collections built around sustainability, architectural silhouettes, and theatrical lighting cues.",
    rules: [
      "8 to 14 models plus optional designer & sound coordinator.",
      "Stage walk limit: 9 minutes maximum.",
      "Concept note (150 words) must be submitted before prelims.",
      "Props must be cleared swiftly within 60 seconds after exit.",
    ],
    prizePool: "₹70,000 + Portfolio Shoot",
    teamSize: "8 – 14 Members",
    dateLabel: "21 Jan 2027 (Tentative)",
    timeLabel: "06:00 PM",
    venue: "Main Amphitheatre (TBA)",
    registrationUrl: "https://forms.gle/REPLACE_EVENT_REG",
    featured: true,
    image: "/images/events/fashion-runway.svg",
  },
  {
    id: "ev-4",
    slug: "cipher-freestyle-cypher",
    title: "1v1 All-Style Cypher",
    category: "Dance",
    tagline: "Knockout hip-hop, popping, krump & classical fusion face-offs.",
    description:
      "Raw 1-on-1 knockouts spun live by the festival DJ. Dancers adapt instantaneously across genres in rapid 45-second rounds.",
    rules: [
      "Solo entry only; preliminary showcase selects top 16.",
      "Music is chosen randomly by the live DJ.",
      "Zero physical contact or stage obstruction allowed.",
    ],
    prizePool: "₹35,000",
    teamSize: "Solo",
    dateLabel: "20 Jan 2027 (Tentative)",
    timeLabel: "02:00 PM",
    venue: "Central Courtyard (TBA)",
    registrationUrl: "https://forms.gle/REPLACE_EVENT_REG",
    featured: false,
    image: "/images/events/cypher-solo.svg",
  },
  {
    id: "ev-5",
    slug: "unplugged-acoustic-sessions",
    title: "Unplugged Acoustic",
    category: "Music",
    tagline: "Intimate vocal & acoustic duo performances under open skies.",
    description:
      "Stripped-back musicality spotlighting songwriting, harmonies, and acoustic percussion in an intimate afternoon stage setting.",
    rules: [
      "Solo or Duo (maximum 2 performers).",
      "Only acoustic or semi-acoustic instruments allowed; no backing tracks.",
      "Maximum performance time: 6 minutes.",
    ],
    prizePool: "₹30,000",
    teamSize: "1 – 2 Members",
    dateLabel: "21 Jan 2027 (Tentative)",
    timeLabel: "12:30 PM",
    venue: "Acoustic Lawn (TBA)",
    registrationUrl: "https://forms.gle/REPLACE_EVENT_REG",
    featured: false,
    image: "/images/events/acoustic-stage.svg",
  },
  {
    id: "ev-6",
    slug: "crossfire-parliamentary-debate",
    title: "Crossfire: Youth Parliament",
    category: "Literary",
    tagline: "Rapid-rebuttal policy and culture debate for razor-sharp speakers.",
    description:
      "Two-member college teams clash across contemporary culture, technology ethics, and economic policy rounds with live floor interjections.",
    rules: [
      "Teams of 2 speakers per college contingent.",
      "Motion announced 20 minutes prior to each knockout round.",
      "4 minutes constructive speech + 2 minutes rebuttal.",
    ],
    prizePool: "₹25,000",
    teamSize: "2 Members",
    dateLabel: "20 Jan 2027 (Tentative)",
    timeLabel: "11:00 AM",
    venue: "Seminar Hall A (TBA)",
    registrationUrl: "https://forms.gle/REPLACE_EVENT_REG",
    featured: false,
    image: "/images/events/literary-debate.svg",
  },
  {
    id: "ev-7",
    slug: "apex-campus-lan-cup",
    title: "Campus LAN Showdown",
    category: "Gaming",
    tagline: "5v5 tactical PC & mobile esports bracket with live caster desk.",
    description:
      "Competitive inter-college esports tournament streamed onto outdoor LED screens with bracket playoffs and sponsor hardware booths.",
    rules: [
      "5 active players + 1 optional substitute per squad.",
      "Valid college ID required for all roster members.",
      "Tournament lobby rules enforced by LAN referees.",
    ],
    prizePool: "₹60,000 + Gear",
    teamSize: "5 Members",
    dateLabel: "20–21 Jan 2027 (Tentative)",
    timeLabel: "10:00 AM",
    venue: "Esports Arena (TBA)",
    registrationUrl: "https://forms.gle/REPLACE_EVENT_REG",
    featured: false,
    image: "/images/events/gaming-lan.svg",
  },
  {
    id: "ev-8",
    slug: "frame-by-frame-short-film",
    title: "Frame-by-Frame Reel Challenge",
    category: "Other",
    tagline: "48-hour campus micro-cinema & festival aftermovie competition.",
    description:
      "Creators shoot, score, and edit a 90-second visual story captured around the festival grounds, premiered on the closing night.",
    rules: [
      "Teams of 1 to 3 creators.",
      "90-second vertical or widescreen final cut.",
      "All footage must be original and shot during festival days.",
    ],
    prizePool: "₹25,000",
    teamSize: "1 – 3 Members",
    dateLabel: "21 Jan 2027 (Tentative)",
    timeLabel: "03:00 PM",
    venue: "Media Lab (TBA)",
    registrationUrl: "https://forms.gle/REPLACE_EVENT_REG",
    featured: false,
    image: "/images/events/creative-reel.svg",
  },
  {
    id: "ev-9",
    slug: "headliner-night-tba",
    title: "Closing Pro-Show Headliner",
    category: "Music",
    tagline: "Headline artist reveal locked behind the 2027 theme launch.",
    description:
      "Details for the closing night concert headliner will be unveiled once the 2027 theme and Title sponsorship are finalized.",
    rules: [
      "Entry via official UTOPIA 2027 pass / partner invites.",
      "Full artist lineup & stage timing announcing soon.",
    ],
    prizePool: "Pro-Show",
    teamSize: "Open Audience",
    dateLabel: "21 Jan 2027 (Tentative)",
    timeLabel: "TBA",
    venue: "Main Amphitheatre (TBA)",
    registrationUrl: "https://forms.gle/REPLACE_EVENT_REG",
    featured: false,
    image: "/images/events/headliner-tba.svg",
    isTBA: true,
  },
];
