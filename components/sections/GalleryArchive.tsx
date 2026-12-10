"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useCallback, useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, Sparkles } from "lucide-react";
import { RouteIntro } from "@/components/motion/RouteIntro";
import { SponsorBanner } from "@/components/sections/SponsorBanner";
import { Modal } from "@/components/ui/Modal";
import { TBA } from "@/components/ui/TBA";
import {
  GALLERY_CATEGORIES,
  GALLERY_DATA,
  GALLERY_YEARS,
  GalleryCategory,
  GalleryItem,
} from "@/data/gallery";
import { useDeviceCapabilities } from "@/lib/motion";
import { cn } from "@/lib/utils";

const CurvedGalleryCanvas = dynamic(
  () => import("@/components/webgl/CurvedGalleryCanvas").then((mod) => mod.CurvedGalleryCanvas),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[440px] items-center justify-center rounded-[1.5rem] border border-[#fcf6ea]/15 bg-[#070910] font-mono text-xs uppercase tracking-[0.22em] text-[#fcf6ea]/65 lg:h-[540px]">
        Calibrating Curved 3D Exhibition Room…
      </div>
    ),
  }
);

export function GalleryArchive() {
  const [selectedYear, setSelectedYear] = useState<"All" | "2026" | "2025" | "2024">("All");
  const [selectedCategory, setSelectedCategory] = useState<"All" | GalleryCategory>("All");
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const { isDesktopPointer, prefersReducedMotion, enableWebGL } = useDeviceCapabilities();

  const filteredItems = useMemo(() => {
    return GALLERY_DATA.filter((item) => {
      const yearMatch = selectedYear === "All" || item.year === selectedYear;
      const catMatch = selectedCategory === "All" || item.category === selectedCategory;
      return yearMatch && catMatch;
    });
  }, [selectedYear, selectedCategory]);

  useEffect(() => {
    setActiveIndex(0);
  }, [selectedYear, selectedCategory]);

  const stepLightbox = useCallback(
    (dir: -1 | 1) => {
      if (!lightboxItem || filteredItems.length === 0) return;
      const idx = filteredItems.findIndex((i) => i.id === lightboxItem.id);
      const nextIdx = (idx + dir + filteredItems.length) % filteredItems.length;
      setLightboxItem(filteredItems[nextIdx]);
      setActiveIndex(nextIdx);
    },
    [filteredItems, lightboxItem]
  );

  useEffect(() => {
    if (!lightboxItem) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") stepLightbox(-1);
      if (e.key === "ArrowRight") stepLightbox(1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxItem, stepLightbox]);

  const activeFrame = filteredItems[activeIndex] ?? filteredItems[0];

  return (
    <div className="overflow-x-clip bg-[#070910] text-[#fcf6ea]">
      <RouteIntro
        variant="iris-portal"
        chapterCode="05"
        label="Exhibition Cylinder"
      />

      {/* 1. Nocturne Curved 3D Exhibition Room Header */}
      <section className="mx-auto max-w-[1360px] px-4 pb-12 pt-28 sm:px-6 sm:pt-36 lg:px-10">
        <div className="flex flex-col justify-between gap-6 border-b border-[#fcf6ea]/15 pb-8 lg:flex-row lg:items-end">
          <div className="space-y-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-highlight/40 bg-highlight/12 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-highlight">
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              Past Editions Exhibition
            </span>
            <h1
              className="font-display font-extrabold uppercase leading-[0.88] tracking-[-0.04em] text-[#fcf6ea]"
              style={{ fontSize: "clamp(2.6rem, 6vw, 5.4rem)" }}
            >
              Walk the Oval Memory Wall.
            </h1>
            <p className="max-w-2xl text-sm leading-relaxed text-[#fcf6ea]/75 sm:text-base">
              Drag horizontally across the curved 3D cylinder or scrub the archive comb below to inspect past UTOPIA stage moments, cyphers, and behind-the-scenes frames.
            </p>
          </div>

          {/* Year & Category Filters */}
          <div className="flex flex-col items-start gap-2.5 lg:items-end">
            <div className="flex flex-wrap gap-1.5">
              {GALLERY_YEARS.map((y) => (
                <button
                  key={y}
                  type="button"
                  onClick={() => setSelectedYear(y)}
                  className={cn(
                    "rounded-full px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider transition-colors",
                    selectedYear === y
                      ? "bg-[#fcf6ea] text-[#07090f]"
                      : "border border-[#fcf6ea]/20 text-[#fcf6ea]/70 hover:text-[#fcf6ea]"
                  )}
                >
                  {y}
                </button>
              ))}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {GALLERY_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={cn(
                    "rounded-full px-3 py-1 text-xs font-medium transition-colors",
                    selectedCategory === cat
                      ? "bg-highlight text-[#07090f] font-semibold"
                      : "border border-[#fcf6ea]/15 bg-[#fcf6ea]/[0.04] text-[#fcf6ea]/75 hover:border-[#fcf6ea]/35"
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 2. Signature Interactive 3D Exhibition Cylinder (Desktop) / Swipe Filmstrip (Mobile) */}
        {filteredItems.length > 0 && (
          <div className="mt-10 space-y-6">
            {isDesktopPointer && enableWebGL && !prefersReducedMotion ? (
              <CurvedGalleryCanvas
                items={filteredItems}
                activeIndex={activeIndex}
                onSelectIndex={setActiveIndex}
                onOpenLightbox={setLightboxItem}
              />
            ) : (
              <div className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4">
                {filteredItems.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setActiveIndex(idx);
                      setLightboxItem(item);
                    }}
                    className="relative aspect-[4/5] w-[76vw] shrink-0 snap-center overflow-hidden rounded-3xl border border-[#fcf6ea]/20 bg-[#0d111d] text-left"
                  >
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      sizes="76vw"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#070910] via-transparent to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-4">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-highlight">
                        {item.year} · {item.category}
                      </span>
                      <p className="mt-0.5 font-display text-lg font-bold text-[#fcf6ea]">
                        {item.title}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            )}

            {/* Monet-Inspired Comb Timeline Scrubber + Active Plaque Bar */}
            <div className="rounded-2xl border border-[#fcf6ea]/15 bg-[#0d111d]/80 p-4 backdrop-blur-xl sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-highlight">
                    Frame {String(activeIndex + 1).padStart(2, "0")} /{" "}
                    {String(filteredItems.length).padStart(2, "0")} · {activeFrame?.year}
                  </span>
                  <h2 className="mt-0.5 font-display text-xl font-bold text-[#fcf6ea]">
                    {activeFrame?.title}
                  </h2>
                </div>

                {activeFrame && (
                  <button
                    type="button"
                    onClick={() => setLightboxItem(activeFrame)}
                    className="inline-flex items-center gap-2 rounded-full bg-[#fcf6ea] px-4 py-2 text-xs font-semibold text-[#07090f] transition-transform hover:scale-105"
                  >
                    <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                    Inspect Full Frame
                  </button>
                )}
              </div>

              {/* Comb Tick Timeline Selector */}
              <div className="mt-4 flex items-end gap-1.5 overflow-x-auto pb-1">
                {filteredItems.map((item, idx) => {
                  const active = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`Focus ${item.title}`}
                      className="group flex flex-1 min-w-[38px] flex-col items-center gap-1.5 py-1"
                    >
                      <span
                        className={cn(
                          "w-full rounded-full transition-all duration-300",
                          active ? "h-5 bg-highlight" : "h-2.5 bg-[#fcf6ea]/25 group-hover:bg-[#fcf6ea]/55"
                        )}
                      />
                      <span
                        className={cn(
                          "font-mono text-[9px] uppercase tracking-wider",
                          active ? "font-bold text-highlight" : "text-[#fcf6ea]/50"
                        )}
                      >
                        {item.year}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </section>

      {/* 3. Exhibition Print Archive Grid */}
      <section className="border-t border-[#fcf6ea]/15 bg-[#0a0d16] py-16 sm:py-20">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {filteredItems.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                data-cursor="view"
                onClick={() => {
                  setActiveIndex(idx);
                  setLightboxItem(item);
                }}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#fcf6ea]/15 bg-[#070910] text-left transition-all duration-300 hover:-translate-y-1 hover:border-highlight/60"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070910] via-transparent to-transparent" />
                </div>
                <div className="p-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-highlight">
                    {item.year} · {item.category}
                  </p>
                  <h3 className="mt-1 font-display text-lg font-bold text-[#fcf6ea]">
                    {item.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs text-[#fcf6ea]/70">{item.caption}</p>
                </div>
              </button>
            ))}
          </div>

          <div className="mt-12">
            <TBA
              badgeText="2027 Press Reels"
              title="UTOPIA 2027 Real Photo Reel Coming Live In-Fest"
              description="Our student photography and Chalachitra film crew will stream curated moments right into this 3D archive."
            />
          </div>
        </div>
      </section>

      {/* Accessible Lightbox Modal */}
      <Modal
        open={Boolean(lightboxItem)}
        onClose={() => setLightboxItem(null)}
        title={lightboxItem?.title ?? "Gallery Frame"}
      >
        {lightboxItem && (
          <div className="space-y-4">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#070910]">
              <Image
                src={lightboxItem.src}
                alt={lightboxItem.alt}
                fill
                sizes="(max-width: 768px) 95vw, 900px"
                className="object-contain"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
                  {lightboxItem.year} · {lightboxItem.category}
                </p>
                <p className="mt-1 text-sm text-ink-muted">{lightboxItem.caption}</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => stepLightbox(-1)}
                  aria-label="Previous gallery image"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-ink/25 text-ink hover:bg-highlight"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => stepLightbox(1)}
                  aria-label="Next gallery image"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-ink/25 text-ink hover:bg-highlight"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        )}
      </Modal>

      <SponsorBanner />
    </div>
  );
}
