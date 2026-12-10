import { ButtonLink } from "@/components/site/ButtonLink";
import { Magnetic } from "@/components/site/Magnetic";
import { Marquee } from "@/components/site/Marquee";
import { SplitWords } from "@/components/site/SplitWords";
import { PAST_SPONSORS } from "@/data/sponsors";
import { SPONSOR_FORM_URL } from "@/data/site";

export function SponsorInvite() {
  return (
    <section className="flex flex-col gap-16 overflow-hidden bg-ember py-28 text-on-ember md:py-40">
      <div className="flex flex-col gap-10 px-6 md:px-10">
        <p className="font-body text-xs uppercase tracking-[0.22em]">04 — Partner With Us</p>
        <h2 className="font-display text-[clamp(3rem,9vw,9rem)] uppercase leading-[0.85]">
          <SplitWords text="Put your name on the courtyard." />
        </h2>
        <div className="flex flex-wrap items-center gap-6">
          <Magnetic>
            <ButtonLink href={SPONSOR_FORM_URL} external variant="dark">
              Become a sponsor
            </ButtonLink>
          </Magnetic>
          <p className="max-w-sm text-sm leading-relaxed">
            Title, Platinum, Gold and Associate tiers are open. Exclusivity is allocated on a first-confirmed basis.
          </p>
        </div>
      </div>
      <Marquee
        items={PAST_SPONSORS.map((sponsor) => sponsor.name)}
        className="border-y border-background/30 py-6"
        itemClassName="font-display text-2xl uppercase md:text-4xl"
      />
    </section>
  );
}
