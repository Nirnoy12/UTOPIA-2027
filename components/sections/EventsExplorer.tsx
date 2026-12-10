"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Calendar, MapPin, Search, Ticket, Trophy, Users } from "lucide-react";
import { SponsorBanner } from "@/components/sections/SponsorBanner";
import { useSkin } from "@/components/skins/SkinProvider";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { ImageWithText } from "@/components/ui/ImageWithText";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TabOption, Tabs } from "@/components/ui/Tabs";
import { TBA } from "@/components/ui/TBA";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { EVENT_CATEGORIES, EventCategory, EVENTS_DATA } from "@/data/events";
import { MOTION_TOKENS } from "@/lib/motion";

export function EventsExplorer() {
  const { skin } = useSkin();
  const [selectedCategory, setSelectedCategory] = useState<"All" | EventCategory>("All");
  const [query, setQuery] = useState("");

  const Divider = skin.motifs.Divider;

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
        ev.subtitle.toLowerCase().includes(q) ||
        ev.tagline.toLowerCase().includes(q) ||
        ev.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [query, selectedCategory]);

  return (
    <div>
      <section className="border-b border-ink bg-bg pb-12 pt-12 sm:pb-16 sm:pt-20">
        <div className="mx-auto max-w-container px-4 sm:px-6 lg:px-8">
          <SectionHeading
            as="h1"
            eyebrow="The Ticket Counter • Placeholder Events"
            title="Nine cultural stages, stamped and ready."
            description={skin.copy.sectionIntros.events}
          />

          <div className="mt-10 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <Tabs
              items={tabItems}
              value={selectedCategory}
              onChange={setSelectedCategory}
              layoutId="events-category-pill"
              ariaLabel="Filter events by category"
            />

            <div className="relative w-full lg:max-w-xs" data-cursor="hide">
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
                placeholder="Search Nritya, Music, Dance..."
                className="h-11 w-full rounded-pill border border-ink bg-surface pl-10 pr-4 text-sm text-ink placeholder:text-ink-subtle shadow-elev-1 focus:border-accent focus:outline-none"
              />
            </div>
          </div>
        </div>
      </section>

      <Divider />

      <section className="mx-auto max-w-container px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        {filteredEvents.length === 0 ? (
          <TBA
            badgeText="No Matching Events"
            title={`No events found for "${query}"`}
            description="Try clearing your search or switching category tabs. More competitions announce once the 2027 theme locks."
            showSponsorCta
          />
        ) : (
          <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {filteredEvents.map((ev) => (
                <motion.div
                  key={ev.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.28, ease: MOTION_TOKENS.easings.enter }}
                >
                  <TransitionLink
                    href={`/events/${ev.slug}`}
                    data-cursor="view"
                    className="group block h-full rounded-xl focus-visible:outline-accent"
                  >
                    <Card
                      elevation={2}
                      interactive
                      className="flex h-full flex-col justify-between gap-4 border-2 border-ink p-4 sm:p-5"
                    >
                      <div className="space-y-4">
                        {/* Perforated Stub Serial Header */}
                        <div className="flex items-center justify-between gap-2 border-b border-dashed border-border-strong pb-3">
                          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-accent">
                            <Ticket className="h-3.5 w-3.5" aria-hidden="true" />
                            {ev.serial} • {ev.category}
                          </span>
                          <Badge variant={ev.isTBA ? "tba" : "highlight"}>
                            {ev.isTBA ? "TBA" : ev.prizePool}
                          </Badge>
                        </div>

                        <ImageWithText
                          src={ev.image}
                          alt={`${ev.title} — ${ev.subtitle}`}
                          width={1200}
                          height={750}
                          variant="floorFade"
                          aspectClassName="aspect-[16/10]"
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        >
                          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-accent">
                            {ev.subtitle}
                          </p>
                          <h2 className="font-display text-xl font-bold tracking-tight text-ink transition-colors group-hover:text-accent sm:text-2xl">
                            {ev.title}
                          </h2>
                        </ImageWithText>

                        <p className="text-sm leading-relaxed text-ink-muted">{ev.tagline}</p>
                      </div>

                      <div className="space-y-2 border-t border-border pt-3.5 font-mono text-[11px] text-ink-muted">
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
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </section>

      <SponsorBanner
        eyebrow="Sponsor an Event Stage"
        heading="Put your brand name alongside flagship college stages."
      />
    </div>
  );
}
