import type { Metadata } from "next";
import { AboutExperience } from "@/components/sections/AboutExperience";
import { SITE_CONFIG } from "@/data/site";
import { ENV } from "@/lib/env";

export const metadata: Metadata = {
  title: "About",
  description:
    "Discover UTOPIA 2K27 — the annual cultural festival of MCKV Institute of Engineering, Liluah, Howrah, West Bengal on 29 & 30 January 2027.",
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
