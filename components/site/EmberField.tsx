"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

interface Ember {
  x: number;
  y: number;
  radius: number;
  drift: number;
  sway: number;
  hue: "ember" | "jade" | "bone";
  phase: number;
}

const HUE_RGB: Record<Ember["hue"], string> = {
  ember: "255,90,43",
  jade: "111,224,194",
  bone: "242,237,227",
};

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

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pointer = { x: -9999, y: -9999 };
    let embers: Ember[] = [];
    let width = 0;
    let height = 0;
    let frame = 0;

    const createEmber = (): Ember => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 1.8 + 0.4,
      drift: -(Math.random() * 0.35 + 0.12),
      sway: (Math.random() - 0.5) * 0.25,
      hue: Math.random() > 0.82 ? "jade" : Math.random() > 0.45 ? "ember" : "bone",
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
        if (distance < 120 && distance > 0) {
          const push = ((120 - distance) / distance) * 0.04;
          ember.x += dx * push * 10;
          ember.y += dy * push * 10;
        }

        if (ember.y < -10) {
          ember.y = height + 10;
          ember.x = Math.random() * width;
        }

        const flicker = 0.55 + Math.sin(time / 600 + ember.phase) * 0.35;
        context.beginPath();
        context.fillStyle = `rgba(${HUE_RGB[ember.hue]},${flicker * 0.9})`;
        context.arc(ember.x, ember.y, ember.radius, 0, Math.PI * 2);
        context.fill();
      }
    };

    const loop = (time: number) => {
      draw(time);
      frame = requestAnimationFrame(loop);
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(180, Math.round((density * width * height) / (1280 * 720)) + 12);
      embers = Array.from({ length: count }, createEmber);
      if (reducedMotion) draw(0);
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

    resize();
    if (!reducedMotion) frame = requestAnimationFrame(loop);
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerout", handlePointerLeave);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerout", handlePointerLeave);
    };
  }, [density]);

  return <canvas ref={canvasRef} aria-hidden className={cn("pointer-events-none absolute inset-0 h-full w-full", className)} />;
}
