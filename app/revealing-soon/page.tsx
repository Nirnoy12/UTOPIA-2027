import type { Metadata } from "next";
import { RevealingSoonView } from "@/components/sections/RevealingSoonView";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "Revealing Soon",
  description: `${SITE_CONFIG.name} — This page will come soon.`,
};

export default function RevealingSoonPage() {
  return <RevealingSoonView />;
}
