"use client";

import gsap from "gsap";

export interface BeatSnapshot {
  /** Current 1-indexed matra (1..16) */
  beat: number;
  /** 1-indexed quarter vibhag (1..4) */
  vibhag: number;
  /** Continuous progress within current 16-beat cycle [0, 1) */
  cycleProgress: number;
  /** Continuous progress within current single beat [0, 1) */
  beatProgress: number;
  /** True on Beat 1 ("Sam") */
  isSam: boolean;
  /** True on beats 1, 5, 9, 13 */
  isAccent: boolean;
  bpm: number;
  paused: boolean;
  degraded: boolean;
}

type BeatListener = (snapshot: BeatSnapshot) => void;

interface ScheduledBeatTask {
  divisor: number;
  fn: (snapshot: BeatSnapshot) => void;
}

/**
 * Global Taal BeatClock running on a single GSAP ticker callback.
 * Degrades cleanly when:
 * - prefers-reduced-motion is active (locks static beat 1, zero motion loops)
 * - document tab is hidden (pauses cleanly, clamps delta to prevent burst catch-up)
 * - low-end / Save-Data devices (skips heavy continuous visual ticks)
 * - sound is off (100% visual beat continuity with zero audio allocations)
 */
class TaalBeatClock {
  private bpm = 108;
  private beatsPerCycle = 16;
  private accentBeats = new Set([1, 5, 9, 13]);
  private paused = false;
  private reducedMotion = false;
  private lowEnd = false;
  private documentHidden = false;
  private timeScale = 1;
  private elapsedSeconds = 0;
  private lastEmitBeat = 0;
  private listeners = new Set<BeatListener>();
  private oneShotQueue: ScheduledBeatTask[] = [];
  private tickerAttached = false;
  private visibilityBound = false;

  private onTick = (_time: number, deltaMs: number) => {
    if (this.paused || this.reducedMotion || this.documentHidden) return;

    // Clamp max frame delta to 80ms so tab switches or CPU stalls never catch-up burst
    const clampedDtSec = Math.min(Math.max(deltaMs, 0), 80) / 1000;
    this.elapsedSeconds += clampedDtSec * this.timeScale;

    const snapshot = this.getSnapshot();
    if (snapshot.beat !== this.lastEmitBeat) {
      this.lastEmitBeat = snapshot.beat;
      this.flushOneShots(snapshot);
    }

    // On low-end devices, emit listeners only on discrete beat boundaries to avoid excess renders
    if (this.lowEnd && !snapshot.isSam && snapshot.beatProgress > 0.08) {
      return;
    }

    this.listeners.forEach((cb) => cb(snapshot));
  };

  private handleVisibility = () => {
    this.documentHidden = typeof document !== "undefined" && document.hidden;
  };

  private ensureAttached() {
    if (typeof window === "undefined") return;
    if (!this.visibilityBound) {
      this.documentHidden = document.hidden;
      document.addEventListener("visibilitychange", this.handleVisibility, { passive: true });
      this.visibilityBound = true;
    }
    if (!this.tickerAttached) {
      gsap.ticker.add(this.onTick);
      this.tickerAttached = true;
    }
  }

  private maybeDetach() {
    if (this.listeners.size > 0 || this.oneShotQueue.length > 0) return;
    if (this.tickerAttached) {
      gsap.ticker.remove(this.onTick);
      this.tickerAttached = false;
    }
    if (this.visibilityBound && typeof document !== "undefined") {
      document.removeEventListener("visibilitychange", this.handleVisibility);
      this.visibilityBound = false;
    }
  }

  private flushOneShots(snapshot: BeatSnapshot) {
    if (this.oneShotQueue.length === 0) return;
    const remaining: ScheduledBeatTask[] = [];
    for (const task of this.oneShotQueue) {
      if ((snapshot.beat - 1) % Math.max(1, task.divisor) === 0) {
        try {
          task.fn(snapshot);
        } catch {
          // Never allow user animation callbacks to break the global clock
        }
      } else {
        remaining.push(task);
      }
    }
    this.oneShotQueue = remaining;
  }

  configure(opts: {
    bpm?: number;
    beatsPerCycle?: number;
    accentBeats?: readonly number[];
    reducedMotion?: boolean;
    lowEnd?: boolean;
  }) {
    if (typeof opts.bpm === "number" && opts.bpm > 20) this.bpm = opts.bpm;
    if (typeof opts.beatsPerCycle === "number" && opts.beatsPerCycle >= 4) {
      this.beatsPerCycle = opts.beatsPerCycle;
    }
    if (opts.accentBeats) {
      this.accentBeats = new Set(opts.accentBeats);
    }
    if (typeof opts.reducedMotion === "boolean") {
      this.reducedMotion = opts.reducedMotion;
    }
    if (typeof opts.lowEnd === "boolean") {
      this.lowEnd = opts.lowEnd;
    }
    if (this.reducedMotion) {
      this.emitStaticSnapshot();
    }
  }

  setPaused(nextPaused: boolean) {
    this.paused = nextPaused;
    this.emitStaticSnapshot();
  }

  setTimeScale(nextScale: number) {
    this.timeScale = Math.min(2, Math.max(0.1, nextScale));
    gsap.globalTimeline.timeScale(this.timeScale);
  }

  getTimeScale() {
    return this.timeScale;
  }

  getSnapshot(): BeatSnapshot {
    if (this.reducedMotion) {
      return {
        beat: 1,
        vibhag: 1,
        cycleProgress: 0,
        beatProgress: 0,
        isSam: true,
        isAccent: true,
        bpm: this.bpm,
        paused: true,
        degraded: true,
      };
    }

    const secondsPerBeat = 60 / this.bpm;
    const totalBeats = this.elapsedSeconds / secondsPerBeat;
    const cycleFloat = totalBeats % this.beatsPerCycle;
    const beatIndexZero = Math.floor(cycleFloat);
    const beat = beatIndexZero + 1;
    const vibhag = Math.floor(beatIndexZero / 4) + 1;

    return {
      beat,
      vibhag,
      cycleProgress: cycleFloat / this.beatsPerCycle,
      beatProgress: totalBeats - Math.floor(totalBeats),
      isSam: beat === 1,
      isAccent: this.accentBeats.has(beat),
      bpm: this.bpm,
      paused: this.paused || this.documentHidden,
      degraded: this.reducedMotion || this.lowEnd,
    };
  }

  private emitStaticSnapshot() {
    const snap = this.getSnapshot();
    this.listeners.forEach((cb) => cb(snap));
  }

  subscribe(listener: BeatListener): () => void {
    this.ensureAttached();
    this.listeners.add(listener);
    listener(this.getSnapshot());
    return () => {
      this.listeners.delete(listener);
      this.maybeDetach();
    };
  }

  /** Schedule callback on next matching beat division (never blocks if clock degraded) */
  scheduleOnNextBeat(fn: (snapshot: BeatSnapshot) => void, divisor = 4): () => void {
    if (this.reducedMotion || this.paused) {
      fn(this.getSnapshot());
      return () => {};
    }
    const task: ScheduledBeatTask = { divisor, fn };
    this.ensureAttached();
    this.oneShotQueue.push(task);
    return () => {
      this.oneShotQueue = this.oneShotQueue.filter((item) => item !== task);
      this.maybeDetach();
    };
  }
}

export const beatClock = new TaalBeatClock();
