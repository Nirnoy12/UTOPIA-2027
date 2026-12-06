"use client";

import { ReactNode, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MOTION_TOKENS } from "@/lib/motion";
import { useDeviceTier } from "@/lib/useDeviceTier";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

interface ScrollRevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function ScrollReveal({ children, delay = 0, className }: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { prefersReducedMotion } = useDeviceTier();

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion) return;

    const mm = gsap.matchMedia();

    mm.add(MOTION_TOKENS.breakpoints.desktopQuery, () => {
      const tween = gsap.from(el, {
        y: MOTION_TOKENS.distances.revealDesktopY,
        opacity: 0,
        duration: MOTION_TOKENS.durations.base,
        delay,
        ease: MOTION_TOKENS.easings.gsapEnter,
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: el,
          start: "top 86%",
          once: true,
        },
      });
      return () => tween.kill();
    });

    mm.add(MOTION_TOKENS.breakpoints.mobileQuery, () => {
      const tween = gsap.from(el, {
        y: MOTION_TOKENS.distances.revealMobileY,
        opacity: 0,
        duration: 0.32,
        delay: Math.min(delay, 0.12),
        ease: MOTION_TOKENS.easings.gsapEnter,
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: el,
          start: "top 90%",
          once: true,
        },
      });
      return () => tween.kill();
    });

    return () => mm.revert();
  }, [delay, prefersReducedMotion]);

  return (
    <div ref={ref} className={cn(className)}>
      {children}
    </div>
  );
}
