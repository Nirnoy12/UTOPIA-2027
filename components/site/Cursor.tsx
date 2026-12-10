"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

type CursorMode = "idle" | "link" | "action";

const RING_SCALE: Record<CursorMode, number> = { idle: 1, link: 1.6, action: 2.6 };

export function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [mode, setMode] = useState<CursorMode>("idle");
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 380, damping: 30, mass: 0.6 });
  const ringY = useSpring(y, { stiffness: 380, damping: 30, mass: 0.6 });

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!finePointer.matches) return;

    setEnabled(true);
    document.documentElement.classList.add("has-custom-cursor");

    const move = (event: PointerEvent) => {
      x.set(event.clientX);
      y.set(event.clientY);
    };

    const over = (event: PointerEvent) => {
      const target = event.target instanceof Element ? event.target : null;
      if (target?.closest("[data-cursor]")) {
        setMode("action");
      } else if (target?.closest("a, button")) {
        setMode("link");
      } else {
        setMode("idle");
      }
    };

    window.addEventListener("pointermove", move);
    document.addEventListener("pointerover", over);

    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerover", over);
      document.documentElement.classList.remove("has-custom-cursor");
    };
  }, [x, y]);

  if (!enabled) return null;

  return (
    <>
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[200] -ml-1 -mt-1 h-2 w-2 rounded-full bg-foreground mix-blend-difference"
        style={{ x, y }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[199] -ml-6 -mt-6 h-12 w-12 rounded-full border border-jade"
        style={{ x: ringX, y: ringY }}
        animate={{
          scale: RING_SCALE[mode],
          backgroundColor: mode === "action" ? "rgba(111,224,194,0.9)" : "rgba(111,224,194,0)",
        }}
        transition={{ type: "spring", stiffness: 300, damping: 26 }}
      />
    </>
  );
}
