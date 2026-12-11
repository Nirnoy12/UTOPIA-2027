"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import { EventsViewMode } from "@/components/sections/events/DayOneStage";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { EventItem } from "@/data/events";
import { cn, getExternalLinkProps } from "@/lib/utils";

const NODE_POSITIONS = [
  { x: 16, y: 26 },
  { x: 34, y: 66 },
  { x: 52, y: 34 },
  { x: 26, y: 80 },
  { x: 64, y: 62 },
];

/**
 * OFF-STAGE COMBINED EVENTS EXPERIENCE (Replicating Lorenzi Video 1 Chapters 02 & 03):
 * - Act 1 (00:14–00:21): Wireframe Bento Architecture with giant OFF-STAGE / BATTLES typography & per-cell Register CTAs
 * - Act 2 (00:08–00:13): Interactive Venue Constellation Network Graph + live counter bars
 * Zero normal grid cards.
 */
export function OffstageStage({
  events,
  onSwitchView,
}: {
  events: EventItem[];
  onSwitchView: (mode: EventsViewMode) => void;
}) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [activeNodeIdx, setActiveNodeIdx] = useState<number>(0);

  const selectedNodeEvent = events[activeNodeIdx] ?? events[0];

  if (!selectedNodeEvent) return null;

  return (
    <div className="bg-[#08090d] text-[#fcf6ea]">
      {/* Floating Top Bar matching Day 1 & Day 2 */}
      <div className="mx-auto flex w-full max-w-[1440px] flex-wrap items-center justify-between gap-3 px-4 pt-24 sm:px-8 sm:pt-28">
        <button
          type="button"
          onClick={() => onSwitchView("choose")}
          className="inline-flex items-center gap-2 rounded-full border border-[#fcf6ea]/25 bg-[#fcf6ea]/5 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#fcf6ea]/85 transition-colors hover:bg-[#fcf6ea] hover:text-[#07090f]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          All Categories
        </button>

        <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em]">
          <button
            type="button"
            onClick={() => onSwitchView("day-1")}
            className="rounded-full border border-[#fcf6ea]/20 px-3.5 py-1 text-[#fcf6ea]/70 transition-colors hover:border-[#fcf6ea] hover:text-[#fcf6ea]"
          >
            On-Stage Events
          </button>
          <button
            type="button"
            onClick={() => onSwitchView("day-2")}
            className="rounded-full border border-[#fcf6ea]/20 px-3.5 py-1 text-[#fcf6ea]/70 transition-colors hover:border-[#fcf6ea] hover:text-[#fcf6ea]"
          >
            Live Performances
          </button>
          <span className="rounded-full bg-[#fcf6ea] px-3.5 py-1 font-bold text-[#07090f]">
            Off-Stage Events
          </span>
        </div>
      </div>

      {/* ACT 1: Wireframe Kinetic Bento Architecture Matrix (Video 1: 00:14–00:21) */}
      <section
        aria-label="Combined Off-Stage Kinetic Bento Grid"
        className="mx-auto mt-6 max-w-[1440px] px-4 pb-16 sm:px-8"
      >
        <div className="grid grid-cols-1 border border-[#fcf6ea]/15 bg-[#0b0c12] md:grid-cols-12">
          {/* Row 1 Left Wide Featured Cell: Events[0] & Events[1] */}
          {events[0] && (
            <article
              onMouseEnter={() => setHoveredIdx(0)}
              onMouseLeave={() => setHoveredIdx(null)}
              data-cursor="view"
              className={cn(
                "group relative flex min-h-[290px] flex-col justify-between overflow-hidden border-b border-[#fcf6ea]/15 p-5 transition-opacity duration-300 md:col-span-5 md:border-r",
                hoveredIdx !== null && hoveredIdx !== 0 ? "opacity-55" : "opacity-100"
              )}
            >
              <Image
                src={events[0].image}
                alt={events[0].title}
                fill
                sizes="(max-width: 768px) 100vw, 42vw"
                className="object-cover opacity-45 grayscale transition-all duration-700 group-hover:scale-105 group-hover:opacity-75 group-hover:grayscale-0"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08090d] via-[#08090d]/45 to-transparent" />

              <div className="relative z-10 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-[#fcf6ea]/80">
                <span>01 · {events[0].category}</span>
                <span className="text-highlight">{events[0].dateLabel}</span>
              </div>

              <div className="relative z-10 mt-10">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-highlight">
                  {events[0].subtitle}
                </p>
                <h1 className="mt-1 font-display text-3xl font-bold uppercase tracking-tight">
                  {events[0].title}
                </h1>
                <div className="mt-4 flex flex-wrap gap-2">
                  <a
                    href={events[0].registrationUrl}
                    {...getExternalLinkProps(events[0].registrationUrl)}
                    className="inline-flex items-center gap-1 rounded-full bg-accent px-4 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#fcf6ea] hover:bg-highlight hover:text-[#07090f]"
                  >
                    Register
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </a>
                  <TransitionLink
                    href={`/events/${events[0].slug}`}
                    className="inline-flex items-center gap-1 rounded-full border border-[#fcf6ea]/25 bg-[#08090d]/70 px-3.5 py-1.5 font-mono text-[10px] uppercase text-[#fcf6ea]/90 hover:border-highlight hover:text-highlight"
                  >
                    Brief
                    <ArrowRight className="h-3 w-3" aria-hidden="true" />
                  </TransitionLink>
                </div>
              </div>
            </article>
          )}

          {events[1] && (
            <article
              onMouseEnter={() => setHoveredIdx(1)}
              onMouseLeave={() => setHoveredIdx(null)}
              data-cursor="view"
              className={cn(
                "group relative flex min-h-[290px] flex-col justify-between overflow-hidden border-b border-[#fcf6ea]/15 p-5 transition-opacity duration-300 md:col-span-4 md:border-r",
                hoveredIdx !== null && hoveredIdx !== 1 ? "opacity-55" : "opacity-100"
              )}
            >
              <Image
                src={events[1].image}
                alt={events[1].title}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover opacity-45 grayscale transition-all duration-700 group-hover:scale-105 group-hover:opacity-75 group-hover:grayscale-0"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08090d] via-[#08090d]/45 to-transparent" />

              <div className="relative z-10 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-[#fcf6ea]/80">
                <span>02 · {events[1].category}</span>
                <span className="text-highlight">{events[1].prizePool}</span>
              </div>

              <div className="relative z-10 mt-10">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-highlight">
                  {events[1].subtitle}
                </p>
                <h2 className="mt-1 font-display text-3xl font-bold uppercase tracking-tight">
                  {events[1].title}
                </h2>
                <div className="mt-4 flex flex-wrap gap-2">
                  <a
                    href={events[1].registrationUrl}
                    {...getExternalLinkProps(events[1].registrationUrl)}
                    className="inline-flex items-center gap-1 rounded-full bg-accent px-4 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#fcf6ea] hover:bg-highlight hover:text-[#07090f]"
                  >
                    Register
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </a>
                  <TransitionLink
                    href={`/events/${events[1].slug}`}
                    className="inline-flex items-center gap-1 rounded-full border border-[#fcf6ea]/25 bg-[#08090d]/70 px-3.5 py-1.5 font-mono text-[10px] uppercase text-[#fcf6ea]/90 hover:border-highlight hover:text-highlight"
                  >
                    Brief
                    <ArrowRight className="h-3 w-3" aria-hidden="true" />
                  </TransitionLink>
                </div>
              </div>
            </article>
          )}

          {/* Row 1 Right Typographic Quadrant: Giant "OFF-STAGE" (mirrors "LIVE" in 00:16–00:21) */}
          <div className="flex min-h-[160px] flex-col justify-between border-b border-[#fcf6ea]/15 bg-[#08090d] p-6 md:col-span-3">
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-highlight">
              UTOPIA 2K27 · Off-Stage
            </span>
            <p className="font-display text-4xl font-light uppercase leading-none tracking-[-0.03em] text-[#fcf6ea] sm:text-5xl">
              OFF-STAGE
            </p>
          </div>

          {/* Row 2 Left Typographic Quadrant: Giant "BATTLES" (mirrors "SESSIONS" in 00:16–00:21) */}
          <div className="flex min-h-[160px] flex-col justify-between border-b border-[#fcf6ea]/15 bg-[#08090d] p-6 md:col-span-3 md:border-b-0 md:border-r">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#fcf6ea]/55">
              {events.length} Competitions
            </span>
            <p className="font-display text-4xl font-light uppercase leading-none tracking-[-0.03em] text-[#fcf6ea] sm:text-5xl">
              ARENAS
            </p>
          </div>

          {/* Row 2 Remaining Bento Tiles (Events[2], Events[3], Events[4]) */}
          {events.slice(2, 5).map((ev, offsetIdx) => {
            const actualIdx = offsetIdx + 2;
            return (
              <article
                key={ev.id}
                onMouseEnter={() => setHoveredIdx(actualIdx)}
                onMouseLeave={() => setHoveredIdx(null)}
                data-cursor="view"
                className={cn(
                  "group relative flex min-h-[290px] flex-col justify-between overflow-hidden border-b border-[#fcf6ea]/15 p-5 transition-opacity duration-300 md:border-b-0 md:border-r md:last:border-r-0",
                  events.length === 3 ? "md:col-span-9" : "md:col-span-3",
                  hoveredIdx !== null && hoveredIdx !== actualIdx ? "opacity-55" : "opacity-100"
                )}
              >
                <Image
                  src={ev.image}
                  alt={ev.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 25vw"
                  className="object-cover opacity-45 grayscale transition-all duration-700 group-hover:scale-105 group-hover:opacity-75 group-hover:grayscale-0"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08090d] via-[#08090d]/45 to-transparent" />

                <div className="relative z-10 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-[#fcf6ea]/80">
                  <span>0{actualIdx + 1} · {ev.category}</span>
                  <span className="text-highlight">{ev.timeLabel}</span>
                </div>

                <div className="relative z-10 mt-10">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-highlight">
                    {ev.subtitle}
                  </p>
                  <h2 className="mt-1 font-display text-2xl font-bold uppercase tracking-tight">
                    {ev.title}
                  </h2>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <a
                      href={ev.registrationUrl}
                      {...getExternalLinkProps(ev.registrationUrl)}
                      className="inline-flex items-center gap-1 rounded-full bg-accent px-4 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#fcf6ea] hover:bg-highlight hover:text-[#07090f]"
                    >
                      Register
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </a>
                    <TransitionLink
                      href={`/events/${ev.slug}`}
                      className="inline-flex items-center gap-1 rounded-full border border-[#fcf6ea]/25 bg-[#08090d]/70 px-3.5 py-1.5 font-mono text-[10px] uppercase text-[#fcf6ea]/90 hover:border-highlight hover:text-highlight"
                    >
                      Brief
                      <ArrowRight className="h-3 w-3" aria-hidden="true" />
                    </TransitionLink>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* ACT 2: Interactive Venue Constellation Map (Video 1: 00:08–00:13) */}
      <section
        aria-label="Campus Off-Stage Venue Constellation"
        className="relative overflow-hidden border-t border-[#fcf6ea]/10 bg-[#07080c] px-4 py-20 sm:px-8 sm:py-28"
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div
            className="absolute left-1/3 top-1/3 h-80 w-80 rounded-full opacity-20 blur-[110px]"
            style={{ background: "radial-gradient(circle, rgba(245,192,78,0.45), transparent 70%)" }}
          />
        </div>

        <div className="relative z-10 mx-auto grid max-w-[1380px] gap-10 lg:grid-cols-12">
          {/* Interactive Node-Link Venue Canvas */}
          <div className="relative min-h-[380px] overflow-hidden rounded-3xl border border-[#fcf6ea]/15 bg-[#0c0e15] p-6 lg:col-span-7">
            <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-[#fcf6ea]/65">
              <span>CAMPUS OFF-STAGE CONSTELLATION</span>
              <span>CLICK NODE TO INSPECT</span>
            </div>

            {/* Connected SVG Constellation Lines */}
            <svg
              aria-hidden="true"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 h-full w-full opacity-45"
            >
              {NODE_POSITIONS.slice(0, events.length - 1).map((pos, i) => {
                const next = NODE_POSITIONS[i + 1];
                if (!next) return null;
                return (
                  <line
                    key={i}
                    x1={pos.x}
                    y1={pos.y}
                    x2={next.x}
                    y2={next.y}
                    stroke="rgba(252,246,234,0.45)"
                    strokeWidth="0.35"
                    strokeDasharray="1.2 1.2"
                  />
                );
              })}
            </svg>

            {/* Clickable Venue Node Badges */}
            {events.map((ev, idx) => {
              const pos = NODE_POSITIONS[idx % NODE_POSITIONS.length];
              const isActive = idx === activeNodeIdx;
              return (
                <button
                  key={ev.id}
                  type="button"
                  onClick={() => setActiveNodeIdx(idx)}
                  style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
                  className={cn(
                    "absolute -translate-x-1/2 -translate-y-1/2 rounded-lg border px-3 py-1.5 text-left font-mono text-[10px] transition-all",
                    isActive
                      ? "z-20 scale-110 border-highlight bg-[#fcf6ea] text-[#07090f] shadow-[0_12px_30px_rgba(245,192,78,0.3)]"
                      : "z-10 border-[#fcf6ea]/25 bg-[#08090d]/90 text-[#fcf6ea]/85 hover:border-highlight"
                  )}
                >
                  <div className="font-bold uppercase tracking-wider">{ev.title}</div>
                  <div className={cn("text-[9px]", isActive ? "text-[#07090f]/75" : "text-[#fcf6ea]/55")}>
                    {ev.venue}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Live Telemetry Counters + Selected Zone CTA (mirrors 00:08–00:13 sidebar) */}
          <div className="flex flex-col justify-between gap-6 rounded-3xl border border-[#fcf6ea]/15 bg-[#0c0e15] p-6 sm:p-8 lg:col-span-5">
            <div>
              <div className="grid grid-cols-4 gap-2 border-b border-[#fcf6ea]/12 pb-5 font-mono">
                <div>
                  <p className="text-2xl font-bold text-[#fcf6ea]">0{events.length}</p>
                  <p className="text-[10px] uppercase tracking-wider text-[#fcf6ea]/50">Battles</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-[#fcf6ea]">05</p>
                  <p className="text-[10px] uppercase tracking-wider text-[#fcf6ea]/50">Zones</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-[#fcf6ea]">02</p>
                  <p className="text-[10px] uppercase tracking-wider text-[#fcf6ea]/50">Days</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-highlight">₹1.5L+</p>
                  <p className="text-[10px] uppercase tracking-wider text-[#fcf6ea]/50">Prizes</p>
                </div>
              </div>

              <div className="mt-6 space-y-2.5">
                <div className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-highlight">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  {selectedNodeEvent.venue} · {selectedNodeEvent.dateLabel}
                </div>
                <h3 className="font-display text-3xl font-bold uppercase tracking-tight">
                  {selectedNodeEvent.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#fcf6ea]/75">
                  {selectedNodeEvent.description}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={selectedNodeEvent.registrationUrl}
                {...getExternalLinkProps(selectedNodeEvent.registrationUrl)}
                className="inline-flex items-center gap-1.5 rounded-full bg-accent px-6 py-2.5 font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#fcf6ea] hover:bg-highlight hover:text-[#07090f]"
              >
                Register Now
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <TransitionLink
                href={`/events/${selectedNodeEvent.slug}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#fcf6ea]/25 px-5 py-2.5 font-mono text-xs uppercase tracking-[0.14em] text-[#fcf6ea] hover:border-highlight hover:text-highlight"
              >
                Full Rulebook
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </TransitionLink>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
