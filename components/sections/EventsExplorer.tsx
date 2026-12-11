"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  Compass,
  Search,
  Sparkles,
  Trophy,
  Users,
} from "lucide-react";
import { RouteIntro } from "@/components/motion/RouteIntro";
import { SponsorBanner } from "@/components/sections/SponsorBanner";
import { Badge } from "@/components/ui/Badge";
import { TBA } from "@/components/ui/TBA";
import { TransitionLink } from "@/components/ui/TransitionLink";
import {
  EVENT_CATEGORIES,
  EventCategory,
  EventItem,
  EVENTS_DATA,
} from "@/data/events";
import { MOTION_TOKENS, useDeviceCapabilities } from "@/lib/motion";
import { cn, EXTERNAL_LINK_PROPS } from "@/lib/utils";

type EventsViewMode = "choose" | "day-1" | "day-2" | "offstage";

function EventActionCard({ event }: { event: EventItem }) {
  return (
    <article
      data-cursor="view"
      className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-ink/16 bg-[#070910] text-[#fcf6ea] shadow-elev-2 transition-all duration-base hover:-translate-y-1.5 hover:shadow-elev-4"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden">
        <Image
          src={event.image}
          alt={`${event.title} — ${event.subtitle}`}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-700 ease-enter group-hover:scale-105 group-hover:saturate-125"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-accent/25 via-transparent to-highlight/15 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070910] via-[#070910]/25 to-transparent"
        />

        <div className="absolute inset-x-0 top-0 flex items-center justify-between gap-2 p-4">
          <span className="rounded-full bg-[#fcf6ea]/92 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#07090f]">
            {event.serial} · {event.category}
          </span>
          {event.isTBA ? (
            <Badge variant="tba">TBA</Badge>
          ) : (
            <span className="rounded-full border border-[#fcf6ea]/25 bg-[#070910]/75 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-highlight backdrop-blur-sm">
              {event.timeLabel}
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-highlight">
            {event.subtitle}
          </p>
          <h3 className="mt-1 font-display text-2xl font-bold tracking-tight text-[#fcf6ea] sm:text-3xl">
            {event.title}
          </h3>
          <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#fcf6ea]/75 sm:text-sm">
            {event.tagline}
          </p>

          <div className="mt-4 grid grid-cols-2 gap-2 border-t border-[#fcf6ea]/15 pt-3 text-[11px] text-[#fcf6ea]/80">
            <span className="inline-flex items-center gap-1.5 truncate">
              <Trophy className="h-3.5 w-3.5 shrink-0 text-highlight" aria-hidden="true" />
              {event.prizePool}
            </span>
            <span className="inline-flex items-center gap-1.5 truncate">
              <Users className="h-3.5 w-3.5 shrink-0 text-highlight" aria-hidden="true" />
              {event.teamSize}
            </span>
          </div>
        </div>

        {/* Dedicated Student Register Button + Rulebook Link inside every card */}
        <div className="mt-5 flex items-center gap-2.5 pt-1">
          <a
            href={event.registrationUrl}
            {...EXTERNAL_LINK_PROPS}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-accent px-4 py-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.15em] text-[#fcf6ea] transition-colors hover:bg-highlight hover:text-[#07090f]"
          >
            Register
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
          <TransitionLink
            href={`/events/${event.slug}`}
            className="inline-flex items-center justify-center gap-1 rounded-full border border-[#fcf6ea]/25 bg-[#fcf6ea]/5 px-4 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#fcf6ea] transition-colors hover:border-highlight hover:text-highlight"
          >
            Brief
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </TransitionLink>
        </div>
      </div>
    </article>
  );
}

/**
 * Lorenzi-inspired Day 1 Orbital Dial Carousel (Desktop orbital rotation wheel + mobile rail).
 * Matches reference motion: rotating thumbnail ring on the left, layered dual square preview center,
 * numbered readout tracks & explicit Register button on the right.
 */
function DayOneOrbitalStage({ events }: { events: EventItem[] }) {
  const { isDesktopPointer, prefersReducedMotion } = useDeviceCapabilities();
  const [activeIdx, setActiveIdx] = useState(0);

  // Repeat Day 1 events around 10 orbital nodes so the semicircular ring feels continuous like a vinyl wheel
  const orbitalNodes = useMemo(() => {
    if (events.length === 0) return [];
    const totalSlots = Math.max(10, events.length * 2);
    return Array.from({ length: totalSlots }, (_, slotIdx) => ({
      slotIdx,
      eventIdx: slotIdx % events.length,
      event: events[slotIdx % events.length],
    }));
  }, [events]);

  const [activeSlot, setActiveSlot] = useState(0);
  const wheelNodeRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const targetRotationRef = useRef(0);
  const currentRotationRef = useRef(0);
  const wheelThrottleRef = useRef(0);

  const stepSlot = useCallback(
    (delta: -1 | 1) => {
      if (orbitalNodes.length === 0 || events.length === 0) return;
      setActiveSlot((prev) => {
        const next = prev + delta;
        targetRotationRef.current = next;
        const wrappedIdx = ((next % events.length) + events.length) % events.length;
        setActiveIdx(wrappedIdx);
        return next;
      });
    },
    [orbitalNodes.length, events.length]
  );

  const jumpToSlot = useCallback(
    (slotIdx: number, eventIdx: number) => {
      targetRotationRef.current = slotIdx;
      setActiveSlot(slotIdx);
      setActiveIdx(eventIdx);
    },
    []
  );

  // Smooth spring-damped circular orbital wheel animation
  useEffect(() => {
    if (prefersReducedMotion || !isDesktopPointer || orbitalNodes.length === 0) return;

    const total = orbitalNodes.length;
    const radius = 215;

    let rafId = 0;
    const animateWheel = () => {
      rafId = requestAnimationFrame(animateWheel);
      currentRotationRef.current +=
        (targetRotationRef.current - currentRotationRef.current) * 0.11;

      const curRot = currentRotationRef.current;
      for (let i = 0; i < total; i += 1) {
        const el = wheelNodeRefs.current[i];
        if (!el) continue;

        // Place active index at 0 rad (3 o'clock pointing right toward the main cover preview)
        const rel = i - curRot;
        const angle = (rel / total) * Math.PI * 2;
        const x = Math.cos(angle) * radius;
        const y = Math.sin(angle) * radius;

        const focusWeight = Math.max(0, Math.cos(angle));
        const scale = 0.62 + focusWeight * 0.52;
        const opacity = 0.28 + focusWeight * 0.72;

        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
        el.style.opacity = opacity.toFixed(3);
        el.style.zIndex = String(Math.round(10 + focusWeight * 20));
      }
    };

    rafId = requestAnimationFrame(animateWheel);
    return () => cancelAnimationFrame(rafId);
  }, [orbitalNodes.length, prefersReducedMotion, isDesktopPointer]);

  const activeEvent = events[activeIdx] ?? events[0];
  const backingEvent = events[(activeIdx + 1) % Math.max(1, events.length)] ?? activeEvent;

  if (!activeEvent) return null;

  return (
    <div
      onWheel={(e) => {
        if (!isDesktopPointer) return;
        const now = performance.now();
        if (Math.abs(e.deltaY) < 16 || now - wheelThrottleRef.current < 150) return;
        wheelThrottleRef.current = now;
        stepSlot(e.deltaY > 0 ? 1 : -1);
      }}
      className="relative overflow-hidden rounded-[2rem] border border-[#fcf6ea]/15 bg-[#0a0b0f] text-[#fcf6ea] shadow-elev-4"
    >
      {/* Calm atmospheric studio mist orbs softly floating behind Stage 1 (zero flicker/strobe) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute -left-24 top-10 h-96 w-96 rounded-full opacity-25 blur-[95px]"
          style={{ background: "radial-gradient(circle, rgba(245,192,78,0.42), transparent 70%)" }}
        />
        <div
          className="absolute bottom-0 right-10 h-96 w-96 rounded-full opacity-30 blur-[110px]"
          style={{ background: "radial-gradient(circle, rgba(200,75,38,0.38), transparent 70%)" }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_55%_40%,rgba(255,255,255,0.06),transparent_65%)]" />
      </div>

      {/* Top Subtle Studio Strip */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-b border-[#fcf6ea]/10 px-6 py-4 sm:px-8">
        <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-[#fcf6ea]/70">
          <span className="h-2 w-2 rounded-full bg-accent" />
          <span>DAY 01 · OPENING STAGE ORBITAL DECK</span>
        </div>
        <div className="flex items-center gap-2 font-mono text-[11px] text-[#fcf6ea]/65">
          <span>SCROLL WHEEL OR CLICK ORBIT THUMBNAILS</span>
          <div className="flex items-center gap-1 pl-2">
            <button
              type="button"
              onClick={() => stepSlot(-1)}
              aria-label="Previous Day 1 event on orbital wheel"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#fcf6ea]/20 text-[#fcf6ea] transition-colors hover:bg-[#fcf6ea] hover:text-[#07090f]"
            >
              <ChevronUp className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => stepSlot(1)}
              aria-label="Next Day 1 event on orbital wheel"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#fcf6ea]/20 text-[#fcf6ea] transition-colors hover:bg-[#fcf6ea] hover:text-[#07090f]"
            >
              <ChevronDown className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Main 3-Zone Lorenzi Orbital Composition */}
      <div className="relative z-10 grid items-center gap-8 px-5 py-8 sm:px-8 lg:min-h-[600px] lg:grid-cols-12 lg:gap-6 lg:py-10">
        {/* ZONE 1 (Left Desktop): Rotating Circular Thumbnail Wheel */}
        {isDesktopPointer && !prefersReducedMotion ? (
          <div className="relative hidden h-[490px] items-center justify-center lg:col-span-4 lg:flex">
            {/* Orbit guide hairline */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute h-[430px] w-[430px] -translate-x-10 rounded-full border border-[#fcf6ea]/10"
            />
            <div className="relative flex h-full w-full -translate-x-10 items-center justify-center">
              {orbitalNodes.map((node, i) => {
                const isSelected = ((activeSlot % orbitalNodes.length) + orbitalNodes.length) % orbitalNodes.length === i;
                return (
                  <button
                    key={node.slotIdx}
                    ref={(el) => {
                      wheelNodeRefs.current[i] = el;
                    }}
                    type="button"
                    onClick={() => jumpToSlot(i, node.eventIdx)}
                    aria-label={`Select Day 1 event ${node.event.title}`}
                    className={cn(
                      "absolute h-[68px] w-[68px] overflow-hidden rounded-lg border bg-[#12141c] shadow-[0_12px_28px_rgba(0,0,0,0.65)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-highlight",
                      isSelected
                        ? "border-highlight ring-2 ring-highlight/50"
                        : "border-[#fcf6ea]/20 hover:border-[#fcf6ea]/65"
                    )}
                  >
                    <Image
                      src={node.event.image}
                      alt={node.event.title}
                      fill
                      sizes="70px"
                      className="object-cover"
                    />
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
          /* Mobile / Reduced Motion Touch Strip */
          <div className="flex gap-2.5 overflow-x-auto pb-2 lg:hidden">
            {events.map((ev, idx) => (
              <button
                key={ev.id}
                type="button"
                onClick={() => {
                  setActiveIdx(idx);
                  setActiveSlot(idx);
                }}
                className={cn(
                  "relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border transition-transform active:scale-95",
                  idx === activeIdx
                    ? "border-highlight ring-2 ring-highlight/40"
                    : "border-[#fcf6ea]/20 opacity-65"
                )}
              >
                <Image
                  src={ev.image}
                  alt={ev.title}
                  fill
                  sizes="64px"
                  className="object-cover"
                />
              </button>
            ))}
          </div>
        )}

        {/* ZONE 2 (Center): Layered Dual Square Artwork Sleeves */}
        <div className="relative flex items-center justify-center lg:col-span-4">
          {/* Offset Secondary Backing Sleeve (matches overlapping LP sleeve in reference 00:01–00:06) */}
          <div
            aria-hidden="true"
            className="relative hidden aspect-square w-64 translate-x-6 translate-y-6 overflow-hidden rounded-xl border border-[#fcf6ea]/15 bg-[#141720] opacity-55 shadow-2xl sm:block lg:w-72"
          >
            <Image
              src={backingEvent.image}
              alt=""
              fill
              sizes="288px"
              className="object-cover blur-[1px] saturate-75"
            />
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeEvent.id}
              initial={{ opacity: 0, scale: 0.92, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: -10 }}
              transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
              className="relative aspect-square w-full max-w-[330px] overflow-hidden rounded-xl border border-[#fcf6ea]/25 bg-[#12141b] shadow-[0_28px_70px_rgba(0,0,0,0.75)] sm:-ml-52"
            >
              <Image
                src={activeEvent.image}
                alt={`${activeEvent.title} — ${activeEvent.subtitle}`}
                fill
                sizes="(max-width: 768px) 90vw, 330px"
                className="object-cover"
                priority
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07090f]/80 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-[#fcf6ea]/90">
                <span>{activeEvent.serial} · {activeEvent.category}</span>
                <span className="text-highlight">{activeEvent.timeLabel}</span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* ZONE 3 (Right): Editorial Readout, Numbered Details & Explicit Register CTA */}
        <div className="flex flex-col justify-center lg:col-span-4 lg:pl-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeEvent.id}
              initial={{ opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-4"
            >
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-highlight">
                {activeEvent.subtitle} · {activeEvent.dateLabel}
              </div>

              <h2 className="font-display text-3xl font-extrabold uppercase tracking-[-0.03em] text-[#fcf6ea] sm:text-4xl">
                {activeEvent.title}
              </h2>

              <p className="text-xs leading-relaxed text-[#fcf6ea]/75 sm:text-sm">
                {activeEvent.tagline}
              </p>

              {/* Numbered Specs Tracklist matching video aesthetic */}
              <div className="divide-y divide-[#fcf6ea]/12 border-y border-[#fcf6ea]/12 font-mono text-[11px]">
                <div className="flex items-center justify-between py-2.5">
                  <span className="text-[#fcf6ea]/50">01 PRIZE POOL</span>
                  <span className="font-semibold text-[#fcf6ea]">{activeEvent.prizePool}</span>
                </div>
                <div className="flex items-center justify-between py-2.5">
                  <span className="text-[#fcf6ea]/50">02 TEAM SIZE</span>
                  <span className="font-semibold text-[#fcf6ea]">{activeEvent.teamSize}</span>
                </div>
                <div className="flex items-center justify-between py-2.5">
                  <span className="text-[#fcf6ea]/50">03 STAGE & SLOT</span>
                  <span className="font-semibold text-[#fcf6ea]">
                    {activeEvent.timeLabel} · {activeEvent.venue}
                  </span>
                </div>
              </div>

              {/* Action Buttons Inside Showcase Card */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={activeEvent.registrationUrl}
                  {...EXTERNAL_LINK_PROPS}
                  className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#fcf6ea] shadow-[0_12px_30px_rgba(200,75,38,0.35)] transition-transform hover:-translate-y-0.5 hover:bg-highlight hover:text-[#07090f]"
                >
                  Register Now
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <TransitionLink
                  href={`/events/${activeEvent.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#fcf6ea]/25 bg-[#fcf6ea]/5 px-5 py-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#fcf6ea] transition-colors hover:border-highlight hover:text-highlight"
                >
                  Rulebook
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </TransitionLink>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

export function EventsExplorer() {
  const [activeView, setActiveView] = useState<EventsViewMode>("choose");
  const [selectedCategory, setSelectedCategory] = useState<"All" | EventCategory>("All");
  const [searchQuery, setSearchQuery] = useState("");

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

  const visiblePool = useMemo(() => {
    if (activeView === "day-1") return day1Events;
    if (activeView === "day-2") return day2Events;
    if (activeView === "offstage") return offstageEvents;
    return EVENTS_DATA;
  }, [activeView, day1Events, day2Events, offstageEvents]);

  const filteredEvents = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return visiblePool.filter((event) => {
      const catOk = selectedCategory === "All" || event.category === selectedCategory;
      const queryOk =
        !q ||
        event.title.toLowerCase().includes(q) ||
        event.subtitle.toLowerCase().includes(q) ||
        event.tagline.toLowerCase().includes(q);
      return catOk && queryOk;
    });
  }, [visiblePool, selectedCategory, searchQuery]);

  const switchView = (mode: EventsViewMode) => {
    setActiveView(mode);
    setSelectedCategory("All");
    setSearchQuery("");
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <div className="overflow-x-clip bg-bg text-ink">
      <RouteIntro
        variant="deck-fan"
        chapterCode="03"
        label="Choose Your Day"
      />

      <section className="mx-auto max-w-[1360px] px-4 pb-14 pt-28 sm:px-6 sm:pt-34 lg:px-10">
        {/* Top Choose Your Day Header & View Switcher */}
        <div className="border-b border-ink/15 pb-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/40 bg-accent/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-accent">
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              UTOPIA 2027 Competitions · Choose Your Day
            </span>
            {activeView !== "choose" && (
              <button
                type="button"
                onClick={() => switchView("choose")}
                className="inline-flex items-center gap-1.5 rounded-full border border-ink/25 bg-surface-elevated px-4 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-ink transition-colors hover:border-accent hover:text-accent"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                Back To Choose Your Day
              </button>
            )}
          </div>

          <h1
            className="mt-4 font-display font-extrabold uppercase leading-[0.88] tracking-[-0.04em] text-ink"
            style={{ fontSize: "clamp(2.8rem, 6.4vw, 5.8rem)" }}
          >
            Choose Your Day.
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-muted sm:text-base">
            Step into Day 1&apos;s interactive orbital showcase, preview Day 2&apos;s finale stage, or browse all combined Off-Stage battles running across both festival days.
          </p>

          {/* Top View Tabs */}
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

        {/* ================================================================= */}
        {/* VIEW 1: CHOOSE YOUR DAY (2 SIDES FOR DAY 1 / DAY 2 + COMBINED BAR) */}
        {/* ================================================================= */}
        {activeView === "choose" && (
          <div className="mt-8 space-y-6">
            {/* Two Split Stage Sides: Day 1 (Left) & Day 2 (Right) */}
            <div className="grid gap-5 md:grid-cols-2">
              {/* LEFT SIDE: DAY 1 */}
              <button
                type="button"
                onClick={() => switchView("day-1")}
                data-cursor="view"
                className="group relative flex min-h-[380px] flex-col justify-between overflow-hidden rounded-[2rem] border border-ink/20 bg-[#08090d] p-7 text-left text-[#fcf6ea] shadow-elev-3 transition-transform duration-500 hover:-translate-y-1 sm:p-9"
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

                {/* Mini Orbital Ring Motif inside Day 1 card */}
                <div className="relative z-10 my-6 flex items-center gap-3">
                  <div className="flex -space-x-3">
                    {day1Events.slice(0, 4).map((ev) => (
                      <div
                        key={ev.id}
                        className="relative h-12 w-12 overflow-hidden rounded-full border-2 border-[#08090d] transition-transform duration-500 group-hover:translate-x-1"
                      >
                        <Image
                          src={ev.image}
                          alt={ev.title}
                          fill
                          sizes="48px"
                          className="object-cover"
                        />
                      </div>
                    ))}
                  </div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#fcf6ea]/75">
                    Orbital Dial Showcase
                  </span>
                </div>

                <div className="relative z-10">
                  <h2 className="font-display text-4xl font-extrabold uppercase tracking-[-0.04em] sm:text-5xl">
                    Day 01
                  </h2>
                  <p className="mt-2 max-w-md text-sm text-[#fcf6ea]/75">
                    Nritya Sangram, Alaap &amp; Distortion, Mudra Cypher, Nukkad Natak, and Taal-Yatra. Spin the live Day 1 orbital wheel to inspect prizes &amp; register.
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
                className="group relative flex min-h-[380px] flex-col justify-between overflow-hidden rounded-[2rem] border border-ink/20 bg-[#120d10] p-7 text-left text-[#fcf6ea] shadow-elev-3 transition-transform duration-500 hover:-translate-y-1 sm:p-9"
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
                        <Image
                          src={ev.image}
                          alt={ev.title}
                          fill
                          sizes="48px"
                          className="object-cover"
                        />
                      </div>
                    ))}
                  </div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#fcf6ea]/75">
                    Runway · Acoustic · Headliner
                  </span>
                </div>

                <div className="relative z-10">
                  <h2 className="font-display text-4xl font-extrabold uppercase tracking-[-0.04em] sm:text-5xl">
                    Day 02
                  </h2>
                  <p className="mt-2 max-w-md text-sm text-[#fcf6ea]/75">
                    Vastra-Katha Couture Walk, Baithak Unplugged, Dastak Solo, and our closing Raat-Mehfil Headliner night.
                  </p>
                  <span className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#fcf6ea]/30 bg-[#fcf6ea]/10 px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#fcf6ea] transition-colors group-hover:bg-[#fcf6ea] group-hover:text-[#07090f]">
                    Explore Day 2 Lineup
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </button>
            </div>

            {/* COMBINED FULL-WIDTH BAR BELOW BOTH: OFF-STAGE EVENTS (DAY 1 + DAY 2) */}
            <div className="rounded-[2rem] border border-ink/20 bg-[#0b0d14] p-6 text-[#fcf6ea] shadow-elev-3 sm:p-8">
              <div className="flex flex-col justify-between gap-4 border-b border-[#fcf6ea]/12 pb-5 md:flex-row md:items-center">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="rounded-full bg-highlight px-3 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#07090f]">
                      Combined · Day 1 &amp; Day 2
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#fcf6ea]/60">
                      0{offstageEvents.length} Off-Stage Competitions
                    </span>
                  </div>
                  <h2 className="mt-2 font-display text-2xl font-bold tracking-tight sm:text-3xl">
                    Off-Stage Arena, Literary &amp; Creative Labs
                  </h2>
                  <p className="mt-1 text-xs text-[#fcf6ea]/70 sm:text-sm">
                    Open across both festival days in the Seminar Halls, Esports Arena, and Craft Promenade. Register directly below.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => switchView("offstage")}
                  className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[#fcf6ea]/25 bg-[#fcf6ea]/10 px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-[0.15em] text-[#fcf6ea] transition-colors hover:bg-highlight hover:text-[#07090f]"
                >
                  <Compass className="h-4 w-4" aria-hidden="true" />
                  View All Off-Stage ({offstageEvents.length})
                </button>
              </div>

              {/* Compact Interactive Strip of Off-Stage Events with direct Register buttons */}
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
        )}

        {/* ================================================================= */}
        {/* VIEW 2: DAY 1 ORBITAL DIAL HERO STAGE                             */}
        {/* ================================================================= */}
        {activeView === "day-1" && (
          <div className="mt-8">
            <DayOneOrbitalStage events={day1Events} />
          </div>
        )}

        {/* ================================================================= */}
        {/* CATEGORY FILTERS + CARDS GRID (EVERY CARD HAS REGISTER BUTTON)    */}
        {/* ================================================================= */}
        <div className="mt-12">
          <div className="flex flex-col justify-between gap-4 border-b border-ink/15 pb-6 lg:flex-row lg:items-center">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
                {activeView === "day-1"
                  ? "Day 1 Stage Lineup"
                  : activeView === "day-2"
                    ? "Day 2 Finale Lineup"
                    : activeView === "offstage"
                      ? "Combined Off-Stage Competitions"
                      : "All Festival Events"}
              </span>
              <h2 className="mt-1 font-display text-2xl font-bold tracking-tight sm:text-3xl">
                {filteredEvents.length} Active Productions
              </h2>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div role="tablist" aria-label="Event categories" className="flex flex-wrap gap-1.5">
                {EVENT_CATEGORIES.map((category) => {
                  const active = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      role="tab"
                      aria-selected={active}
                      type="button"
                      onClick={() => setSelectedCategory(category)}
                      className={cn(
                        "rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all",
                        active
                          ? "bg-ink text-ink-inverted shadow-elev-1"
                          : "border border-ink/18 bg-surface-elevated text-ink-muted hover:border-ink hover:text-ink"
                      )}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>

              <div className="relative w-full sm:w-64" data-cursor="hide">
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search events…"
                  aria-label="Search festival events"
                  className="w-full rounded-full border border-ink/20 bg-surface-elevated py-2 pl-10 pr-4 text-sm text-ink placeholder:text-ink-subtle focus:border-accent focus:outline-none"
                />
              </div>
            </div>
          </div>

          {filteredEvents.length > 0 ? (
            <motion.div
              layout
              className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
            >
              <AnimatePresence mode="popLayout">
                {filteredEvents.map((event) => (
                  <motion.div
                    key={event.id}
                    layout
                    initial={{ opacity: 0, scale: 0.96, y: 12 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.94, y: -8 }}
                    transition={{ duration: 0.34, ease: MOTION_TOKENS.easings.enter }}
                  >
                    <EventActionCard event={event} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          ) : (
            <div className="mt-8">
              <TBA
                badgeText="No Matches"
                title="No event matched your search"
                description="Try clearing the filter or switch to Choose Your Day overview."
              />
            </div>
          )}
        </div>
      </section>

      <SponsorBanner />
    </div>
  );
}
