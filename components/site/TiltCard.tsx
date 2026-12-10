"use client";

import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { useState, type PointerEvent, type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
}

/* Pointer tilt plus a cursor-following spotlight. Mouse only, and flat under reduced motion. */
export function TiltCard({ children, className, maxTilt = 7 }: TiltCardProps) {
  const reduceMotion = useReducedMotion();
  const [hovering, setHovering] = useState(false);
  const pointerX = useMotionValue(0.5);
  const pointerY = useMotionValue(0.5);
  const spotX = useMotionValue(0);
  const spotY = useMotionValue(0);

  const springConfig = { stiffness: 180, damping: 18, mass: 0.6 };
  const rotateX = useSpring(useTransform(pointerY, [0, 1], [maxTilt, -maxTilt]), springConfig);
  const rotateY = useSpring(useTransform(pointerX, [0, 1], [-maxTilt, maxTilt]), springConfig);
  const spotlight = useMotionTemplate`radial-gradient(420px circle at ${spotX}px ${spotY}px, rgb(var(--foreground) / 0.1), transparent 70%)`;

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (reduceMotion || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    const localX = event.clientX - rect.left;
    const localY = event.clientY - rect.top;
    pointerX.set(localX / rect.width);
    pointerY.set(localY / rect.height);
    spotX.set(localX);
    spotY.set(localY);
    setHovering(true);
  }

  function handlePointerLeave() {
    pointerX.set(0.5);
    pointerY.set(0.5);
    setHovering(false);
  }

  return (
    <motion.div
      className={cn("relative", className)}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      {children}
      <motion.span
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[inherit]"
        style={{ background: spotlight }}
        animate={{ opacity: hovering ? 1 : 0 }}
        transition={{ duration: 0.4 }}
      />
    </motion.div>
  );
}
