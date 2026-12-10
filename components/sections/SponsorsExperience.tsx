"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Check, ChevronDown, Download, Minus, Sparkles } from "lucide-react";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { SponsorBanner } from "@/components/sections/SponsorBanner";
import { useSkin } from "@/components/skins/SkinProvider";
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
import { counterOnBeat, MOTION_TOKENS, stampLand, useDeviceCapabilities } from "@/lib/motion";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

export function SponsorsExperience() {
  const { skin } = useSkin();
  const { prefersReducedMotion } = useDeviceCapabilities();
  const [openFaqId, setOpenFaqId] = useState<string>(SPONSOR_FAQS[0]?.id || "");

  const ctaRef = useRef<HTMLDivElement>(null);
  const reachRef = useRef<HTMLDivElement>(null);
  const statRefs = useRef<Array<HTMLSpanElement | null>>([]);

  const CornerFrame = skin.motifs.CornerFrame;
  const Divider = skin.motifs.Divider;

  // Immediate CTA stamp polish (visible from t=0) + BeatClock proof counters
  useEffect(() => {
    if (prefersReducedMotion) return;

    const stamp = ctaRef.current ? stampLand(ctaRef.current, 0) : null;
    const unsubs: Array<() => void> = [];

    const container = reachRef.current;
    let st: ScrollTrigger | null = null;
    if (container) {
      st = ScrollTrigger.create({
        trigger: container,
        start: "top 86%",
        once: true,
        onEnter: () => {
          SITE_CONFIG.stats.slice(0, 3).forEach((stat, idx) => {
            const el = statRefs.current[idx];
            if (!el) return;
            unsubs.push(
              counterOnBeat(el, stat.value, {
                steps: 6,
                formatter: (v) => v.toLocaleString("en-IN"),
              })
            );
          });
        },
      });
    }

    return () => {
      stamp?.kill();
      st?.kill();
      unsubs.forEach((u) => u());
    };
  }, [prefersReducedMotion]);

  return (
    <div>
      {/* 1. Patronage Prospectus Un-Delayed Hero (CTA & Proof visible at t=0) */}
      <section className="border-b border-ink bg-bg pb-16 pt-12 sm:pb-24 sm:pt-20">
        <div className="mx-auto max-w-container px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <div className="space-y-6 lg:col-span-7">
              <Badge variant="highlight">
                <Sparkles className="h-3 w-3" aria-hidden="true" />
                Patronage Prospectus • {SITE_CONFIG.edition}
              </Badge>
              <h1 className="font-display text-4xl font-extrabold leading-[0.98] tracking-[-0.03em] text-ink sm:text-5xl lg:text-6xl">
                Partner with the gathering forty-five colleges wait all winter for.
              </h1>
              <p className="max-w-[62ch] text-base leading-relaxed text-ink-muted sm:text-lg">
                Put your brand directly across our amphitheatre stages, daytime courtyard plazas,
                printed student passes, and college reels in front of{" "}
                {SITE_CONFIG.stats[0].value.toLocaleString("en-IN")}
                {SITE_CONFIG.stats[0].suffix} attendees across {SITE_CONFIG.stats[1].value}
                {SITE_CONFIG.stats[1].suffix} campuses.
              </p>

              <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap sm:items-center">
                <div ref={ctaRef} className="w-full sm:w-auto">
                  <Button
                    href={SPONSOR_FORM_URL}
                    external
                    variant="primary"
                    size="lg"
                    magnetic
                    cursorMode="magnetic"
                    className="w-full sm:w-auto"
                  >
                    Become a Sponsor
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </div>
                <Button href={SITE_CONFIG.brochureUrl} download variant="secondary" size="lg">
                  <Download className="h-4 w-4 text-accent" aria-hidden="true" />
                  Download Brochure (PDF)
                </Button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <Card elevation={4} className="overflow-hidden border-2 border-ink p-0">
                <CornerFrame className="h-5 bg-surface-elevated px-2 pt-0.5" />
                <div className="space-y-4 p-6">
                  <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-accent">
                    Festival Prospectus Snapshot
                  </p>
                  <div className="space-y-3 text-sm">
                    <div className="flex items-center justify-between border-b border-border pb-2.5">
                      <span className="text-ink-muted">Tentative Dates</span>
                      <span className="font-semibold text-ink">{SITE_CONFIG.dateLabel} (2 Days)</span>
                    </div>
                    <div className="flex items-center justify-between border-b border-border pb-2.5">
                      <span className="text-ink-muted">Campus Venue</span>
                      <span className="font-semibold text-ink">{SITE_CONFIG.venueShort}</span>
                    </div>
                    <div className="flex items-center justify-between border-b border-border pb-2.5">
                      <span className="text-ink-muted">Projected Audience</span>
                      <span className="font-semibold text-ink">15,000+ Attendees</span>
                    </div>
                    <div className="flex items-center justify-between border-b border-border pb-2.5">
                      <span className="text-ink-muted">Partner Packages</span>
                      <span className="font-bold text-accent">₹25,000 – ₹3,50,000</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-ink-muted">Date Shift Clause</span>
                      <span className="font-medium text-ink">100% Transfer Protected</span>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </div>

          {/* Beat-Ticked Proof Counter Strip */}
          <div ref={reachRef} className="mt-14 grid gap-4 border-t border-border-strong pt-10 sm:grid-cols-3">
            {SITE_CONFIG.stats.slice(0, 3).map((stat, idx) => (
              <Card key={stat.id} elevation={1} className="p-5">
                <p className="font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
                  {stat.prefix}
                  <span
                    ref={(node) => {
                      statRefs.current[idx] = node;
                    }}
                    className="tabular-nums-strict"
                  >
                    {stat.value.toLocaleString("en-IN")}
                  </span>
                  <span className="text-accent">{stat.suffix}</span>
                </p>
                <p className="mt-1.5 font-semibold text-ink">{stat.label}</p>
                <p className="mt-1 text-xs text-ink-muted">{stat.detail}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Why Sponsor UTOPIA 2027 */}
      <section className="mx-auto max-w-container px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
        <ScrollReveal>
          <SectionHeading
            eyebrow="Why Partner With Us"
            title="Real campus footfall, unhurried conversations, clear stage presence."
            description={skin.copy.sectionIntros.sponsors}
          />
        </ScrollReveal>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {WHY_SPONSOR_POINTS.map((point) => (
            <Card key={point.id} elevation={2} interactive className="space-y-3 p-6">
              <Badge variant="accent">{point.metric}</Badge>
              <h3 className="font-display text-2xl font-bold text-ink">{point.title}</h3>
              <p className="text-sm leading-relaxed text-ink-muted">{point.description}</p>
            </Card>
          ))}
        </div>
      </section>

      <Divider />

      {/* 3. Stepped Tier Pedestals (Title -> Associate) */}
      <section className="bg-surface/45 py-20 sm:py-24">
        <div className="mx-auto max-w-container px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeading
              eyebrow="Sponsorship Tiers (Placeholder Pricing)"
              title="Five partnership tiers framed for every budget."
              description="Swipe on mobile or inspect tiers side-by-side. Category exclusivity is reserved on confirmation."
            />
          </ScrollReveal>

          <div className="mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 lg:grid lg:grid-cols-3 lg:overflow-visible lg:pb-0">
            {SPONSOR_TIERS.map((tier) => (
              <Card
                key={tier.id}
                elevation={tier.featured ? 4 : 2}
                interactive
                className={cn(
                  "flex min-w-[82vw] snap-center flex-col justify-between gap-6 border-2 p-6 sm:min-w-[55vw] lg:min-w-0",
                  tier.featured ? "border-ink bg-surface-elevated" : "border-border-strong"
                )}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant={tier.featured ? "highlight" : "neutral"}>{tier.slotsLabel}</Badge>
                    {tier.featured && (
                      <span className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-accent">
                        Flagship Tier
                      </span>
                    )}
                  </div>

                  <div>
                    <h3 className="font-display text-2xl font-bold text-ink">{tier.name}</h3>
                    <p className="mt-2 font-display text-3xl font-extrabold tracking-tight text-accent tabular-nums-strict">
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
                  Become a {tier.name}
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Benefits Comparison Ledger */}
      <section className="mx-auto max-w-container px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
        <ScrollReveal>
          <SectionHeading
            eyebrow="Deliverables Ledger"
            title="Side-by-side tier comparison."
            description="Placeholder entitlements ready to tailor alongside your final brand brief."
          />
        </ScrollReveal>

        <div className="mt-10 overflow-x-auto rounded-lg border-2 border-ink bg-surface shadow-elev-2">
          <table className="w-full min-w-[720px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b-2 border-ink bg-surface-elevated">
                <th scope="col" className="px-5 py-4 font-display font-bold text-ink">
                  Deliverable
                </th>
                <th scope="col" className="px-4 py-4 font-display font-bold text-accent">
                  Title
                </th>
                <th scope="col" className="px-4 py-4 font-display font-bold text-ink">
                  Platinum
                </th>
                <th scope="col" className="px-4 py-4 font-display font-bold text-ink">
                  Gold
                </th>
                <th scope="col" className="px-4 py-4 font-display font-bold text-ink">
                  Silver
                </th>
                <th scope="col" className="px-4 py-4 font-display font-bold text-ink">
                  Associate
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {SPONSOR_COMPARISON.map((row) => {
                const cells = [row.title, row.platinum, row.gold, row.silver, row.associate];
                return (
                  <tr key={row.feature} className="transition-colors hover:bg-surface-elevated/55">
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
                          <span className={i === 0 ? "font-semibold text-ink" : ""}>{cell}</span>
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
            title="Brands that backed past editions."
            description="2027 confirmed partners will be published here as agreements finalize."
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
              badgeText="2027 Patronage Lineup Open"
              title="Reserve Category Exclusivity Early"
              description="Early commitments lock stage naming rights ahead of the theme and concert headliner announcement."
              showSponsorCta
            />
          </div>
        </div>
      </section>

      {/* 6. Sponsor FAQ */}
      <section className="mx-auto max-w-container px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Partner FAQ"
              title="Clear answers before you sign."
              description="Need a custom campus booth, hiring table, or product trial footprint?"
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
                  className="overflow-hidden rounded-lg border border-border-strong bg-surface shadow-elev-1"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? "" : faq.id)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-display text-base font-bold text-ink transition-colors hover:text-accent sm:text-lg"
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
                        transition={{ duration: 0.24, ease: MOTION_TOKENS.easings.enter }}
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

      <SponsorBanner />
    </div>
  );
}
