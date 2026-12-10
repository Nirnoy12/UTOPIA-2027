"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  Download,
  Layers,
  Minus,
  Sparkles,
} from "lucide-react";
import { RouteIntro } from "@/components/motion/RouteIntro";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { useSkin } from "@/components/skins/SkinProvider";
import { Button } from "@/components/ui/Button";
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
import { counterOnBeat, stampLand, useDeviceCapabilities } from "@/lib/motion";
import { cn, EXTERNAL_LINK_PROPS } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

const PLACEMENT_ZONES = [
  {
    id: "main-led",
    label: "Main Amphitheatre LED",
    metric: "15,000+ Direct Eyeballs",
    spec: "60-sec brand films between headline sets + full wing banners",
    badge: "TITLE & PLATINUM",
    positionClass: "left-1/2 top-[34%] -translate-x-1/2",
  },
  {
    id: "courtyard-arch",
    label: "Courtyard Entry Archway",
    metric: "100% Daily Footfall",
    spec: "Twin heritage arches greeting all 45+ visiting college contingents",
    badge: "TITLE / GOLD",
    positionClass: "left-[22%] top-[54%]",
  },
  {
    id: "experience-booth",
    label: "20×15ft Sampling Pavilion",
    metric: "2-Day Live Product Trials",
    spec: "Dedicated tent beside acoustic lawns with power, lighting & crowd queue flow",
    badge: "ALL PAVILION TIERS",
    positionClass: "right-[14%] bottom-[22%]",
  },
  {
    id: "aftermovie",
    label: "Official Film & Pass Kit",
    metric: "50K+ Digital Reels",
    spec: "Opening title slate on official UTOPIA recap + printed lanyard lockup",
    badge: "FESTIVAL WIDE",
    positionClass: "left-[16%] bottom-[18%]",
  },
] as const;

export function SponsorsExperience() {
  const rootRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const statRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const [openFaq, setOpenFaq] = useState<string | null>(SPONSOR_FAQS[0]?.id ?? null);
  const [activeZoneId, setActiveZoneId] = useState<string>(PLACEMENT_ZONES[0].id);
  const [previewBrand, setPreviewBrand] = useState<string>("YOUR BRAND");

  const { skin } = useSkin();
  const { isDesktopPointer, prefersReducedMotion } = useDeviceCapabilities();

  const activeZone =
    PLACEMENT_ZONES.find((z) => z.id === activeZoneId) ?? PLACEMENT_ZONES[0];

  useEffect(() => {
    if (prefersReducedMotion || !rootRef.current) return;
    const cleanups: Array<() => void> = [];

    const ctx = gsap.context(() => {
      if (ctaRef.current) {
        const tween = stampLand(ctaRef.current, 0.08);
        cleanups.push(() => tween.kill());
      }

      statRefs.current.forEach((node, idx) => {
        const stat = SITE_CONFIG.stats[idx];
        if (!node || !stat) return;
        ScrollTrigger.create({
          trigger: node,
          start: "top 92%",
          once: true,
          onEnter: () => {
            cleanups.push(
              counterOnBeat(node, stat.value, {
                steps: isDesktopPointer ? 8 : 5,
                formatter: (v) =>
                  `${stat.prefix ?? ""}${v.toLocaleString("en-IN")}${stat.suffix}`,
              })
            );
          },
        });
      });
    }, rootRef);

    return () => {
      ctx.revert();
      cleanups.forEach((fn) => fn());
    };
  }, [prefersReducedMotion, isDesktopPointer]);

  return (
    <div ref={rootRef} className="overflow-x-clip">
      <RouteIntro
        variant="horizon-split"
        chapterCode="02"
        label="Patronage Vault"
      />

      {/* 1. Nocturne Waterfront Persuasion Stage (CTA Immediate at t=0) */}
      <section className="relative overflow-hidden bg-[#070910] pb-20 pt-28 text-[#fcf6ea] sm:pb-28 sm:pt-36">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <Image
            src="/images/art/sponsor-stage.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#070910]/85 via-[#070910]/65 to-[#070910]" />
        </div>

        <div className="relative z-10 mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="space-y-6 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full border border-highlight/45 bg-highlight/15 px-3.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-highlight">
                  2027 Sponsorship Prospectus
                </span>
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#fcf6ea]/70">
                  {SITE_CONFIG.dateLabel} (Tentative) · Venue TBA
                </span>
              </div>

              <h1
                className="font-display font-extrabold uppercase leading-[0.88] tracking-[-0.04em] text-[#fcf6ea]"
                style={{ fontSize: "clamp(2.8rem, 6.2vw, 5.6rem)" }}
              >
                Stand behind India’s next youth stage.
              </h1>

              <p className="max-w-2xl text-base leading-relaxed text-[#fcf6ea]/85 sm:text-lg">
                {skin.copy.sectionIntros.sponsors} Claim main-stage LED naming, campus courtyard arches, or sampling pavilions in front of 45+ visiting colleges.
              </p>

              <div ref={ctaRef} className="flex flex-wrap items-center gap-3.5 pt-2">
                <Button
                  href={SPONSOR_FORM_URL}
                  external
                  variant="primary"
                  size="lg"
                  magnetic
                  cursorMode="magnetic"
                  className="!rounded-full !border-0 !bg-accent !px-8 !text-[#fcf6ea] shadow-[0_14px_34px_rgba(217,56,30,0.45)] hover:!bg-highlight hover:!text-[#07090f]"
                >
                  Become a Sponsor
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Button>

                <a
                  href={SITE_CONFIG.brochureUrl}
                  download="UTOPIA-2027-Sponsor-Brochure.pdf"
                  className="inline-flex items-center gap-2 rounded-full border border-[#fcf6ea]/25 bg-[#0d111d]/75 px-6 py-3.5 text-sm font-semibold text-[#fcf6ea] backdrop-blur-md transition-colors hover:border-highlight hover:text-highlight"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Download Prospectus PDF
                </a>
              </div>
            </div>

            {/* Proof Telemetry Box */}
            <div className="rounded-3xl border border-[#fcf6ea]/15 bg-[#0d111d]/80 p-6 backdrop-blur-xl sm:p-8 lg:col-span-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-highlight">
                Projected Campus Scale (Placeholders)
              </p>
              <div className="mt-5 grid grid-cols-2 gap-5">
                {SITE_CONFIG.stats.map((stat, idx) => (
                  <div key={stat.id} className="border-t border-[#fcf6ea]/15 pt-4">
                    <span
                      ref={(el) => {
                        statRefs.current[idx] = el;
                      }}
                      className="font-display text-3xl font-bold tracking-tight text-[#fcf6ea] tabular-nums-strict sm:text-4xl"
                    >
                      {stat.prefix}
                      {stat.value.toLocaleString("en-IN")}
                      {stat.suffix}
                    </span>
                    <p className="mt-1 text-xs font-medium text-[#fcf6ea]/70">{stat.label}</p>
                  </div>
                ))}
              </div>
              <p className="mt-5 border-t border-[#fcf6ea]/15 pt-4 text-xs text-[#fcf6ea]/65">
                Early MoUs include guaranteed date-shift protection synced with {SITE_CONFIG.dateLabel}.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Interactive Brand Stage Placement Simulator */}
      <section className="border-t border-[#fcf6ea]/15 bg-[#0a0d16] py-16 text-[#fcf6ea] sm:py-24">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-6 pb-8 lg:flex-row lg:items-end">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-highlight">
                Interactive Visibility Simulator
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-5xl">
                Preview your brand on campus.
              </h2>
            </div>

            <label className="flex items-center gap-2 rounded-full border border-[#fcf6ea]/20 bg-[#0d111d] px-4 py-2 text-xs">
              <span className="font-mono text-[10px] uppercase tracking-wider text-[#fcf6ea]/65">
                Brand Name
              </span>
              <input
                type="text"
                maxLength={18}
                value={previewBrand}
                onChange={(e) => setPreviewBrand(e.target.value || "YOUR BRAND")}
                className="w-36 bg-transparent font-display text-sm font-bold uppercase text-highlight outline-none"
              />
            </label>
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            {/* Placement Zone Controls */}
            <div className="space-y-3 lg:col-span-5">
              {PLACEMENT_ZONES.map((zone) => {
                const selected = zone.id === activeZoneId;
                return (
                  <button
                    key={zone.id}
                    type="button"
                    onClick={() => setActiveZoneId(zone.id)}
                    className={cn(
                      "w-full rounded-2xl border p-4 text-left transition-all",
                      selected
                        ? "border-highlight bg-highlight/12 shadow-[0_10px_28px_rgba(245,184,65,0.12)]"
                        : "border-[#fcf6ea]/15 bg-[#0e1320]/60 hover:border-[#fcf6ea]/30"
                    )}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-highlight">
                        {zone.badge}
                      </span>
                      <span className="text-[11px] font-medium text-[#fcf6ea]/70">
                        {zone.metric}
                      </span>
                    </div>
                    <p className="mt-1.5 font-display text-xl font-bold text-[#fcf6ea]">
                      {zone.label}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#fcf6ea]/70">
                      {zone.spec}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Live Stage Overlay Visual */}
            <div className="relative min-h-[340px] overflow-hidden rounded-3xl border border-[#fcf6ea]/20 bg-[#070910] lg:col-span-7 lg:min-h-[420px]">
              <Image
                src="/images/art/sponsor-stage.jpg"
                alt="Stage sponsorship placement visualization"
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover opacity-80"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070910] via-transparent to-[#070910]/40"
              />

              {/* Projected Brand Lockup Hologram */}
              <div
                className={cn(
                  "absolute z-10 max-w-[260px] rounded-2xl border border-highlight/70 bg-[#07090f]/85 px-5 py-3.5 text-center shadow-[0_0_40px_rgba(245,184,65,0.35)] backdrop-blur-xl transition-all duration-500",
                  activeZone.positionClass
                )}
              >
                <span className="flex items-center justify-center gap-1 font-mono text-[9px] uppercase tracking-[0.22em] text-highlight">
                  <Sparkles className="h-3 w-3" aria-hidden="true" />
                  {activeZone.label}
                </span>
                <p className="mt-1 font-display text-xl font-extrabold uppercase tracking-tight text-[#fcf6ea]">
                  {previewBrand}
                </p>
                <p className="text-[10px] uppercase tracking-[0.18em] text-[#fcf6ea]/70">
                  Presents UTOPIA 2027
                </p>
              </div>

              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between p-5 text-xs text-[#fcf6ea]/85">
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em]">
                  <Layers className="h-3.5 w-3.5 text-highlight" aria-hidden="true" />
                  Active Zone: {activeZone.label}
                </span>
                <a
                  href={SPONSOR_FORM_URL}
                  {...EXTERNAL_LINK_PROPS}
                  className="inline-flex items-center gap-1 font-semibold text-highlight hover:underline"
                >
                  Lock This Zone
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Daylight Gallery Contrast: Tiers & Deliverables Matrix */}
      <section className="bg-bg py-20 text-ink sm:py-28">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="grid gap-5 md:grid-cols-3">
            {WHY_SPONSOR_POINTS.map((point, idx) => (
              <ScrollReveal key={point.id} delay={idx * 0.06}>
                <div className="h-full rounded-3xl border border-ink/15 bg-surface-elevated p-6 shadow-elev-1">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">
                    {point.metric}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-bold text-ink">
                    {point.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {point.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <div className="mt-20">
            <SectionHeading
              eyebrow="Sponsorship Tiers"
              title="Structured partner levels built around real reach."
              description="Compare stage lockups, booth footprints, and VIP passes before clicking Become a Sponsor."
            />

            <div className="mt-10 -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 lg:mx-0 lg:grid lg:grid-cols-5 lg:overflow-visible lg:px-0">
              {SPONSOR_TIERS.map((tier) => (
                <div
                  key={tier.id}
                  className={cn(
                    "flex w-[80vw] shrink-0 snap-center flex-col justify-between rounded-3xl border p-6 transition-transform duration-base hover:-translate-y-1.5 sm:w-[320px] lg:w-auto",
                    tier.featured
                      ? "border-ink bg-[#070910] text-[#fcf6ea] shadow-elev-4"
                      : "border-ink/18 bg-surface-elevated text-ink shadow-elev-2"
                  )}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={cn(
                          "rounded-full px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.16em]",
                          tier.featured
                            ? "bg-highlight text-[#07090f]"
                            : "bg-surface text-accent"
                        )}
                      >
                        {tier.slotsLabel}
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-2xl font-bold tracking-tight">
                      {tier.name}
                    </h3>
                    <p
                      className={cn(
                        "mt-1 font-display text-3xl font-extrabold tabular-nums-strict",
                        tier.featured ? "text-highlight" : "text-accent"
                      )}
                    >
                      {tier.priceLabel}
                    </p>
                    <p
                      className={cn(
                        "mt-2 text-xs leading-relaxed",
                        tier.featured ? "text-[#fcf6ea]/75" : "text-ink-muted"
                      )}
                    >
                      {tier.tagline}
                    </p>
                    <ul className="mt-5 space-y-2.5 text-xs">
                      {tier.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2">
                          <Check
                            className={cn(
                              "mt-0.5 h-3.5 w-3.5 shrink-0",
                              tier.featured ? "text-highlight" : "text-accent"
                            )}
                          />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href={SPONSOR_FORM_URL}
                    {...EXTERNAL_LINK_PROPS}
                    className={cn(
                      "mt-6 inline-flex w-full items-center justify-center gap-1.5 rounded-full py-2.5 text-xs font-semibold transition-colors",
                      tier.featured
                        ? "bg-accent text-[#fcf6ea] hover:bg-highlight hover:text-[#07090f]"
                        : "border border-ink/25 bg-bg text-ink hover:border-ink hover:bg-highlight hover:text-[#07090f]"
                    )}
                  >
                    Become a Sponsor
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* Comparison Ledger */}
          <div className="mt-16 overflow-x-auto rounded-3xl border border-ink/18 bg-surface-elevated shadow-elev-2">
            <table className="w-full min-w-[680px] text-left text-sm">
              <thead className="border-b border-ink/15 bg-surface text-xs font-bold uppercase tracking-[0.14em] text-ink">
                <tr>
                  <th className="px-5 py-4">Deliverable</th>
                  <th className="px-4 py-4 text-accent">Title</th>
                  <th className="px-4 py-4">Platinum</th>
                  <th className="px-4 py-4">Gold</th>
                  <th className="px-4 py-4">Silver</th>
                  <th className="px-4 py-4">Associate</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink/10">
                {SPONSOR_COMPARISON.map((row) => (
                  <tr key={row.feature} className="hover:bg-surface/60">
                    <td className="px-5 py-3.5 font-medium text-ink">{row.feature}</td>
                    {(["title", "platinum", "gold", "silver", "associate"] as const).map(
                      (col) => {
                        const val = row[col];
                        return (
                          <td key={col} className="px-4 py-3.5 text-xs font-semibold">
                            {val === false ? (
                              <Minus className="h-3.5 w-3.5 text-ink-subtle" aria-label="Not included" />
                            ) : (
                              <span className={col === "title" ? "text-accent" : "text-ink"}>
                                {String(val)}
                              </span>
                            )}
                          </td>
                        );
                      }
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Past Partners Strip */}
          <div className="mt-20">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent">
              Past Coalition Partners (Placeholders)
            </p>
            <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
              {PAST_SPONSORS.map((partner) => (
                <div
                  key={partner.id}
                  className="rounded-2xl border border-ink/15 bg-surface-elevated p-4 text-center shadow-elev-1"
                >
                  <p className="font-mono text-[10px] uppercase tracking-wider text-accent">
                    {partner.tierLabel}
                  </p>
                  <p className="mt-1 font-display text-base font-bold text-ink">
                    {partner.name}
                  </p>
                  <p className="text-[11px] text-ink-muted">{partner.category}</p>
                </div>
              ))}
            </div>
          </div>

          {/* FAQs */}
          <div className="mt-20 grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="FAQ"
                title="Answers before you sign."
                description="Everything brand leads typically ask before locking exclusivity."
              />
              <div className="mt-6">
                <TBA
                  badgeText="Custom Packages Open"
                  title="Need a tailored booth or hiring desk?"
                  description="Fill out the Sponsor Inquiry Form with your brief and our corporate relations team responds under 24 hours."
                  showSponsorCta
                />
              </div>
            </div>

            <div className="space-y-3 lg:col-span-7">
              {SPONSOR_FAQS.map((faq) => {
                const isOpen = openFaq === faq.id;
                return (
                  <div
                    key={faq.id}
                    className="overflow-hidden rounded-2xl border border-ink/15 bg-surface-elevated"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : faq.id)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-display text-lg font-bold text-ink"
                    >
                      <span>{faq.question}</span>
                      <ChevronDown
                        className={cn(
                          "h-4 w-4 shrink-0 text-accent transition-transform duration-300",
                          isOpen && "rotate-180"
                        )}
                      />
                    </button>
                    {isOpen && (
                      <div className="border-t border-ink/10 px-5 py-4 text-sm leading-relaxed text-ink-muted">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
