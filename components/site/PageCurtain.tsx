"use client";

import { motion } from "framer-motion";
import { usePathname } from "next/navigation";

interface CurtainShape {
  from: string;
  to: string;
}

/* Each route closes its curtain into a different shape, so every page arrives with its own transition. */
const CURTAIN_BY_SECTION: Record<string, CurtainShape> = {
  home: { from: "inset(0% 0% 0% 0%)", to: "inset(0% 0% 100% 0%)" },
  about: { from: "circle(150% at 50% 50%)", to: "circle(0% at 50% 50%)" },
  events: { from: "inset(0% 0% 0% 0%)", to: "inset(0% 100% 0% 0%)" },
  schedule: { from: "inset(0% 0% 0% 0%)", to: "inset(50% 0% 50% 0%)" },
  gallery: { from: "inset(0% 0% 0% 0%)", to: "inset(0% 0% 0% 100%)" },
  sponsors: { from: "circle(150% at 100% 100%)", to: "circle(0% at 100% 100%)" },
  team: { from: "inset(0% 0% 0% 0%)", to: "inset(0% 50% 0% 50%)" },
  contact: { from: "circle(150% at 50% 100%)", to: "circle(0% at 50% 100%)" },
};

const DEFAULT_CURTAIN = CURTAIN_BY_SECTION.home;
const CURTAIN_EASE = [0.76, 0, 0.24, 1] as const;

export function PageCurtain() {
  const pathname = usePathname();
  const section = pathname.split("/").filter(Boolean)[0] ?? "home";
  const shape = CURTAIN_BY_SECTION[section] ?? DEFAULT_CURTAIN;

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[150] flex items-center justify-center bg-ember"
      initial={{ clipPath: shape.from }}
      animate={{ clipPath: shape.to }}
      transition={{ duration: 1, delay: 0.05, ease: CURTAIN_EASE }}
    >
      <span className="font-display text-sm uppercase tracking-[0.3em] text-on-ember">{section.replace(/-/g, " ")}</span>
    </motion.div>
  );
}
