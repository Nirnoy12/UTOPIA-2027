"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { SplitWords } from "@/components/site/SplitWords";
import { SITE_CONFIG } from "@/data/site";

export function AboutHero() {
  return (
    <section className="grid min-h-[100svh] gap-12 px-6 pb-24 pt-40 md:grid-cols-[1.25fr_1fr] md:items-end md:px-10">
      <div className="flex flex-col gap-10">
        <motion.p
          initial={{ opacity: 0, letterSpacing: "0.5em" }}
          animate={{ opacity: 1, letterSpacing: "0.22em" }}
          transition={{ duration: 1.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="font-body text-xs uppercase text-jade"
        >
          About UTOPIA
        </motion.p>
        <h1 className="font-display text-[clamp(2.75rem,8vw,8rem)] uppercase leading-[0.9]">
          <SplitWords text={SITE_CONFIG.about.heading} immediate delay={0.4} stagger={0.09} />
        </h1>
      </div>

      <motion.div
        initial={{ clipPath: "inset(100% 0 0 0)" }}
        animate={{ clipPath: "inset(0% 0 0 0)" }}
        transition={{ duration: 1.3, delay: 0.5, ease: [0.76, 0, 0.24, 1] }}
        className="relative aspect-[4/5] overflow-hidden rounded-md"
      >
        <Image
          src="/images/gallery/g6.png"
          alt="Hand-painted festival banners and marigold garlands between stone pillars at night"
          fill
          priority
          sizes="(min-width: 768px) 40vw, 100vw"
          className="object-cover"
        />
      </motion.div>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.1, duration: 0.9 }}
        className="max-w-xl text-lg leading-relaxed text-foreground/75 md:col-start-1"
      >
        {SITE_CONFIG.about.body}
      </motion.p>
    </section>
  );
}
