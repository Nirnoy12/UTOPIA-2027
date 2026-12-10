import type { Metadata } from "next";
import { AboutChapters } from "@/components/about/AboutChapters";
import { AboutHero } from "@/components/about/AboutHero";

export const metadata: Metadata = {
  title: "About",
  description: "What UTOPIA feels like: a full day of culture, music, and movement on one campus courtyard.",
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <AboutChapters />
    </>
  );
}
