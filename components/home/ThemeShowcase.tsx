"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { THEME_CANDIDATES, THEME_STATUS } from "@/data/themes";
import { cn } from "@/lib/utils";

const PANEL_TONES = ["bg-surface", "bg-background", "bg-ember text-on-ember", "bg-surface", "bg-jade text-on-ember"];
const TRACK_SHIFT = `-${((THEME_CANDIDATES.length - 1) / THEME_CANDIDATES.length) * 100}%`;

export function ThemeShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const trackX = useTransform(scrollYProgress, [0, 1], ["0%", TRACK_SHIFT]);

  return (
    <section ref={sectionRef} className="relative h-[380svh]" aria-label="2027 theme shortlist">
      <div className="sticky top-0 flex h-[100svh] flex-col overflow-hidden">
        <div className="flex items-end justify-between gap-6 px-6 pb-8 pt-32 md:px-10">
          <div>
            <p className="font-body text-xs uppercase tracking-[0.22em] text-jade">02 — 2027 Theme Shortlist</p>
            <h2 className="mt-4 font-display text-[clamp(2rem,4vw,3.5rem)] uppercase leading-none">Pick a direction</h2>
          </div>
          <p className="hidden max-w-xs text-right text-sm text-foreground/60 md:block">{THEME_STATUS}</p>
        </div>

        <motion.div style={{ x: trackX }} className="flex min-h-0 flex-1 will-change-transform">
          {THEME_CANDIDATES.map((theme, index) => (
            <article
              key={theme.id}
              className={cn(
                "flex w-[86vw] shrink-0 flex-col justify-between gap-10 border-l border-foreground/10 p-8 md:w-[62vw] md:p-14",
                PANEL_TONES[index % PANEL_TONES.length],
              )}
            >
              <div className="flex items-start justify-between">
                <span className="font-display text-7xl leading-none md:text-9xl">0{index + 1}</span>
                <span className="rounded-full border border-current px-4 py-2 font-body text-xs uppercase tracking-[0.16em]">
                  Shortlisted
                </span>
              </div>
              <div className="flex flex-col gap-6">
                <h3 className="font-display text-[clamp(2.4rem,6.5vw,6.5rem)] uppercase leading-[0.9]">{theme.name}</h3>
                <p className="max-w-md text-lg leading-relaxed opacity-80">{theme.line}</p>
                <ul className="flex flex-wrap gap-2">
                  {theme.keywords.map((keyword) => (
                    <li key={keyword} className="rounded-full border border-current/30 px-3 py-1 font-body text-xs uppercase tracking-[0.14em]">
                      {keyword}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </motion.div>

        <div className="px-6 pb-8 pt-6 md:px-10">
          <div className="h-px w-full bg-foreground/15">
            <motion.div style={{ scaleX: scrollYProgress, transformOrigin: "0% 50%" }} className="h-px w-full bg-jade" />
          </div>
        </div>
      </div>
    </section>
  );
}
