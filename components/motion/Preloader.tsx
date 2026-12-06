"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ChhapaBorder, FestivalSeal, TaalChakra } from "@/components/motifs/FestivalMotifs";
import { useMotionSystem } from "@/components/motion/MotionProvider";
import { SITE_CONFIG } from "@/data/site";
import { MOTION_TOKENS } from "@/lib/motion";
import { useDeviceTier } from "@/lib/useDeviceTier";

export function Preloader() {
  const { preloaderDone, setPreloaderDone } = useMotionSystem();
  const { tier, prefersReducedMotion, hydrated } = useDeviceTier();
  const overlayRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const sealRef = useRef<HTMLDivElement>(null);
  const [count, setCount] = useState(0);
  const [mountedOverlay, setMountedOverlay] = useState(true);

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

    const totalDur =
      tier === "desktop"
        ? MOTION_TOKENS.durations.preloaderDesktop
        : MOTION_TOKENS.durations.preloaderMobile;

    const strokePaths = overlay.querySelectorAll<SVGGeometryElement>(".preloader-draw");
    strokePaths.forEach((path) => {
      const len = path.getTotalLength?.() ?? 400;
      gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
    });

    const counter = { val: 0 };
    const tl = gsap.timeline({
      onComplete: () => {
        document.documentElement.style.overflow = prevOverflow;
        setPreloaderDone(true);
        setMountedOverlay(false);
      },
    });

    tl.to(strokePaths, {
      strokeDashoffset: 0,
      duration: totalDur * 0.56,
      stagger: 0.025,
      ease: MOTION_TOKENS.easings.gsapEnter,
    })
      .to(
        counter,
        {
          val: 100,
          duration: totalDur * 0.58,
          ease: "power2.out",
          onUpdate: () => setCount(Math.round(counter.val)),
        },
        0
      )
      .to(
        progressEl,
        {
          scaleX: 1,
          duration: totalDur * 0.58,
          ease: "power2.out",
        },
        0
      );

    if (sealEl) {
      tl.from(
        sealEl,
        {
          scale: 1.28,
          rotate: -10,
          opacity: 0,
          duration: 0.32,
          ease: MOTION_TOKENS.easings.gsapEnter,
        },
        totalDur * 0.22
      );
    }

    tl.to(overlay, {
      clipPath: "inset(0% 0% 100% 0%)",
      duration: totalDur * 0.42,
      ease: MOTION_TOKENS.easings.gsapEmphasized,
    });

    return () => {
      tl.kill();
      document.documentElement.style.overflow = prevOverflow;
    };
  }, [hydrated, preloaderDone, prefersReducedMotion, setPreloaderDone, tier]);

  if (!mountedOverlay || preloaderDone) return null;

  return (
    <div
      ref={overlayRef}
      aria-label="Opening UTOPIA 2027 Print Broadsheet"
      style={{ clipPath: "inset(0% 0% 0% 0%)" }}
      className="fixed inset-0 z-[85] flex flex-col justify-between bg-bg text-ink"
    >
      <div>
        <ChhapaBorder />
        <div className="mx-auto flex max-w-container items-center justify-between px-6 pt-5 sm:px-10">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-ink-muted">
            {SITE_CONFIG.edition} • Press Plate
          </span>
          <button
            type="button"
            onClick={() => {
              document.documentElement.style.overflow = "";
              setPreloaderDone(true);
              setMountedOverlay(false);
            }}
            className="rounded-pill border border-ink bg-surface-elevated px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-ink shadow-[2px_2px_0_var(--color-text)] transition-transform active:translate-x-[1px] active:translate-y-[1px] active:shadow-none"
          >
            Skip Intro
          </button>
        </div>
      </div>

      {/* Centered Woodblock Stamp + Self-Drawing TaalChakra (clear of marigold center collision) */}
      <div className="relative mx-auto flex w-full max-w-md flex-col items-center justify-center px-6 text-center">
        <div className="relative flex h-56 w-56 items-center justify-center sm:h-64 sm:w-64">
          <TaalChakra
            className="h-full w-full text-ink"
            drawClass="preloader-draw"
            showCenterDot={false}
          />
          <div ref={sealRef} className="absolute flex flex-col items-center">
            <FestivalSeal label={SITE_CONFIG.shortMark} fillBg className="h-20 w-20" />
          </div>
        </div>

        <p className="mt-4 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          {SITE_CONFIG.name}
        </p>
        <p className="mt-1 text-xs font-semibold uppercase tracking-[0.18em] text-accent">
          {SITE_CONFIG.dateLabel} • Tentative
        </p>

        <div className="mt-5 h-[3px] w-full max-w-xs overflow-hidden rounded-full border border-border-strong bg-surface">
          <div ref={progressRef} className="h-full w-full origin-left scale-x-0 bg-accent" />
        </div>
      </div>

      <div>
        <div className="mx-auto flex max-w-container items-end justify-between px-6 pb-4 sm:px-10">
          <span className="text-xs font-medium uppercase tracking-[0.16em] text-ink-muted">
            Music • Dance • Craft • Campus Culture
          </span>
          <span className="font-display text-4xl font-extrabold leading-none tracking-tight text-ink tabular-nums-strict sm:text-5xl">
            {String(count).padStart(2, "0")}
            <span className="text-accent">%</span>
          </span>
        </div>
        <ChhapaBorder />
      </div>
    </div>
  );
}
