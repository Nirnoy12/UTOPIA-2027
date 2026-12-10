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
 * Unique signature opening animation per page.
 * Plays quickly (~520ms–820ms) as an atmospheric frame without ever delaying
 * underlying copy or blocking primary sponsor CTAs.
 */
export function RouteIntro({ variant, chapterCode, label, className }: RouteIntroProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const { prefersReducedMotion, isLowEnd } = useDeviceCapabilities();

  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const dur = isLowEnd ? 0.35 : 0.72;

      if (variant === "horizon-split") {
        gsap.fromTo(
          ".intro-curtain-top",
          { scaleY: 1 },
          { scaleY: 0, duration: dur, ease: "expo.inOut", transformOrigin: "top center" }
        );
        gsap.fromTo(
          ".intro-curtain-bottom",
          { scaleY: 1 },
          { scaleY: 0, duration: dur, ease: "expo.inOut", transformOrigin: "bottom center" }
        );
        gsap.fromTo(
          ".intro-seam",
          { scaleX: 0, opacity: 1 },
          { scaleX: 1, opacity: 0, duration: dur * 0.95, ease: "power3.out" }
        );
      } else if (variant === "iris-portal") {
        gsap.fromTo(
          ".intro-iris",
          { clipPath: "circle(78% at 50% 45%)", opacity: 1 },
          {
            clipPath: "circle(0% at 50% 45%)",
            opacity: 0,
            duration: dur * 1.05,
            ease: "expo.inOut",
          }
        );
      } else if (variant === "deck-fan") {
        gsap.fromTo(
          ".intro-fan-blade",
          { rotate: (i: number) => (i - 2) * 8, opacity: 0.9, y: 0 },
          {
            rotate: (i: number) => (i - 2) * 26,
            y: -140,
            opacity: 0,
            stagger: 0.04,
            duration: dur * 0.95,
            ease: "power4.out",
          }
        );
      } else if (variant === "orbital-dial") {
        gsap.fromTo(
          ".intro-orbit-ring",
          { rotate: -90, scale: 1.25, opacity: 0.8 },
          {
            rotate: 45,
            scale: 1.55,
            opacity: 0,
            stagger: 0.06,
            duration: dur * 1.1,
            ease: "power3.out",
          }
        );
      } else if (variant === "focus-pull") {
        gsap.fromTo(
          ".intro-focus-veil",
          { opacity: 0.88, backdropFilter: "blur(18px)" },
          {
            opacity: 0,
            backdropFilter: "blur(0px)",
            duration: dur * 1.15,
            ease: "power2.out",
          }
        );
      } else if (variant === "press-stamp") {
        gsap.fromTo(
          ".intro-crosshair",
          { scale: 1.5, opacity: 0.95 },
          { scale: 0.92, opacity: 0, duration: dur * 0.85, ease: "expo.out" }
        );
      } else if (variant === "diagonal-slash") {
        gsap.fromTo(
          ".intro-slash",
          { clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)" },
          {
            clipPath: "polygon(100% 0, 100% 0, 100% 100%, 100% 100%)",
            duration: dur * 0.9,
            ease: "expo.inOut",
          }
        );
      } else if (variant === "horizon-line") {
        gsap.fromTo(
          ".intro-calm-line",
          { scaleX: 0 },
          { scaleX: 1, duration: dur * 1.2, ease: "power3.inOut", transformOrigin: "left center" }
        );
        gsap.fromTo(
          ".intro-calm-veil",
          { opacity: 0.65 },
          { opacity: 0, duration: dur * 1.2, ease: "power2.out" }
        );
      } else if (variant === "prism-glitch") {
        gsap.fromTo(
          ".intro-prism-bar",
          { xPercent: (i: number) => (i % 2 === 0 ? -18 : 18), opacity: 0.85 },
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
        <>
          <div className="intro-curtain-top absolute inset-x-0 top-0 h-1/2 bg-[#07090f]" />
          <div className="intro-curtain-bottom absolute inset-x-0 bottom-0 h-1/2 bg-[#07090f]" />
          <div className="intro-seam absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2 bg-highlight" />
        </>
      )}

      {variant === "iris-portal" && (
        <div className="intro-iris absolute inset-0 flex items-center justify-center bg-[#07090f]">
          <span className="font-mono text-xs uppercase tracking-[0.28em] text-[#fcf6ea]/70">
            {chapterCode} · {label}
          </span>
        </div>
      )}

      {variant === "deck-fan" && (
        <div className="absolute inset-0 flex items-center justify-center">
          {[0, 1, 2, 3, 4].map((idx) => (
            <div
              key={idx}
              className="intro-fan-blade absolute h-56 w-40 rounded-lg border border-highlight/30 bg-[#0d111a]/90 shadow-2xl"
            />
          ))}
        </div>
      )}

      {variant === "orbital-dial" && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="intro-orbit-ring h-64 w-64 rounded-full border border-highlight/45" />
          <div className="intro-orbit-ring absolute h-44 w-44 rounded-full border border-dashed border-accent/60" />
        </div>
      )}

      {variant === "focus-pull" && (
        <div className="intro-focus-veil absolute inset-0 bg-[#07090f]/75" />
      )}

      {variant === "press-stamp" && (
        <div className="intro-crosshair absolute inset-0 flex items-center justify-center">
          <div className="h-32 w-32 rounded-full border-2 border-accent/70" />
          <div className="absolute h-[1px] w-48 bg-accent/70" />
          <div className="absolute h-48 w-[1px] bg-accent/70" />
        </div>
      )}

      {variant === "diagonal-slash" && (
        <div className="intro-slash absolute inset-0 bg-[#07090f]" />
      )}

      {variant === "horizon-line" && (
        <>
          <div className="intro-calm-veil absolute inset-0 bg-[#07090f]" />
          <div className="intro-calm-line absolute inset-x-0 top-1/2 h-[1px] bg-[#fcf6ea]/50" />
        </>
      )}

      {variant === "prism-glitch" && (
        <div className="absolute inset-0 flex flex-col">
          {[0, 1, 2].map((idx) => (
            <div
              key={idx}
              className="intro-prism-bar flex-1 bg-gradient-to-r from-accent/35 via-[#07090f] to-highlight/25"
            />
          ))}
        </div>
      )}
    </div>
  );
}
