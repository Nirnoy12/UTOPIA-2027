"use client";

import { AnimatePresence, motion, useSpring } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useState, type PointerEvent } from "react";
import { Reveal } from "@/components/site/Reveal";
import { SplitWords } from "@/components/site/SplitWords";
import { GALLERY_DATA } from "@/data/gallery";
import { EVENTS_DATA } from "@/data/events";

const FEATURED = EVENTS_DATA.filter((event) => event.featured);

export function FeaturedEvents() {
  const [hovered, setHovered] = useState<number | null>(null);
  const previewX = useSpring(0, { stiffness: 240, damping: 28, mass: 0.4 });
  const previewY = useSpring(0, { stiffness: 240, damping: 28, mass: 0.4 });

  function handlePointerMove(event: PointerEvent<HTMLElement>) {
    previewX.set(event.clientX + 32);
    previewY.set(event.clientY - 140);
  }

  const previewImage = hovered !== null ? GALLERY_DATA[hovered % GALLERY_DATA.length] : null;

  return (
    <section onPointerMove={handlePointerMove} className="relative px-6 py-32 md:px-10 md:py-44">
      <div className="mb-16 flex flex-wrap items-end justify-between gap-8">
        <div>
          <p className="font-body text-xs uppercase tracking-[0.22em] text-jade">03 — Featured Events</p>
          <h2 className="mt-4 font-display text-[clamp(2.5rem,7vw,6.5rem)] uppercase leading-[0.9]">
            <SplitWords text="Two nights. Nine stages." />
          </h2>
        </div>
        <Link href="/events" data-cursor="action" className="font-body text-sm uppercase tracking-[0.16em] text-foreground/70 transition-colors hover:text-ember">
          All events →
        </Link>
      </div>

      <ul className="border-t border-foreground/15">
        {FEATURED.map((event, index) => (
          <Reveal key={event.id} delay={index * 0.06} y={24}>
            <li className="border-b border-foreground/15">
              <Link
                href={`/events/${event.slug}`}
                data-cursor="action"
                onPointerEnter={() => setHovered(index)}
                onPointerLeave={() => setHovered(null)}
                onFocus={() => setHovered(index)}
                onBlur={() => setHovered(null)}
                className="group grid gap-4 py-8 transition-transform duration-700 hover:translate-x-3 md:grid-cols-[90px_1fr_auto] md:items-center md:gap-10 md:py-10"
              >
                <span className="font-body text-sm tracking-[0.2em] text-ember">{event.serial}</span>
                <span className="flex flex-col gap-2">
                  <span className="font-display text-[clamp(2rem,5vw,4.5rem)] uppercase leading-none transition-colors duration-500 group-hover:text-ember">
                    {event.title}
                  </span>
                  <span className="text-foreground/60">{event.subtitle}</span>
                </span>
                <span className="font-body text-sm uppercase tracking-[0.14em] text-foreground/60">{event.dateLabel}</span>
              </Link>
            </li>
          </Reveal>
        ))}
      </ul>

      <AnimatePresence>
        {previewImage && (
          <motion.div
            key={previewImage.id}
            aria-hidden
            className="pointer-events-none fixed left-0 top-0 z-30 hidden h-64 w-52 overflow-hidden rounded-md md:block"
            style={{ x: previewX, y: previewY }}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85 }}
            transition={{ duration: 0.4 }}
          >
            <Image src={previewImage.src} alt="" fill sizes="208px" className="object-cover" />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
