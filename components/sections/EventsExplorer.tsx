"use client";

import { useMemo, useState } from "react";
import { Calendar, MapPin, Search, Trophy, Users } from "lucide-react";
import { SponsorBanner } from "@/components/sections/SponsorBanner";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { ImageWithText } from "@/components/ui/ImageWithText";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TabOption, Tabs } from "@/components/ui/Tabs";
import { TBA } from "@/components/ui/TBA";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { EVENT_CATEGORIES, EventCategory, EVENTS_DATA } from "@/data/events";

export function EventsExplorer() {
  const [selectedCategory, setSelectedCategory] = useState<"All" | EventCategory>("All");
  const [query, setQuery] = useState("");

  const tabItems: Array<TabOption<"All" | EventCategory>> = useMemo(
    () =>
      EVENT_CATEGORIES.map((cat) => ({
        id: cat,
        label: cat,
        count:
          cat === "All"
            ? EVENTS_DATA.length
            : EVENTS_DATA.filter((e) => e.category === cat).length,
      })),
    []
  );

  const filteredEvents = useMemo(() => {
    const q = query.trim().toLowerCase();
    return EVENTS_DATA.filter((ev) => {
      const matchesCat = selectedCategory === "All" || ev.category === selectedCategory;
      const matchesQuery =
        !q ||
        ev.title.toLowerCase().includes(q) ||
        ev.tagline.toLowerCase().includes(q) ||
        ev.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [query, selectedCategory]);

  return (
    <div>
      <section className="border-b border-border bg-bg pb-12 pt-12 sm:pb-16 sm:pt-20">
        <div className="mx-auto max-w-container px-4 sm:px-6 lg:px-8">
          <SectionHeading
            as="h1"
            eyebrow="Competitions & Showcases (Placeholder Data)"
            title="Every stage. Zero filler."
            description="Browse inter-college competitions across dance, music, fashion, literary, gaming, and creative film. Select any event to view rules, prizes, and registration."
          />

          {/* Search & Category Controls */}
          <div className="mt-10 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <Tabs
              items={tabItems}
              value={selectedCategory}
              onChange={setSelectedCategory}
              layoutId="events-category-pill"
              ariaLabel="Filter events by category"
            />

            <div className="relative w-full lg:max-w-xs">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-subtle"
                aria-hidden="true"
              />
              <label htmlFor="events-search" className="sr-only">
                Search events
              </label>
              <input
                id="events-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search events..."
                className="h-11 w-full rounded-pill border border-border bg-surface pl-10 pr-4 text-sm text-ink placeholder:text-ink-subtle shadow-elev-1 focus:border-accent focus:outline-none"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-container px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        {filteredEvents.length === 0 ? (
          <TBA
            badgeText="No Matching Events"
            title={`No events found for "${query}"`}
            description="Try clearing your search or switching category tabs. Additional 2027 events will be announced once the festival theme is finalized."
            showSponsorCta
          />
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredEvents.map((ev) => (
              <TransitionLink
                key={ev.id}
                href={`/events/${ev.slug}`}
                data-cursor="view"
                className="group block h-full"
              >
                <Card elevation={2} interactive className="flex h-full flex-col justify-between gap-5 p-4 sm:p-5">
                  <div className="space-y-4">
                    <ImageWithText
                      src={ev.image}
                      alt={ev.title}
                      width={1200}
                      height={750}
                      variant="floorFade"
                      aspectClassName="aspect-[16/10]"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <Badge variant={ev.isTBA ? "tba" : "accent"}>{ev.category}</Badge>
                        {ev.isTBA && (
                          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
                            TBA
                          </span>
                        )}
                      </div>
                    </ImageWithText>

                    <div className="space-y-2 px-1">
                      <h2 className="font-display text-xl font-bold tracking-tight text-ink transition-colors group-hover:text-accent">
                        {ev.title}
                      </h2>
                      <p className="text-sm leading-relaxed text-ink-muted">{ev.tagline}</p>
                    </div>
                  </div>

                  <div className="space-y-2 border-t border-border px-1 pt-4 font-mono text-[11px] text-ink-muted">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5">
                        <Trophy className="h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
                        {ev.prizePool}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Users className="h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
                        {ev.teamSize}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
                        {ev.timeLabel}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
                        {ev.venue}
                      </span>
                    </div>
                  </div>
                </Card>
              </TransitionLink>
            ))}
          </div>
        )}
      </section>

      <SponsorBanner
        eyebrow="Sponsor an Event Stage"
        heading="Attach your brand name directly to flagship competitions."
      />
    </div>
  );
}
