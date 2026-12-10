"use client";

import { motion } from "framer-motion";
import { usePathname } from "next/navigation";

export function PageCurtain() {
  const pathname = usePathname();
  const segment = pathname.split("/").filter(Boolean)[0] ?? "home";
  const label = segment.replace(/-/g, " ");

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[150] flex items-center justify-center bg-ember"
      initial={{ y: "0%" }}
      animate={{ y: "-101%" }}
      transition={{ duration: 0.95, delay: 0.05, ease: [0.76, 0, 0.24, 1] }}
    >
      <span className="font-display text-sm uppercase tracking-[0.3em] text-night">{label}</span>
    </motion.div>
  );
}
