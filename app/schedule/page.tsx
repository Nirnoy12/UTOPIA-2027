import type { Metadata } from "next";
import { ScheduleTimeline } from "@/components/sections/ScheduleTimeline";
import { SITE_CONFIG } from "@/data/site";
import { ENV } from "@/lib/env";

export const metadata: Metadata = {
  title: "Schedule",
  description:
    "Festival schedule for UTOPIA 2K27 on 29 & 30 January 2027 at MCKV Institute of Engineering, Liluah, Howrah. Detailed event timings will be announced soon.",
  alternates: { canonical: "/schedule" },
  openGraph: {
    title: `Schedule | ${SITE_CONFIG.name}`,
    description: "UTOPIA 2K27 on 29 & 30 January 2027 at MCKV Institute of Engineering.",
    url: `${ENV.siteUrl}/schedule`,
  },
};

export default function SchedulePage() {
  return <ScheduleTimeline />;
}
