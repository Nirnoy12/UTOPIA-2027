"use client";

import { useEffect, useState } from "react";
import { beatClock, BeatSnapshot } from "@/lib/motion/beatClock";

/**
 * Lightweight subscriber hook for components that need rhythmic UI updates.
 * Only triggers React re-renders when the discrete integer beat changes (or only on Sam/Accent)
 * so parent trees never re-render at 60fps.
 */
export function useBeatClock(mode: "beat" | "accent" | "continuous" = "accent"): BeatSnapshot {
  const [snapshot, setSnapshot] = useState<BeatSnapshot>(() => beatClock.getSnapshot());

  useEffect(() => {
    let prevBeat = -1;
    let prevPaused = snapshot.paused;
    return beatClock.subscribe((next) => {
      if (mode === "continuous") {
        setSnapshot(next);
        return;
      }
      if (mode === "beat") {
        if (next.beat !== prevBeat || next.paused !== prevPaused) {
          prevBeat = next.beat;
          prevPaused = next.paused;
          setSnapshot(next);
        }
        return;
      }
      // "accent": update only on quarter beats (1, 5, 9, 13) or exit of beat 1
      if (
        (next.isAccent && next.beat !== prevBeat) ||
        (prevBeat === 1 && next.beat === 2) ||
        next.paused !== prevPaused
      ) {
        prevBeat = next.beat;
        prevPaused = next.paused;
        setSnapshot(next);
      }
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode]);

  return snapshot;
}
