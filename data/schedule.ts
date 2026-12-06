// FAKE DATA — Replace placeholder timings, venues, and TBA entries once the 2027 schedule locks.

import type { EventCategory } from "./events";

export interface ScheduleSlot {
  id: string;
  day: "day-1" | "day-2";
  time: string;
  title: string;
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
    subtitle: "Opening ceremonies, preliminaries, esports LAN & Battle of Bands.",
  },
  {
    id: "day-2",
    label: "Day 02",
    dateLabel: "21 Jan 2027 (Tentative)",
    subtitle: "Acoustic sets, Runway Monolith, finals & Closing Headliner.",
  },
];

export const SCHEDULE_SLOTS: ScheduleSlot[] = [
  {
    id: "sch-1",
    day: "day-1",
    time: "09:30 AM",
    title: "Gates Open & Sponsor Zone Activation",
    category: "Ceremony",
    venue: "Main Gate & Plaza (TBA)",
    description: "Contingent check-in, sponsor sampling booths, and welcome kit distribution.",
  },
  {
    id: "sch-2",
    day: "day-1",
    time: "10:30 AM",
    title: "Inauguration & Lamp Lighting",
    category: "Ceremony",
    venue: "Main Auditorium (TBA)",
    description: "Welcoming dignitaries onto the dais, theme reveal recap, and Title Sponsor address.",
    isFeatured: true,
  },
  {
    id: "sch-3",
    day: "day-1",
    time: "11:00 AM",
    title: "Crossfire: Youth Parliament",
    category: "Literary",
    venue: "Seminar Hall A (TBA)",
    description: "Inter-college debate preliminary and quarter-final rounds.",
  },
  {
    id: "sch-4",
    day: "day-1",
    time: "02:00 PM",
    title: "1v1 All-Style Cypher",
    category: "Dance",
    venue: "Central Courtyard (TBA)",
    description: "Live DJ knockout rounds across street and fusion styles.",
  },
  {
    id: "sch-5",
    day: "day-1",
    time: "05:30 PM",
    title: "Velocity Crew Showdown",
    category: "Dance",
    venue: "Main Amphitheatre (TBA)",
    description: "Flagship choreographed crew battle under concert rig.",
    isFeatured: true,
  },
  {
    id: "sch-6",
    day: "day-1",
    time: "07:15 PM",
    title: "Decibel: Battle of Bands",
    category: "Music",
    venue: "Main Amphitheatre (TBA)",
    description: "Live band finals with guest judges and sponsor spotlight.",
    isFeatured: true,
  },
  {
    id: "sch-7",
    day: "day-2",
    time: "10:00 AM",
    title: "Campus LAN Showdown Finals",
    category: "Gaming",
    venue: "Esports Arena (TBA)",
    description: "Grand finals streamed live with caster desk commentary.",
  },
  {
    id: "sch-8",
    day: "day-2",
    time: "12:30 PM",
    title: "Unplugged Acoustic Sessions",
    category: "Music",
    venue: "Acoustic Lawn (TBA)",
    description: "Intimate afternoon showcase of original acoustic acts.",
  },
  {
    id: "sch-9",
    day: "day-2",
    time: "03:00 PM",
    title: "Frame-by-Frame Reel Screening",
    category: "Other",
    venue: "Media Lab (TBA)",
    description: "Premiere screening of campus micro-films and awards.",
  },
  {
    id: "sch-10",
    day: "day-2",
    time: "06:00 PM",
    title: "Runway Monolith Showcase",
    category: "Fashion",
    venue: "Main Amphitheatre (TBA)",
    description: "Theme-led fashion collective finals and best styling trophy.",
    isFeatured: true,
  },
  {
    id: "sch-11",
    day: "day-2",
    time: "TBA",
    title: "Closing Pro-Show Headliner",
    category: "Music",
    venue: "Main Amphitheatre (TBA)",
    description: "Headline artist set & closing fireworks — artist reveal announcing soon.",
    isTBA: true,
  },
];
