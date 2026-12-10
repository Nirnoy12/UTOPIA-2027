import { ChapterRail } from "@/components/hero/ChapterRail";
import { HomeHero } from "@/components/hero/HomeHero";
import { HomeShowcase } from "@/components/sections/HomeShowcase";

export default function HomePage() {
  return (
    <div className="bg-[#070910]">
      <ChapterRail />
      <HomeHero />
      <HomeShowcase />
    </div>
  );
}
