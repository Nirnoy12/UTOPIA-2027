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
 * Full-bleed Open Day 1 Orbital Dial Stage matching reference video (00:01–00:07):
 * - Open 100vw x 100vh dark charcoal cosmic canvas (NOT trapped inside a card box)
 * - Semicircular rotating thumbnail wheel on left responding smoothly to wheel / click / arrows
 * - Layered staggered dual square covers in the center with floating 4-point star
 * - Right editorial tracklist + Register CTA + Rulebook link
 * - Zero extra "5 Active Productions" list underneath
 */
function DayOneFullScreenOrbital({
  events,
  onSwitchView,
}: {
  events: EventItem[];
  onSwitchView: (mode: EventsViewMode) => void;
}) {
  const { isDesktopPointer, prefersReducedMotion } = useDeviceCapabilities();
  const [activeIdx, setActiveIdx] = useState(0);
  const [activeSlot, setActiveSlot] = useState(0);

  const orbitalNodes = useMemo(() => {
    if (events.length === 0) return [];
    const totalSlots = Math.max(12, events.length * 3);
    return Array.from({ length: totalSlots }, (_, slotIdx) => ({
      slotIdx,
      eventIdx: slotIdx % events.length,
      event: events[slotIdx % events.length],
    }));
  }, [events]);

  const wheelNodeRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const targetRotationRef = useRef(0);
  const currentRotationRef = useRef(0);
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollToEventIndex = useCallback(
    (targetIdx: number) => {
      const clamped = Math.max(0, Math.min(events.length - 1, targetIdx));
      if (isDesktopPointer && !prefersReducedMotion && trackRef.current) {
        const el = trackRef.current;
        const top = el.getBoundingClientRect().top + window.scrollY;
        const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
        const targetY =
          events.length > 1
            ? top + (clamped / (events.length - 1)) * scrollable
            : top;
        window.scrollTo({ top: targetY, behavior: "smooth" });
      } else {
        targetRotationRef.current = clamped;
        setActiveSlot(clamped);
        setActiveIdx(clamped);
      }
    },
    [events.length, isDesktopPointer, prefersReducedMotion]
  );

  const stepSlot = useCallback(
    (delta: -1 | 1) => {
      if (events.length === 0) return;
      const next = (activeIdx + delta + events.length) % events.length;
      scrollToEventIndex(next);
    },
    [activeIdx, events.length, scrollToEventIndex]
  );

  const jumpToSlot = useCallback(
    (slotIdx: number, eventIdx: number) => {
      setActiveSlot(slotIdx);
      scrollToEventIndex(eventIdx);
    },
    [scrollToEventIndex]
  );

  // Scroll-linked orbital rotation across tall 360vh sticky runway on desktop
  useEffect(() => {
    if (!isDesktopPointer || prefersReducedMotion) return;

    const updateFromScroll = () => {
      const el = trackRef.current;
      if (!el || events.length <= 1) return;
      const rect = el.getBoundingClientRect();
      const scrollable = Math.max(1, rect.height - window.innerHeight);
      const progress = Math.max(0, Math.min(1, -rect.top / scrollable));
      const continuousIdx = progress * (events.length - 1);
      targetRotationRef.current = continuousIdx;
      const nearest = Math.round(continuousIdx);
      setActiveIdx((prev) => (prev === nearest ? prev : nearest));
      setActiveSlot((prev) => (prev === nearest ? prev : nearest));
    };

    updateFromScroll();
    window.addEventListener("scroll", updateFromScroll, { passive: true });
    window.addEventListener("resize", updateFromScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateFromScroll);
      window.removeEventListener("resize", updateFromScroll);
    };
  }, [isDesktopPointer, prefersReducedMotion, events.length]);

  // Smooth spring-damped circular orbital ring positioning
  useEffect(() => {
    if (prefersReducedMotion || !isDesktopPointer || orbitalNodes.length === 0) return;

    const total = orbitalNodes.length;
    const radius = 250;

    let rafId = 0;
    const animateWheel = () => {
      rafId = requestAnimationFrame(animateWheel);
      currentRotationRef.current +=
        (targetRotationRef.current - currentRotationRef.current) * 0.11;

      const curRot = currentRotationRef.current;
      for (let i = 0; i < total; i += 1) {
        const el = wheelNodeRefs.current[i];
        if (!el) continue;

        const rel = i - curRot;
        const angle = (rel / total) * Math.PI * 2;
        const x = Math.cos(angle) * radius;
        const y = Math.sin(angle) * radius;

        const focusWeight = Math.max(0, Math.cos(angle));
        const scale = 0.64 + focusWeight * 0.46;
        const opacity = 0.24 + focusWeight * 0.76;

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
      ref={trackRef}
      className={cn(
        "relative w-full bg-[#121316]",
        isDesktopPointer && !prefersReducedMotion ? "h-[360vh]" : "min-h-screen"
      )}
    >
      <section
        aria-label="Day 1 Interactive Orbital Events Stage"
        className={cn(
          "sticky top-0 flex w-full flex-col justify-between overflow-hidden bg-[#121316] text-[#fcf6ea]",
          isDesktopPointer && !prefersReducedMotion ? "h-screen" : "min-h-screen"
        )}
      >
      {/* Atmospheric soft mist/bokeh orbs echoing the dark studio backdrop of the video */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden">
        <div
          className="absolute left-[18%] top-[18%] h-[420px] w-[420px] rounded-full opacity-20 blur-[120px]"
          style={{ background: "radial-gradient(circle, rgba(255,255,255,0.45), transparent 70%)" }}
        />
        <div
          className="absolute right-[10%] top-[28%] h-[460px] w-[460px] rounded-full opacity-20 blur-[130px]"
          style={{ background: "radial-gradient(circle, rgba(215,195,175,0.35), transparent 72%)" }}
        />
        <div
          className="absolute bottom-[-8%] left-[42%] h-[360px] w-[520px] rounded-full opacity-20 blur-[120px]"
          style={{ background: "radial-gradient(circle, rgba(200,75,38,0.22), transparent 70%)" }}
        />
      </div>

      {/* Subtle Floating Top Bar inside Open Canvas */}
      <div className="relative z-20 mx-auto flex w-full max-w-[1440px] flex-wrap items-center justify-between gap-3 px-4 pt-24 sm:px-8 sm:pt-28">
        <button
          type="button"
          onClick={() => onSwitchView("choose")}
          className="inline-flex items-center gap-2 rounded-full border border-[#fcf6ea]/20 bg-[#fcf6ea]/5 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#fcf6ea]/85 transition-colors hover:bg-[#fcf6ea] hover:text-[#07090f]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Choose Day
        </button>

        <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em]">
          <span className="rounded-full bg-[#fcf6ea] px-3 py-1 font-bold text-[#07090f]">
            Day 01 · Stage Orbit
          </span>
          <button
            type="button"
            onClick={() => onSwitchView("day-2")}
            className="rounded-full border border-[#fcf6ea]/20 px-3 py-1 text-[#fcf6ea]/70 transition-colors hover:border-[#fcf6ea] hover:text-[#fcf6ea]"
          >
            Day 02
          </button>
          <button
            type="button"
            onClick={() => onSwitchView("offstage")}
            className="rounded-full border border-[#fcf6ea]/20 px-3 py-1 text-[#fcf6ea]/70 transition-colors hover:border-[#fcf6ea] hover:text-[#fcf6ea]"
          >
            Off-Stage
          </button>
        </div>
      </div>

      {/* Main Open-Stage 3-Zone Composition (Edge-to-edge, no inner card chrome) */}
      <div className="relative z-10 mx-auto my-auto grid w-full max-w-[1440px] items-center gap-8 px-4 py-8 sm:px-8 lg:grid-cols-12 lg:gap-4 lg:py-4">
        {/* ZONE 1 (Left): Wide Open Circular Orbital Ring */}
        {isDesktopPointer && !prefersReducedMotion ? (
          <div className="relative hidden h-[560px] items-center justify-center lg:col-span-4 lg:flex">
            {/* Ambient subtle 4-point star near the mouth of the wheel */}
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-[#fcf6ea]/80 drop-shadow-[0_0_8px_rgba(255,255,255,0.65)]"
            >
              <path
                d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z"
                fill="currentColor"
              />
            </svg>

            <div className="relative flex h-full w-full -translate-x-24 items-center justify-center">
              {orbitalNodes.map((node, i) => {
                const isSelected =
                  ((activeSlot % orbitalNodes.length) + orbitalNodes.length) %
                    orbitalNodes.length ===
                  i;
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
                      "absolute h-[66px] w-[66px] overflow-hidden border bg-[#191b22] shadow-[0_14px_30px_rgba(0,0,0,0.6)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-highlight",
                      isSelected
                        ? "border-[#fcf6ea] ring-2 ring-[#fcf6ea]/45"
                        : "border-[#fcf6ea]/20 hover:border-[#fcf6ea]/70"
                    )}
                  >
                    <Image
                      src={node.event.image}
                      alt={node.event.title}
                      fill
                      sizes="68px"
                      className="object-cover"
                    />
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
          /* Mobile horizontal thumbnail selector strip */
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
                  "relative h-16 w-16 shrink-0 overflow-hidden border transition-transform active:scale-95",
                  idx === activeIdx
                    ? "border-[#fcf6ea] ring-2 ring-[#fcf6ea]/45"
                    : "border-[#fcf6ea]/20 opacity-60"
                )}
              >
                <Image src={ev.image} alt={ev.title} fill sizes="64px" className="object-cover" />
              </button>
            ))}
          </div>
        )}

        {/* ZONE 2 (Center): Layered Overlapping Dual Square Cards */}
        <div className="relative flex items-center justify-center lg:col-span-4">
          <div className="relative flex items-center justify-center">
            {/* Staggered Back Cover peeking bottom-right exactly like reference LP stack */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-10 -right-8 hidden aspect-square w-64 overflow-hidden border border-[#fcf6ea]/15 bg-[#1b1c22] opacity-80 shadow-[0_24px_60px_rgba(0,0,0,0.65)] sm:block lg:w-72"
            >
              <Image
                src={backingEvent.image}
                alt=""
                fill
                sizes="288px"
                className="object-cover saturate-75"
              />
            </div>

            <AnimatePresence mode="popLayout">
              <motion.div
                key={activeEvent.id}
                initial={{ opacity: 0, scale: 0.96, y: 8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: -8 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-10 aspect-square w-72 overflow-hidden border border-[#fcf6ea]/25 bg-[#16171d] shadow-[0_32px_90px_rgba(0,0,0,0.78)] sm:w-80 lg:w-[340px]"
              >
                <Image
                  src={activeEvent.image}
                  alt={`${activeEvent.title} — ${activeEvent.subtitle}`}
                  fill
                  sizes="(max-width: 768px) 85vw, 340px"
                  className="object-cover"
                  priority
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* ZONE 3 (Right): Clean Minimal Spec Readout & Register Button */}
        <div className="flex flex-col justify-center lg:col-span-4 lg:pl-8">
          <AnimatePresence mode="popLayout">
            <motion.div
              key={activeEvent.id}
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-5"
            >
              <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#fcf6ea]/60">
                {activeEvent.subtitle} · {activeEvent.dateLabel}
              </div>

              <h1 className="font-display text-3xl font-light uppercase tracking-[0.04em] text-[#fcf6ea] sm:text-5xl">
                {activeEvent.title}
              </h1>

              {/* Minimal Ruled Tracklist-style Specs matching video 00:01–00:07 */}
              <div className="space-y-2.5 border-t border-[#fcf6ea]/15 pt-4 font-mono text-xs">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-[#fcf6ea]/50">01 &nbsp; PRIZE POOL</span>
                  <span className="text-[#fcf6ea]/90">{activeEvent.prizePool}</span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-[#fcf6ea]/50">02 &nbsp; TEAM SIZE</span>
                  <span className="text-[#fcf6ea]/90">{activeEvent.teamSize}</span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-[#fcf6ea]/50">03 &nbsp; STAGE &amp; TIME</span>
                  <span className="text-[#fcf6ea]/90">
                    {activeEvent.timeLabel} · {activeEvent.venue}
                  </span>
                </div>
              </div>

              {/* Register Action Link inside Showcase + Full Rulebook */}
              <div className="flex flex-wrap items-center gap-4 pt-3 font-mono text-xs uppercase tracking-[0.18em]">
                <a
                  href={activeEvent.registrationUrl}
                  {...EXTERNAL_LINK_PROPS}
                  className="inline-flex items-center gap-1.5 rounded-full bg-accent px-6 py-2.5 font-bold text-[#fcf6ea] transition-transform hover:-translate-y-0.5 hover:bg-highlight hover:text-[#07090f]"
                >
                  Register Now
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <TransitionLink
                  href={`/events/${activeEvent.slug}`}
                  className="inline-flex items-center gap-1.5 text-[#fcf6ea]/75 transition-colors hover:text-[#fcf6ea]"
                >
                  Rulebook
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </TransitionLink>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Bottom Open Studio Controls & Index */}
      <div className="relative z-20 mx-auto flex w-full max-w-[1440px] items-center justify-between px-4 pb-6 font-mono text-[11px] uppercase tracking-[0.2em] text-[#fcf6ea]/55 sm:px-8">
        <span>
          0{activeIdx + 1} / 0{events.length} · Scroll Wheel To Rotate Orbit
        </span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => stepSlot(-1)}
            aria-label="Previous Day 1 event on orbital wheel"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#fcf6ea]/25 text-[#fcf6ea] hover:bg-[#fcf6ea] hover:text-[#07090f]"
          >
            <ChevronUp className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => stepSlot(1)}
            aria-label="Next Day 1 event on orbital wheel"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#fcf6ea]/25 text-[#fcf6ea] hover:bg-[#fcf6ea] hover:text-[#07090f]"
          >
            <ChevronDown className="h-4 w-4" />
          </button>
        </div>
      </div>
      </section>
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
    if (activeView === "day-2") return day2Events;
    if (activeView === "offstage") return offstageEvents;
    return EVENTS_DATA;
  }, [activeView, day2Events, offstageEvents]);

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

  // DAY 1: Render ONLY the full-screen open Orbital Dial showcase (no header box, no extra "5 Active Productions" below)
  if (activeView === "day-1") {
    return (
      <div className="bg-[#121316]">
        <RouteIntro variant="deck-fan" chapterCode="03" label="Day 1 Orbit" />
        <DayOneFullScreenOrbital events={day1Events} onSwitchView={switchView} />
      </div>
    );
  }

  return (
    <div className="overflow-x-clip bg-bg text-ink">
      <RouteIntro variant="deck-fan" chapterCode="03" label="Choose Your Day" />

      <section className="mx-auto max-w-[1360px] px-4 pb-16 pt-28 sm:px-6 sm:pt-34 lg:px-10">
        {/* Top Choose Your Day Header */}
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
            Pick Day 1 for the open interactive orbital showcase, explore Day 2 finale events, or scroll all combined Off-Stage competitions below.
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

        {/* VIEW 1: CHOOSE YOUR DAY (2 SIDES FOR DAY 1 & DAY 2 + COMBINED OFF-STAGE BAR) */}
        {activeView === "choose" && (
          <div className="mt-8 space-y-6">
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
                        <Image src={ev.image} alt={ev.title} fill sizes="48px" className="object-cover" />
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

            {/* COMBINED FULL-WIDTH BAR BELOW BOTH: OFF-STAGE EVENTS (DAY 1 & DAY 2) */}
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
                    Open across both festival days in the Seminar Halls, Esports Arena, and Craft Promenade. Register directly inside any card.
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

        {/* VIEW 2 & 3: DAY 2 & OFF-STAGE EVENT CARD GRIDS (EACH WITH REGISTER BUTTON) */}
        {(activeView === "day-2" || activeView === "offstage") && (
          <div className="mt-10">
            <div className="flex flex-col justify-between gap-4 border-b border-ink/15 pb-6 lg:flex-row lg:items-center">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
                  {activeView === "day-2"
                    ? "Day 2 Finale Lineup"
                    : "Combined Off-Stage Competitions"}
                </span>
                <h2 className="mt-1 font-display text-2xl font-bold tracking-tight sm:text-3xl">
                  {activeView === "day-2"
                    ? "Vastra-Katha, Acoustic & Pro-Show"
                    : "Two Days of Off-Stage Battles"}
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
        )}
      </section>

      <SponsorBanner />
    </div>
  );
}
