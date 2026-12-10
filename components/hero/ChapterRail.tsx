"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const CHAPTERS = [
  { id: "ch-01", num: "01", label: "Invitation" },
  { id: "ch-02", num: "02", label: "Courtyard" },
  { id: "ch-03", num: "03", label: "Rhythm" },
  { id: "ch-04", num: "04", label: "Stages" },
  { id: "ch-05", num: "05", label: "Archive" },
  { id: "ch-06", num: "06", label: "Patronage" },
] as const;

export function ChapterRail() {
  const [activeId, setActiveId] = useState<string>("ch-01");
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const sections = CHAPTERS.map((c) => document.getElementById(c.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: 0.01 }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const jumpTo = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <nav
      aria-label="Home Festival Chapters"
      onPointerEnter={() => setExpanded(true)}
      onPointerLeave={() => setExpanded(false)}
      className="fixed left-4 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-1 rounded-lg border border-ink/25 bg-surface-elevated/92 p-2 shadow-elev-2 backdrop-blur-sm 2xl:flex"
    >
      {CHAPTERS.map((ch) => {
        const active = activeId === ch.id;
        return (
          <button
            key={ch.id}
            type="button"
            onClick={() => jumpTo(ch.id)}
            className={cn(
              "flex items-center gap-2 rounded-sm px-1.5 py-1 text-left font-mono text-[10px] uppercase tracking-wider transition-colors",
              active ? "bg-accent text-accent-ink font-bold" : "text-ink-muted hover:text-ink"
            )}
          >
            <span className="w-4">{ch.num}</span>
            {expanded && <span className="pr-1">{ch.label}</span>}
          </button>
        );
      })}
    </nav>
  );
}
