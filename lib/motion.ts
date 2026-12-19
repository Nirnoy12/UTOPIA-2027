"use client";

import { useEffect, useState } from "react";
import gsap from "gsap";
import SplitType from "split-type";
import type { ThemeSkin } from "@/lib/theme";

// ============================================================================
// 1. NAMED EASINGS & MOTION TOKENS
// ============================================================================

export const NAMED_EASINGS = {
  press: {
    bezier: [0.16, 1, 0.3, 1] as const,
    css: "cubic-bezier(0.16, 1, 0.3, 1)",
    gsap: "power4.out",
    description: "Heavy woodblock press-plate deceleration",
  },
  settle: {
    bezier: [0.22, 1, 0.36, 1] as const,
    css: "cubic-bezier(0.22, 1, 0.36, 1)",
    gsap: "power3.out",
    description: "Calm editorial rest for labels and tiles",
  },
  whip: {
    bezier: [0.85, 0, 0.15, 1] as const,
    css: "cubic-bezier(0.85, 0, 0.15, 1)",
    gsap: "expo.inOut",
    description: "High-velocity asymmetric sweep for cuts & wipes",
  },
  inkSpread: {
    bezier: [0.19, 1, 0.22, 1] as const,
    css: "cubic-bezier(0.19, 1, 0.22, 1)",
    gsap: "expo.out",
    description: "Expanding radial iris & ink-mask bloom",
  },
  drift: {
    bezier: [0.37, 0, 0.63, 1] as const,
    css: "cubic-bezier(0.37, 0, 0.63, 1)",
    gsap: "sine.inOut",
    description: "Ambient stage breathing and calm drifts",
  },
  elasticStep: {
    bezier: [0.34, 1.45, 0.64, 1] as const,
    css: "cubic-bezier(0.34, 1.45, 0.64, 1)",
    gsap: "back.out(1.45)",
    description: "Damped overshoot for clock hands and tier pedestals",
  },
} as const;

export type NamedEasingKey = keyof typeof NAMED_EASINGS;

export const MOTION_TOKENS = {
  durations: {
    instant: 0.14,
    fast: 0.28,
    base: 0.55,
    slow: 0.88,
    cinematic: 1.25,
    preloaderDesktop: 1.55,
    preloaderMobile: 0.9,
  },
  easings: {
    enter: NAMED_EASINGS.press.bezier,
    exit: [0.4, 0, 1, 1] as const,
    emphasized: NAMED_EASINGS.whip.bezier,
    gsapEnter: NAMED_EASINGS.press.gsap,
    gsapExit: "power2.in",
    gsapEmphasized: NAMED_EASINGS.whip.gsap,
  },
  springs: {
    spring: { type: "spring" as const, stiffness: 340, damping: 28, mass: 0.85 },
    drawer: { type: "spring" as const, stiffness: 300, damping: 32 },
  },
  staggers: {
    splitLine: 0.065,
    card: 0.055,
    navItem: 0.045,
    spatialStep: 0.045,
  },
  distances: {
    revealDesktopY: 32,
    revealMobileY: 16,
    magneticPull: 0.24,
    parallaxHero: 18,
  },
  breakpoints: {
    desktopQuery: "(min-width: 1024px) and (pointer: fine)",
    mobileQuery: "(max-width: 1023px), (pointer: coarse)",
    reducedMotionQuery: "(prefers-reduced-motion: reduce)",
  },
} as const;

// ============================================================================
// 2. DEVICE CAPABILITIES
// ============================================================================

export type CapabilityTier = "high" | "mid" | "mobile" | "reduced";
export type ExperienceTier = "desktop" | "mobile" | "reduced";

export interface DeviceMotionCapabilities {
  capabilityTier: CapabilityTier;
  tier: ExperienceTier;
  isDesktopPointer: boolean;
  isTouch: boolean;
  prefersReducedMotion: boolean;
  isLowEnd: boolean;
  enableWebGL: boolean;
  enableCursor: boolean;
  enableLenis: boolean;
  hydrated: boolean;
}

let cachedWebGLSupport: boolean | null = null;

/**
 * Probes whether the browser can create a working WebGL context without
 * throwing when hardware acceleration or GPU sandboxing disables WebGL.
 */
export function canCreateWebGLContext(): boolean {
  if (typeof window === "undefined") return false;
  if (cachedWebGLSupport !== null) return cachedWebGLSupport;

  try {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl2") ||
      canvas.getContext("webgl") ||
      canvas.getContext("experimental-webgl");

    if (!gl || typeof (gl as WebGLRenderingContext).getParameter !== "function") {
      cachedWebGLSupport = false;
      return false;
    }

    try {
      (gl as WebGLRenderingContext).getExtension("WEBGL_lose_context")?.loseContext();
    } catch {
      // ignore probe cleanup errors
    }

    cachedWebGLSupport = true;
    return true;
  } catch {
    cachedWebGLSupport = false;
    return false;
  }
}

export function markWebGLUnavailable(): void {
  cachedWebGLSupport = false;
}

const DEFAULT_CAPABILITIES: DeviceMotionCapabilities = {
  capabilityTier: "mobile",
  tier: "mobile",
  isDesktopPointer: false,
  isTouch: true,
  prefersReducedMotion: false,
  isLowEnd: false,
  enableWebGL: false,
  enableCursor: false,
  enableLenis: false,
  hydrated: false,
};

export function useDeviceCapabilities(): DeviceMotionCapabilities {
  const [caps, setCaps] = useState<DeviceMotionCapabilities>(DEFAULT_CAPABILITIES);

  useEffect(() => {
    const reducedMql = window.matchMedia(MOTION_TOKENS.breakpoints.reducedMotionQuery);
    const desktopMql = window.matchMedia(MOTION_TOKENS.breakpoints.desktopQuery);

    const evaluate = () => {
      const prefersReducedMotion = reducedMql.matches;
      const isDesktopPointer = desktopMql.matches;
      const isTouch = !isDesktopPointer;

      const nav = navigator as Navigator & {
        connection?: { saveData?: boolean };
        hardwareConcurrency?: number;
        deviceMemory?: number;
      };

      const saveData = Boolean(nav.connection?.saveData);
      const cores = nav.hardwareConcurrency ?? 4;
      const memory = nav.deviceMemory ?? 8;
      const isLowEnd = saveData || cores <= 2 || memory <= 2;

      let capabilityTier: CapabilityTier = isDesktopPointer ? "high" : "mobile";
      if (prefersReducedMotion || isLowEnd) {
        capabilityTier = "reduced";
      } else if (isDesktopPointer && cores <= 4) {
        capabilityTier = "mid";
      }

      const tier: ExperienceTier =
        capabilityTier === "reduced"
          ? "reduced"
          : capabilityTier === "high" || capabilityTier === "mid"
            ? "desktop"
            : "mobile";

      const hasWebGL = capabilityTier === "high" && canCreateWebGLContext();

      setCaps({
        capabilityTier,
        tier,
        isDesktopPointer,
        isTouch,
        prefersReducedMotion,
        isLowEnd,
        enableWebGL: hasWebGL,
        enableCursor: isDesktopPointer && capabilityTier !== "reduced",
        enableLenis: (capabilityTier === "high" || capabilityTier === "mid") && !prefersReducedMotion,
        hydrated: true,
      });
    };

    evaluate();
    reducedMql.addEventListener("change", evaluate);
    desktopMql.addEventListener("change", evaluate);
    return () => {
      reducedMql.removeEventListener("change", evaluate);
      desktopMql.removeEventListener("change", evaluate);
    };
  }, []);

  return caps;
}

export const useDeviceTier = useDeviceCapabilities;

// ============================================================================
// 3. BEAT CLOCK + HOOK
// ============================================================================

export interface BeatSnapshot {
  beat: number;
  vibhag: number;
  cycleProgress: number;
  beatProgress: number;
  isSam: boolean;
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
    const clampedDtSec = Math.min(Math.max(deltaMs, 0), 80) / 1000;
    this.elapsedSeconds += clampedDtSec * this.timeScale;

    const snapshot = this.getSnapshot();
    if (snapshot.beat !== this.lastEmitBeat) {
      this.lastEmitBeat = snapshot.beat;
      this.flushOneShots(snapshot);
    }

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
          // Safe guard against listener throws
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
    if (opts.accentBeats) this.accentBeats = new Set(opts.accentBeats);
    if (typeof opts.reducedMotion === "boolean") this.reducedMotion = opts.reducedMotion;
    if (typeof opts.lowEnd === "boolean") this.lowEnd = opts.lowEnd;
    if (this.reducedMotion) this.emitStaticSnapshot();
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

// ============================================================================
// 4. SILENT AUDIO STUB
// ============================================================================

class UtopiaAudioEngine {
  private enabled = false;
  async enable(): Promise<boolean> {
    this.enabled = true;
    return true;
  }
  disable() {
    this.enabled = false;
  }
  isEnabled() {
    return this.enabled;
  }
  triggerBeatTick(isSam: boolean, isAccent: boolean) {
    void isSam;
    void isAccent;
  }
  triggerString(freqHz: number, profile?: string) {
    void freqHz;
    void profile;
  }
  triggerPad(padIndex: number, preset?: string) {
    void padIndex;
    void preset;
  }
}

export const audioEngine = new UtopiaAudioEngine();

// ============================================================================
// 5. GSAP & SPLIT-TYPE MOTION PRIMITIVES
// ============================================================================

export type ClipShapeType = "rect" | "circle" | "polygon" | "organic-ink";

export function maskLineReveal(
  targets: gsap.TweenTarget,
  opts?: { duration?: number; stagger?: number; ease?: string; delay?: number }
) {
  return gsap.from(targets, {
    yPercent: 105,
    duration: opts?.duration ?? 0.72,
    stagger: opts?.stagger ?? 0.065,
    delay: opts?.delay ?? 0,
    ease: opts?.ease ?? NAMED_EASINGS.press.gsap,
    clearProps: "transform",
  });
}

export function splitReveal(
  el: HTMLElement,
  opts?: { duration?: number; stagger?: number; ease?: string; types?: "lines,words" | "lines" }
) {
  const split = new SplitType(el, { types: opts?.types ?? "lines,words" });
  split.lines?.forEach((line) => {
    line.style.overflow = "hidden";
    line.style.paddingBottom = "0.08em";
    line.style.paddingRight = "0.06em";
  });

  const nodes = split.words && split.words.length > 0 ? split.words : split.lines ?? [];
  const tween =
    nodes.length > 0
      ? gsap.from(nodes, {
          yPercent: 108,
          duration: opts?.duration ?? 0.78,
          stagger: opts?.stagger ?? 0.065,
          ease: opts?.ease ?? NAMED_EASINGS.press.gsap,
          clearProps: "transform",
        })
      : null;

  return {
    tween,
    revert: () => split.revert(),
  };
}

export function clipPathReveal(
  target: gsap.TweenTarget,
  shape: ClipShapeType = "rect",
  opts?: { duration?: number; ease?: string; origin?: string }
) {
  const fromClip: Record<ClipShapeType, string> = {
    rect: "inset(100% 0% 0% 0%)",
    circle: `circle(0% at ${opts?.origin ?? "50% 50%"})`,
    polygon: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",
    "organic-ink": "polygon(18% 48%, 52% 45%, 80% 50%, 62% 58%, 35% 56%)",
  };
  const toClip: Record<ClipShapeType, string> = {
    rect: "inset(0% 0% 0% 0%)",
    circle: `circle(140% at ${opts?.origin ?? "50% 50%"})`,
    polygon: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
    "organic-ink": "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
  };

  return gsap.fromTo(
    target,
    { clipPath: fromClip[shape] },
    {
      clipPath: toClip[shape],
      duration: opts?.duration ?? 0.7,
      ease: opts?.ease ?? NAMED_EASINGS.inkSpread.gsap,
      clearProps: "clipPath",
    }
  );
}

export function depthParallax(
  container: HTMLElement,
  layers: Array<{ el: HTMLElement | null; depth: number }>,
  strength = 18
) {
  const setters = layers
    .filter((l): l is { el: HTMLElement; depth: number } => Boolean(l.el))
    .map((layer) => ({
      depth: layer.depth,
      xTo: gsap.quickTo(layer.el, "x", { duration: 0.72, ease: "power3.out" }),
      yTo: gsap.quickTo(layer.el, "y", { duration: 0.72, ease: "power3.out" }),
      el: layer.el,
    }));

  const onMove = (e: PointerEvent) => {
    const rect = container.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5;
    const ny = (e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5;
    for (const s of setters) {
      s.xTo(nx * strength * s.depth);
      s.yTo(ny * strength * s.depth);
    }
  };

  const onLeave = () => {
    for (const s of setters) {
      s.xTo(0);
      s.yTo(0);
    }
  };

  container.addEventListener("pointermove", onMove, { passive: true });
  container.addEventListener("pointerleave", onLeave);

  return () => {
    container.removeEventListener("pointermove", onMove);
    container.removeEventListener("pointerleave", onLeave);
    setters.forEach((s) => gsap.set(s.el, { clearProps: "x,y" }));
  };
}

export function sceneTransition(skin: ThemeSkin, direction: "forward" | "back") {
  void skin;
  void direction;
  return {
    initial: { clipPath: "circle(0% at 50% 50%)" },
    enter: { clipPath: "circle(140% at 50% 50%)" },
    leave: { clipPath: "circle(0% at 50% 50%)" },
  };
}

export function velocityType(el: HTMLElement, velocity: number, maxSkew = 3.5) {
  const clamped = Math.max(-maxSkew, Math.min(maxSkew, velocity * 0.0022));
  gsap.to(el, {
    skewX: clamped,
    duration: 0.35,
    ease: NAMED_EASINGS.settle.gsap,
    overwrite: "auto",
  });
}

export function magneticHover(el: HTMLElement, strength = 0.24) {
  const xTo = gsap.quickTo(el, "x", { duration: 0.4, ease: "power3.out" });
  const yTo = gsap.quickTo(el, "y", { duration: 0.4, ease: "power3.out" });

  const onMove = (e: PointerEvent) => {
    const r = el.getBoundingClientRect();
    xTo((e.clientX - (r.left + r.width / 2)) * strength);
    yTo((e.clientY - (r.top + r.height / 2)) * strength);
  };
  const onLeave = () => {
    xTo(0);
    yTo(0);
  };

  el.addEventListener("pointermove", onMove, { passive: true });
  el.addEventListener("pointerleave", onLeave);
  return () => {
    el.removeEventListener("pointermove", onMove);
    el.removeEventListener("pointerleave", onLeave);
  };
}

export function strokeDraw(
  paths: SVGGeometryElement[] | NodeListOf<SVGGeometryElement>,
  opts?: { duration?: number; stagger?: number; ease?: string }
) {
  paths.forEach((path) => {
    const len = path.getTotalLength?.() ?? 420;
    gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
  });
  return gsap.to(paths, {
    strokeDashoffset: 0,
    duration: opts?.duration ?? 0.9,
    stagger: opts?.stagger ?? 0.025,
    ease: opts?.ease ?? NAMED_EASINGS.press.gsap,
  });
}

export function inkSpread(target: gsap.TweenTarget, origin = "50% 50%", duration = 0.65) {
  return clipPathReveal(target, "circle", { origin, duration, ease: NAMED_EASINGS.inkSpread.gsap });
}

export function stampLand(target: gsap.TweenTarget, delay = 0) {
  const tl = gsap.timeline({ delay });
  tl.fromTo(
    target,
    { scale: 1.07, y: -4 },
    { scale: 0.985, y: 1, duration: 0.18, ease: NAMED_EASINGS.press.gsap }
  )
    .to(target, { x: 1.5, duration: 0.04, ease: "power1.inOut" })
    .to(target, { scale: 1, x: 0, y: 0, duration: 0.13, ease: NAMED_EASINGS.settle.gsap, clearProps: "transform" });
  return tl;
}

export function counterOnBeat(
  el: HTMLElement,
  targetValue: number,
  opts?: { steps?: number; formatter?: (v: number) => string; onComplete?: () => void }
): () => void {
  const totalSteps = Math.max(4, opts?.steps ?? 8);
  let step = 0;
  const format = opts?.formatter ?? ((v: number) => v.toLocaleString("en-IN"));

  const unsub = beatClock.subscribe((snap) => {
    if (snap.degraded) {
      el.textContent = format(targetValue);
      unsub();
      opts?.onComplete?.();
      return;
    }
    if (!snap.isAccent && !snap.isSam) return;
    step = Math.min(totalSteps, step + 1);
    const val = Math.round((targetValue * step) / totalSteps);
    el.textContent = format(val);
    if (step >= totalSteps) {
      unsub();
      opts?.onComplete?.();
    }
  });

  return unsub;
}

export function tickerWithVelocity(trackEl: HTMLElement, baseDurationSec = 26) {
  const tween = gsap.to(trackEl, {
    xPercent: -50,
    duration: baseDurationSec,
    ease: "none",
    repeat: -1,
  });

  const bumpVelocity = (scrollVelocity: number) => {
    const boost = 1 + Math.min(2.2, Math.abs(scrollVelocity) * 0.0012);
    tween.timeScale(boost);
    velocityType(trackEl, scrollVelocity, 3);
  };

  return {
    tween,
    bumpVelocity,
    kill: () => tween.kill(),
  };
}
