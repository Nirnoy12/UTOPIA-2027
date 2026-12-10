"use client";

import { motion } from "framer-motion";

interface SplitWordsProps {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  immediate?: boolean;
}

export function SplitWords({ text, className, delay = 0, stagger = 0.07, immediate = false }: SplitWordsProps) {
  const words = text.split(" ");

  return (
    <span className={className}>
      {words.map((word, index) => {
        const wordMotion = {
          initial: { y: "110%" },
          transition: { duration: 1, delay: delay + index * stagger, ease: [0.16, 1, 0.3, 1] as const },
        };
        return (
          <span key={`${word}-${index}`} className="-mb-[0.08em] inline-block overflow-hidden pb-[0.08em] align-bottom">
            <motion.span
              className="inline-block"
              {...wordMotion}
              {...(immediate
                ? { animate: { y: "0%" } }
                : { whileInView: { y: "0%" }, viewport: { once: true } })}
            >
              {word}
            </motion.span>
            {index < words.length - 1 ? "\u00A0" : null}
          </span>
        );
      })}
    </span>
  );
}
