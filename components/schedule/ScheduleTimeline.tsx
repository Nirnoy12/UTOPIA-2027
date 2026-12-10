"use client";

import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { SplitWords } from "@/components/site/SplitWords";
import { SCHEDULE_DAYS, SCHEDULE_SLOTS, type ScheduleDay } from "@/data/schedule";
import { cn } from "@/lib/utils";

export function ScheduleTimeline() {
  const [activeDay, setActiveDay] = useState<ScheduleDay["id"]>("day-1");
  const day = SCHEDULE_DAYS.find((item) => item.id === activeDay) ?? SCHEDULE_DAYS[0];
  const slots = SCHEDULE_SLOTS.filter((slot) => slot.day === activeDay);

  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 0.7", "end 0.6"] });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section className="px-6 pb-32 pt-40 md:px-10">
      <header className="flex flex-col gap-8">
        <p className="font-body text-xs uppercase tracking-[0.22em] text-jade">Two days · Tentative</p>
        <h1 className="font-display text-[clamp(4rem,13vw,12rem)] uppercase leading-[0.85]">
          <SplitWords text="The Schedule" immediate stagger={0.12} />
        </h1>
      </header>

      <div role="tablist" aria-label="Festival day" className="mt-12 flex flex-wrap gap-3 border-y border-foreground/15 py-5">
        {SCHEDULE_DAYS.map((item) => {
          const selected = item.id === activeDay;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setActiveDay(item.id)}
              data-cursor="action"
              className={cn(
                "relative rounded-full px-6 py-3 font-display text-sm uppercase tracking-[0.12em] transition-colors duration-500",
                selected ? "text-on-ember" : "text-foreground/70 hover:text-foreground",
              )}
            >
              {selected && (
                <motion.span
                  layoutId="schedule-day-pill"
                  className="absolute inset-0 rounded-full bg-jade"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
              <span className="relative">{item.label}</span>
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={day.id}
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 24 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 grid gap-4 md:grid-cols-[1fr_2fr]"
        >
          <div>
            <p className="font-body text-xs uppercase tracking-[0.18em] text-ember">{day.dateLabel}</p>
            <p className="mt-4 max-w-sm text-lg text-foreground/70">{day.subtitle}</p>
          </div>
        </motion.div>
      </AnimatePresence>

      <ol ref={listRef} className="relative mt-16 flex flex-col">
        <div aria-hidden className="absolute left-[7.25rem] top-0 h-full w-px bg-foreground/15 md:left-[8.5rem]">
          <motion.div style={{ scaleY: lineScale, transformOrigin: "50% 0%" }} className="h-full w-full bg-ember" />
        </div>

        <AnimatePresence mode="popLayout">
          {slots.map((slot) => (
            <motion.li
              key={slot.id}
              layout
              initial={{ opacity: 0, x: -32 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-[6rem_1fr] gap-6 py-10 md:grid-cols-[8rem_1fr] md:gap-10"
            >
              <div className="flex items-start gap-4 pt-1">
                <span className="font-body text-sm tabular-nums text-jade md:text-right md:w-full">{slot.time}</span>
              </div>
              <article
                className={cn(
                  "relative flex flex-col gap-3 rounded-md border p-6 md:p-8",
                  slot.isTBA ? "border-dashed border-foreground/30" : "border-foreground/12 bg-surface/50",
                  slot.isFeatured && "border-ember/60 bg-surface",
                )}
              >
                <div className="flex flex-wrap items-center gap-3">
                  <span className="rounded-full border border-foreground/25 px-3 py-1 font-body text-[11px] uppercase tracking-[0.16em] text-foreground/70">
                    {slot.category}
                  </span>
                  {slot.isFeatured && (
                    <span className="rounded-full bg-ember px-3 py-1 font-body text-[11px] uppercase tracking-[0.16em] text-on-ember">
                      Highlight
                    </span>
                  )}
                </div>
                <h2 className="font-display text-2xl uppercase leading-tight md:text-3xl">{slot.title}</h2>
                {slot.subtitle && <p className="text-jade">{slot.subtitle}</p>}
                <p className="text-foreground/65">{slot.description}</p>
                <p className="mt-2 font-body text-xs uppercase tracking-[0.14em] text-foreground/45">{slot.venue}</p>
              </article>
            </motion.li>
          ))}
        </AnimatePresence>
      </ol>
    </section>
  );
}
