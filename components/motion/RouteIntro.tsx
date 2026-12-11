"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useDeviceCapabilities } from "@/lib/motion";
import { cn } from "@/lib/utils";

export type RouteIntroVariant =
  | "horizon-split"
  | "deck-fan"
  | "iris-portal"
  | "orbital-dial"
  | "focus-pull"
  | "press-stamp"
  | "horizon-line"
  | "diagonal-slash"
  | "prism-glitch";

interface RouteIntroProps {
  variant: RouteIntroVariant;
  chapterCode: string;
  label: string;
  className?: string;
}

/**
 * Lightweight translucent atmospheric signature accent per room.
 * Harmonizes with the DreamMistTransition fluid cloud dissolve without
 * opaque curtains blocking content or delaying primary sponsor CTAs.
 */
export function RouteIntro({ variant, className }: RouteIntroProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const { prefersReducedMotion, isLowEnd } = useDeviceCapabilities();

  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const dur = isLowEnd ? 0.35 : 0.72;

      if (variant === "horizon-split") {
        gsap.fromTo(
          ".intro-seam",
          { scaleX: 0, opacity: 0.9 },
          { scaleX: 1, opacity: 0, duration: dur, ease: "power3.out" }
        );
      } else if (variant === "iris-portal") {
        gsap.fromTo(
          ".intro-iris",
          { scale: 0.72, opacity: 0.48 },
          {
            scale: 1.5,
            opacity: 0,
            duration: dur * 1.1,
            ease: "expo.out",
          }
        );
      } else if (variant === "deck-fan") {
        gsap.fromTo(
          ".intro-fan-blade",
          { rotate: (i: number) => (i - 2) * 8, opacity: 0.32, y: 0 },
          {
            rotate: (i: number) => (i - 2) * 24,
            y: -110,
            opacity: 0,
            stagger: 0.04,
            duration: dur,
            ease: "power4.out",
          }
        );
      } else if (variant === "orbital-dial") {
        gsap.fromTo(
          ".intro-orbit-ring",
          { rotate: -70, scale: 1.1, opacity: 0.42 },
          {
            rotate: 35,
            scale: 1.45,
            opacity: 0,
            stagger: 0.06,
            duration: dur * 1.05,
            ease: "power3.out",
          }
        );
      } else if (variant === "focus-pull") {
        gsap.fromTo(
          ".intro-focus-veil",
          { opacity: 0.45, scale: 1.06 },
          {
            opacity: 0,
            scale: 1,
            duration: dur * 1.1,
            ease: "power2.out",
          }
        );
      } else if (variant === "press-stamp") {
        gsap.fromTo(
          ".intro-crosshair",
          { scale: 1.35, opacity: 0.5 },
          { scale: 0.94, opacity: 0, duration: dur * 0.85, ease: "expo.out" }
        );
      } else if (variant === "diagonal-slash") {
        gsap.fromTo(
          ".intro-slash",
          { scaleX: 0.2, opacity: 0.55 },
          {
            scaleX: 1.3,
            opacity: 0,
            duration: dur * 0.9,
            ease: "expo.out",
          }
        );
      } else if (variant === "horizon-line") {
        gsap.fromTo(
          ".intro-calm-line",
          { scaleX: 0, opacity: 0.65 },
          { scaleX: 1, opacity: 0, duration: dur * 1.15, ease: "power3.inOut", transformOrigin: "left center" }
        );
      } else if (variant === "prism-glitch") {
        gsap.fromTo(
          ".intro-prism-bar",
          { xPercent: (i: number) => (i % 2 === 0 ? -12 : 12), opacity: 0.25 },
          {
            xPercent: 0,
            opacity: 0,
            stagger: 0.05,
            duration: dur * 0.8,
            ease: "power4.out",
          }
        );
      }
    }, root);

    return () => ctx.revert();
  }, [variant, prefersReducedMotion, isLowEnd]);

  if (prefersReducedMotion) return null;

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className={cn(
        "pointer-events-none fixed inset-0 z-[52] overflow-hidden select-none",
        className
      )}
    >
      {variant === "horizon-split" && (
        <div className="intro-seam absolute inset-x-0 top-1/2 h-[1px] -translate-y-1/2 bg-highlight/60" />
      )}

      {variant === "iris-portal" && (
        <div className="intro-iris absolute inset-0 flex items-center justify-center">
          <div className="h-72 w-72 rounded-full border border-highlight/35 bg-highlight/5 blur-sm" />
        </div>
      )}

      {variant === "deck-fan" && (
        <div className="absolute inset-0 flex items-center justify-center">
          {[0, 1, 2, 3, 4].map((idx) => (
            <div
              key={idx}
              className="intro-fan-blade absolute h-52 w-36 rounded-lg border border-highlight/20"
            />
          ))}
        </div>
      )}

      {variant === "orbital-dial" && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="intro-orbit-ring h-64 w-64 rounded-full border border-highlight/35" />
          <div className="intro-orbit-ring absolute h-44 w-44 rounded-full border border-dashed border-accent/45" />
        </div>
      )}

      {variant === "focus-pull" && (
        <div className="intro-focus-veil absolute inset-0 bg-radial from-highlight/10 via-transparent to-transparent" />
      )}

      {variant === "press-stamp" && (
        <div className="intro-crosshair absolute inset-0 flex items-center justify-center">
          <div className="h-32 w-32 rounded-full border border-accent/45" />
          <div className="absolute h-[1px] w-48 bg-accent/45" />
          <div className="absolute h-48 w-[1px] bg-accent/45" />
        </div>
      )}

      {variant === "diagonal-slash" && (
        <div className="intro-slash absolute inset-x-0 top-1/2 h-[1px] -rotate-12 bg-highlight/50" />
      )}

      {variant === "horizon-line" && (
        <div className="intro-calm-line absolute inset-x-0 top-1/2 h-[1px] bg-[#fcf6ea]/45" />
      )}

      {variant === "prism-glitch" && (
        <div className="absolute inset-0 flex flex-col">
          {[0, 1, 2].map((idx) => (
            <div
              key={idx}
              className="intro-prism-bar flex-1 bg-gradient-to-r from-accent/15 via-transparent to-highlight/15"
            />
          ))}
        </div>
      )}
    </div>
  );
}
