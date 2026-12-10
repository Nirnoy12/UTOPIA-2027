"use client";

import { useEffect, useState } from "react";
import { SITE_CONFIG } from "@/data/site";

interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const UNITS: Array<{ key: keyof CountdownParts; label: string }> = [
  { key: "days", label: "Days" },
  { key: "hours", label: "Hrs" },
  { key: "minutes", label: "Min" },
  { key: "seconds", label: "Sec" },
];

function getParts(targetMs: number, nowMs: number): CountdownParts {
  const diff = Math.max(0, targetMs - nowMs);
  return {
    days: Math.floor(diff / 86_400_000),
    hours: Math.floor(diff / 3_600_000) % 24,
    minutes: Math.floor(diff / 60_000) % 60,
    seconds: Math.floor(diff / 1000) % 60,
  };
}

export function Countdown({ className }: { className?: string }) {
  const [parts, setParts] = useState<CountdownParts | null>(null);

  useEffect(() => {
    const targetMs = Date.parse(SITE_CONFIG.tentativeDateISO);
    const tick = () => setParts(getParts(targetMs, Date.now()));
    tick();
    const intervalId = window.setInterval(tick, 1000);
    return () => window.clearInterval(intervalId);
  }, []);

  return (
    <div role="group" aria-label="Countdown to the tentative festival start" className={className}>
      <dl className="grid grid-cols-4 gap-2">
        {UNITS.map(({ key, label }) => (
          <div key={key} className="rounded-md border border-foreground/15 bg-surface/70 px-3 py-3 text-center backdrop-blur">
            <dd className="font-display text-2xl tabular-nums md:text-3xl">
              {parts ? String(parts[key]).padStart(2, "0") : "--"}
            </dd>
            <dt className="mt-1 font-body text-[11px] uppercase tracking-[0.18em] text-foreground/60">{label}</dt>
          </div>
        ))}
      </dl>
    </div>
  );
}
