"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Volume2, VolumeX } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { useMotionSystem } from "@/components/motion/MotionProvider";
import { useSkin } from "@/components/skins/SkinProvider";
import { SITE_CONFIG } from "@/data/site";
import { beatClock, NAMED_EASINGS, strokeDraw, useDeviceCapabilities } from "@/lib/motion";

export function Preloader() {
  const {
    preloaderDone,
    setPreloaderDone,
    enterWithSound,
    enterWithoutSound,
  } = useMotionSystem();
  const { skin } = useSkin();
  const { tier, prefersReducedMotion, hydrated } = useDeviceCapabilities();

  const overlayRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const sealRef = useRef<HTMLDivElement>(null);
  const autoLiftRef = useRef<number | null>(null);
  const hasExitedRef = useRef(false);

  const [count, setCount] = useState(0);
  const [assetsReady, setAssetsReady] = useState(false);
  const [gateInteracted, setGateInteracted] = useState(false);
  const [mountedOverlay, setMountedOverlay] = useState(true);

  const exitWithMatchCut = useCallback(
    (withSound: boolean) => {
      if (hasExitedRef.current) return;
      hasExitedRef.current = true;

      if (autoLiftRef.current) {
        window.clearTimeout(autoLiftRef.current);
      }

      if (withSound) {
        void enterWithSound();
      } else {
        enterWithoutSound();
      }

      const overlay = overlayRef.current;
      if (!overlay || prefersReducedMotion) {
        document.documentElement.style.overflow = "";
        setPreloaderDone(true);
        setMountedOverlay(false);
        return;
      }

      // Trigger match-cut handoff cleanly (quantized on beat when active, never delayed > 480ms)
      const finishOverlay = () => {
        const dur = tier === "desktop" ? 0.56 : 0.34;
        gsap.to(overlay, {
          clipPath:
            tier === "desktop"
              ? "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)"
              : "inset(0% 0% 100% 0%)",
          duration: dur,
          ease: skin.motion.easings.gsapWhip || NAMED_EASINGS.whip.gsap,
          onComplete: () => {
            document.documentElement.style.overflow = "";
            setPreloaderDone(true);
            setMountedOverlay(false);
          },
        });
      };

      const cancelBeatWait = beatClock.scheduleOnNextBeat(() => {
        finishOverlay();
      }, 2);

      // Fast failsafe guarantee so cold open completes swiftly (~<=1.3s total mobile)
      window.setTimeout(() => {
        cancelBeatWait();
        finishOverlay();
      }, tier === "desktop" ? 240 : 120);
    },
    [enterWithSound, enterWithoutSound, prefersReducedMotion, setPreloaderDone, skin, tier]
  );

  // Phase 1: Real Asset + Font Progress (max ~1.15s desktop / ~0.65s mobile)
  useEffect(() => {
    if (!hydrated) return;
    if (preloaderDone || prefersReducedMotion) {
      setMountedOverlay(false);
      return;
    }

    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";

    const overlay = overlayRef.current;
    const progressEl = progressRef.current;
    const sealEl = sealRef.current;
    if (!overlay || !progressEl) {
      document.documentElement.style.overflow = prevOverflow;
      return;
    }

    const loadDur = tier === "desktop" ? 0.52 : 0.28;
    const strokePaths = overlay.querySelectorAll<SVGGeometryElement>(".preloader-draw");
    const drawTween = strokeDraw(strokePaths, {
      duration: loadDur * 0.85,
      stagger: 0.015,
      ease: skin.motion.easings.gsapPress,
    });

    const counter = { val: 0 };
    const tl = gsap.timeline({
      onComplete: () => {
        setCount(100);
        setAssetsReady(true);
      },
    });

    tl.to(
      counter,
      {
        val: 100,
        duration: loadDur,
        ease: skin.motion.easings.gsapSettle,
        onUpdate: () => setCount(Math.round(counter.val)),
      },
      0
    ).to(
      progressEl,
      {
        scaleX: 1,
        duration: loadDur,
        ease: skin.motion.easings.gsapSettle,
      },
      0
    );

    if (sealEl) {
      tl.from(
        sealEl,
        {
          scale: 1.24,
          rotate: -8,
          duration: 0.34,
          ease: skin.motion.easings.gsapPress,
        },
        0.14
      );
    }

    // Ensure document.fonts finishes alongside timeline
    void document.fonts?.ready?.catch(() => undefined);

    return () => {
      tl.kill();
      drawTween.kill();
      document.documentElement.style.overflow = prevOverflow;
    };
  }, [hydrated, preloaderDone, prefersReducedMotion, skin, tier]);

  // Phase 2: Fast Entry Gate Auto-Continue failsafe so Mobile LCP stays crisp (< 2.2s)
  useEffect(() => {
    if (!assetsReady || gateInteracted || hasExitedRef.current) return;

    autoLiftRef.current = window.setTimeout(() => {
      exitWithMatchCut(false);
    }, tier === "desktop" ? 640 : 240);

    return () => {
      if (autoLiftRef.current) window.clearTimeout(autoLiftRef.current);
    };
  }, [assetsReady, gateInteracted, exitWithMatchCut, tier]);

  useEffect(() => {
    if (!mountedOverlay || preloaderDone) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        exitWithMatchCut(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [exitWithMatchCut, mountedOverlay, preloaderDone]);

  if (!mountedOverlay || preloaderDone) return null;

  const Divider = skin.motifs.Divider;
  const InteractiveRing = skin.motifs.InteractiveRing;

  return (
    <div
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      aria-label="Welcome to UTOPIA 2027"
      style={{ clipPath: "inset(0% 0% 0% 0%)" }}
      className="fixed inset-0 z-[85] flex flex-col justify-between bg-bg/92 backdrop-blur-[2px] text-ink lg:bg-bg"
    >
      <div>
        <Divider />
        <div className="mx-auto flex max-w-container items-center justify-between px-5 pt-4 sm:px-10">
          <Logo variant="compact" subtitle={skin.copy.themeName} />
          <button
            type="button"
            onClick={() => exitWithMatchCut(false)}
            className="rounded-pill border border-ink bg-surface-elevated px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-ink shadow-[2px_2px_0_var(--color-text)] transition-transform active:translate-x-[1px] active:translate-y-[1px] active:shadow-none"
          >
            Skip
          </button>
        </div>
      </div>

      {/* Centered Motif Ring + Logo Slot + Opt-In Sound Entry Gate */}
      <div className="relative mx-auto flex w-full max-w-lg flex-col items-center justify-center px-6 text-center">
        <div className="relative flex h-44 w-44 items-center justify-center sm:h-52 sm:w-52">
          <InteractiveRing
            className="h-full w-full text-ink"
            drawClass="preloader-draw"
          />
          <div ref={sealRef} className="absolute flex items-center justify-center">
            <Logo variant="monogram" className="h-14 w-14 text-lg shadow-elev-2" />
          </div>
        </div>

        <p className="mt-3 font-display text-3xl font-extrabold tracking-[-0.03em] text-ink sm:text-4xl">
          {SITE_CONFIG.name}
        </p>
        <p className="mt-1 text-xs font-semibold uppercase tracking-[0.16em] text-accent">
          {SITE_CONFIG.dateLabel} • Tentative • {skin.motion.beatClock.bpm} BPM
        </p>

        <div className="mt-4 h-[3px] w-full max-w-xs overflow-hidden rounded-full border border-border-strong bg-surface">
          <div ref={progressRef} className="h-full w-full origin-left scale-x-0 bg-accent" />
        </div>

        {/* Audio Opt-In Choice Gate */}
        <div
          onPointerEnter={() => setGateInteracted(true)}
          onFocus={() => setGateInteracted(true)}
          className="mt-5 flex min-h-[3.25rem] flex-col items-center gap-2 sm:flex-row sm:justify-center"
        >
          {assetsReady ? (
            <>
              <button
                type="button"
                onClick={() => exitWithMatchCut(true)}
                className="inline-flex w-full items-center justify-center gap-2 rounded-pill border border-ink bg-accent px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-accent-ink shadow-[3px_3px_0_var(--color-text)] transition-transform hover:-translate-y-0.5 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none sm:w-auto"
              >
                <Volume2 className="h-4 w-4" aria-hidden="true" />
                Enter with sound
              </button>
              <button
                type="button"
                onClick={() => exitWithMatchCut(false)}
                className="inline-flex w-full items-center justify-center gap-2 rounded-pill border border-ink bg-surface-elevated px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-ink shadow-[2px_2px_0_var(--color-text)] transition-transform hover:bg-surface active:translate-x-[1px] active:translate-y-[1px] active:shadow-none sm:w-auto"
              >
                <VolumeX className="h-4 w-4" aria-hidden="true" />
                Enter without sound
              </button>
            </>
          ) : (
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-muted">
              Preparing {skin.copy.themeName} Stage…
            </span>
          )}
        </div>
      </div>

      <div>
        <div className="mx-auto flex max-w-container items-end justify-between px-6 pb-4 sm:px-10">
          <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-ink-muted">
            {skin.tagline}
          </span>
          <span className="font-display text-3xl font-extrabold leading-none tracking-tight text-ink tabular-nums-strict sm:text-5xl">
            {String(count).padStart(2, "0")}
            <span className="text-accent">%</span>
          </span>
        </div>
        <Divider />
      </div>
    </div>
  );
}
