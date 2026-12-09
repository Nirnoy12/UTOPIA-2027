"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import gsap from "gsap";
import { Activity, Pause, Play, SlidersHorizontal, X } from "lucide-react";
import { MotionLayersState, useMotionSystem } from "@/components/motion/MotionProvider";
import { useSkin } from "@/components/skins/SkinProvider";
import { ENV } from "@/lib/env";
import { beatClock, NAMED_EASINGS, useBeatClock } from "@/lib/motion";

const LAYER_LABELS: Array<{ key: keyof MotionLayersState; label: string }> = [
  { key: "grain", label: "Paper Grain" },
  { key: "idle", label: "Idle Ambient" },
  { key: "parallax", label: "3-Layer Depth" },
  { key: "customCursor", label: "Custom Cursor" },
  { key: "webgl", label: "Hero WebGL" },
];

export function MotionDebugHUD() {
  const searchParams = useSearchParams();
  const debugQuery = searchParams.get("motion") === "debug";
  const allowed =
    process.env.NODE_ENV !== "production" ||
    process.env.NEXT_PUBLIC_VERCEL_ENV === "preview" ||
    ENV.enableThemeSwitcher;

  const { skin } = useSkin();
  const { layers, toggleLayer, soundEnabled, toggleSound } = useMotionSystem();
  const beatSnapshot = useBeatClock(debugQuery ? "beat" : "accent");

  const [openCurves, setOpenCurves] = useState(false);
  const [minimized, setMinimized] = useState(false);
  const [timeScale, setTimeScale] = useState(1);
  const [paused, setPaused] = useState(false);
  const [scrubProgress, setScrubProgress] = useState(0);
  const [fps, setFps] = useState(60);
  const [longTasks, setLongTasks] = useState(0);

  // Measure live FPS + Long Tasks (>50ms) when HUD is active
  useEffect(() => {
    if (!allowed || !debugQuery) return;

    let rafId = 0;
    let frames = 0;
    let lastSample = performance.now();

    const loop = (now: number) => {
      frames++;
      if (now - lastSample >= 500) {
        setFps(Math.round((frames * 1000) / Math.max(1, now - lastSample)));
        frames = 0;
        lastSample = now;
      }
      rafId = window.requestAnimationFrame(loop);
    };
    rafId = window.requestAnimationFrame(loop);

    let observer: PerformanceObserver | null = null;
    if (typeof PerformanceObserver !== "undefined") {
      try {
        observer = new PerformanceObserver((list) => {
          const entries = list.getEntries();
          if (entries.length > 0) {
            setLongTasks((prev) => prev + entries.length);
          }
        });
        observer.observe({ entryTypes: ["longtask"] });
      } catch {
        // Not all browsers support longtask entry type
      }
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      observer?.disconnect();
    };
  }, [allowed, debugQuery]);

  if (!allowed || !debugQuery) return null;

  const handleTimeScale = (val: number) => {
    setTimeScale(val);
    beatClock.setTimeScale(val);
  };

  const handleTogglePause = () => {
    const next = !paused;
    setPaused(next);
    beatClock.setPaused(next);
    if (next) {
      gsap.globalTimeline.pause();
    } else {
      gsap.globalTimeline.resume();
    }
  };

  const handleScrub = (progress: number) => {
    setScrubProgress(progress);
    const dur = Math.max(2, gsap.globalTimeline.totalDuration() || 4);
    gsap.globalTimeline.pause();
    gsap.globalTimeline.totalTime(progress * Math.min(dur, 12));
    setPaused(true);
    beatClock.setPaused(true);
  };

  if (minimized) {
    return (
      <button
        type="button"
        onClick={() => setMinimized(false)}
        className="fixed bottom-4 left-4 z-[85] inline-flex items-center gap-2 rounded-pill border border-ink bg-surface-elevated px-3 py-1.5 font-mono text-[11px] font-semibold text-ink shadow-[2px_2px_0_var(--color-text)]"
      >
        <Activity className="h-3.5 w-3.5 text-accent" />
        MOTION HUD • {fps} FPS • B{String(beatSnapshot.beat).padStart(2, "0")}
      </button>
    );
  }

  return (
    <aside
      aria-label="Motion Director Debug HUD"
      className="fixed bottom-3 left-3 z-[85] w-[min(20.5rem,calc(100vw-1.5rem))] rounded-lg border border-ink bg-surface-elevated p-3 text-xs text-ink shadow-elev-4"
    >
      <div className="flex items-center justify-between border-b border-border pb-2">
        <div className="flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider">
          <SlidersHorizontal className="h-3.5 w-3.5 text-accent" />
          Motion HUD ({skin.shortLabel})
        </div>
        <div className="flex items-center gap-1.5">
          <span
            className={`rounded-sm px-1.5 py-0.5 font-mono text-[10px] font-bold ${
              fps >= 55 ? "bg-status-success/15 text-status-success" : "bg-status-warning/20 text-ink"
            }`}
          >
            {fps} FPS
          </span>
          <span className="rounded-sm border border-border px-1.5 py-0.5 font-mono text-[10px]">
            LT:{longTasks}
          </span>
          <button
            type="button"
            onClick={() => setMinimized(true)}
            aria-label="Minimize Motion HUD"
            className="rounded-sm p-1 text-ink-muted hover:text-ink"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* 16-Beat Taal Clock Matrix */}
      <div className="mt-2.5 space-y-1">
        <div className="flex items-center justify-between font-mono text-[10px] text-ink-muted">
          <span>TAAL CLOCK • {beatSnapshot.bpm} BPM</span>
          <span>
            {beatSnapshot.isSam ? "SAM (01)" : `BEAT ${String(beatSnapshot.beat).padStart(2, "0")}/16`}
          </span>
        </div>
        <div className="grid gap-0.5" style={{ gridTemplateColumns: "repeat(16, minmax(0, 1fr))" }}>
          {Array.from({ length: 16 }, (_, idx) => {
            const num = idx + 1;
            const active = beatSnapshot.beat === num;
            const accentBeat = num % 4 === 1;
            return (
              <span
                key={num}
                className={`h-2.5 rounded-[2px] border transition-colors ${
                  active
                    ? num === 1
                      ? "border-ink bg-accent"
                      : "border-ink bg-highlight"
                    : accentBeat
                      ? "border-border-strong bg-surface"
                      : "border-border bg-bg"
                }`}
              />
            );
          })}
        </div>
      </div>

      {/* Time Scale + Play/Pause + Scrub */}
      <div className="mt-3 space-y-2 border-t border-border pt-2.5">
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={handleTogglePause}
            className="inline-flex items-center gap-1 rounded-sm border border-ink bg-surface px-2 py-1 font-mono text-[10px] font-semibold"
          >
            {paused ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}
            {paused ? "Resume" : "Pause"}
          </button>
          <button
            type="button"
            onClick={() => void toggleSound()}
            className="rounded-sm border border-border-strong px-2 py-1 font-mono text-[10px]"
          >
            Sound: {soundEnabled ? "ON" : "OFF"}
          </button>
          <button
            type="button"
            onClick={() => setOpenCurves((v) => !v)}
            className="rounded-sm border border-ink bg-highlight px-2 py-1 font-mono text-[10px] font-semibold text-highlight-ink"
          >
            {openCurves ? "Hide Curves" : "Easing Curves"}
          </button>
        </div>

        <label className="block space-y-1 font-mono text-[10px]">
          <div className="flex justify-between">
            <span>TIME SCALE</span>
            <span>{timeScale.toFixed(2)}x</span>
          </div>
          <input
            type="range"
            min="0.1"
            max="2"
            step="0.05"
            value={timeScale}
            onChange={(e) => handleTimeScale(parseFloat(e.target.value))}
            className="w-full accent-accent"
          />
        </label>

        <label className="block space-y-1 font-mono text-[10px]">
          <div className="flex justify-between">
            <span>TIMELINE SCRUB</span>
            <span>{Math.round(scrubProgress * 100)}%</span>
          </div>
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={scrubProgress}
            onChange={(e) => handleScrub(parseFloat(e.target.value))}
            className="w-full accent-accent"
          />
        </label>
      </div>

      {/* Duration Badges */}
      <div className="mt-2 flex flex-wrap gap-1 border-t border-border pt-2 font-mono text-[9px] text-ink-muted">
        <span className="rounded-sm bg-surface px-1.5 py-0.5">
          fast:{skin.motion.durations.fast}s
        </span>
        <span className="rounded-sm bg-surface px-1.5 py-0.5">
          base:{skin.motion.durations.base}s
        </span>
        <span className="rounded-sm bg-surface px-1.5 py-0.5">
          slow:{skin.motion.durations.slow}s
        </span>
        <span className="rounded-sm bg-surface px-1.5 py-0.5">
          weight:{skin.motion.weight}
        </span>
      </div>

      {/* Layer Toggles */}
      <div className="mt-2 grid grid-cols-2 gap-1 border-t border-border pt-2 font-mono text-[10px]">
        {LAYER_LABELS.map((item) => (
          <label key={item.key} className="flex cursor-pointer items-center gap-1.5">
            <input
              type="checkbox"
              checked={layers[item.key]}
              onChange={() => toggleLayer(item.key)}
              className="accent-accent"
            />
            <span>{item.label}</span>
          </label>
        ))}
      </div>

      {/* Easing Curve Overlay Graph */}
      {openCurves && (
        <div className="mt-2.5 space-y-1.5 rounded-md border border-border bg-bg p-2">
          <p className="font-mono text-[10px] font-bold uppercase text-accent">
            Skin Cubic-Bezier Curves
          </p>
          <div className="grid grid-cols-3 gap-1.5">
            {(["press", "whip", "inkSpread"] as const).map((key) => {
              const pts =
                key === "press"
                  ? skin.motion.easings.press
                  : key === "whip"
                    ? skin.motion.easings.whip
                    : NAMED_EASINGS.inkSpread.bezier;
              const x1 = pts[0] * 44 + 4;
              const y1 = (1 - pts[1]) * 44 + 4;
              const x2 = pts[2] * 44 + 4;
              const y2 = (1 - pts[3]) * 44 + 4;
              return (
                <div key={key} className="rounded-sm border border-border p-1 text-center">
                  <svg viewBox="0 0 52 52" className="mx-auto h-11 w-11">
                    <rect x="4" y="4" width="44" height="44" fill="none" stroke="var(--color-border)" strokeWidth="0.7" />
                    <path
                      d={`M 4 48 C ${x1} ${y1}, ${x2} ${y2}, 48 4`}
                      fill="none"
                      stroke="var(--color-accent)"
                      strokeWidth="2"
                    />
                    <circle cx={x1} cy={y1} r="2" fill="var(--color-text)" />
                    <circle cx={x2} cy={y2} r="2" fill="var(--color-highlight)" />
                  </svg>
                  <p className="font-mono text-[9px] font-semibold">{key}</p>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </aside>
  );
}
