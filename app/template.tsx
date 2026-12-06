"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";
import { MOTION_TOKENS } from "@/lib/motion";
import { useDeviceTier } from "@/lib/useDeviceTier";

export default function Template({ children }: { children: ReactNode }) {
  const { tier, prefersReducedMotion } = useDeviceTier();

  if (prefersReducedMotion || tier === "reduced") {
    return <>{children}</>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: tier === "desktop" ? 12 : 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: tier === "desktop" ? 0.4 : 0.22,
        ease: MOTION_TOKENS.easings.enter,
      }}
    >
      {children}
    </motion.div>
  );
}
