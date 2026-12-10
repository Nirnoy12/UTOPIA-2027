"use client";

import { motion, type MotionValue, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const MANIFESTO = "We do not run a festival. We build one courtyard where forty-five colleges become one stage.";
const WORDS = MANIFESTO.split(" ");

function ScrollWord({ word, progress, start, end }: { word: string; progress: MotionValue<number>; start: number; end: number }) {
  const opacity = useTransform(progress, [start, end], [0.15, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block">
      {word}{" "}
    </motion.span>
  );
}

export function Manifesto() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start 0.85", "end 0.5"] });

  return (
    <section ref={sectionRef} className="px-6 py-40 md:px-10 md:py-56">
      <p className="mb-12 font-body text-xs uppercase tracking-[0.22em] text-jade">01 — Manifesto</p>
      <p className="max-w-6xl font-display text-[clamp(2rem,4.6vw,5rem)] uppercase leading-[1.08]">
        {WORDS.map((word, index) => (
          <ScrollWord
            key={`${word}-${index}`}
            word={word}
            progress={scrollYProgress}
            start={index / WORDS.length}
            end={(index + 1) / WORDS.length}
          />
        ))}
      </p>
    </section>
  );
}
