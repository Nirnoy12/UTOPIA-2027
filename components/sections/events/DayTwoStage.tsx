"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { CollectorFoilCard, EventsViewMode } from "@/components/sections/events/DayOneStage";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { EventItem } from "@/data/events";
import { useDeviceCapabilities } from "@/lib/motion";
import { cn, getExternalLinkProps } from "@/lib/utils";

/**
 * DAY 2 EXPERIENCE (Replicating Justin Jefferson Awwwards Video 2: 00:01–00:18):
 * - Act 1: Giant stencil watermark + Diagonal cutaway + Horizontal scroll-gliding 3D Foil Collector Cards
 * - Act 2: Centered uppercase statement + Interactive fanning Polaroid Stack (00:06–00:09)
 * - Act 3: Ghost watermark Headliner Showcase with vertical step rail + Register CTAs (00:10–00:14)
 * Zero normal static grid cards.
 */
export function DayTwoStage({
  events,
  onSwitchView,
}: {
  events: EventItem[];
  onSwitchView: (mode: EventsViewMode) => void;
}) {
  const { isDesktopPointer, prefersReducedMotion } = useDeviceCapabilities();
  const trackRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);

  const [polaroidIdx, setPolaroidIdx] = useState(0);
  const [spotlightIdx, setSpotlightIdx] = useState(0);

  // Horizontal glide tied cleanly to vertical scroll across the Day 2 240vh sticky track
  useEffect(() => {
    if (!isDesktopPointer || prefersReducedMotion) return;

    const onScroll = () => {
      const el = trackRef.current;
      const rail = railRef.current;
      if (!el || !rail) return;
      const rect = el.getBoundingClientRect();
      const scrollable = Math.max(1, rect.height - window.innerHeight);
      const progress = Math.max(0, Math.min(1, -rect.top / scrollable));
      const tx = (0.5 - progress) * 260;
      rail.style.transform = `translate3d(${tx.toFixed(1)}px, 0, 0)`;
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [isDesktopPointer, prefersReducedMotion]);

  const activePolaroid = events[polaroidIdx] ?? events[0];
  const activeSpotlight = events[spotlightIdx] ?? events[0];

  if (!activePolaroid || !activeSpotlight) return null;

  return (
    <div className="bg-[#09090d] text-[#fcf6ea]">
      {/* ACT 1: Sticky Diagonal Cutaway + Horizontal 3D Collector Cards Track (Video 2: 00:01–00:05) */}
      <div
        ref={trackRef}
        className={cn(
          "relative w-full bg-[#09090d]",
          isDesktopPointer && !prefersReducedMotion ? "h-[240vh]" : "min-h-screen"
        )}
      >
        <section
          aria-label="Day 2 Finale Collector Foil Deck"
          className={cn(
            "sticky top-0 flex w-full flex-col justify-between overflow-hidden bg-[#09090d]",
            isDesktopPointer && !prefersReducedMotion ? "h-screen" : "min-h-screen"
          )}
        >
          {/* Diagonal Slanted Split Backdrop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[44%] bg-[#13111c]"
            style={{ clipPath: "polygon(0 0, 100% 0, 100% 72%, 0 100%)" }}
          />

          {/* Faint Halftone-style Giant Backdrop Wordmark */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-24 select-none text-center font-display font-extrabold uppercase leading-none tracking-[-0.05em] text-[#fcf6ea]/[0.055]"
            style={{ fontSize: "clamp(4rem, 15vw, 13.5rem)" }}
          >
            SIGNATURE
          </div>

          {/* Field Yard-Line Time Markers along bottom backdrop (10 · 20 · 30 · 40 · 50 style) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-5 mx-auto flex max-w-[1380px] justify-between px-8 font-mono text-2xl font-bold tracking-widest text-[#fcf6ea]/[0.07] sm:text-4xl"
          >
            <span>12:30</span>
            <span>15:30</span>
            <span>18:00</span>
            <span>20:30</span>
            <span>22:00</span>
          </div>

          {/* Floating Header Bar */}
          <div className="relative z-20 mx-auto flex w-full max-w-[1440px] flex-wrap items-center justify-between gap-3 px-4 pt-24 sm:px-8 sm:pt-28">
            <button
              type="button"
              onClick={() => onSwitchView("choose")}
              className="inline-flex items-center gap-2 rounded-full border border-[#fcf6ea]/25 bg-[#fcf6ea]/5 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#fcf6ea]/85 transition-colors hover:bg-[#fcf6ea] hover:text-[#07090f]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Choose Day
            </button>

            <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em]">
              <button
                type="button"
                onClick={() => onSwitchView("day-1")}
                className="rounded-full border border-[#fcf6ea]/20 px-3.5 py-1 text-[#fcf6ea]/70 transition-colors hover:border-[#fcf6ea] hover:text-[#fcf6ea]"
              >
                Day 01 · Orbit
              </button>
              <span className="rounded-full bg-[#fcf6ea] px-3.5 py-1 font-bold text-[#07090f]">
                Day 02 · Finale
              </span>
              <button
                type="button"
                onClick={() => onSwitchView("offstage")}
                className="rounded-full border border-[#fcf6ea]/20 px-3.5 py-1 text-[#fcf6ea]/70 transition-colors hover:border-[#fcf6ea] hover:text-[#fcf6ea]"
              >
                Off-Stage · Arena
              </button>
            </div>
          </div>

          {/* Horizontal Gliding 3D Foil Cards */}
          <div className="relative z-10 mx-auto my-auto w-full max-w-[1440px] px-4 py-8 sm:px-8">
            <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-highlight">
                  Day 02 · 30 Jan 2027 · Grand Finale
                </span>
                <h1 className="mt-1 font-display text-3xl font-extrabold uppercase tracking-tight sm:text-5xl">
                  The Closing Stages
                </h1>
              </div>
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#fcf6ea]/55">
                Scroll To Glide · Hover Cards To Tilt
              </span>
            </div>

            <div
              ref={railRef}
              className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
            >
              {events.map((event, idx) => (
                <CollectorFoilCard
                  key={event.id}
                  event={event}
                  index={idx}
                  elevated={idx % 2 === 0}
                />
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* ACT 2: Centered Statement Typography + Stacking Tilted Polaroid Deck (Video 2: 00:06–00:09) */}
      <section
        aria-label="Day 2 Interactive Polaroid Stage Stack"
        className="relative overflow-hidden border-t border-[#fcf6ea]/10 bg-[#120d17] px-4 py-28 sm:px-8 sm:py-36"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none select-none text-center font-display font-extrabold uppercase leading-[0.88] tracking-[-0.04em] text-[#fcf6ea]/15"
          style={{ fontSize: "clamp(3.2rem, 11vw, 9.5rem)" }}
        >
          EVERY MOMENT
          <br />
          FOR THE CROWD
          <br />
          TO REMEMBER.
        </div>

        <div className="relative z-10 mx-auto -mt-36 flex max-w-[1040px] flex-col items-center gap-8 sm:-mt-56">
          {/* Interactive Stacked Rotated Polaroid Deck */}
          <div className="relative flex h-[340px] w-full max-w-[330px] items-center justify-center sm:h-[390px] sm:max-w-[370px]">
            {events.map((ev, idx) => {
              const isFront = idx === polaroidIdx;
              const offset = ((idx - polaroidIdx + events.length) % events.length) - 1;
              const rotateDeg = isFront ? -2 : offset * 7;
              const translateX = isFront ? 0 : offset * 28;
              const translateY = isFront ? 0 : Math.abs(offset) * 14;
              return (
                <button
                  key={ev.id}
                  type="button"
                  onClick={() => setPolaroidIdx(idx)}
                  aria-label={`Bring Day 2 Polaroid ${ev.title} to front`}
                  className={cn(
                    "absolute inset-0 overflow-hidden rounded-xl border-8 border-[#fcf6ea] bg-[#0a0b10] shadow-[0_28px_70px_rgba(0,0,0,0.85)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                    isFront ? "z-30 scale-100" : "z-10 scale-95 opacity-80 hover:opacity-100"
                  )}
                  style={{
                    transform: `translate3d(${translateX}px, ${translateY}px, 0) rotate(${rotateDeg}deg)`,
                  }}
                >
                  <Image
                    src={ev.image}
                    alt={ev.title}
                    fill
                    sizes="370px"
                    className="object-cover"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#07080d]/95 via-[#07080d]/45 to-transparent p-4 text-left">
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-highlight">
                      {ev.serial} · {ev.category}
                    </p>
                    <p className="font-display text-xl font-bold text-[#fcf6ea]">
                      {ev.title}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 rounded-full border border-[#fcf6ea]/15 bg-[#090a10]/85 px-5 py-3 backdrop-blur-xl">
            <span className="font-mono text-xs text-[#fcf6ea]/80">
              {activePolaroid.title} · {activePolaroid.prizePool}
            </span>
            <a
              href={activePolaroid.registrationUrl}
              {...getExternalLinkProps(activePolaroid.registrationUrl)}
              className="inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#fcf6ea] hover:bg-highlight hover:text-[#07090f]"
            >
              Register
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => setPolaroidIdx((p) => (p + 1) % events.length)}
              className="inline-flex items-center gap-1 rounded-full border border-[#fcf6ea]/25 px-3.5 py-1.5 font-mono text-[11px] uppercase text-[#fcf6ea]/85 hover:bg-[#fcf6ea] hover:text-[#07090f]"
            >
              Next Frame
              <ArrowRight className="h-3 w-3" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* ACT 3: Partnerships-Style Giant Watermark Spotlight Carousel (Video 2: 00:10–00:14) */}
      <section
        aria-label="Day 2 Headliner Spotlight Carousel"
        className="relative overflow-hidden border-t border-[#fcf6ea]/10 bg-[#08090d] px-4 py-24 sm:px-8 sm:py-32"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none select-none text-center font-display font-extrabold uppercase leading-none tracking-[-0.04em] text-[#fcf6ea]/[0.05]"
          style={{ fontSize: "clamp(3.6rem, 14vw, 12.5rem)" }}
        >
          HEADLINERS
        </div>

        <div className="relative z-10 mx-auto -mt-8 grid max-w-[1320px] items-center gap-10 lg:grid-cols-12">
          {/* Left Vertical Step Dots + Readout */}
          <div className="flex items-center gap-6 lg:col-span-5">
            <div className="flex flex-col gap-3">
              {events.map((ev, i) => (
                <button
                  key={ev.id}
                  type="button"
                  onClick={() => setSpotlightIdx(i)}
                  aria-label={`Focus ${ev.title}`}
                  className={cn(
                    "h-2.5 w-2.5 rounded-full transition-all",
                    i === spotlightIdx
                      ? "h-8 bg-highlight"
                      : "bg-[#fcf6ea]/25 hover:bg-[#fcf6ea]/60"
                  )}
                />
              ))}
            </div>

            <div className="space-y-4">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-highlight">
                {activeSpotlight.dateLabel} · {activeSpotlight.timeLabel}
              </span>
              <h2 className="font-display text-3xl font-extrabold uppercase tracking-tight sm:text-5xl">
                {activeSpotlight.title}
              </h2>
              <p className="text-sm leading-relaxed text-[#fcf6ea]/75">
                {activeSpotlight.description}
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={activeSpotlight.registrationUrl}
                  {...getExternalLinkProps(activeSpotlight.registrationUrl)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-accent px-6 py-2.5 font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#fcf6ea] hover:bg-highlight hover:text-[#07090f]"
                >
                  Register Now
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <TransitionLink
                  href={`/events/${activeSpotlight.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#fcf6ea]/25 px-5 py-2.5 font-mono text-xs uppercase tracking-[0.14em] text-[#fcf6ea] hover:border-highlight hover:text-highlight"
                >
                  Full Rulebook
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </TransitionLink>
              </div>
            </div>
          </div>

          {/* Right Center Floating Spotlight Plate */}
          <div className="relative flex items-center justify-center lg:col-span-7">
            <AnimatePresence mode="popLayout">
              <motion.div
                key={activeSpotlight.id}
                initial={{ opacity: 0, scale: 0.94, rotate: -2 }}
                animate={{ opacity: 1, scale: 1, rotate: 1 }}
                exit={{ opacity: 0, scale: 0.96, rotate: 3 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="relative aspect-[16/10] w-full max-w-[680px] overflow-hidden rounded-3xl border border-[#fcf6ea]/20 bg-[#12131c] shadow-[0_32px_90px_rgba(0,0,0,0.8)]"
              >
                <Image
                  src={activeSpotlight.image}
                  alt={activeSpotlight.title}
                  fill
                  sizes="(max-width: 768px) 95vw, 680px"
                  className="object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08090d]/70 via-transparent to-transparent" />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>
    </div>
  );
}
