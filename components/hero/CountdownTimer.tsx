"use client";

import { useEffect, useState } from "react";
import { useBeatClock } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function computeTimeLeft(targetMs: number): TimeLeft {
  const diff = Math.max(0, targetMs - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export function CountdownTimer({
  targetISO,
  surface = "paper",
}: {
  targetISO: string;
  surface?: "paper" | "nocturne";
}) {
  const beatSnapshot = useBeatClock("accent");
  const targetMs = new Date(targetISO).getTime();
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {
    setTimeLeft(computeTimeLeft(targetMs));
    const timer = window.setInterval(() => {
      setTimeLeft(computeTimeLeft(targetMs));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [targetMs]);

  const units = [
    { label: "Days", value: timeLeft ? String(timeLeft.days).padStart(2, "0") : "--" },
    { label: "Hrs", value: timeLeft ? String(timeLeft.hours).padStart(2, "0") : "--" },
    { label: "Min", value: timeLeft ? String(timeLeft.minutes).padStart(2, "0") : "--" },
    { label: "Sec", value: timeLeft ? String(timeLeft.seconds).padStart(2, "0") : "--" },
  ];

  return (
    <div
      aria-label="Countdown to UTOPIA 2027 tentative date"
      className="grid grid-cols-4 gap-2"
    >
      {units.map((unit, idx) => {
        const beatPulse = idx === 3 && beatSnapshot.isAccent && !beatSnapshot.degraded;
        return (
          <div
            key={unit.label}
            className={cn(
              "flex flex-col items-center justify-center rounded-xl border px-2 py-2.5 transition-colors duration-fast sm:px-3",
              surface === "nocturne"
                ? cn(
                    "bg-[#0d111d]/75 backdrop-blur-md",
                    beatPulse ? "border-highlight" : "border-[#fcf6ea]/15"
                  )
                : cn(
                    "bg-surface-elevated shadow-elev-1",
                    beatPulse ? "border-accent" : "border-border-strong"
                  )
            )}
          >
            <span
              className={cn(
                "font-display text-2xl font-bold leading-none tracking-tight tabular-nums-strict sm:text-3xl",
                surface === "nocturne"
                  ? idx === 0
                    ? "text-highlight"
                    : "text-[#fcf6ea]"
                  : idx === 0
                    ? "text-accent"
                    : "text-ink"
              )}
            >
              {unit.value}
            </span>
            <span
              className={cn(
                "mt-1 text-[10px] font-semibold uppercase tracking-[0.14em]",
                surface === "nocturne" ? "text-[#fcf6ea]/65" : "text-ink-muted"
              )}
            >
              {unit.label}
            </span>
          </div>
        );
      })}
    </div>
  );
}
