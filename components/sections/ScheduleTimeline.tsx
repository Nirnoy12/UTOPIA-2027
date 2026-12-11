"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Calendar, Clock, MapPin, Sparkles, Sun, Moon } from "lucide-react";
import { RouteIntro } from "@/components/motion/RouteIntro";
import { useSkin } from "@/components/skins/SkinProvider";
import { SponsorBanner } from "@/components/sections/SponsorBanner";
import { Badge } from "@/components/ui/Badge";
import { TBA } from "@/components/ui/TBA";
import { SCHEDULE_DAYS, SCHEDULE_SLOTS } from "@/data/schedule";
import { EVENT_CATEGORIES } from "@/data/events";
import { useBeatClock, useDeviceCapabilities } from "@/lib/motion";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

export function ScheduleTimeline() {
  const [activeDay, setActiveDay] = useState<"day-1" | "day-2">("day-1");
  const [categoryFilter, setCategoryFilter] = useState<string>("All");
  const [activeSlotIdx, setActiveSlotIdx] = useState<number>(0);

  const dialContainerRef = useRef<HTMLDivElement>(null);
  const handRef = useRef<HTMLDivElement>(null);
  const { skin } = useSkin();
  const beatSnapshot = useBeatClock("beat");
  const { isDesktopPointer, prefersReducedMotion } = useDeviceCapabilities();

  const InteractiveRing = skin.motifs.InteractiveRing;

  const dayMeta = SCHEDULE_DAYS.find((d) => d.id === activeDay) ?? SCHEDULE_DAYS[0];
  const categories = useMemo(() => ["All", "Ceremony", ...EVENT_CATEGORIES.filter((c) => c !== "All")], []);

  const slots = useMemo(() => {
    return SCHEDULE_SLOTS.filter((slot) => {
      const dayMatch = slot.day === activeDay;
      const catMatch = categoryFilter === "All" || slot.category === categoryFilter;
      return dayMatch && catMatch;
    });
  }, [activeDay, categoryFilter]);

  useEffect(() => {
    setActiveSlotIdx(0);
  }, [activeDay, categoryFilter]);

  // Desktop sticky Astrolabe Clock Hand synced to scroll depth
  useEffect(() => {
    if (!isDesktopPointer || prefersReducedMotion || !dialContainerRef.current || !handRef.current) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.to(handRef.current, {
        rotation: 280,
        ease: "none",
        scrollTrigger: {
          trigger: dialContainerRef.current,
          start: "top 30%",
          end: "bottom 70%",
          scrub: 0.4,
        },
      });
    }, dialContainerRef);

    return () => ctx.revert();
  }, [isDesktopPointer, prefersReducedMotion, slots]);

  const activeSlot = slots[activeSlotIdx] ?? slots[0];
  const isEvening =
    activeSlot &&
    (activeSlot.time.includes("PM") &&
      (parseInt(activeSlot.time, 10) >= 5 && parseInt(activeSlot.time, 10) !== 12 ||
        activeSlot.time.includes("TBA")));

  return (
    <div
      className={cn(
        "overflow-x-clip transition-colors duration-700",
        isEvening ? "bg-[#070910] text-[#fcf6ea]" : "bg-[#0c111f] text-[#fcf6ea]"
      )}
    >
      <RouteIntro
        variant="orbital-dial"
        chapterCode="04"
        label="Solar Astrolabe"
      />

      <section className="mx-auto max-w-[1360px] px-4 pb-20 pt-28 sm:px-6 sm:pt-36 lg:px-10">
        {/* Top Horizon Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#fcf6ea]/15 pb-8 lg:flex-row lg:items-end">
          <div className="space-y-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-highlight/40 bg-highlight/12 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-highlight">
              {isEvening ? <Moon className="h-3 w-3" /> : <Sun className="h-3 w-3" />}
              Festival Timeline · {dayMeta.dateLabel}
            </span>
            <h1
              className="font-display font-extrabold uppercase leading-[0.88] tracking-[-0.04em] text-[#fcf6ea]"
              style={{ fontSize: "clamp(2.8rem, 6.2vw, 5.4rem)" }}
            >
              Schedule Announcing Soon.
            </h1>
            <p className="max-w-xl text-sm leading-relaxed text-[#fcf6ea]/75 sm:text-base">
              {dayMeta.subtitle}
            </p>
          </div>

          {/* Day 01 / Day 02 Pill Switcher */}
          <div role="tablist" aria-label="Festival days" className="flex gap-2 rounded-full border border-[#fcf6ea]/15 bg-[#0e1320] p-1.5">
            {SCHEDULE_DAYS.map((day) => {
              const active = day.id === activeDay;
              return (
                <button
                  key={day.id}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setActiveDay(day.id)}
                  className={cn(
                    "rounded-full px-5 py-2 text-xs font-bold uppercase tracking-wider transition-colors",
                    active
                      ? "bg-highlight text-[#07090f]"
                      : "text-[#fcf6ea]/75 hover:text-[#fcf6ea]"
                  )}
                >
                  {day.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Category Filter Chips */}
        <div className="mt-6 flex flex-wrap gap-1.5">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoryFilter(cat)}
              className={cn(
                "rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors",
                categoryFilter === cat
                  ? "bg-[#fcf6ea] text-[#07090f] font-semibold"
                  : "border border-[#fcf6ea]/15 bg-[#fcf6ea]/[0.04] text-[#fcf6ea]/75 hover:border-[#fcf6ea]/35"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Desktop Astrolabe + Scannable Program Slots */}
        <div ref={dialContainerRef} className="mt-12 grid gap-10 lg:grid-cols-12">
          {/* Desktop Only Sticky Astrolabe Dial */}
          <aside className="hidden lg:col-span-5 lg:block">
            <div className="sticky top-28 rounded-[2rem] border border-[#fcf6ea]/15 bg-[#0a0e19]/90 p-8 shadow-[0_24px_60px_rgba(0,0,0,0.5)] backdrop-blur-xl">
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-highlight">
                <span>Festival Astrolabe</span>
                <span>{dayMeta.label} · Beat {String(beatSnapshot.beat).padStart(2, "0")}</span>
              </div>

              <div className="relative mx-auto my-8 flex h-64 w-64 items-center justify-center">
                <InteractiveRing className="h-full w-full text-highlight/45" />
                <div className="absolute inset-6 rounded-full border border-dashed border-[#fcf6ea]/20" />
                {/* Rotating Clock Hand */}
                <div
                  ref={handRef}
                  className="pointer-events-none absolute inset-0 flex items-center justify-center"
                >
                  <div className="h-24 w-[2px] -translate-y-12 origin-bottom rounded-full bg-gradient-to-t from-accent to-highlight shadow-[0_0_16px_rgba(245,184,65,0.65)]" />
                </div>
                <div className="z-10 flex h-24 w-24 flex-col items-center justify-center rounded-full border border-highlight/50 bg-[#070910] text-center shadow-2xl">
                  <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-highlight">
                    Status
                  </span>
                  <span className="mt-0.5 font-display text-sm font-bold text-[#fcf6ea] tabular-nums-strict">
                    {activeSlot?.time ?? "TBA"}
                  </span>
                </div>
              </div>

              {activeSlot && (
                <div className="border-t border-[#fcf6ea]/15 pt-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
                    {activeSlot.category} · {activeSlot.venue}
                  </p>
                  <h2 className="mt-1 font-display text-2xl font-bold text-[#fcf6ea]">
                    {activeSlot.title}
                  </h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#fcf6ea]/75">
                    {activeSlot.description}
                  </p>
                </div>
              )}
            </div>
          </aside>

          {/* Scannable Schedule Slots (Desktop + Plain Mobile List) */}
          <div className="space-y-4 lg:col-span-7">
            <h2 className="font-display text-2xl font-bold tracking-tight text-highlight">
              {SCHEDULE_SLOTS.length > 0
                ? `${dayMeta.label} Lineup (${slots.length} Slots)`
                : "Official Schedule"}
            </h2>

            {slots.length > 0 ? (
              slots.map((slot, idx) => {
                const isSelected = idx === activeSlotIdx;
                return (
                  <div
                    key={slot.id}
                    onMouseEnter={() => setActiveSlotIdx(idx)}
                    onClick={() => setActiveSlotIdx(idx)}
                    className={cn(
                      "rounded-2xl border p-5 transition-all sm:p-6",
                      isSelected
                        ? "border-highlight bg-[#121728] shadow-[0_12px_34px_rgba(0,0,0,0.35)]"
                        : "border-[#fcf6ea]/15 bg-[#0b0f1b]/80 hover:border-[#fcf6ea]/30"
                    )}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-highlight px-3 py-1 font-mono text-xs font-bold text-[#07090f] tabular-nums-strict">
                          <Clock className="h-3 w-3" aria-hidden="true" />
                          {slot.time}
                        </span>
                        <span className="rounded-full border border-[#fcf6ea]/20 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#fcf6ea]/80">
                          {slot.category}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        {slot.isFeatured && (
                          <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-highlight">
                            <Sparkles className="h-3 w-3" /> Flagship
                          </span>
                        )}
                        {slot.isTBA && <Badge variant="tba">TBA</Badge>}
                      </div>
                    </div>

                    <div className="mt-3">
                      {slot.subtitle && (
                        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
                          {slot.subtitle}
                        </p>
                      )}
                      <h3 className="mt-0.5 font-display text-2xl font-bold text-[#fcf6ea]">
                        {slot.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#fcf6ea]/75">
                        {slot.description}
                      </p>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center gap-4 border-t border-[#fcf6ea]/10 pt-3 text-xs text-[#fcf6ea]/65">
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-highlight" aria-hidden="true" />
                        {slot.venue}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                        {dayMeta.dateLabel}
                      </span>
                    </div>
                  </div>
                );
              })
            ) : SCHEDULE_SLOTS.length === 0 ? (
              <TBA
                badgeText="29–30 Jan 2027"
                title="Detailed Event Timings Announcing Soon"
                description="UTOPIA 2K27 takes place on 29 & 30 January 2027 at MCKV Institute of Engineering, Liluah, Howrah. The event-wise schedule will be published here once finalised."
              />
            ) : (
              <TBA
                badgeText="Filtered Out"
                title="No schedule slots match that filter"
                description="Switch back to All categories to view the full day timeline."
              />
            )}
          </div>
        </div>
      </section>

      <SponsorBanner />
    </div>
  );
}
