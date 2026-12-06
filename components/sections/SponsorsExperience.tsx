"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, ChevronDown, Download, Minus, Sparkles } from "lucide-react";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TBA } from "@/components/ui/TBA";
import { SITE_CONFIG, SPONSOR_FORM_URL } from "@/data/site";
import {
  PAST_SPONSORS,
  SPONSOR_COMPARISON,
  SPONSOR_FAQS,
  SPONSOR_TIERS,
  WHY_SPONSOR_POINTS,
} from "@/data/sponsors";
import { MOTION_TOKENS } from "@/lib/motion";
import { cn } from "@/lib/utils";

export function SponsorsExperience() {
  const [openFaqId, setOpenFaqId] = useState<string>(SPONSOR_FAQS[0]?.id || "");

  return (
    <div>
      {/* 1. High-Authority Un-Delayed Hero */}
      <section className="border-b border-border bg-bg pb-16 pt-12 sm:pb-24 sm:pt-20">
        <div className="mx-auto max-w-container px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
            <div className="space-y-6 lg:col-span-8">
              <Badge variant="accent">
                <Sparkles className="h-3 w-3" aria-hidden="true" />
                Sponsorship Deck • {SITE_CONFIG.edition}
              </Badge>
              <h1 className="font-display text-4xl font-bold leading-[1.02] tracking-[-0.03em] text-ink sm:text-5xl lg:text-6xl">
                Own the youth cultural conversation at{" "}
                <span className="text-accent">{SITE_CONFIG.name}</span>.
              </h1>
              <p className="max-w-[65ch] text-base leading-relaxed text-ink-muted sm:text-lg">
                Connect directly with {SITE_CONFIG.stats[0].value.toLocaleString("en-IN")}
                {SITE_CONFIG.stats[0].suffix} college students from{" "}
                {SITE_CONFIG.stats[1].value}
                {SITE_CONFIG.stats[1].suffix} campuses. High-recall stage branding, direct
                product trials, and category exclusivity built for measurable brand impact.
              </p>

              <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap sm:items-center">
                <Button
                  href={SPONSOR_FORM_URL}
                  external
                  variant="primary"
                  size="lg"
                  magnetic
                  cursorMode="magnetic"
                >
                  Become a Sponsor
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button
                  href={SITE_CONFIG.brochureUrl}
                  download
                  variant="secondary"
                  size="lg"
                >
                  <Download className="h-4 w-4 text-accent" aria-hidden="true" />
                  Download Brochure (PDF)
                </Button>
              </div>
            </div>

            <div className="lg:col-span-4">
              <Card elevation={3} className="space-y-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
                  Festival Snapshot
                </p>
                <div className="space-y-3 text-sm">
                  <div className="flex items-center justify-between border-b border-border pb-2.5">
                    <span className="text-ink-muted">Tentative Date</span>
                    <span className="font-medium text-ink">{SITE_CONFIG.dateLabel}</span>
                  </div>
                  <div className="flex items-center justify-between border-b border-border pb-2.5">
                    <span className="text-ink-muted">Venue</span>
                    <span className="font-medium text-ink">{SITE_CONFIG.venueShort}</span>
                  </div>
                  <div className="flex items-center justify-between border-b border-border pb-2.5">
                    <span className="text-ink-muted">Projected Footfall</span>
                    <span className="font-medium text-ink">15,000+ Attendees</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-ink-muted">Packages Starting</span>
                    <span className="font-semibold text-accent">₹25,000+</span>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Why Sponsor */}
      <section className="mx-auto max-w-container px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
        <ScrollReveal>
          <SectionHeading
            eyebrow="Why Partner With Us"
            title="Built around brand ROI, not just logos on a banner."
            description="Every tier pairs high-traffic campus placements with interactive digital reach and accountable post-event reporting."
          />
        </ScrollReveal>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {WHY_SPONSOR_POINTS.map((point) => (
            <Card key={point.id} elevation={2} interactive className="flex flex-col justify-between gap-5">
              <div className="space-y-3">
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
                  {point.metric}
                </p>
                <h3 className="font-display text-2xl font-bold tracking-tight text-ink">
                  {point.title}
                </h3>
                <p className="text-sm leading-relaxed text-ink-muted">{point.description}</p>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* 3. Sponsorship Tiers (Swipeable snap on mobile, responsive grid on desktop) */}
      <section className="border-y border-border bg-surface/40 py-20 sm:py-28">
        <div className="mx-auto max-w-container px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <SectionHeading
                eyebrow="Sponsorship Tiers (Placeholder Pricing)"
                title="Five clear tiers from Title Partner to Associate."
                description="Swipe or compare deliverables below. Custom brand-activation bundles are also available."
              />
              <Button href={SPONSOR_FORM_URL} external variant="primary" size="md" magnetic>
                Claim a Tier
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </ScrollReveal>

          <div className="mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 lg:grid lg:grid-cols-3 lg:overflow-visible lg:pb-0">
            {SPONSOR_TIERS.map((tier) => (
              <Card
                key={tier.id}
                elevation={tier.featured ? 4 : 2}
                interactive
                className={cn(
                  "flex w-[84vw] shrink-0 snap-center flex-col justify-between gap-6 lg:w-auto",
                  tier.featured && "lg:col-span-1"
                )}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant={tier.featured ? "accent" : "neutral"}>{tier.slotsLabel}</Badge>
                    {tier.featured && (
                      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
                        Flagship
                      </span>
                    )}
                  </div>

                  <div>
                    <h3 className="font-display text-2xl font-bold text-ink">{tier.name}</h3>
                    <p className="mt-2 font-display text-3xl font-bold tracking-tight text-accent tabular-nums-strict">
                      {tier.priceLabel}
                    </p>
                  </div>

                  <p className="text-sm leading-relaxed text-ink-muted">{tier.tagline}</p>

                  <ul className="space-y-2.5 border-t border-border pt-4">
                    {tier.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-ink-muted">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Button
                  href={SPONSOR_FORM_URL}
                  external
                  variant={tier.featured ? "primary" : "outline"}
                  size="md"
                  className="w-full"
                >
                  Inquire for {tier.name}
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Benefits Comparison Table */}
      <section className="mx-auto max-w-container px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
        <ScrollReveal>
          <SectionHeading
            eyebrow="Deliverables Matrix"
            title="Side-by-side tier comparison."
            description="Every benefit listed below is placeholder data ready to customize with your final sponsorship deck."
          />
        </ScrollReveal>

        <div className="mt-10 overflow-x-auto rounded-lg border border-border bg-surface shadow-elev-2">
          <table className="w-full min-w-[720px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-border bg-surface-elevated">
                <th scope="col" className="px-5 py-4 font-display font-semibold text-ink">
                  Deliverable
                </th>
                <th scope="col" className="px-4 py-4 font-display font-semibold text-accent">
                  Title
                </th>
                <th scope="col" className="px-4 py-4 font-display font-semibold text-ink">
                  Platinum
                </th>
                <th scope="col" className="px-4 py-4 font-display font-semibold text-ink">
                  Gold
                </th>
                <th scope="col" className="px-4 py-4 font-display font-semibold text-ink">
                  Silver
                </th>
                <th scope="col" className="px-4 py-4 font-display font-semibold text-ink">
                  Associate
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {SPONSOR_COMPARISON.map((row) => {
                const cells = [row.title, row.platinum, row.gold, row.silver, row.associate];
                return (
                  <tr key={row.feature} className="transition-colors hover:bg-surface-elevated/45">
                    <th scope="row" className="px-5 py-4 font-medium text-ink">
                      {row.feature}
                    </th>
                    {cells.map((cell, i) => (
                      <td key={i} className="px-4 py-4 text-ink-muted">
                        {cell === false ? (
                          <Minus className="h-4 w-4 text-ink-subtle" aria-label="Not included" />
                        ) : cell === true ? (
                          <Check className="h-4 w-4 text-accent" aria-label="Included" />
                        ) : (
                          <span className={i === 0 ? "font-medium text-ink" : ""}>{cell}</span>
                        )}
                      </td>
                    ))}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* 5. Past & Current Partners */}
      <section className="border-y border-border bg-surface/40 py-20 sm:py-24">
        <div className="mx-auto max-w-container px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Past & Featured Partners (Placeholder)"
            title="Trusted by youth-focused brands."
            description="2027 confirmed partners will be unveiled here as MoUs close."
          />

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PAST_SPONSORS.map((sp) => (
              <Card key={sp.id} elevation={1} className="flex items-center justify-between gap-4 p-5">
                <div className="space-y-1">
                  <Image
                    src={sp.logoSrc}
                    alt={`${sp.name} placeholder logo`}
                    width={280}
                    height={80}
                    className="h-8 w-auto object-contain"
                  />
                  <p className="text-xs text-ink-muted">{sp.category}</p>
                </div>
                <Badge variant="neutral">{sp.tierLabel}</Badge>
              </Card>
            ))}
          </div>

          <div className="mt-10">
            <TBA
              badgeText="2027 Sponsor Lineup Forming"
              title="Your Brand Could Headline This Grid"
              description="Early commitments lock category exclusivity ahead of the 2027 theme reveal and student ambassador rollout."
              showSponsorCta
            />
          </div>
        </div>
      </section>

      {/* 6. Sponsor FAQ */}
      <section className="mx-auto max-w-container px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Partner FAQ"
              title="Answers for brand & marketing teams."
              description="Need a bespoke campus activation or quick call with our sponsorship leads?"
            />
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href={SPONSOR_FORM_URL} external variant="primary" size="md">
                Become a Sponsor
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button href="/contact" variant="outline" size="md">
                Contact Sponsorship Team
              </Button>
            </div>
          </div>

          <div className="space-y-3 lg:col-span-7">
            {SPONSOR_FAQS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="overflow-hidden rounded-lg border border-border bg-surface shadow-elev-1"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? "" : faq.id)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-display text-base font-semibold text-ink transition-colors hover:text-accent sm:text-lg"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={cn(
                        "h-5 w-5 shrink-0 text-ink-muted transition-transform duration-fast",
                        isOpen && "rotate-180 text-accent"
                      )}
                      aria-hidden="true"
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.26, ease: MOTION_TOKENS.easings.enter }}
                        className="overflow-hidden"
                      >
                        <p className="border-t border-border px-6 pb-5 pt-4 text-sm leading-relaxed text-ink-muted">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
