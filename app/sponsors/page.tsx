import type { Metadata } from "next";
import { SponsorsExperience } from "./SponsorsExperience";
import { SITE_CONFIG } from "@/data/site";
import { ENV } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Sponsors",
  description:
    `Explore Title and Associate Title Program sponsorships, Platinum, Gold and Silver event sponsorships at UTOPIA 2027 on ${SITE_CONFIG.dateLabel}.`,
  alternates: { canonical: "/sponsors" },
  openGraph: {
    title: `Sponsors | ${SITE_CONFIG.name}`,
    description:
      "Explore festival and event sponsorship at UTOPIA 2027, with 3,000+ footfall and 40+ visiting colleges.",
    url: `${ENV.siteUrl}/sponsors`,
  },
};

export default function SponsorsPage() {
  return <SponsorsExperience />;
}
