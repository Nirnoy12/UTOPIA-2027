"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { ReactNode, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, ArrowUpRight, CalendarClock, Sparkles } from "lucide-react";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { useSkin } from "@/components/skins/SkinProvider";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { EVENTS_DATA } from "@/data/events";
import { SCHEDULE_SLOTS } from "@/data/schedule";
import { SITE_CONFIG, SPONSOR_FORM_URL } from "@/data/site";
import { PAST_SPONSORS } from "@/data/sponsors";
import { counterOnBeat, useDeviceCapabilities } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

function ViewportMount({ children, minHeight }: { children: ReactNode; minHeight: number }) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const el = hostRef.current;
    if (!el || mounted) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setMounted(true);
          obs.disconnect();
        }
      },
      { rootMargin: "320px 0px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [mounted]);

  return (
    <div ref={hostRef} style={{ minHeight: mounted ? undefined : minHeight }}>
      {mounted ? children : <div className="h-full w-full rounded-3xl border border-[#fcf6ea]/15 bg-[#0e121f]/60" style={{ minHeight }} />}
    </div>
  );
}

const RhythmBench = dynamic(
  () => import("@/components/playables/RhythmBench").then((mod) => mod.RhythmBench),
  {
    ssr: false,
    loading: () => (
      <div className="h-[360px] animate-pulse rounded-3xl border border-[#fcf6ea]/15 bg-[#0e121f]" />
    ),
  }
);

const DistortionSandbox = dynamic(
  () => import("@/components/webgl/DistortionSandbox").then((mod) => mod.DistortionSandbox),
  {
    ssr: false,
    loading: () => (
      <div className="h-[420px] animate-pulse rounded-3xl border border-[#fcf6ea]/15 bg-[#0e121f]" />
    ),
  }
);

export function HomeShowcase() {
  const rootRef = useRef<HTMLDivElement>(null);
  const proofRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const { skin } = useSkin();
  const { isDesktopPointer, prefersReducedMotion } = useDeviceCapabilities();

  const featuredEvents = EVENTS_DATA.filter((e) => e.featured).slice(0, 3);
  const schedulePreview = SCHEDULE_SLOTS.slice(0, 3);

  useEffect(() => {
    if (prefersReducedMotion || !rootRef.current) return;

    const cleanups: Array<() => void> = [];
    const ctx = gsap.context(() => {
      proofRefs.current.forEach((node, idx) => {
        const stat = SITE_CONFIG.stats[idx];
        if (!node || !stat) return;
        ScrollTrigger.create({
          trigger: node,
          start: "top 88%",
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
    <div ref={rootRef} className="relative z-10 overflow-x-clip">
      {/* ================================================================= */}
      {/* CHAPTER 02 / 05: Cylindrical Resonance Halo + Playable Rhythm Loom */}
      {/* ================================================================= */}
      <section
        id="ch-02"
        className="relative border-t border-[#fcf6ea]/15 bg-[#070910]/70 py-20 text-[#fcf6ea] sm:py-28"
      >
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="mb-10 flex flex-col justify-between gap-4 border-b border-[#fcf6ea]/15 pb-6 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-highlight">
                02 / 05 · Cylindrical Resonance
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#fcf6ea] sm:text-5xl">
                Pluck the strings. Test the stage pulse.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#fcf6ea]/75">
              Every reveal on this site locks to a live 16-beat rhythmic cycle. Strike a drum or pluck an acoustic string below to play along inside the orbiting 3D ring.
            </p>
          </div>

          <ScrollReveal>
            <ViewportMount minHeight={360}>
              <RhythmBench />
            </ViewportMount>
          </ScrollReveal>
        </div>
      </section>

      {/* ================================================================= */}
      {/* CHAPTER 03 / 05: Interactive GLSL Stage Optics Sandbox (Premotio) */}
      {/* ================================================================= */}
      <section
        id="ch-03"
        className="relative border-t border-[#fcf6ea]/15 bg-[#070910]/70 py-20 text-[#fcf6ea] sm:py-28"
      >
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="mb-10 grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-accent">
                03 / 05 · Live Stage Optics
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#fcf6ea] sm:text-5xl">
                Bend light across our amphitheatre.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm leading-relaxed text-[#fcf6ea]/80">
                Real-time WebGL fragment shaders let visitors warp crowd haze, chromatic prism trails, and warm stage flares interactively across authentic festival captures.
              </p>
            </div>
          </div>

          <ScrollReveal>
            <ViewportMount minHeight={420}>
              <DistortionSandbox />
            </ViewportMount>
          </ScrollReveal>
        </div>
      </section>

      {/* ================================================================= */}
      {/* CHAPTER 04 / 05: Daylight Contrast Flip — Featured Stages & Rooms  */}
      {/* ================================================================= */}
      <section
        id="ch-04"
        className="relative border-t border-ink/15 bg-bg py-20 text-ink sm:py-28"
      >
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-6 border-b border-ink/15 pb-8 lg:flex-row lg:items-end">
            <div className="space-y-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-accent">
                04 / 05 · Daylight Exhibition Hall
              </p>
              <h2 className="font-display text-4xl font-bold tracking-[-0.03em] text-ink sm:text-6xl">
                Three flagship stages, twenty-seven student productions.
              </h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button href="/events" variant="primary" size="md" cursorMode="view">
                View All Events
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button href="/schedule" variant="outline" size="md" cursorMode="view">
                Open Astrolabe Schedule
              </Button>
            </div>
          </div>

          {/* Living Event Posters Grid (Hover awakens lighting shimmer + optical zoom) */}
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {featuredEvents.map((event) => (
              <TransitionLink
                key={event.id}
                href={`/events/${event.slug}`}
                data-cursor="view"
                className="group relative flex flex-col overflow-hidden rounded-3xl border border-ink/15 bg-surface-elevated shadow-elev-2 transition-all duration-base hover:-translate-y-1.5 hover:border-ink hover:shadow-elev-4"
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#070910]">
                  <Image
                    src={event.image}
                    alt={`${event.title} — ${event.subtitle}`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover transition-transform duration-slow ease-enter group-hover:scale-105 group-hover:saturate-125"
                  />
                  {/* Hover stage shimmer beam */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-accent/30 via-transparent to-highlight/25 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070910] via-[#070910]/30 to-transparent"
                  />

                  <div className="absolute inset-x-0 top-0 flex items-center justify-between p-4">
                    <span className="rounded-full bg-[#fcf6ea]/90 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#07090f]">
                      {event.serial} · {event.category}
                    </span>
                    <span className="hidden rounded-full border border-[#fcf6ea]/30 bg-[#07090f]/60 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-[#fcf6ea] backdrop-blur-md group-hover:inline-flex">
                      Wake Stage
                    </span>
                  </div>

                  <div className="absolute inset-x-0 bottom-0 p-6 text-[#fcf6ea]">
                    <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-highlight">
                      {event.subtitle}
                    </p>
                    <h3 className="mt-1 font-display text-3xl font-bold tracking-tight">
                      {event.title}
                    </h3>
                    <div className="mt-3 flex items-center justify-between border-t border-[#fcf6ea]/20 pt-3 text-xs text-[#fcf6ea]/80">
                      <span>{event.prizePool}</span>
                      <span className="inline-flex items-center gap-1 font-semibold text-highlight">
                        Open Brief
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </div>
                </div>
              </TransitionLink>
            ))}
          </div>

          {/* Schedule Horizon Teaser + 3D Gallery Portal Card */}
          <div className="mt-12 grid gap-6 lg:grid-cols-12">
            <div className="rounded-3xl border border-ink/15 bg-surface p-6 sm:p-8 lg:col-span-7">
              <div className="flex items-center justify-between gap-4 border-b border-ink/15 pb-4">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
                    Tentative Program Spine
                  </span>
                  <h3 className="mt-1 font-display text-2xl font-bold text-ink">
                    Day 01 Opening Rhythm
                  </h3>
                </div>
                <Button href="/schedule" variant="outline" size="sm">
                  <CalendarClock className="h-3.5 w-3.5" aria-hidden="true" />
                  Full Schedule
                </Button>
              </div>
              <div className="mt-4 divide-y divide-ink/10">
                {schedulePreview.map((slot) => (
                  <div
                    key={slot.id}
                    className="flex flex-wrap items-center justify-between gap-2 py-3.5 text-sm"
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs font-semibold text-accent tabular-nums-strict">
                        {slot.time}
                      </span>
                      <span className="font-semibold text-ink">{slot.title}</span>
                    </div>
                    <Badge variant={slot.isTBA ? "tba" : "neutral"}>
                      {slot.isTBA ? "TBA" : slot.venue}
                    </Badge>
                  </div>
                ))}
              </div>
            </div>

            <TransitionLink
              href="/gallery"
              data-cursor="view"
              className="group relative flex min-h-[260px] flex-col justify-between overflow-hidden rounded-3xl border border-ink/20 bg-[#070910] p-6 text-[#fcf6ea] shadow-elev-3 sm:p-8 lg:col-span-5"
            >
              <Image
                src="/images/art/gallery-crowd.jpg"
                alt="Curved 3D Exhibition Room Portal"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover opacity-55 transition-transform duration-700 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070910] via-[#070910]/45 to-transparent"
              />
              <div className="relative z-10 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-highlight/20 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-highlight backdrop-blur-md">
                  <Sparkles className="h-3 w-3" aria-hidden="true" />
                  Interactive 3D Room
                </span>
              </div>
              <div className="relative z-10 space-y-2 pt-12">
                <h3 className="font-display text-3xl font-bold tracking-tight">
                  Walk the 3D Gallery Cylinder
                </h3>
                <p className="text-sm text-[#fcf6ea]/80">
                  Drag across past edition highlights reflected on virtual courtyard water and zoom straight into archive prints.
                </p>
              </div>
            </TransitionLink>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* CHAPTER 05 / 05: Waterfront Patronage Gate (Monet Water Reflection) */}
      {/* ================================================================= */}
      <section
        id="ch-05"
        className="relative overflow-hidden border-t border-[#fcf6ea]/15 bg-[#070910] py-24 text-[#fcf6ea] sm:py-32"
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <Image
            src="/images/art/sponsor-stage.jpg"
            alt=""
            fill
            sizes="100vw"
            className="object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#070910] via-[#070910]/55 to-[#070910]" />
        </div>

        <div className="relative z-10 mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <p className="text-center font-mono text-[11px] uppercase tracking-[0.26em] text-highlight">
            05 / 05 · Waterfront Patronage Threshold
          </p>

          {/* Monet-Inspired Headline + Reflected Water Twin */}
          <div className="mt-4 text-center">
            <h2
              className="font-display font-extrabold uppercase leading-[0.9] tracking-[-0.04em] text-[#fcf6ea] md:whitespace-nowrap"
              style={{ fontSize: "clamp(2rem, 5.1vw, 4.8rem)" }}
            >
              YOUR BRAND, CENTER STAGE.
            </h2>
            <p
              aria-hidden="true"
              className="water-reflection-text mx-auto hidden font-display font-extrabold uppercase leading-[0.9] tracking-[-0.04em] text-highlight/80 md:block md:whitespace-nowrap"
              style={{ fontSize: "clamp(2rem, 5.1vw, 4.8rem)" }}
            >
              YOUR BRAND, CENTER STAGE.
            </p>
          </div>

          <p className="mx-auto mt-6 max-w-2xl text-center text-sm leading-relaxed text-[#fcf6ea]/80 sm:text-base">
            {skin.copy.sectionIntros.sponsors} Two full winter days of live music, street theatre, fashion, and dance in front of 15,000+ students from 45+ visiting campuses.
          </p>

          {/* Proof Telemetry Cards */}
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SITE_CONFIG.stats.map((stat, idx) => (
              <div
                key={stat.id}
                className="rounded-2xl border border-[#fcf6ea]/15 bg-[#0d111d]/75 p-5 backdrop-blur-md"
              >
                <span
                  ref={(el) => {
                    proofRefs.current[idx] = el;
                  }}
                  className="font-display text-3xl font-bold tracking-tight text-highlight tabular-nums-strict sm:text-4xl"
                >
                  {stat.prefix}
                  {stat.value.toLocaleString("en-IN")}
                  {stat.suffix}
                </span>
                <p className="mt-2 font-semibold text-[#fcf6ea]">{stat.label}</p>
                <p className="mt-1 text-xs text-[#fcf6ea]/65">{stat.detail}</p>
              </div>
            ))}
          </div>

          {/* Primary Sponsor Action Dock */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
            <Button
              href={SPONSOR_FORM_URL}
              external
              variant="primary"
              size="lg"
              magnetic
              cursorMode="magnetic"
              className="!rounded-full !border-0 !bg-accent !px-8 !text-[#fcf6ea] shadow-[0_14px_38px_rgba(217,56,30,0.48)] hover:!bg-highlight hover:!text-[#07090f]"
            >
              Become a Sponsor
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button
              href="/sponsors"
              variant="outline"
              size="lg"
              className="!rounded-full !border-[#fcf6ea]/25 !bg-[#fcf6ea]/5 !text-[#fcf6ea] backdrop-blur-md hover:!border-highlight hover:!text-highlight"
            >
              Inspect Tiers & Placement Lab
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>

          {/* Past Partners Ledger */}
          <div className="mt-14 border-t border-[#fcf6ea]/15 pt-8">
            <p className="text-center font-mono text-[10px] uppercase tracking-[0.22em] text-[#fcf6ea]/55">
              Previous Partner Coalitions (Placeholders)
            </p>
            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {PAST_SPONSORS.map((partner) => (
                <div
                  key={partner.id}
                  className="flex flex-col items-center justify-center rounded-xl border border-[#fcf6ea]/15 bg-[#0d111d]/60 px-3 py-4 text-center"
                >
                  <span className="font-mono text-[10px] uppercase tracking-wider text-highlight">
                    {partner.tierLabel}
                  </span>
                  <span className="mt-1 text-xs font-semibold text-[#fcf6ea]">
                    {partner.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
