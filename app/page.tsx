import { FeaturedEvents } from "@/components/home/FeaturedEvents";
import { HomeHero } from "@/components/home/HomeHero";
import { Manifesto } from "@/components/home/Manifesto";
import { SponsorInvite } from "@/components/home/SponsorInvite";
import { StatsBand } from "@/components/home/StatsBand";
import { ThemeShowcase } from "@/components/home/ThemeShowcase";

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <Manifesto />
      <ThemeShowcase />
      <FeaturedEvents />
      <StatsBand />
      <SponsorInvite />
    </>
  );
}
