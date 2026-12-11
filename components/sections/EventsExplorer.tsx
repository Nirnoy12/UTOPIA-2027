"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { ArrowRight, ArrowUpRight, Compass, Sparkles } from "lucide-react";
import { RouteIntro } from "@/components/motion/RouteIntro";
import { SponsorBanner } from "@/components/sections/SponsorBanner";
import {
  DayOneStage,
  EventsViewMode,
} from "@/components/sections/events/DayOneStage";
import { DayTwoStage } from "@/components/sections/events/DayTwoStage";
import { OffstageStage } from "@/components/sections/events/OffstageStage";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { EVENTS_DATA } from "@/data/events";
import { cn, EXTERNAL_LINK_PROPS } from "@/lib/utils";

export function EventsExplorer() {
  const [activeView, setActiveView] = useState<EventsViewMode>("choose");

  const day1Events = useMemo(
    () => EVENTS_DATA.filter((e) => e.dayTrack === "day-1"),
    []
  );
  const day2Events = useMemo(
    () => EVENTS_DATA.filter((e) => e.dayTrack === "day-2"),
    []
  );
  const offstageEvents = useMemo(
    () => EVENTS_DATA.filter((e) => e.dayTrack === "offstage"),
    []
  );

  const switchView = (mode: EventsViewMode) => {
    setActiveView(mode);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  };

  if (activeView === "day-1") {
    return (
      <div className="bg-[#121316]">
        <RouteIntro variant="deck-fan" chapterCode="03" label="Day 1 Stage" />
        <DayOneStage events={day1Events} onSwitchView={switchView} />
      </div>
    );
  }

  if (activeView === "day-2") {
    return (
      <div className="bg-[#09090d]">
        <RouteIntro variant="deck-fan" chapterCode="03" label="Day 2 Finale" />
        <DayTwoStage events={day2Events} onSwitchView={switchView} />
        <SponsorBanner />
      </div>
    );
  }

  if (activeView === "offstage") {
    return (
      <div className="bg-[#08090d]">
        <RouteIntro variant="deck-fan" chapterCode="03" label="Off-Stage Arena" />
        <OffstageStage events={offstageEvents} onSwitchView={switchView} />
        <SponsorBanner />
      </div>
    );
  }

  return (
    <div className="overflow-x-clip bg-bg text-ink">
      <RouteIntro variant="deck-fan" chapterCode="03" label="Choose Your Day" />

      <section className="mx-auto max-w-[1360px] px-4 pb-16 pt-28 sm:px-6 sm:pt-34 lg:px-10">
        {/* Top Choose Your Day Header */}
        <div className="border-b border-ink/15 pb-7">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/40 bg-accent/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-accent">
            <Sparkles className="h-3 w-3" aria-hidden="true" />
            UTOPIA 2027 Competitions · Choose Your Day
          </span>

          <h1
            className="mt-4 font-display font-extrabold uppercase leading-[0.88] tracking-[-0.04em] text-ink"
            style={{ fontSize: "clamp(2.8rem, 6.4vw, 5.8rem)" }}
          >
            Choose Your Day.
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-muted sm:text-base">
            Enter Day 1&apos;s interactive orbital showcase &amp; foil deck, dive into Day 2&apos;s collector &amp; polaroid finale, or explore the combined two-day Off-Stage Arena.
          </p>

          <div
            role="tablist"
            aria-label="Choose festival day or off-stage arena"
            className="mt-6 flex flex-wrap gap-2"
          >
            {[
              { id: "choose" as const, label: "Overview · Choose Day" },
              { id: "day-1" as const, label: `Day 1 · 20 Jan (${day1Events.length})` },
              { id: "day-2" as const, label: `Day 2 · 21 Jan (${day2Events.length})` },
              {
                id: "offstage" as const,
                label: `Off-Stage Events · Both Days (${offstageEvents.length})`,
              },
            ].map((tab) => {
              const isSelected = activeView === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={isSelected}
                  type="button"
                  onClick={() => switchView(tab.id)}
                  className={cn(
                    "rounded-full px-4 py-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] transition-all",
                    isSelected
                      ? "bg-ink text-ink-inverted shadow-elev-2"
                      : "border border-ink/20 bg-surface-elevated text-ink-muted hover:border-ink hover:text-ink"
                  )}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Two Split Stage Sides (Day 1 | Day 2) + Combined Off-Stage Bar Below Both */}
        <div className="mt-8 space-y-6">
          <div className="grid gap-5 md:grid-cols-2">
            {/* LEFT SIDE: DAY 1 */}
            <button
              type="button"
              onClick={() => switchView("day-1")}
              data-cursor="view"
              className="group relative flex min-h-[390px] flex-col justify-between overflow-hidden rounded-[2rem] border border-ink/20 bg-[#08090d] p-7 text-left text-[#fcf6ea] shadow-elev-3 transition-transform duration-500 hover:-translate-y-1 sm:p-9"
            >
              <div className="pointer-events-none absolute inset-0 overflow-hidden">
                <Image
                  src="/images/art/dance-nritya.jpg"
                  alt="Day 1 Stage Preview"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover opacity-35 transition-transform duration-700 group-hover:scale-105 group-hover:opacity-45"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#08090d] via-[#08090d]/70 to-[#08090d]/40" />
              </div>

              <div className="relative z-10 flex items-center justify-between gap-2">
                <span className="rounded-full border border-highlight/45 bg-highlight/15 px-3.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-highlight">
                  20 Jan 2027 (Tentative) · Opening Night
                </span>
                <span className="font-mono text-xs text-[#fcf6ea]/70">
                  0{day1Events.length} Stage Events
                </span>
              </div>

              <div className="relative z-10 my-6 flex items-center gap-3">
                <div className="flex -space-x-3">
                  {day1Events.slice(0, 4).map((ev) => (
                    <div
                      key={ev.id}
                      className="relative h-12 w-12 overflow-hidden rounded-full border-2 border-[#08090d] transition-transform duration-500 group-hover:translate-x-1"
                    >
                      <Image src={ev.image} alt={ev.title} fill sizes="48px" className="object-cover" />
                    </div>
                  ))}
                </div>
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#fcf6ea]/75">
                  Orbital Dial &amp; Foil Deck
                </span>
              </div>

              <div className="relative z-10">
                <h2 className="font-display text-4xl font-extrabold uppercase tracking-[-0.04em] sm:text-5xl">
                  Day 01
                </h2>
                <p className="mt-2 max-w-md text-sm text-[#fcf6ea]/75">
                  Nritya Sangram, Alaap &amp; Distortion, Mudra Cypher, Nukkad Natak, and Taal-Yatra. Spin the live orbit or tilt collector foil cards to register.
                </p>
                <span className="mt-5 inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#fcf6ea] transition-colors group-hover:bg-highlight group-hover:text-[#07090f]">
                  Explore Day 1 Orbital Stage
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </button>

            {/* RIGHT SIDE: DAY 2 */}
            <button
              type="button"
              onClick={() => switchView("day-2")}
              data-cursor="view"
              className="group relative flex min-h-[390px] flex-col justify-between overflow-hidden rounded-[2rem] border border-ink/20 bg-[#120d10] p-7 text-left text-[#fcf6ea] shadow-elev-3 transition-transform duration-500 hover:-translate-y-1 sm:p-9"
            >
              <div className="pointer-events-none absolute inset-0 overflow-hidden">
                <Image
                  src="/images/art/fashion-vastra.jpg"
                  alt="Day 2 Stage Preview"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover opacity-35 transition-transform duration-700 group-hover:scale-105 group-hover:opacity-45"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d090c] via-[#0d090c]/70 to-[#0d090c]/40" />
              </div>

              <div className="relative z-10 flex items-center justify-between gap-2">
                <span className="rounded-full border border-accent/55 bg-accent/20 px-3.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#fcf6ea]">
                  21 Jan 2027 (Tentative) · Finale &amp; Pro-Show
                </span>
                <span className="font-mono text-xs text-[#fcf6ea]/70">
                  0{day2Events.length} Stage Events
                </span>
              </div>

              <div className="relative z-10 my-6 flex items-center gap-3">
                <div className="flex -space-x-3">
                  {day2Events.map((ev) => (
                    <div
                      key={ev.id}
                      className="relative h-12 w-12 overflow-hidden rounded-full border-2 border-[#120d10] transition-transform duration-500 group-hover:translate-x-1"
                    >
                      <Image src={ev.image} alt={ev.title} fill sizes="48px" className="object-cover" />
                    </div>
                  ))}
                </div>
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#fcf6ea]/75">
                  3D Collector &amp; Polaroid Stack
                </span>
              </div>

              <div className="relative z-10">
                <h2 className="font-display text-4xl font-extrabold uppercase tracking-[-0.04em] sm:text-5xl">
                  Day 02
                </h2>
                <p className="mt-2 max-w-md text-sm text-[#fcf6ea]/75">
                  Vastra-Katha Couture Walk, Baithak Unplugged, Dastak Solo, and Raat-Mehfil Headliner inside a signature glide &amp; polaroid finale showcase.
                </p>
                <span className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#fcf6ea]/30 bg-[#fcf6ea]/10 px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#fcf6ea] transition-colors group-hover:bg-[#fcf6ea] group-hover:text-[#07090f]">
                  Explore Day 2 Finale Stage
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </button>
          </div>

          {/* COMBINED FULL-WIDTH BAR BELOW BOTH: OFF-STAGE EVENTS (DAY 1 & DAY 2) */}
          <div className="rounded-[2rem] border border-ink/20 bg-[#0b0d14] p-6 text-[#fcf6ea] shadow-elev-3 sm:p-8">
            <div className="flex flex-col justify-between gap-4 border-b border-[#fcf6ea]/12 pb-5 md:flex-row md:items-center">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="rounded-full bg-highlight px-3 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#07090f]">
                    Combined · Day 1 &amp; Day 2
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#fcf6ea]/60">
                    0{offstageEvents.length} Off-Stage Battles · Bento &amp; Node Map
                  </span>
                </div>
                <h2 className="mt-2 font-display text-2xl font-bold tracking-tight sm:text-3xl">
                  Off-Stage Arena, Literary &amp; Creative Labs
                </h2>
                <p className="mt-1 text-xs text-[#fcf6ea]/70 sm:text-sm">
                  Explore the kinetic Off-Stage Bento matrix and live campus node map, or register directly from any slot below.
                </p>
              </div>

              <button
                type="button"
                onClick={() => switchView("offstage")}
                className="inline-flex shrink-0 items-center gap-2 rounded-full bg-highlight px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-[0.15em] text-[#07090f] transition-transform hover:-translate-y-0.5"
              >
                <Compass className="h-4 w-4" aria-hidden="true" />
                Enter Off-Stage Arena ({offstageEvents.length})
              </button>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {offstageEvents.map((ev) => (
                <div
                  key={ev.id}
                  className="flex flex-col justify-between rounded-2xl border border-[#fcf6ea]/12 bg-[#121520] p-4 transition-colors hover:border-highlight/50"
                >
                  <div>
                    <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-highlight">
                      <span>{ev.category}</span>
                      <span className="text-[#fcf6ea]/55">{ev.timeLabel}</span>
                    </div>
                    <h3 className="mt-1.5 font-display text-lg font-bold text-[#fcf6ea]">
                      {ev.title}
                    </h3>
                    <p className="mt-0.5 text-[11px] text-[#fcf6ea]/65">{ev.subtitle}</p>
                  </div>
                  <div className="mt-4 flex items-center gap-2">
                    <a
                      href={ev.registrationUrl}
                      {...EXTERNAL_LINK_PROPS}
                      className="inline-flex flex-1 items-center justify-center gap-1 rounded-full bg-accent px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#fcf6ea] transition-colors hover:bg-highlight hover:text-[#07090f]"
                    >
                      Register
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </a>
                    <TransitionLink
                      href={`/events/${ev.slug}`}
                      className="inline-flex items-center justify-center rounded-full border border-[#fcf6ea]/20 px-2.5 py-1.5 font-mono text-[10px] uppercase text-[#fcf6ea]/80 hover:border-highlight hover:text-highlight"
                    >
                      Info
                    </TransitionLink>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <SponsorBanner />
    </div>
  );
}
