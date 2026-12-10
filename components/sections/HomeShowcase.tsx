"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, Calendar, Clock, MapPin, Ticket, Trophy, Users } from "lucide-react";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { SponsorBanner } from "@/components/sections/SponsorBanner";

const RhythmBench = dynamic(
  () => import("@/components/playables/RhythmBench").then((m) => m.RhythmBench),
  { ssr: true }
);
import { useSkin } from "@/components/skins/SkinProvider";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { ImageWithText } from "@/components/ui/ImageWithText";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TBA } from "@/components/ui/TBA";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { EVENTS_DATA } from "@/data/events";
import { GALLERY_DATA } from "@/data/gallery";
import { SCHEDULE_SLOTS } from "@/data/schedule";
import { SITE_CONFIG } from "@/data/site";
import { PAST_SPONSORS } from "@/data/sponsors";
import { counterOnBeat, MOTION_TOKENS, useDeviceCapabilities } from "@/lib/motion";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

const COURTYARD_ACTS = [
  {
    act: "Act I • Morning Courtyard",
    time: "10:00 AM",
    title: "Sunlit Bamboo, Chalk Stencils & Tuning",
    detail:
      "Forty-five visiting college contingents gather on freshly swept stone while soundcheck drums echo across the plaza.",
    toneClass: "bg-bg text-ink border-ink",
  },
  {
    act: "Act II • Golden Hour",
    time: "04:45 PM",
    title: "Center Circle Cyphers & Street Theatre",
    detail:
      "Shadows stretch across the quadrangle as Mudra Cypher circles, fashion walkthroughs, and brass lines draw packed crowds.",
    toneClass: "bg-highlight text-highlight-ink border-ink",
  },
  {
    act: "Act III • Encore Night",
    time: "08:30 PM",
    title: "Amphitheatre Floodlights & Live Finale",
    detail:
      "Full concert rig, live bands, and closing headliner sets unit thousands under one campus sky.",
    toneClass: "bg-ink text-ink-inverted border-highlight",
  },
] as const;

export function HomeShowcase() {
  const { skin } = useSkin();
  const { isDesktopPointer, prefersReducedMotion } = useDeviceCapabilities();

  const ch02PinRef = useRef<HTMLDivElement>(null);
  const dollyBgRef = useRef<HTMLDivElement>(null);
  const dollyFgRef = useRef<HTMLDivElement>(null);
  const statsContainerRef = useRef<HTMLDivElement>(null);
  const statRefs = useRef<Array<HTMLSpanElement | null>>([]);

  const [courtyardAct, setCourtyardAct] = useState(0);

  const Divider = skin.motifs.Divider;
  const InteractiveRing = skin.motifs.InteractiveRing;
  const HeroArtwork = skin.motifs.HeroArtwork;

  const featuredEvents = EVENTS_DATA.filter((e) => e.featured).slice(0, 3);
  const galleryPreview = GALLERY_DATA.slice(0, 4);
  const scheduleGlimpse = [
    SCHEDULE_SLOTS[0],
    SCHEDULE_SLOTS[4],
    SCHEDULE_SLOTS[SCHEDULE_SLOTS.length - 1],
  ];

  // CH 02/06 Pinned Desktop Courtyard Transformation + Sole Site-Wide Dolly-Zoom
  useEffect(() => {
    const pinEl = ch02PinRef.current;
    const bgEl = dollyBgRef.current;
    const fgEl = dollyFgRef.current;
    if (!pinEl || !bgEl || !fgEl || !isDesktopPointer || prefersReducedMotion) return;

    const mm = gsap.matchMedia();

    mm.add(MOTION_TOKENS.breakpoints.desktopQuery, () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: pinEl,
          start: "top 12%",
          end: "+=1100",
          pin: true,
          scrub: 0.55,
          onUpdate: (self) => {
            const p = self.progress;
            setCourtyardAct(p < 0.34 ? 0 : p < 0.72 ? 1 : 2);
          },
        },
      });

      // Signature Dolly-Zoom Feel (strictly scoped here): BG expands gently while FG tightens
      tl.fromTo(bgEl, { scale: 1 }, { scale: 1.12, ease: "none" }, 0).fromTo(
        fgEl,
        { scale: 1 },
        { scale: 0.94, ease: "none" },
        0
      );

      return () => {
        tl.scrollTrigger?.kill();
        tl.kill();
      };
    });

    return () => mm.revert();
  }, [isDesktopPointer, prefersReducedMotion]);

  // CH 06/06 BeatClock Proof Counters on Scroll
  useEffect(() => {
    const container = statsContainerRef.current;
    if (!container || prefersReducedMotion) return;

    const cleanups: Array<() => void> = [];
    let st: ScrollTrigger | null = null;
    const rafId = window.requestAnimationFrame(() => {
      st = ScrollTrigger.create({
        trigger: container,
        start: "top 86%",
        once: true,
        onEnter: () => {
          SITE_CONFIG.stats.forEach((stat, idx) => {
            const el = statRefs.current[idx];
            if (!el) return;
            cleanups.push(
              counterOnBeat(el, stat.value, {
                steps: 6,
                formatter: (v) => v.toLocaleString("en-IN"),
              })
            );
          });
        },
      });
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      st?.kill();
      cleanups.forEach((u) => u());
    };
  }, [prefersReducedMotion]);

  return (
    <>
      {/* =====================================================================
       * CHAPTER 02 / 06 — COURTYARD DAY-TO-NIGHT ("Money Shot")
       * ===================================================================== */}
      <section
        id="ch-02"
        data-chapter="02"
        className="mx-auto max-w-container px-4 py-20 sm:px-6 sm:py-24 lg:px-8"
      >
        <div className="mb-8 flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-ink-muted">
          <span>02 / 06 • Festival Atmosphere</span>
          <span>Morning Courtyard → Dusk → Encore Night</span>
        </div>

        {/* Desktop Pinned Stage Transformation */}
        <div
          ref={ch02PinRef}
          className={cn(
            "hidden overflow-hidden rounded-xl border-2 p-8 shadow-elev-4 transition-colors duration-slow lg:grid lg:grid-cols-12 lg:items-center lg:gap-10 lg:p-12",
            COURTYARD_ACTS[courtyardAct].toneClass
          )}
        >
          <div className="space-y-6 lg:col-span-6">
            <Badge variant={courtyardAct === 2 ? "highlight" : "accent"}>
              {COURTYARD_ACTS[courtyardAct].act} • {COURTYARD_ACTS[courtyardAct].time}
            </Badge>
            <h2 className="font-display text-4xl font-bold leading-[1.04] tracking-[-0.03em] xl:text-5xl">
              {COURTYARD_ACTS[courtyardAct].title}
            </h2>
            <p className="max-w-[54ch] text-base leading-relaxed opacity-85">
              {COURTYARD_ACTS[courtyardAct].detail}
            </p>
            <div className="flex gap-2 pt-2">
              {COURTYARD_ACTS.map((item, idx) => (
                <button
                  key={item.act}
                  type="button"
                  onClick={() => setCourtyardAct(idx)}
                  className={cn(
                    "rounded-pill border px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider transition-colors",
                    courtyardAct === idx
                      ? "border-accent bg-accent text-accent-ink"
                      : "border-current/30 opacity-75 hover:opacity-100"
                  )}
                >
                  0{idx + 1}
                </button>
              ))}
            </div>
          </div>

          <div className="relative flex h-[340px] items-center justify-center overflow-hidden rounded-lg border border-current/25 bg-bg/10 lg:col-span-6">
            <div ref={dollyBgRef} className="absolute inset-0 will-change-transform">
              <HeroArtwork className="h-full w-full opacity-90" />
            </div>
            <div ref={dollyFgRef} className="relative z-10 h-56 w-56 opacity-85 will-change-transform">
              <InteractiveRing className="h-full w-full" />
            </div>
          </div>
        </div>

        {/* Mobile Horizontal Snap Story Strip (Zero Pinning) */}
        <div className="lg:hidden">
          <SectionHeading
            eyebrow={SITE_CONFIG.about.eyebrow}
            title={SITE_CONFIG.about.heading}
            description={skin.copy.sectionIntros.about}
          />
          <div className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4">
            {COURTYARD_ACTS.map((act) => (
              <div
                key={act.act}
                className={cn(
                  "min-w-[82vw] snap-center rounded-xl border-2 p-6 shadow-elev-3 sm:min-w-[60vw]",
                  act.toneClass
                )}
              >
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] opacity-80">
                  {act.act}
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold leading-tight">{act.title}</h3>
                <p className="mt-3 text-sm leading-relaxed opacity-85">{act.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Divider />

      {/* =====================================================================
       * CHAPTER 03 / 06 — THEME-PROOF PLAYABLE RHYTHM STAGE
       * ===================================================================== */}
      <section
        id="ch-03"
        data-chapter="03"
        className="mx-auto max-w-container px-4 py-20 sm:px-6 sm:py-24 lg:px-8"
      >
        <div className="mb-8 flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-ink-muted">
          <span>03 / 06 • Interactive Stage Bench</span>
          <span>Skin Adapter: {skin.label}</span>
        </div>

        <RhythmBench />
      </section>

      <Divider />

      {/* =====================================================================
       * CHAPTER 04 / 06 — FEATURED STAGES & TICKET FOLIO TEASER
       * ===================================================================== */}
      <section
        id="ch-04"
        data-chapter="04"
        className="mx-auto max-w-container px-4 py-20 sm:px-6 sm:py-24 lg:px-8"
      >
        <div className="mb-8 flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-ink-muted">
          <span>04 / 06 • Flagship Contests</span>
          <span>30+ Stages • ₹5L+ Awards</span>
        </div>

        <ScrollReveal>
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Events Teaser (Placeholder Lineup)"
              title="Flagship stages built for competition and crowd energy."
              description={skin.copy.sectionIntros.events}
            />
            <Button href="/events" variant="outline" size="md" className="shrink-0">
              All 9 Events
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </ScrollReveal>

        <div className="mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 lg:grid lg:grid-cols-3 lg:overflow-visible lg:pb-0">
          {featuredEvents.map((ev) => (
            <TransitionLink
              key={ev.id}
              href={`/events/${ev.slug}`}
              data-cursor="view"
              className="group min-w-[82vw] snap-center rounded-xl focus-visible:outline-accent sm:min-w-[55vw] lg:min-w-0"
            >
              <Card
                elevation={2}
                interactive
                className="flex h-full flex-col justify-between border-2 border-ink p-5"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-dashed border-border-strong pb-3">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-accent">
                      <Ticket className="h-3.5 w-3.5" aria-hidden="true" />
                      {ev.serial} • {ev.category}
                    </span>
                    <Badge variant="highlight">{ev.prizePool}</Badge>
                  </div>

                  <ImageWithText
                    src={ev.image}
                    alt={`${ev.title} — ${ev.subtitle}`}
                    width={960}
                    height={600}
                    variant="floorFade"
                    aspectClassName="aspect-[16/10]"
                    sizes="(max-width: 1024px) 85vw, 33vw"
                  >
                    <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-accent">
                      {ev.subtitle}
                    </p>
                    <h3 className="font-display text-2xl font-bold text-ink transition-colors group-hover:text-accent">
                      {ev.title}
                    </h3>
                  </ImageWithText>

                  <p className="text-sm leading-relaxed text-ink-muted">{ev.tagline}</p>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3.5 text-xs text-ink-muted">
                  <span className="inline-flex items-center gap-1.5">
                    <Users className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                    {ev.teamSize}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                    {ev.dateLabel}
                  </span>
                </div>
              </Card>
            </TransitionLink>
          ))}
        </div>
      </section>

      <Divider />

      {/* =====================================================================
       * CHAPTER 05 / 06 — ARCHIVE & SCHEDULE PULSE (VENUE TBA CLARITY)
       * ===================================================================== */}
      <section
        id="ch-05"
        data-chapter="05"
        className="mx-auto max-w-container px-4 py-20 sm:px-6 sm:py-24 lg:px-8"
      >
        <div className="mb-8 flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-ink-muted">
          <span>05 / 06 • Past Editions &amp; Schedule</span>
          <span>Venue: {SITE_CONFIG.venueShort}</span>
        </div>

        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left: Gallery Mosaic Preview */}
          <div className="space-y-6 lg:col-span-7">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <SectionHeading
                eyebrow="Past Editions Gallery"
                title="Three summers & winters of packed stands."
              />
              <Button href="/gallery" variant="outline" size="sm">
                Full Archive
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Button>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {galleryPreview.map((item) => (
                <TransitionLink key={item.id} href="/gallery" data-cursor="view">
                  <ImageWithText
                    src={item.src}
                    alt={item.alt}
                    width={item.width}
                    height={item.height}
                    variant="floorFade"
                    aspectClassName="aspect-[4/3]"
                    sizes="(max-width: 768px) 50vw, 28vw"
                  >
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-accent">
                      {item.year} • {item.category}
                    </p>
                    <p className="font-display text-sm font-bold text-ink sm:text-base">
                      {item.title}
                    </p>
                  </ImageWithText>
                </TransitionLink>
              ))}
            </div>
          </div>

          {/* Right: Tentative Schedule Glimpse + TBA Slot */}
          <div className="space-y-6 lg:col-span-5">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <SectionHeading
                eyebrow="Schedule Glimpse"
                title="Two days, tentative timings."
              />
              <Button href="/schedule" variant="outline" size="sm">
                Full Schedule
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Button>
            </div>

            <div className="space-y-3">
              {scheduleGlimpse.map((slot) => (
                <Card key={slot.id} elevation={1} className="space-y-2 p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-accent">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      {slot.time}
                    </span>
                    <Badge variant={slot.isTBA ? "tba" : "neutral"}>
                      {slot.isTBA ? "TBA" : slot.category}
                    </Badge>
                  </div>
                  <h3 className="font-display text-lg font-bold text-ink">
                    {slot.title}{" "}
                    {slot.subtitle && (
                      <span className="font-sans text-xs font-medium text-ink-muted">
                        — {slot.subtitle}
                      </span>
                    )}
                  </h3>
                  <p className="inline-flex items-center gap-1 text-xs text-ink-muted">
                    <MapPin className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                    {slot.venue}
                  </p>
                </Card>
              ))}
            </div>

            <TBA
              badgeText="Lineup Reveal Pending"
              title="Closing Headliner Announcing Soon"
              description="Main courtyard timings and Title-sponsored headliner artist lock shortly."
              showSponsorCta
            />
          </div>
        </div>
      </section>

      <Divider />

      {/* =====================================================================
       * CHAPTER 06 / 06 — PATRONAGE CALL, REACH METRICS & PAST PARTNERS
       * ===================================================================== */}
      <section
        id="ch-06"
        data-chapter="06"
        className="mx-auto max-w-container px-4 pt-20 sm:px-6 sm:pt-24 lg:px-8"
      >
        <div className="mb-8 flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-ink-muted">
          <span>06 / 06 • Sponsorship &amp; Reach</span>
          <span>Title • Platinum • Gold • Silver</span>
        </div>

        {/* BeatClock Proof Counters */}
        <div ref={statsContainerRef} className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SITE_CONFIG.stats.map((stat, idx) => (
            <Card key={stat.id} elevation={2} interactive>
              <p className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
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
              <p className="mt-2 font-medium text-ink">{stat.label}</p>
              <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">{stat.detail}</p>
            </Card>
          ))}
        </div>

        {/* Past Partners Trust Strip */}
        <div className="mt-14 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-ink-muted">
              Brands That Backed Recent Editions (Placeholders)
            </p>
            <Button href="/sponsors" variant="ghost" size="sm">
              Compare Sponsor Tiers
              <Trophy className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            </Button>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {PAST_SPONSORS.map((sp) => (
              <div
                key={sp.id}
                className="flex flex-col items-center justify-center gap-2 rounded-lg border border-border bg-surface p-4 text-center"
              >
                <Image
                  src={sp.logoSrc}
                  alt={sp.name}
                  width={120}
                  height={40}
                  className="h-7 w-auto object-contain opacity-85"
                />
                <span className="font-mono text-[10px] uppercase tracking-wider text-ink-subtle">
                  {sp.tierLabel}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SponsorBanner />
    </>
  );
}
