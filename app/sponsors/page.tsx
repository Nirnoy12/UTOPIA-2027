import type { Metadata } from "next";
import { SponsorsExperience } from "@/components/sections/SponsorsExperience";
import { SITE_CONFIG } from "@/data/site";
import { ENV } from "@/lib/env";

export const metadata: Metadata = {
  title: "Sponsors",
  description:
    "Partner with UTOPIA 2027 — explore Title, Platinum, Gold, Silver, and Associate sponsorship tiers, campus reach metrics, and brand activation packages.",
  alternates: { canonical: "/sponsors" },
  openGraph: {
    title: `Sponsors | ${SITE_CONFIG.name}`,
    description:
      "Partner with UTOPIA 2027 on 29 & 30 January at MCKV Institute of Engineering, Liluah. Explore sponsorship packages and become a partner.",
    url: `${ENV.siteUrl}/sponsors`,
  },
};

export default function SponsorsPage() {
  return <SponsorsExperience />;
}
