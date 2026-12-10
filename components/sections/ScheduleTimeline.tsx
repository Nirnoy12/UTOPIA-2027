"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Clock, MapPin, Sparkles } from "lucide-react";
import { SponsorBanner } from "@/components/sections/SponsorBanner";
import { useSkin } from "@/components/skins/SkinProvider";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TabOption, Tabs } from "@/components/ui/Tabs";
import { TBA } from "@/components/ui/TBA";
import { SCHEDULE_DAYS, SCHEDULE_SLOTS } from "@/data/schedule";
import { NAMED_EASINGS, useBeatClock, useDeviceCapabilities } from "@/lib/motion";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

export function ScheduleTimeline() {
  const { skin } = useSkin();
  const { isDesktopPointer, prefersReducedMotion } = useDeviceCapabilities();
  const beatSnapshot = useBeatClock("accent");

  const [activeDay, setActiveDay] = useState<"day-1" | "day-2">("day-1");
  const [categoryFilter, setCategoryFilter] = useState<string>("All");
  const [venueFilter, setVenueFilter] = useState<string>("All");
  const [activeSlotIdx, setActiveSlotIdx] = useState(0);

  const spineRef = useRef<HTMLDivElement>(null);
  const handRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const Divider = skin.motifs.Divider;
  const InteractiveRing = skin.motifs.InteractiveRing;

  const dayTabs: Array<TabOption<"day-1" | "day-2">> = SCHEDULE_DAYS.map((d) => ({
    id: d.id,
    label: d.label,
    count: SCHEDULE_SLOTS.filter((s) => s.day === d.id).length,
  }));

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(SCHEDULE_SLOTS.map((s) => s.category)))],
    []
  );
  const venues = useMemo(
    () => ["All", ...Array.from(new Set(SCHEDULE_SLOTS.map((s) => s.venue)))],
    []
  );

  const visibleSlots = useMemo(
    () =>
      SCHEDULE_SLOTS.filter((slot) => {
        if (slot.day !== activeDay) return false;
        if (categoryFilter !== "All" && slot.category !== categoryFilter) return false;
        if (venueFilter !== "All" && slot.venue !== venueFilter) return false;
        return true;
      }),
    [activeDay, categoryFilter, venueFilter]
  );

  const currentDayObj = SCHEDULE_DAYS.find((d) => d.id === activeDay)!;

  useEffect(() => {
    setActiveSlotIdx(0);
  }, [activeDay, categoryFilter, venueFilter]);

  // Desktop-only Almanac Dial Clock Hand & Needle ScrollTrigger
  useEffect(() => {
    const spine = spineRef.current;
    const list = listRef.current;
    const hand = handRef.current;
    if (!spine || !list || !isDesktopPointer || prefersReducedMotion) return;

    const spineTween = gsap.fromTo(
      spine,
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: "none",
        scrollTrigger: {
          trigger: list,
          start: "top 68%",
          end: "bottom 75%",
          scrub: 0.35,
          onUpdate: (self) => {
            const idx = Math.min(
              Math.max(0, Math.floor(self.progress * visibleSlots.length)),
              Math.max(0, visibleSlots.length - 1)
            );
            setActiveSlotIdx(idx);
          },
        },
      }
    );

    return () => {
      spineTween.scrollTrigger?.kill();
      spineTween.kill();
      if (hand) gsap.set(hand, { clearProps: "transform" });
    };
  }, [visibleSlots.length, isDesktopPointer, prefersReducedMotion]);

  // Clock hand overshoots lightly whenever activeSlotIdx steps forward on desktop
  useEffect(() => {
    const hand = handRef.current;
    if (!hand || !isDesktopPointer || prefersReducedMotion || visibleSlots.length <= 1) return;
    const deg = (activeSlotIdx / Math.max(1, visibleSlots.length - 1)) * 270 - 45;
    gsap.to(hand, {
      rotation: deg,
      duration: 0.45,
      ease: NAMED_EASINGS.elasticStep.gsap,
    });
  }, [activeSlotIdx, visibleSlots.length, isDesktopPointer, prefersReducedMotion]);

  const activeSlot = visibleSlots[activeSlotIdx];

  return (
    <div>
      <section className="border-b border-ink bg-bg pb-12 pt-12 sm:pb-16 sm:pt-20">
        <div className="mx-auto max-w-container px-4 sm:px-6 lg:px-8">
          <SectionHeading
            as="h1"
            eyebrow="The Stage Almanac • Tentative Timetable"
            title="Two festival days, cleanly charted."
            description="Switch days or filter by category and stage. Entries marked TBA lock once the winning theme and venue schedule finalize."
          />

          <div className="mt-10 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <Tabs
              items={dayTabs}
              value={activeDay}
              onChange={setActiveDay}
              layoutId="schedule-day-pill"
              ariaLabel="Select festival day"
            />

            <div className="flex flex-wrap gap-3" data-cursor="hide">
              <div>
                <label htmlFor="schedule-category-filter" className="sr-only">
                  Filter by category
                </label>
                <select
                  id="schedule-category-filter"
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}
                  className="h-11 rounded-pill border border-ink bg-surface px-4 text-sm text-ink shadow-elev-1 focus:border-accent focus:outline-none"
                >
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      Category: {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="schedule-venue-filter" className="sr-only">
                  Filter by venue
                </label>
                <select
                  id="schedule-venue-filter"
                  value={venueFilter}
                  onChange={(e) => setVenueFilter(e.target.value)}
                  className="h-11 rounded-pill border border-ink bg-surface px-4 text-sm text-ink shadow-elev-1 focus:border-accent focus:outline-none"
                >
                  {venues.map((v) => (
                    <option key={v} value={v}>
                      Venue: {v}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Divider />

      <section className="mx-auto max-w-container px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-2 border-b border-border pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
              {currentDayObj.dateLabel}
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold text-ink sm:text-3xl">
              {currentDayObj.label} Run of Show
            </h2>
          </div>
          <p className="text-sm text-ink-muted">{currentDayObj.subtitle}</p>
        </div>

        {visibleSlots.length === 0 ? (
          <TBA
            badgeText="No Slots Match Filters"
            title="No scheduled items for that combination"
            description="Reset category or venue filters to explore the full tentative timetable."
            showSponsorCta
          />
        ) : (
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Desktop Sticky Almanac Dial (Hidden strictly on Mobile so phones get a plain scannable list) */}
            <aside className="hidden lg:col-span-4 lg:block">
              <div className="sticky top-28 rounded-xl border-2 border-ink bg-surface p-6 shadow-elev-3">
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-accent">
                  Stage Clock Dial • Desktop Guide
                </p>

                <div className="relative mx-auto my-6 flex h-52 w-52 items-center justify-center">
                  <InteractiveRing className="h-full w-full text-ink opacity-75" />
                  <div
                    ref={handRef}
                    aria-hidden="true"
                    className="absolute h-20 w-0.5 origin-bottom -translate-y-10 bg-accent"
                  />
                  <div className="relative z-10 flex h-16 w-16 flex-col items-center justify-center rounded-full border-2 border-ink bg-surface-elevated text-center shadow-elev-1">
                    <span className="font-mono text-[10px] font-bold text-accent">
                      {activeSlot?.time ?? "TBA"}
                    </span>
                  </div>
                </div>

                {activeSlot && (
                  <div className="space-y-1.5 border-t border-border pt-4">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-ink-subtle">
                      Current Spotlight ({activeSlotIdx + 1}/{visibleSlots.length})
                    </p>
                    <p className="font-display text-lg font-bold text-ink">{activeSlot.title}</p>
                    <p className="text-xs text-ink-muted">{activeSlot.venue}</p>
                  </div>
                )}
              </div>
            </aside>

            {/* Timeline Column (Plain vertical scannable cards on mobile) */}
            <div ref={listRef} className="relative pl-5 sm:pl-9 lg:col-span-8">
              <div
                aria-hidden="true"
                className="absolute bottom-2 left-1.5 top-2 w-[2px] bg-border sm:left-3"
              />
              <div
                ref={spineRef}
                aria-hidden="true"
                className="absolute bottom-2 left-1.5 top-2 hidden w-[2px] origin-top bg-accent sm:left-3 lg:block"
              />

              <div className="space-y-5">
                {visibleSlots.map((slot, idx) => {
                  const isSpotlit = isDesktopPointer && idx === activeSlotIdx && beatSnapshot.isAccent;
                  return (
                    <div key={slot.id} className="relative">
                      <span
                        aria-hidden="true"
                        className={cn(
                          "absolute -left-[20px] top-6 h-3.5 w-3.5 rounded-full border-2 transition-colors sm:-left-[30px]",
                          slot.isFeatured || slot.isTBA || (isDesktopPointer && idx === activeSlotIdx)
                            ? "border-ink bg-accent"
                            : "border-border-strong bg-bg"
                        )}
                      />

                      <Card
                        elevation={slot.isFeatured ? 3 : 1}
                        interactive
                        className={cn(
                          "border-2 transition-colors",
                          slot.isTBA ? "border-dashed border-accent/60" : "border-ink/80",
                          isSpotlit && "bg-surface-elevated"
                        )}
                      >
                        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                          <div className="space-y-2">
                            <div className="flex flex-wrap items-center gap-2">
                              <Badge variant={slot.isTBA ? "tba" : slot.isFeatured ? "highlight" : "neutral"}>
                                {slot.category}
                              </Badge>
                              {slot.isFeatured && (
                                <span className="inline-flex items-center gap-1 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-accent">
                                  <Sparkles className="h-3 w-3" aria-hidden="true" />
                                  Highlight
                                </span>
                              )}
                              {slot.isTBA && (
                                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-accent">
                                  Announcing Soon
                                </span>
                              )}
                            </div>

                            <h3 className="font-display text-xl font-bold text-ink sm:text-2xl">
                              {slot.title}
                              {slot.subtitle && (
                                <span className="block font-sans text-xs font-medium text-ink-muted sm:inline sm:pl-2">
                                  • {slot.subtitle}
                                </span>
                              )}
                            </h3>
                            <p className="max-w-[62ch] text-sm leading-relaxed text-ink-muted">
                              {slot.description}
                            </p>
                          </div>

                          <div className="flex shrink-0 flex-row flex-wrap gap-3 font-mono text-xs text-ink-muted sm:flex-col sm:items-end sm:text-right">
                            <span className="inline-flex items-center gap-1.5 rounded-pill border border-ink bg-surface-elevated px-3 py-1 font-bold text-ink">
                              <Clock className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                              {slot.time}
                            </span>
                            <span className="inline-flex items-center gap-1.5">
                              <MapPin className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                              {slot.venue}
                            </span>
                          </div>
                        </div>
                      </Card>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        <div className="mt-12">
          <TBA
            badgeText="Schedule Subject to Theme Lock"
            title="Additional Soundchecks & Courtyard Pop-Ups Announcing Soon"
            description="Finalized set times and campus stage map coordinates will replace TBA placeholders shortly."
            showSponsorCta
          />
        </div>
      </section>

      <SponsorBanner />
    </div>
  );
}
