"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { SplitWords } from "@/components/site/SplitWords";
import type { EventItem } from "@/data/events";

interface EventHeroProps {
  event: EventItem;
  imageSrc: string;
}

export function EventHero({ event, imageSrc }: EventHeroProps) {
  return (
    <section className="relative flex min-h-[90svh] flex-col justify-end overflow-hidden px-6 pb-12 pt-40 md:px-10">
      <motion.div
        aria-hidden
        className="absolute inset-0"
        initial={{ clipPath: "inset(0 50% 0 50%)" }}
        animate={{ clipPath: "inset(0 0% 0 0%)" }}
        transition={{ duration: 1.4, delay: 0.2, ease: [0.76, 0, 0.24, 1] }}
      >
        <Image src={imageSrc} alt="" fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-background/10" />
      </motion.div>

      <div className="relative z-10 flex flex-col gap-8">
        <Link
          href="/events"
          data-cursor="action"
          className="w-fit font-body text-xs uppercase tracking-[0.18em] text-jade transition-colors hover:text-foreground"
        >
          ← All events
        </Link>
        <p className="font-body text-sm uppercase tracking-[0.18em] text-ember">
          {event.serial} · {event.category}
          {event.isTBA ? " · Headliner TBA" : ""}
        </p>
        <h1 className="font-display text-[clamp(3.5rem,12vw,11rem)] uppercase leading-[0.86]">
          <SplitWords text={event.title} immediate delay={1} stagger={0.08} />
        </h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.6, duration: 0.9 }}
          className="max-w-2xl text-xl text-foreground/85"
        >
          {event.subtitle}. {event.tagline}
        </motion.p>
      </div>
    </section>
  );
}
