import type { Metadata } from "next";
import { SponsorFaq } from "@/components/sponsors/SponsorFaq";
import { SponsorTiers, WhySponsor } from "@/components/sponsors/SponsorTiers";
import { SplitWords } from "@/components/site/SplitWords";

export const metadata: Metadata = {
  title: "Sponsors",
  description: "Partnership tiers for UTOPIA 2027: title, platinum, gold, silver and associate packages.",
};

export default function SponsorsPage() {
  return (
    <>
      <section className="px-6 pb-24 pt-40 md:px-10">
        <p className="font-body text-xs uppercase tracking-[0.22em] text-jade">Partners</p>
        <h1 className="mt-6 font-display text-[clamp(4rem,14vw,13rem)] uppercase leading-[0.85]">
          <SplitWords text="Sponsors" immediate stagger={0.12} />
        </h1>
        <p className="mt-10 max-w-2xl text-xl text-foreground/70">
          Tiers are provisional and will be confirmed with the final 2027 partner brochure. Exclusivity is allocated on a first-confirmed basis.
        </p>
      </section>
      <WhySponsor />
      <SponsorTiers />
      <SponsorFaq />
    </>
  );
}
