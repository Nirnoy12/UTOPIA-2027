"use client";

import { motion, useSpring } from "framer-motion";
import Link from "next/link";
import type { PointerEvent } from "react";
import type { EventItem } from "@/data/events";
import { cn } from "@/lib/utils";

interface EventCardProps {
  event: EventItem;
  index: number;
}

export function EventCard({ event, index }: EventCardProps) {
  const rotateX = useSpring(0, { stiffness: 220, damping: 20 });
  const rotateY = useSpring(0, { stiffness: 220, damping: 20 });

  function handlePointerMove(pointer: PointerEvent<HTMLElement>) {
    const rect = pointer.currentTarget.getBoundingClientRect();
    const px = (pointer.clientX - rect.left) / rect.width - 0.5;
    const py = (pointer.clientY - rect.top) / rect.height - 0.5;
    rotateY.set(px * 10);
    rotateX.set(-py * 10);
  }

  function resetTilt() {
    rotateX.set(0);
    rotateY.set(0);
  }

  const featured = event.featured;

  return (
    <motion.article
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      className={cn(
        "group relative flex h-full min-h-[22rem] flex-col justify-between gap-10 rounded-md border p-7 transition-colors duration-500",
        featured ? "border-ember/60 bg-surface" : "border-foreground/12 bg-surface/60 hover:border-foreground/40",
        event.isTBA && "border-dashed",
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <span className="font-display text-4xl leading-none text-ember">{event.serial}</span>
        <span className="rounded-full border border-foreground/25 px-3 py-1 font-body text-[11px] uppercase tracking-[0.16em] text-foreground/70">
          {event.isTBA ? "TBA" : event.category}
        </span>
      </div>

      <div className="flex flex-col gap-3">
        <Link
          href={`/events/${event.slug}`}
          data-cursor="action"
          className="font-display text-3xl uppercase leading-[0.95] after:absolute after:inset-0 after:content-[''] md:text-4xl"
        >
          {event.title}
        </Link>
        <p className="text-sm text-jade">{event.subtitle}</p>
        <p className="text-sm leading-relaxed text-foreground/65">{event.tagline}</p>
      </div>

      <dl className="grid grid-cols-2 gap-4 border-t border-foreground/12 pt-5 font-body text-xs uppercase tracking-[0.12em] text-foreground/60">
        <div>
          <dt className="text-foreground/40">Date</dt>
          <dd className="mt-1 text-foreground/85">{event.dateLabel}</dd>
        </div>
        <div>
          <dt className="text-foreground/40">Prize</dt>
          <dd className="mt-1 text-foreground/85">{event.prizePool}</dd>
        </div>
      </dl>

      <span aria-hidden className="absolute right-6 top-24 font-body text-xs text-foreground/30">
        {String(index + 1).padStart(2, "0")}
      </span>
    </motion.article>
  );
}
