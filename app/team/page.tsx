import type { Metadata } from "next";
import { TeamDirectory } from "@/components/sections/TeamDirectory";
import { SITE_CONFIG } from "@/data/site";
import { ENV } from "@/lib/env";

export const metadata: Metadata = {
  title: "Team",
  description:
    "Meet the faculty coordinators, core committee, department heads, and engineering & design team behind UTOPIA 2027.",
  alternates: { canonical: "/team" },
  openGraph: {
    title: `Team | ${SITE_CONFIG.name}`,
    description: "Meet the organizers producing UTOPIA 2027.",
    url: `${ENV.siteUrl}/team`,
  },
};

export default function TeamPage() {
  return <TeamDirectory />;
}
