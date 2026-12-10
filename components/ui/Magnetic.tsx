"use client";

import { ReactNode, useEffect, useRef } from "react";
import gsap from "gsap";
import { MOTION_TOKENS } from "@/lib/motion";
import { useDeviceTier } from "@/lib/useDeviceTier";
import { cn } from "@/lib/utils";

interface MagneticProps {
  children: ReactNode;
  strength?: number;
  className?: string;
}

export function Magnetic({
  children,
  strength = MOTION_TOKENS.distances.magneticPull,
  className,
}: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { isDesktopPointer, prefersReducedMotion, isLowEnd } = useDeviceTier();

  useEffect(() => {
    const el = ref.current;
    if (!el || !isDesktopPointer || prefersReducedMotion || isLowEnd) return;

    const xTo = gsap.quickTo(el, "x", { duration: 0.45, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.45, ease: "power3.out" });

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const offsetX = Number(gsap.getProperty(el, "x")) || 0;
      const offsetY = Number(gsap.getProperty(el, "y")) || 0;
      const restingCenterX = rect.left - offsetX + rect.width / 2;
      const restingCenterY = rect.top - offsetY + rect.height / 2;
      const relX = e.clientX - restingCenterX;
      const relY = e.clientY - restingCenterY;
      xTo(relX * strength);
      yTo(relY * strength);
    };

    const onLeave = () => {
      xTo(0);
      yTo(0);
    };

    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
      gsap.set(el, { clearProps: "x,y" });
    };
  }, [isDesktopPointer, prefersReducedMotion, isLowEnd, strength]);

  return (
    <div ref={ref} className={cn("block will-change-transform sm:inline-block", className)}>
      {children}
    </div>
  );
}
