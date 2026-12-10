"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const CHAPTERS = [
  { id: "ch-01", num: "01", label: "Threshold" },
  { id: "ch-02", num: "02", label: "Sound Loom" },
  { id: "ch-03", num: "03", label: "Stage Optics" },
  { id: "ch-04", num: "04", label: "Disciplines" },
  { id: "ch-05", num: "05", label: "Patronage" },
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
      aria-label="Home Exhibition Chapters"
      onPointerEnter={() => setExpanded(true)}
      onPointerLeave={() => setExpanded(false)}
      className="fixed left-4 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-1.5 rounded-2xl border border-[#fcf6ea]/15 bg-[#080b14]/80 p-2 text-[#fcf6ea] shadow-[0_14px_34px_rgba(0,0,0,0.45)] backdrop-blur-xl 2xl:flex"
    >
      {CHAPTERS.map((ch) => {
        const active = activeId === ch.id;
        return (
          <button
            key={ch.id}
            type="button"
            onClick={() => jumpTo(ch.id)}
            className={cn(
              "flex items-center gap-2 rounded-xl px-2 py-1.5 text-left font-mono text-[10px] uppercase tracking-wider transition-all",
              active
                ? "bg-highlight text-[#07090f] font-bold"
                : "text-[#fcf6ea]/65 hover:text-[#fcf6ea]"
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
