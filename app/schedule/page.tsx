import type { Metadata } from "next";
import { ScheduleTimeline } from "@/components/sections/ScheduleTimeline";
import { SITE_CONFIG } from "@/data/site";
import { ENV } from "@/lib/env";

export const metadata: Metadata = {
  title: "Schedule",
  description:
    "Day-wise festival schedule for UTOPIA 2027 on 29 & 30 January 2027 at MCKV Institute of Engineering, Liluah. Filter by stage, category, and day.",
  alternates: { canonical: "/schedule" },
  openGraph: {
    title: `Schedule | ${SITE_CONFIG.name}`,
    description: "Explore the two-day festival timeline and two headline artist nights for UTOPIA 2027.",
    url: `${ENV.siteUrl}/schedule`,
  },
};

export default function SchedulePage() {
  return <ScheduleTimeline />;
}
