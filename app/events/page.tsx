import type { Metadata } from "next";
import { EventsExplorer } from "@/components/sections/EventsExplorer";
import { SITE_CONFIG } from "@/data/site";
import { ENV } from "@/lib/env";

export const metadata: Metadata = {
  title: "Events",
  description:
    "Explore UTOPIA 2027 competitions across Dance, Music, Fashion, Literary, Gaming, and Creative Arts.",
  alternates: { canonical: "/events" },
  openGraph: {
    title: `Events | ${SITE_CONFIG.name}`,
    description:
      "Browse flagship competitions, rules, prize pools, and register for UTOPIA 2027.",
    url: `${ENV.siteUrl}/events`,
  },
};

export default function EventsPage() {
  return <EventsExplorer />;
}
