"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Clock, MapPin, Sparkles } from "lucide-react";
import { SponsorBanner } from "@/components/sections/SponsorBanner";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TabOption, Tabs } from "@/components/ui/Tabs";
import { TBA } from "@/components/ui/TBA";
import { SCHEDULE_DAYS, SCHEDULE_SLOTS } from "@/data/schedule";
import { useDeviceTier } from "@/lib/useDeviceTier";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

export function ScheduleTimeline() {
  const [activeDay, setActiveDay] = useState<"day-1" | "day-2">("day-1");
  const [categoryFilter, setCategoryFilter] = useState<string>("All");
  const [venueFilter, setVenueFilter] = useState<string>("All");
  const spineRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const { isDesktopPointer, prefersReducedMotion } = useDeviceTier();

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
    const spine = spineRef.current;
    const list = listRef.current;
    if (!spine || !list || !isDesktopPointer || prefersReducedMotion) return;

    const tween = gsap.fromTo(
      spine,
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: "power1.out",
        scrollTrigger: {
          trigger: list,
          start: "top 75%",
          end: "bottom 75%",
          scrub: 0.4,
        },
      }
    );

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [activeDay, categoryFilter, venueFilter, isDesktopPointer, prefersReducedMotion]);

  return (
    <div>
      <section className="border-b border-border bg-bg pb-12 pt-12 sm:pb-16 sm:pt-20">
        <div className="mx-auto max-w-container px-4 sm:px-6 lg:px-8">
          <SectionHeading
            as="h1"
            eyebrow="Festival Timeline (Tentative)"
            title="Two days, cleanly mapped."
            description="Switch days or filter by category and stage. Entries marked TBA will lock in once the 2027 artist lineup and campus map finalize."
          />

          <div className="mt-10 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <Tabs
              items={dayTabs}
              value={activeDay}
              onChange={setActiveDay}
              layoutId="schedule-day-pill"
              ariaLabel="Select festival day"
            />

            <div className="flex flex-wrap gap-3">
              <div>
                <label htmlFor="schedule-category-filter" className="sr-only">
                  Filter by category
                </label>
                <select
                  id="schedule-category-filter"
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}
                  className="h-11 rounded-pill border border-border bg-surface px-4 text-sm text-ink shadow-elev-1 focus:border-accent focus:outline-none"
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
                  className="h-11 rounded-pill border border-border bg-surface px-4 text-sm text-ink shadow-elev-1 focus:border-accent focus:outline-none"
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
            title="No scheduled items for this combination"
            description="Reset category or venue filters to explore the full tentative timetable."
            showSponsorCta
          />
        ) : (
          <div ref={listRef} className="relative pl-6 sm:pl-10">
            {/* Static base spine + scroll-driven accent progress spine */}
            <div
              aria-hidden="true"
              className="absolute bottom-2 left-2 top-2 w-[2px] bg-border sm:left-3"
            />
            <div
              ref={spineRef}
              aria-hidden="true"
              className="absolute bottom-2 left-2 top-2 w-[2px] origin-top bg-accent sm:left-3"
            />

            <div className="space-y-6">
              {visibleSlots.map((slot) => (
                <div key={slot.id} className="relative">
                  {/* Timeline node */}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute -left-[22px] top-6 h-3.5 w-3.5 rounded-full border-2 sm:-left-[34px]",
                      slot.isFeatured || slot.isTBA
                        ? "border-accent bg-accent"
                        : "border-border-strong bg-bg"
                    )}
                  />

                  <Card
                    elevation={slot.isFeatured ? 3 : 1}
                    interactive
                    className={cn(slot.isTBA && "border-dashed border-accent/45")}
                  >
                    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                      <div className="space-y-2.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <Badge variant={slot.isTBA ? "tba" : slot.isFeatured ? "accent" : "neutral"}>
                            {slot.category}
                          </Badge>
                          {slot.isFeatured && (
                            <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
                              <Sparkles className="h-3 w-3" aria-hidden="true" />
                              Highlight
                            </span>
                          )}
                          {slot.isTBA && (
                            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
                              Announcing Soon
                            </span>
                          )}
                        </div>

                        <h3 className="font-display text-xl font-bold text-ink sm:text-2xl">
                          {slot.title}
                        </h3>
                        <p className="max-w-[62ch] text-sm leading-relaxed text-ink-muted">
                          {slot.description}
                        </p>
                      </div>

                      <div className="flex shrink-0 flex-row flex-wrap gap-3 font-mono text-xs text-ink-muted sm:flex-col sm:items-end sm:text-right">
                        <span className="inline-flex items-center gap-1.5 rounded-pill border border-border bg-bg/60 px-3 py-1 text-ink">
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
              ))}
            </div>
          </div>
        )}

        <div className="mt-12">
          <TBA
            badgeText="Schedule Subject to Theme Lock"
            title="Additional Workshops & Artist Soundchecks Announcing Soon"
            description="Finalized timings and stage maps will replace TBA markers once venue allocation is published."
            showSponsorCta
          />
        </div>
      </section>

      <SponsorBanner />
    </div>
  );
}
