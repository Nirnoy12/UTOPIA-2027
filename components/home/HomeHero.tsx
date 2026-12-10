"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";
import { ButtonLink } from "@/components/site/ButtonLink";
import { Countdown } from "@/components/site/Countdown";
import { EmberField } from "@/components/site/EmberField";
import { SITE_CONFIG, SPONSOR_FORM_URL } from "@/data/site";

const TITLE_LETTERS = "UTOPIA".split("");
const IGNITE_EASE = [0.76, 0, 0.24, 1] as const;

export function HomeHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "28%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section ref={sectionRef} className="stage-dark relative flex min-h-[100svh] flex-col justify-end overflow-hidden px-6 pb-10 pt-32 md:px-10">
      <motion.div
        aria-hidden
        className="absolute inset-0"
        initial={{ clipPath: "circle(0% at 50% 50%)" }}
        animate={{ clipPath: "circle(150% at 50% 50%)" }}
        transition={{ duration: 1.8, delay: 0.3, ease: IGNITE_EASE }}
      >
        <motion.div className="absolute inset-[-10%]" style={{ y: imageY }}>
          <Image
            src="/images/hero/courtyard-night.png"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/55 to-background/20" />
      </motion.div>

      <EmberField density={55} className="z-[1]" />

      <motion.div style={{ opacity: contentOpacity }} className="relative z-10 flex flex-col gap-8">
        <div className="flex flex-wrap items-center gap-3">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.3, duration: 0.8 }}
            className="rounded-full border border-ember/60 bg-background/60 px-4 py-2 font-body text-xs uppercase tracking-[0.16em] text-ember backdrop-blur"
          >
            29–30 January 2027 · Tentative
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4, duration: 0.8 }}
            className="rounded-full border border-foreground/20 bg-background/60 px-4 py-2 font-body text-xs uppercase tracking-[0.16em] text-foreground/80 backdrop-blur"
          >
            Venue TBA
          </motion.span>
        </div>

        <h1 className="font-display text-[clamp(4.5rem,19vw,20rem)] uppercase leading-[0.82]">
          <span className="block overflow-hidden pb-[0.05em]">
            {TITLE_LETTERS.map((letter, index) => (
              <motion.span
                key={`${letter}-${index}`}
                className="inline-block"
                initial={{ y: "115%", rotate: 8 }}
                animate={{ y: "0%", rotate: 0 }}
                transition={{ duration: 1.1, delay: 0.85 + index * 0.07, ease: [0.16, 1, 0.3, 1] }}
              >
                {letter}
              </motion.span>
            ))}
          </span>
          <motion.span
            className="block font-display text-ember"
            initial={{ clipPath: "inset(0 100% 0 0)" }}
            animate={{ clipPath: "inset(0 0% 0 0)" }}
            transition={{ duration: 1.2, delay: 1.7, ease: [0.76, 0, 0.24, 1] }}
          >
            2027
          </motion.span>
          <span className="sr-only">UTOPIA 2027</span>
        </h1>

        <div className="flex flex-wrap items-end justify-between gap-10">
          <div className="flex max-w-xl flex-col gap-8">
            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="text-lg leading-relaxed text-foreground/80 md:text-xl"
            >
              {SITE_CONFIG.hero.subheadline}
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2.15, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap gap-3"
            >
              <ButtonLink href={SPONSOR_FORM_URL} external>
                Become a sponsor
              </ButtonLink>
              <ButtonLink href="/events" variant="ghost">
                Explore events
              </ButtonLink>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.3, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-sm"
          >
            <p className="mb-3 font-body text-xs uppercase tracking-[0.18em] text-jade">Countdown to opening courtyard</p>
            <Countdown />
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
