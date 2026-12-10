"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Music2, Play, Square, Volume2, VolumeX } from "lucide-react";
import { useMotionSystem } from "@/components/motion/MotionProvider";
import { useSkin } from "@/components/skins/SkinProvider";
import { Badge } from "@/components/ui/Badge";
import { audioEngine, useBeatClock, useDeviceCapabilities } from "@/lib/motion";
import { cn } from "@/lib/utils";

const STRING_KEYS = ["A", "S", "D", "F", "G", "H", "J"];
const PAD_KEYS = ["1", "2", "3", "4"];

interface ActiveRipple {
  id: number;
  padIndex: number;
}

export function RhythmBench() {
  const { skin } = useSkin();
  const { soundEnabled, enterWithSound, toggleSound } = useMotionSystem();
  const beatSnapshot = useBeatClock("beat");
  const { prefersReducedMotion } = useDeviceCapabilities();

  const [stringOffsets, setStringOffsets] = useState<number[]>(() =>
    Array(skin.playable.strings.count).fill(0)
  );
  const [activeStringIdx, setActiveStringIdx] = useState<number | null>(null);
  const [activePadIdx, setActivePadIdx] = useState<number | null>(null);
  const [ripples, setRipples] = useState<ActiveRipple[]>([]);
  const [grooveLoopOn, setGrooveLoopOn] = useState(false);

  const rippleCounterRef = useRef(0);
  const decayTimersRef = useRef<number[]>([]);

  useEffect(() => {
    setStringOffsets(Array(skin.playable.strings.count).fill(0));
  }, [skin.id, skin.playable.strings.count]);

  const pluckString = useCallback(
    async (index: number) => {
      const freq = skin.playable.strings.tuningHz[index];
      if (!freq) return;

      setActiveStringIdx(index);
      if (!prefersReducedMotion) {
        setStringOffsets((prev) => {
          const next = [...prev];
          next[index] = index % 2 === 0 ? 18 : -18;
          return next;
        });

        const t1 = window.setTimeout(() => {
          setStringOffsets((prev) => {
            const next = [...prev];
            next[index] = index % 2 === 0 ? -9 : 9;
            return next;
          });
        }, 90);

        const t2 = window.setTimeout(() => {
          setStringOffsets((prev) => {
            const next = [...prev];
            next[index] = 0;
            return next;
          });
          setActiveStringIdx((cur) => (cur === index ? null : cur));
        }, 230);

        decayTimersRef.current.push(t1, t2);
      } else {
        const t = window.setTimeout(() => {
          setActiveStringIdx((cur) => (cur === index ? null : cur));
        }, 220);
        decayTimersRef.current.push(t);
      }

      if (soundEnabled) {
        audioEngine.triggerString(freq, skin.playable.strings.waveProfile);
      }
    },
    [prefersReducedMotion, skin.playable.strings.tuningHz, skin.playable.strings.waveProfile, soundEnabled]
  );

  const strikePad = useCallback(
    (index: number) => {
      setActivePadIdx(index);
      const id = ++rippleCounterRef.current;
      setRipples((prev) => [...prev.slice(-4), { id, padIndex: index }]);

      const t = window.setTimeout(() => {
        setActivePadIdx((cur) => (cur === index ? null : cur));
      }, 170);
      const tRemove = window.setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== id));
      }, 550);
      decayTimersRef.current.push(t, tRemove);

      if (soundEnabled) {
        audioEngine.triggerPad(index, skin.playable.pads.synthPreset);
      }
    },
    [skin.playable.pads.synthPreset, soundEnabled]
  );

  // Sync optional BeatClock groove pattern when toggled cleanly by user
  useEffect(() => {
    if (!grooveLoopOn || beatSnapshot.degraded || beatSnapshot.paused) return;
    const matra = beatSnapshot.beat;
    if (matra === 1) strikePad(0);
    else if (matra === 5) strikePad(1);
    else if (matra === 9) strikePad(2);
    else if (matra === 13) strikePad(3);
  }, [grooveLoopOn, beatSnapshot.beat, beatSnapshot.degraded, beatSnapshot.paused, strikePad]);

  useEffect(() => {
    const timers = decayTimersRef.current;
    return () => {
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  // Keyboard shortcuts strictly scoped off form inputs
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable)) {
        return;
      }
      const upper = e.key.toUpperCase();
      const strIdx = STRING_KEYS.indexOf(upper);
      if (strIdx >= 0 && strIdx < skin.playable.strings.count) {
        void pluckString(strIdx);
        return;
      }
      const padIdx = PAD_KEYS.indexOf(e.key);
      if (padIdx >= 0 && padIdx < skin.playable.pads.count) {
        strikePad(padIdx);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [pluckString, strikePad, skin.playable.strings.count, skin.playable.pads.count]);

  const toggleGroove = async () => {
    const next = !grooveLoopOn;
    if (next && !soundEnabled && !prefersReducedMotion) {
      await enterWithSound();
    }
    setGrooveLoopOn(next);
  };

  return (
    <div className="rounded-xl border-2 border-ink bg-surface p-5 shadow-elev-4 sm:p-8 lg:p-10">
      {/* Instrument Header Bar */}
      <div className="flex flex-col justify-between gap-4 border-b border-border-strong pb-5 lg:flex-row lg:items-center">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="highlight">
              <Music2 className="h-3 w-3" aria-hidden="true" />
              Playable Stage Instrument
            </Badge>
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
              {skin.motion.beatClock.bpm} BPM • Beat {String(beatSnapshot.beat).padStart(2, "0")}/16
            </span>
          </div>
          <h3 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            {skin.playable.instrumentTitle}
          </h3>
          <p className="text-sm text-ink-muted">
            {skin.playable.instrumentSubtitle}{" "}
            <span className="hidden font-mono text-xs text-ink-subtle sm:inline">
              (Keys A–{STRING_KEYS[skin.playable.strings.count - 1]} strings • 1–4 pads)
            </span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => void toggleGroove()}
            aria-pressed={grooveLoopOn}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-pill border border-ink px-4 py-2 text-xs font-semibold transition-transform active:translate-y-[1px]",
              grooveLoopOn
                ? "bg-accent text-accent-ink shadow-none"
                : "bg-surface-elevated text-ink shadow-[2px_2px_0_var(--color-text)]"
            )}
          >
            {grooveLoopOn ? <Square className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            {grooveLoopOn ? "Stop Taal Loop" : "Play 16-Beat Groove"}
          </button>

          <button
            type="button"
            onClick={() => void toggleSound()}
            aria-pressed={soundEnabled}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-pill border border-ink px-4 py-2 text-xs font-semibold transition-colors",
              soundEnabled
                ? "bg-highlight text-highlight-ink shadow-[2px_2px_0_var(--color-text)]"
                : "bg-bg text-ink-muted hover:text-ink"
            )}
          >
            {soundEnabled ? (
              <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            {soundEnabled ? "Sound Active" : "Visual Mode (Unmute)"}
          </button>
        </div>
      </div>

      {/* Main Split Deck: Spring Strings (Left/Top) + Rhythm Pads (Right/Bottom) */}
      <div className="mt-7 grid gap-8 lg:grid-cols-12">
        {/* Tuned Spring-Damped Strings */}
        <div className="rounded-lg border border-ink bg-bg p-4 sm:p-5 lg:col-span-7">
          <div className="mb-3 flex items-center justify-between">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
              Tuned Harmonics ({skin.playable.strings.waveProfile})
            </span>
            <span className="font-mono text-[11px] text-accent">
              {activeStringIdx !== null
                ? `${skin.playable.strings.labels[activeStringIdx]} • ${Math.round(
                    skin.playable.strings.tuningHz[activeStringIdx]
                  )} Hz`
                : "Hover / Sweep / Tap"}
            </span>
          </div>

          <div className="space-y-1.5">
            {skin.playable.strings.labels.map((label, idx) => {
              const offset = stringOffsets[idx] ?? 0;
              const isStruck = activeStringIdx === idx;
              return (
                <button
                  key={`${skin.id}-str-${label}`}
                  type="button"
                  onPointerEnter={() => void pluckString(idx)}
                  onClick={() => void pluckString(idx)}
                  aria-label={`Pluck string ${label} (${Math.round(
                    skin.playable.strings.tuningHz[idx]
                  )} Hz)`}
                  className={cn(
                    "group flex w-full items-center gap-3 rounded-sm px-2 py-2 text-left transition-colors focus-visible:outline-accent",
                    isStruck ? "bg-highlight-soft" : "hover:bg-surface"
                  )}
                >
                  <span className="w-12 shrink-0 font-mono text-[11px] font-bold uppercase text-ink">
                    {label}
                  </span>
                  <svg
                    viewBox="0 0 360 28"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                    className="h-6 flex-1 overflow-visible"
                  >
                    <path
                      d={`M 0 14 Q 180 ${14 + offset} 360 14`}
                      fill="none"
                      stroke={isStruck ? "var(--color-accent)" : "var(--color-text)"}
                      strokeOpacity={isStruck ? 1 : 0.55}
                      strokeWidth={isStruck ? "2.4" : "1.5"}
                      strokeDasharray={
                        skin.playable.strings.strokeStyle === "cassette-ribbon" ? "6 2" : undefined
                      }
                    />
                  </svg>
                  <span className="w-8 shrink-0 text-right font-mono text-[10px] text-ink-subtle">
                    {STRING_KEYS[idx]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Velocity Rhythm Pads */}
        <div className="flex flex-col justify-between rounded-lg border border-ink bg-bg p-4 sm:p-5 lg:col-span-5">
          <div className="mb-3 flex items-center justify-between">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
              Percussion &amp; Cue Pads
            </span>
            <span className="font-mono text-[11px] text-ink-subtle">
              Keys 1–{skin.playable.pads.count}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3.5">
            {skin.playable.pads.labels.map((label, idx) => {
              const struck = activePadIdx === idx;
              const isCircle =
                skin.playable.pads.shape === "circular-drum" ||
                skin.playable.pads.shape === "radial-wave" ||
                skin.playable.pads.shape === "vinyl-cue";
              const hasRipple = ripples.some((r) => r.padIndex === idx);

              return (
                <button
                  key={`${skin.id}-pad-${label}`}
                  type="button"
                  onPointerDown={() => strikePad(idx)}
                  onClick={() => strikePad(idx)}
                  aria-label={`Trigger beat pad ${label}`}
                  className={cn(
                    "relative flex min-h-[6.25rem] flex-col items-center justify-center overflow-hidden border-2 border-ink bg-surface-elevated p-3 transition-transform duration-instant focus-visible:outline-accent",
                    isCircle ? "rounded-2xl" : "rounded-md",
                    struck
                      ? "scale-[0.95] bg-highlight text-highlight-ink shadow-pressed"
                      : "shadow-[3px_3px_0_var(--color-text)] hover:-translate-y-0.5"
                  )}
                >
                  {hasRipple && !prefersReducedMotion && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-2 animate-ping rounded-full border-2 border-accent opacity-45"
                    />
                  )}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "mb-2 flex h-9 w-9 items-center justify-center border border-ink/60 transition-colors",
                      isCircle ? "rounded-full" : "rounded-sm",
                      struck ? "bg-accent text-accent-ink" : "bg-surface text-ink"
                    )}
                  >
                    {idx + 1}
                  </span>
                  <span className="font-display text-base font-bold text-ink">{label}</span>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                    {skin.playable.pads.rippleStyle.replace("-", " ")}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Synchronized 16-Beat Visual Ticker Row */}
          <div className="mt-4 space-y-1 border-t border-border pt-3">
            <div className="flex justify-between font-mono text-[10px] uppercase tracking-wider text-ink-muted">
              <span>Taal Pulse Matrix</span>
              <span>{beatSnapshot.isSam ? "SAM BEAT 01" : `BEAT ${beatSnapshot.beat}`}</span>
            </div>
            <div className="grid gap-1" style={{ gridTemplateColumns: "repeat(16, minmax(0, 1fr))" }}>
              {Array.from({ length: 16 }, (_, i) => {
                const n = i + 1;
                const active = beatSnapshot.beat === n;
                return (
                  <span
                    key={n}
                    className={cn(
                      "h-2 rounded-[2px] border transition-colors",
                      active
                        ? n === 1
                          ? "border-ink bg-accent"
                          : "border-ink bg-highlight"
                        : n % 4 === 1
                          ? "border-border-strong bg-surface"
                          : "border-border bg-bg"
                    )}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
