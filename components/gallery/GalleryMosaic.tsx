"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";
import { SplitWords } from "@/components/site/SplitWords";
import { GALLERY_CATEGORIES, GALLERY_DATA, type GalleryCategory } from "@/data/gallery";
import { cn } from "@/lib/utils";

type Filter = "All" | GalleryCategory;

const ASPECT_CLASS = {
  portrait: "aspect-[3/4]",
  landscape: "aspect-[4/3]",
  square: "aspect-square",
} as const;

export function GalleryMosaic() {
  const [filter, setFilter] = useState<Filter>("All");
  const [openId, setOpenId] = useState<string | null>(null);

  const items = filter === "All" ? GALLERY_DATA : GALLERY_DATA.filter((item) => item.category === filter);
  const openItem = GALLERY_DATA.find((item) => item.id === openId) ?? null;

  useEffect(() => {
    if (!openItem) return;
    function handleKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpenId(null);
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [openItem]);

  return (
    <section className="px-6 pb-32 pt-40 md:px-10">
      <header className="flex flex-col gap-8">
        <p className="font-body text-xs uppercase tracking-[0.22em] text-jade">Archive · 2026 edition</p>
        <h1 className="font-display text-[clamp(4rem,14vw,13rem)] uppercase leading-[0.85]">
          <SplitWords text="Gallery" immediate stagger={0.12} />
        </h1>
      </header>

      <div role="group" aria-label="Filter photos by category" className="mt-12 flex flex-wrap gap-2 border-y border-foreground/15 py-5">
        {GALLERY_CATEGORIES.map((category) => {
          const active = category === filter;
          return (
            <button
              key={category}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(category)}
              data-cursor="action"
              className={cn(
                "relative rounded-full px-5 py-2 font-body text-sm uppercase tracking-[0.14em] transition-colors duration-500",
                active ? "bg-jade text-on-ember" : "text-foreground/70 hover:text-foreground",
              )}
            >
              {category}
            </button>
          );
        })}
      </div>

      <motion.ul layout className="mt-12 columns-1 gap-5 sm:columns-2 lg:columns-3">
        <AnimatePresence mode="popLayout">
          {items.map((item, index) => (
            <motion.li
              key={item.id}
              layout
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.8, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="mb-5 break-inside-avoid"
            >
              <button
                type="button"
                onClick={() => setOpenId(item.id)}
                data-cursor="action"
                aria-label={`Open ${item.title}`}
                className={cn("group relative block w-full overflow-hidden rounded-md", ASPECT_CLASS[item.aspect])}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
                  className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                />
                <span className="absolute inset-x-0 bottom-0 flex translate-y-full flex-col gap-1 bg-gradient-to-t from-background to-transparent p-5 text-left transition-transform duration-500 group-hover:translate-y-0">
                  <span className="font-display text-2xl uppercase leading-none">{item.title}</span>
                  <span className="text-sm text-foreground/70">{item.caption}</span>
                </span>
              </button>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      <AnimatePresence>
        {openItem && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={openItem.title}
            className="fixed inset-0 z-50 flex items-center justify-center bg-background/95 p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpenId(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="relative flex max-h-full w-full max-w-5xl flex-col gap-5"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-md">
                <Image src={openItem.src} alt={openItem.alt} fill sizes="90vw" className="object-contain" />
              </div>
              <div className="flex items-end justify-between gap-6">
                <div>
                  <p className="font-display text-3xl uppercase">{openItem.title}</p>
                  <p className="text-foreground/70">{openItem.caption}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setOpenId(null)}
                  data-cursor="action"
                  className="rounded-full border border-foreground/30 px-5 py-2 font-body text-sm uppercase tracking-[0.14em] transition-colors hover:border-ember hover:text-ember"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
