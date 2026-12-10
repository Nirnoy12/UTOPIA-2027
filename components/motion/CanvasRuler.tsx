"use client";

import { useEffect, useRef } from "react";
import { useDeviceCapabilities } from "@/lib/motion";

/**
 * Precision 2D Canvas Scroll & Pointer Tick Ruler (inspired by editorial motion tools).
 * Renders hairline ticks along the right viewport edge on desktop fine-pointer devices,
 * dynamically swelling ticks via cosine falloff around pointer Y and live scroll depth.
 */
export function CanvasRuler() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { isDesktopPointer, prefersReducedMotion, isLowEnd } = useDeviceCapabilities();

  useEffect(() => {
    if (!isDesktopPointer || prefersReducedMotion || isLowEnd) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let pointerY = -999;
    let targetPointerY = -999;
    let scrollProgress = 0;
    let targetScrollProgress = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = 28;
      const height = Math.max(window.innerHeight - 140, 200);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const updateScroll = () => {
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      targetScrollProgress = Math.min(Math.max(window.scrollY / maxScroll, 0), 1);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      targetPointerY = e.clientY - 70;
    };

    const onPointerLeave = () => {
      targetPointerY = -999;
    };

    resize();
    updateScroll();

    window.addEventListener("resize", resize);
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerleave", onPointerLeave);

    const draw = () => {
      const w = canvas.clientWidth || 28;
      const h = canvas.clientHeight || 500;
      scrollProgress += (targetScrollProgress - scrollProgress) * 0.14;
      pointerY += (targetPointerY - pointerY) * 0.18;

      ctx.clearRect(0, 0, w, h);

      const accentColor =
        getComputedStyle(document.documentElement).getPropertyValue("--color-accent").trim() ||
        "hsl(8, 80%, 45%)";
      const tickCount = Math.floor(h / 10);
      const scrollMarkerY = scrollProgress * h;

      for (let i = 0; i <= tickCount; i++) {
        const y = (i / Math.max(tickCount, 1)) * h;
        const isMajor = i % 5 === 0;
        const distPointer = pointerY > -200 ? Math.abs(y - pointerY) : 999;
        const distScroll = Math.abs(y - scrollMarkerY);

        const pointerInfluence =
          distPointer < 72 ? Math.cos((distPointer / 72) * (Math.PI / 2)) : 0;
        const scrollInfluence =
          distScroll < 36 ? Math.cos((distScroll / 36) * (Math.PI / 2)) : 0;

        const swell = Math.max(pointerInfluence, scrollInfluence * 0.9);
        const tickLen = (isMajor ? 9 : 4) + swell * 13;

        ctx.beginPath();
        ctx.moveTo(w, y);
        ctx.lineTo(w - tickLen, y);
        if (scrollInfluence > 0.55) {
          ctx.strokeStyle = accentColor;
          ctx.lineWidth = 1.6;
        } else if (pointerInfluence > 0.2) {
          ctx.strokeStyle = `rgba(247, 241, 227, ${0.4 + pointerInfluence * 0.55})`;
          ctx.lineWidth = 1.25;
        } else {
          ctx.strokeStyle = isMajor
            ? "rgba(155, 148, 138, 0.48)"
            : "rgba(155, 148, 138, 0.22)";
          ctx.lineWidth = 1;
        }
        ctx.stroke();
      }

      // Active scroll needle dot
      ctx.beginPath();
      ctx.arc(3, scrollMarkerY, 2.5, 0, Math.PI * 2);
      ctx.fillStyle = accentColor;
      ctx.fill();

      rafId = window.requestAnimationFrame(draw);
    };

    rafId = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [isDesktopPointer, prefersReducedMotion, isLowEnd]);

  if (!isDesktopPointer || prefersReducedMotion || isLowEnd) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed right-2 top-[70px] z-[55] hidden select-none lg:block"
    >
      <canvas ref={canvasRef} />
    </div>
  );
}
