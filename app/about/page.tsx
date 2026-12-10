import type { Metadata } from "next";
import { AboutExperience } from "@/components/sections/AboutExperience";
import { SITE_CONFIG } from "@/data/site";
import { ENV } from "@/lib/env";

export const metadata: Metadata = {
  title: "About",
  description:
    "Discover UTOPIA 2027 — an annual Indian college cultural, music, and dance festival bringing 45+ colleges and 15,000+ attendees together.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: `About | ${SITE_CONFIG.name}`,
    description: SITE_CONFIG.about.body,
    url: `${ENV.siteUrl}/about`,
  },
};

export default function AboutPage() {
  return <AboutExperience />;
}
