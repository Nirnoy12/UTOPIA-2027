"use client";

import { useEffect, useState } from "react";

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

export function CountdownTimer({ targetISO }: { targetISO: string }) {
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
      className="grid grid-cols-4 gap-2 sm:gap-3"
    >
      {units.map((unit) => (
        <div
          key={unit.label}
          className="flex flex-col items-center justify-center rounded-md border border-border bg-surface/85 px-3 py-2.5 backdrop-blur-md sm:px-4 sm:py-3"
        >
          <span className="font-mono text-xl font-bold tabular-nums text-ink sm:text-2xl">
            {unit.value}
          </span>
          <span className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-subtle">
            {unit.label}
          </span>
        </div>
      ))}
    </div>
  );
}
