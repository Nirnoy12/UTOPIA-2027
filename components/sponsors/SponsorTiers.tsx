import { ButtonLink } from "@/components/site/ButtonLink";
import { Reveal } from "@/components/site/Reveal";
import { SplitWords } from "@/components/site/SplitWords";
import { TiltCard } from "@/components/site/TiltCard";
import { SPONSOR_COMPARISON, SPONSOR_TIERS, WHY_SPONSOR_POINTS } from "@/data/sponsors";
import { SPONSOR_FORM_URL } from "@/data/site";
import { cn } from "@/lib/utils";

export function WhySponsor() {
  return (
    <section className="px-6 py-32 md:px-10 md:py-44">
      <p className="font-body text-xs uppercase tracking-[0.22em] text-jade">Why partner</p>
      <h2 className="mt-4 max-w-4xl font-display text-[clamp(2.5rem,7vw,6.5rem)] uppercase leading-[0.9]">
        <SplitWords text="Three reasons a courtyard beats a billboard." />
      </h2>
      <ul className="mt-20 grid gap-px bg-foreground/10 md:grid-cols-3">
        {WHY_SPONSOR_POINTS.map((point, index) => (
          <Reveal key={point.id} delay={index * 0.08}>
            <li className="h-full">
              <TiltCard className="h-full">
                <div className="flex h-full flex-col gap-6 bg-background p-8 md:p-10">
                  <span className="font-body text-xs uppercase tracking-[0.16em] text-ember">{point.metric}</span>
                  <h3 className="font-display text-3xl uppercase leading-none">{point.title}</h3>
                  <p className="leading-relaxed text-foreground/65">{point.description}</p>
                </div>
              </TiltCard>
            </li>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}

export function SponsorTiers() {
  return (
    <section className="px-6 pb-32 md:px-10 md:pb-44">
      <p className="font-body text-xs uppercase tracking-[0.22em] text-jade">Packages</p>
      <h2 className="mt-4 font-display text-[clamp(2.5rem,7vw,6.5rem)] uppercase leading-[0.9]">Choose your footprint</h2>

      <ul className="mt-16 grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
        {SPONSOR_TIERS.map((tier, index) => (
          <Reveal key={tier.id} delay={index * 0.06}>
            <li className="h-full">
              <TiltCard className="h-full">
                <div
                  className={cn(
                    "flex h-full flex-col gap-8 rounded-md border p-8",
                    tier.featured ? "border-ember bg-ember text-on-ember" : "border-foreground/15 bg-surface/50",
                  )}
                >
                  <div className="flex flex-col gap-3">
                    <span className="font-body text-xs uppercase tracking-[0.16em] opacity-80">{tier.slotsLabel}</span>
                    <h3 className="font-display text-4xl uppercase leading-none">{tier.name}</h3>
                    <p className="font-display text-3xl leading-none">{tier.priceLabel}</p>
                    <p className="leading-relaxed opacity-80">{tier.tagline}</p>
                  </div>
                  <ul className="flex flex-1 flex-col gap-3 border-t border-current/20 pt-6">
                    {tier.highlights.map((highlight) => (
                      <li key={highlight} className="flex gap-3 text-sm leading-relaxed">
                        <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-current" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                  <ButtonLink href={SPONSOR_FORM_URL} external variant={tier.featured ? "dark" : "primary"}>
                    Enquire about {tier.name.split(" ")[0]}
                  </ButtonLink>
                </div>
              </TiltCard>
            </li>
          </Reveal>
        ))}
      </ul>

      <div className="mt-24 overflow-x-auto">
        <table className="w-full min-w-[680px] border-collapse text-left text-sm">
          <caption className="mb-6 text-left font-display text-3xl uppercase">Compare packages</caption>
          <thead>
            <tr className="border-b border-foreground/20 font-body text-xs uppercase tracking-[0.14em] text-jade">
              <th scope="col" className="py-4 pr-6 font-normal">Benefit</th>
              <th scope="col" className="py-4 pr-6 font-normal">Title</th>
              <th scope="col" className="py-4 pr-6 font-normal">Platinum</th>
              <th scope="col" className="py-4 pr-6 font-normal">Gold</th>
              <th scope="col" className="py-4 pr-6 font-normal">Silver</th>
              <th scope="col" className="py-4 font-normal">Associate</th>
            </tr>
          </thead>
          <tbody>
            {SPONSOR_COMPARISON.map((row) => (
              <tr key={row.feature} className="border-b border-foreground/10 align-top">
                <th scope="row" className="py-5 pr-6 font-normal text-foreground/80">{row.feature}</th>
                {[row.title, row.platinum, row.gold, row.silver, row.associate].map((cell, cellIndex) => (
                  <td key={cellIndex} className="py-5 pr-6 text-foreground/60">
                    {cell === true ? "Included" : cell === false ? "—" : cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
