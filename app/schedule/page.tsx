import type { Metadata } from "next";
import { ScheduleTimeline } from "@/components/schedule/ScheduleTimeline";

export const metadata: Metadata = {
  title: "Schedule",
  description: "Two days of stages, showcases, and finals. Timings are tentative until the 2027 schedule locks.",
};

export default function SchedulePage() {
  return <ScheduleTimeline />;
}
