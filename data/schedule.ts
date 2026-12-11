import type { EventCategory } from "./events";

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
    dateLabel: "29 Jan 2027",
    subtitle: "Opening welcome, literary debates, street cypher, band battle, and Night 01 Celebrity Headliner.",
  },
  {
    id: "day-2",
    label: "Day 02",
    dateLabel: "30 Jan 2027",
    subtitle: "Acoustic baithaks, Vastra-Katha fashion walk, grand finals, and Night 02 Closing Artist.",
  },
];

export const SCHEDULE_SLOTS: ScheduleSlot[] = [
  {
    id: "sch-1",
    day: "day-1",
    time: "09:30 AM",
    title: "Courtyard Welcome & Partner Stalls",
    subtitle: "Gates Open · MCKVIE Campus",
    category: "Ceremony",
    venue: "Main Gate & Plaza · MCKVIE",
    description: "Visiting college check-in, artisan booths, partner kiosks, and welcome pass verification.",
  },
  {
    id: "sch-2",
    day: "day-1",
    time: "10:30 AM",
    title: "Inaugural Ceremony & Stage Greeting",
    subtitle: "Opening Session",
    category: "Ceremony",
    venue: "Main Auditorium · Block A",
    description: "Welcoming guest artists, faculty, visiting teams, and Title Sponsor representatives.",
    isFeatured: true,
  },
  {
    id: "sch-3",
    day: "day-1",
    time: "11:00 AM",
    title: "Tarkash",
    subtitle: "Parliamentary Debate",
    category: "Literary",
    venue: "Seminar Hall A · MCKVIE",
    description: "Inter-college debate preliminary and quarter-final speaker rounds.",
  },
  {
    id: "sch-4",
    day: "day-1",
    time: "02:00 PM",
    title: "Mudra Cypher",
    subtitle: "1v1 Freestyle Dance",
    category: "Dance",
    venue: "Central Courtyard · MCKVIE",
    description: "Knockout center-circle rounds across hip-hop, street, and fusion styles.",
  },
  {
    id: "sch-5",
    day: "day-1",
    time: "05:00 PM",
    title: "Nritya Sangram",
    subtitle: "Group Dance Showcase",
    category: "Dance",
    venue: "Main Amphitheatre · MCKVIE",
    description: "Headline inter-college choreographed crew showcase under concert lights.",
    isFeatured: true,
  },
  {
    id: "sch-6",
    day: "day-1",
    time: "06:45 PM",
    title: "Alaap & Distortion",
    subtitle: "Battle of Bands",
    category: "Music",
    venue: "Main Amphitheatre · MCKVIE",
    description: "Live rock, folk-fusion, and indie band finals with Title & Platinum spotlights.",
    isFeatured: true,
  },
  {
    id: "sch-6b",
    day: "day-1",
    time: "08:30 PM",
    title: "Swar-Dhara Live — Aarav Sen",
    subtitle: "Night 01 Celebrity Headliner",
    category: "Music",
    venue: "Main Amphitheatre · MCKVIE",
    description: "90-minute live headline concert with Aarav Sen & The Indie Collective under full concert lights.",
    isFeatured: true,
  },
  {
    id: "sch-7",
    day: "day-2",
    time: "10:00 AM",
    title: "Chakravyuh",
    subtitle: "Esports & Arena Cup Finals",
    category: "Gaming",
    venue: "Esports Arena · Block C",
    description: "Grand bracket finals streamed onto outdoor screens with live casters.",
  },
  {
    id: "sch-8",
    day: "day-2",
    time: "12:30 PM",
    title: "Baithak Unplugged",
    subtitle: "Acoustic Sessions",
    category: "Music",
    venue: "Acoustic Lawn · MCKVIE",
    description: "Afternoon vocals, acoustic guitar, and gentle percussion beneath trees.",
  },
  {
    id: "sch-9",
    day: "day-2",
    time: "03:00 PM",
    title: "Chalachitra",
    subtitle: "48-Hour Campus Film Screening",
    category: "Other",
    venue: "Media Lab · Block B",
    description: "Premiere screening of campus short films and jury honours.",
  },
  {
    id: "sch-10",
    day: "day-2",
    time: "06:00 PM",
    title: "Vastra-Katha",
    subtitle: "Concept Fashion Walk",
    category: "Fashion",
    venue: "Main Amphitheatre · MCKVIE",
    description: "Concept fashion collective finals celebrating original craft and styling.",
    isFeatured: true,
  },
  {
    id: "sch-11",
    day: "day-2",
    time: "08:30 PM",
    title: "Raat-Mehfil Live — Zoya Kapoor",
    subtitle: "Night 02 Celebrity Grand Finale",
    category: "Music",
    venue: "Main Amphitheatre · MCKVIE",
    description: "Grand closing pro-show concert headlined by Zoya Kapoor Live across the main MCKVIE arena.",
    isFeatured: true,
  },
];
