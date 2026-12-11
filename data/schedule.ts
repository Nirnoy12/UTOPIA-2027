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
    dateLabel: "29 January 2027",
    subtitle:
      "Day 01 at MCKV Institute of Engineering. Detailed event-wise timings will be announced soon.",
  },
  {
    id: "day-2",
    label: "Day 02",
    dateLabel: "30 January 2027",
    subtitle:
      "Day 02 at MCKV Institute of Engineering. Detailed event-wise timings will be announced soon.",
  },
];

export const SCHEDULE_SLOTS: ScheduleSlot[] = [];
