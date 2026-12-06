"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useMotionSystem } from "@/components/motion/MotionProvider";
import { SITE_CONFIG } from "@/data/site";
import { MOTION_TOKENS } from "@/lib/motion";
import { useDeviceTier } from "@/lib/useDeviceTier";

export function Preloader() {
  const { preloaderDone, setPreloaderDone } = useMotionSystem();
  const { tier, prefersReducedMotion, hydrated } = useDeviceTier();
  const overlayRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const [count, setCount] = useState(0);
  const [mountedOverlay, setMountedOverlay] = useState(true);

  useEffect(() => {
    if (!hydrated) return;
    if (preloaderDone || prefersReducedMotion) {
      setMountedOverlay(false);
      return;
    }

    const overlay = overlayRef.current;
    const progressEl = progressRef.current;
    if (!overlay || !progressEl) return;

    const duration =
      tier === "desktop"
        ? MOTION_TOKENS.durations.preloaderDesktop
        : MOTION_TOKENS.durations.preloaderMobile;

    const counter = { val: 0 };
    const tl = gsap.timeline({
      onComplete: () => {
        setPreloaderDone(true);
        setMountedOverlay(false);
      },
    });

    tl.to(counter, {
      val: 100,
      duration: duration * 0.65,
      ease: "power2.out",
      onUpdate: () => {
        setCount(Math.round(counter.val));
      },
    })
      .to(
        progressEl,
        {
          scaleX: 1,
          duration: duration * 0.65,
          ease: "power2.out",
        },
        0
      )
      .to(overlay, {
        clipPath: "inset(0% 0% 100% 0%)",
        duration: duration * 0.48,
        ease: MOTION_TOKENS.easings.gsapEmphasized,
      });

    return () => {
      tl.kill();
    };
  }, [hydrated, preloaderDone, prefersReducedMotion, setPreloaderDone, tier]);

  if (!mountedOverlay || preloaderDone) return null;

  return (
    <div
      ref={overlayRef}
      aria-label="Loading UTOPIA 2027"
      style={{ clipPath: "inset(0% 0% 0% 0%)" }}
      className="fixed inset-0 z-[75] flex flex-col justify-between bg-bg px-6 py-8 sm:px-12 sm:py-10"
    >
      <div className="flex items-center justify-between">
        <span className="font-mono text-xs uppercase tracking-[0.22em] text-ink-muted">
          {SITE_CONFIG.edition}
        </span>
        <button
          type="button"
          onClick={() => {
            setPreloaderDone(true);
            setMountedOverlay(false);
          }}
          className="rounded-pill border border-border px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted transition-colors hover:border-accent hover:text-accent"
        >
          Skip
        </button>
      </div>

      <div className="mx-auto flex w-full max-w-md flex-col items-center gap-6 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-md border border-accent/40 bg-accent-soft font-display text-lg font-bold text-accent">
          {SITE_CONFIG.shortMark}
        </div>
        <div className="space-y-1">
          <p className="font-display text-2xl font-bold tracking-[0.14em] text-ink sm:text-3xl">
            {SITE_CONFIG.name}
          </p>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink-subtle">
            {SITE_CONFIG.dateLabel} • Tentative
          </p>
        </div>

        <div className="h-[2px] w-full overflow-hidden rounded-full bg-border">
          <div
            ref={progressRef}
            className="h-full w-full origin-left scale-x-0 bg-accent"
          />
        </div>
      </div>

      <div className="flex items-end justify-between">
        <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-subtle">
          Cultural • Music • Dance
        </span>
        <span className="font-mono text-3xl font-semibold tabular-nums text-ink sm:text-4xl">
          {String(count).padStart(2, "0")}
          <span className="text-accent">%</span>
        </span>
      </div>
    </div>
  );
}
