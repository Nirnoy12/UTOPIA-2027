"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

type EmberHue = "ember" | "jade" | "foreground";

interface Ember {
  x: number;
  y: number;
  radius: number;
  drift: number;
  sway: number;
  hue: EmberHue;
  phase: number;
}

interface Palette {
  ember: string;
  jade: string;
  foreground: string;
}

const MAX_EMBERS = 90;
const POINTER_RADIUS = 120;

function readPalette(element: HTMLElement): Palette {
  const style = getComputedStyle(element);
  const channels = (name: string) => style.getPropertyValue(name).trim().replace(/\s+/g, ",");
  return { ember: channels("--ember"), jade: channels("--jade"), foreground: channels("--foreground") };
}

interface EmberFieldProps {
  className?: string;
  density?: number;
}

export function EmberField({ className, density = 60 }: EmberFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pointer = { x: -9999, y: -9999 };
    let palette = readPalette(canvas);
    let embers: Ember[] = [];
    let width = 0;
    let height = 0;
    let frame = 0;
    let inView = true;

    const createEmber = (): Ember => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 1.8 + 0.4,
      drift: -(Math.random() * 0.35 + 0.12),
      sway: (Math.random() - 0.5) * 0.25,
      hue: Math.random() > 0.82 ? "jade" : Math.random() > 0.45 ? "ember" : "foreground",
      phase: Math.random() * Math.PI * 2,
    });

    const draw = (time: number) => {
      context.clearRect(0, 0, width, height);
      for (const ember of embers) {
        ember.y += ember.drift;
        ember.x += ember.sway + Math.sin(time / 1000 + ember.phase) * 0.15;

        const dx = ember.x - pointer.x;
        const dy = ember.y - pointer.y;
        const distance = Math.hypot(dx, dy);
        if (distance < POINTER_RADIUS && distance > 0) {
          const push = ((POINTER_RADIUS - distance) / distance) * 0.04;
          ember.x += dx * push * 10;
          ember.y += dy * push * 10;
        }

        if (ember.y < -10) {
          ember.y = height + 10;
          ember.x = Math.random() * width;
        }

        const flicker = 0.55 + Math.sin(time / 600 + ember.phase) * 0.35;
        context.beginPath();
        context.fillStyle = `rgba(${palette[ember.hue]},${flicker * 0.9})`;
        context.arc(ember.x, ember.y, ember.radius, 0, Math.PI * 2);
        context.fill();
      }
    };

    const tick = (time: number) => {
      draw(time);
      frame = requestAnimationFrame(tick);
    };

    const start = () => {
      if (!frame && !reduceMotion) frame = requestAnimationFrame(tick);
    };

    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };

    const syncRunning = () => {
      if (inView && !document.hidden) start();
      else stop();
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(MAX_EMBERS, Math.round((density * width * height) / (1280 * 720)) + 12);
      embers = Array.from({ length: count }, createEmber);
      if (reduceMotion) draw(0);
    };

    const handlePointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
    };

    const handlePointerLeave = () => {
      pointer.x = -9999;
      pointer.y = -9999;
    };

    const themeObserver = new MutationObserver(() => {
      palette = readPalette(canvas);
    });
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    const viewObserver = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      syncRunning();
    });
    viewObserver.observe(canvas);

    resize();
    syncRunning();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerout", handlePointerLeave);
    document.addEventListener("visibilitychange", syncRunning);

    return () => {
      stop();
      themeObserver.disconnect();
      viewObserver.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerout", handlePointerLeave);
      document.removeEventListener("visibilitychange", syncRunning);
    };
  }, [density]);

  return <canvas ref={canvasRef} aria-hidden className={cn("pointer-events-none absolute inset-0 h-full w-full", className)} />;
}
