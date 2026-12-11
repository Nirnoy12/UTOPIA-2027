import { HomeHero } from "@/components/hero/HomeHero";
import { HomeShowcase } from "@/components/sections/HomeShowcase";

export default function HomePage() {
  return (
    <div className="bg-[#070910]">
      <HomeHero />
      <HomeShowcase />
    </div>
  );
}
