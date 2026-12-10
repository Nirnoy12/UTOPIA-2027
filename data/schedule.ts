// FAKE DATA — Replace placeholder timings, venues, and TBA entries once the 2027 schedule locks.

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
    dateLabel: "20 Jan 2027 (Tentative)",
    subtitle: "Opening welcome, literary debates, street cypher, and live band nights.",
  },
  {
    id: "day-2",
    label: "Day 02",
    dateLabel: "21 Jan 2027 (Tentative)",
    subtitle: "Acoustic baithaks, Vastra-Katha fashion walk, finals, and Closing Headliner.",
  },
];

export const SCHEDULE_SLOTS: ScheduleSlot[] = [
  {
    id: "sch-1",
    day: "day-1",
    time: "09:30 AM",
    title: "Courtyard Welcome & Partner Stalls",
    subtitle: "Gates Open",
    category: "Ceremony",
    venue: "Main Gate & Plaza (TBA)",
    description: "Visiting college check-in, artisan booths, partner kiosks, and welcome stamp.",
  },
  {
    id: "sch-2",
    day: "day-1",
    time: "10:30 AM",
    title: "Inaugural Ceremony & Stage Greeting",
    subtitle: "Opening Session",
    category: "Ceremony",
    venue: "Main Auditorium (TBA)",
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
    venue: "Seminar Hall A (TBA)",
    description: "Inter-college debate preliminary and quarter-final speaker rounds.",
  },
  {
    id: "sch-4",
    day: "day-1",
    time: "02:00 PM",
    title: "Mudra Cypher",
    subtitle: "1v1 Freestyle Dance",
    category: "Dance",
    venue: "Central Courtyard (TBA)",
    description: "Knockout center-circle rounds across hip-hop, street, and fusion styles.",
  },
  {
    id: "sch-5",
    day: "day-1",
    time: "05:30 PM",
    title: "Nritya Sangram",
    subtitle: "Group Dance Showcase",
    category: "Dance",
    venue: "Main Amphitheatre (TBA)",
    description: "Headline inter-college choreographed crew showcase under concert lights.",
    isFeatured: true,
  },
  {
    id: "sch-6",
    day: "day-1",
    time: "07:15 PM",
    title: "Alaap & Distortion",
    subtitle: "Battle of Bands",
    category: "Music",
    venue: "Main Amphitheatre (TBA)",
    description: "Live rock, folk-fusion, and indie band finals with Title & Platinum spotlights.",
    isFeatured: true,
  },
  {
    id: "sch-7",
    day: "day-2",
    time: "10:00 AM",
    title: "Chakravyuh",
    subtitle: "Esports & Arena Cup Finals",
    category: "Gaming",
    venue: "Esports Arena (TBA)",
    description: "Grand bracket finals streamed onto outdoor screens with live casters.",
  },
  {
    id: "sch-8",
    day: "day-2",
    time: "12:30 PM",
    title: "Baithak Unplugged",
    subtitle: "Acoustic Sessions",
    category: "Music",
    venue: "Acoustic Lawn (TBA)",
    description: "Afternoon vocals, acoustic guitar, and gentle percussion beneath trees.",
  },
  {
    id: "sch-9",
    day: "day-2",
    time: "03:00 PM",
    title: "Chalachitra",
    subtitle: "48-Hour Campus Film Screening",
    category: "Other",
    venue: "Media Lab (TBA)",
    description: "Premiere screening of campus short films and jury honours.",
  },
  {
    id: "sch-10",
    day: "day-2",
    time: "06:00 PM",
    title: "Vastra-Katha",
    subtitle: "Concept Fashion Walk",
    category: "Fashion",
    venue: "Main Amphitheatre (TBA)",
    description: "Concept fashion collective finals celebrating original craft and styling.",
    isFeatured: true,
  },
  {
    id: "sch-11",
    day: "day-2",
    time: "TBA",
    title: "Raat-Mehfil",
    subtitle: "Closing Pro-Show Headliner (TBA)",
    category: "Music",
    venue: "Main Amphitheatre (TBA)",
    description: "Headline artist performance & closing finale — set timing announcing soon.",
    isTBA: true,
  },
];
