"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { EventCard } from "@/components/events/EventCard";
import { SplitWords } from "@/components/site/SplitWords";
import { EVENT_CATEGORIES, EVENTS_DATA, type EventCategory } from "@/data/events";
import { cn } from "@/lib/utils";

type Filter = "All" | EventCategory;

const DEAL_EASE = [0.16, 1, 0.3, 1] as const;
const DEAL_TILT = [-4, 3, -2, 4, -3, 2, -4, 3, -2];

export function EventsDeck() {
  const [filter, setFilter] = useState<Filter>("All");
  const visible = filter === "All" ? EVENTS_DATA : EVENTS_DATA.filter((event) => event.category === filter);

  return (
    <section className="px-6 pb-32 pt-40 md:px-10">
      <header className="flex flex-col gap-8">
        <p className="font-body text-xs uppercase tracking-[0.22em] text-jade">{EVENTS_DATA.length} competitions · 2 days</p>
        <h1 className="font-display text-[clamp(4rem,14vw,13rem)] uppercase leading-[0.85]">
          <SplitWords text="The Events" immediate stagger={0.12} />
        </h1>
      </header>

      <div role="group" aria-label="Filter events by category" className="mt-12 flex flex-wrap gap-2 border-y border-foreground/15 py-5">
        {EVENT_CATEGORIES.map((category) => {
          const active = category === filter;
          return (
            <button
              key={category}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(category)}
              data-cursor="action"
              className={cn(
                "relative rounded-full px-5 py-2 font-body text-sm uppercase tracking-[0.14em] transition-colors duration-500",
                active ? "text-on-ember" : "text-foreground/70 hover:text-foreground",
              )}
            >
              {active && (
                <motion.span
                  layoutId="events-filter-pill"
                  className="absolute inset-0 rounded-full bg-ember"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
              <span className="relative">{category}</span>
            </button>
          );
        })}
      </div>

      <motion.ul layout className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visible.map((event, index) => (
            <motion.li
              key={event.id}
              layout
              initial={{ y: -160, opacity: 0, rotate: DEAL_TILT[index % DEAL_TILT.length] }}
              animate={{ y: 0, opacity: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 1, delay: 0.25 + index * 0.08, ease: DEAL_EASE }}
            >
              <EventCard event={event} index={index} />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </section>
  );
}
