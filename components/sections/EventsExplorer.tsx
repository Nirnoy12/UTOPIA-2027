"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Calendar, Search, Sparkles, Trophy, Users } from "lucide-react";
import { RouteIntro } from "@/components/motion/RouteIntro";
import { SponsorBanner } from "@/components/sections/SponsorBanner";
import { Badge } from "@/components/ui/Badge";
import { TBA } from "@/components/ui/TBA";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { EVENT_CATEGORIES, EventCategory, EVENTS_DATA } from "@/data/events";
import { MOTION_TOKENS } from "@/lib/motion";
import { cn } from "@/lib/utils";

export function EventsExplorer() {
  const [selectedCategory, setSelectedCategory] = useState<"All" | EventCategory>("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredEvents = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return EVENTS_DATA.filter((event) => {
      const catOk = selectedCategory === "All" || event.category === selectedCategory;
      const queryOk =
        !q ||
        event.title.toLowerCase().includes(q) ||
        event.subtitle.toLowerCase().includes(q) ||
        event.tagline.toLowerCase().includes(q);
      return catOk && queryOk;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="overflow-x-clip bg-bg text-ink">
      <RouteIntro
        variant="deck-fan"
        chapterCode="03"
        label="Playbill Deck"
      />

      {/* Editorial Playbill Banner */}
      <section className="mx-auto max-w-[1360px] px-4 pb-10 pt-28 sm:px-6 sm:pt-36 lg:px-10">
        <div className="border-b border-ink/15 pb-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/40 bg-accent/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-accent">
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              Curated Festival Disciplines
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-muted">
              {filteredEvents.length} Active Productions
            </span>
          </div>

          <h1
            className="mt-4 font-display font-extrabold uppercase leading-[0.88] tracking-[-0.04em] text-ink"
            style={{ fontSize: "clamp(2.8rem, 6.5vw, 5.8rem)" }}
          >
            Living Playbills & Battles.
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-muted sm:text-base">
            Hover or tap any framed poster to awaken its stage silhouette, filter across six cultural disciplines, or step directly into the official rulebook.
          </p>

          {/* Search & Category Filter Rail */}
          <div className="mt-8 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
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
                      "rounded-full px-4 py-1.5 text-xs font-semibold transition-all",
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

            <div className="relative w-full lg:w-72" data-cursor="hide">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search dance, music, debate…"
                aria-label="Search festival events"
                className="w-full rounded-full border border-ink/20 bg-surface-elevated py-2.5 pl-10 pr-4 text-sm text-ink placeholder:text-ink-subtle focus:border-accent focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Living Playbill Cards Grid */}
        {filteredEvents.length > 0 ? (
          <motion.div
            layout
            className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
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
                  <TransitionLink
                    href={`/events/${event.slug}`}
                    data-cursor="view"
                    className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-ink/16 bg-[#070910] text-[#fcf6ea] shadow-elev-2 transition-all duration-base hover:-translate-y-1.5 hover:shadow-elev-4"
                  >
                    <div className="relative aspect-[3/4] w-full overflow-hidden">
                      <Image
                        src={event.image}
                        alt={`${event.title} — ${event.subtitle}`}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover transition-transform duration-700 ease-enter group-hover:scale-105 group-hover:saturate-125"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-accent/30 via-transparent to-highlight/20 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070910] via-[#070910]/40 to-transparent"
                      />

                      <div className="absolute inset-x-0 top-0 flex items-center justify-between p-4">
                        <span className="rounded-full bg-[#fcf6ea]/90 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#07090f]">
                          {event.serial} · {event.category}
                        </span>
                        {event.isTBA && <Badge variant="tba">TBA</Badge>}
                      </div>

                      <div className="absolute inset-x-0 bottom-0 p-6">
                        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-highlight">
                          {event.subtitle}
                        </p>
                        <h2 className="mt-1 font-display text-3xl font-bold tracking-tight text-[#fcf6ea]">
                          {event.title}
                        </h2>
                        <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#fcf6ea]/80">
                          {event.tagline}
                        </p>

                        <div className="mt-4 grid grid-cols-3 gap-2 border-t border-[#fcf6ea]/20 pt-3 text-[11px] text-[#fcf6ea]/80">
                          <span className="inline-flex items-center gap-1 truncate">
                            <Trophy className="h-3 w-3 shrink-0 text-highlight" />
                            {event.prizePool}
                          </span>
                          <span className="inline-flex items-center gap-1 truncate">
                            <Users className="h-3 w-3 shrink-0 text-highlight" />
                            {event.teamSize}
                          </span>
                          <span className="inline-flex items-center justify-end gap-1 font-semibold text-highlight">
                            <Calendar className="h-3 w-3" />
                            Brief
                            <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
                          </span>
                        </div>
                      </div>
                    </div>
                  </TransitionLink>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <div className="mt-10">
            <TBA
              badgeText="No Matches"
              title="No event matched your search"
              description="Try clearing the filter or browse all six disciplines."
            />
          </div>
        )}
      </section>

      <SponsorBanner />
    </div>
  );
}
