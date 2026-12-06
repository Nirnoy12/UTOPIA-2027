"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import { SponsorBanner } from "@/components/sections/SponsorBanner";
import { Badge } from "@/components/ui/Badge";
import { ImageWithText } from "@/components/ui/ImageWithText";
import { Modal } from "@/components/ui/Modal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TabOption, Tabs } from "@/components/ui/Tabs";
import { TBA } from "@/components/ui/TBA";
import {
  GALLERY_CATEGORIES,
  GALLERY_DATA,
  GALLERY_YEARS,
  GalleryCategory,
} from "@/data/gallery";
import { cn } from "@/lib/utils";

export function GalleryArchive() {
  const [yearFilter, setYearFilter] = useState<"All" | "2026" | "2025" | "2024">("All");
  const [catFilter, setCatFilter] = useState<"All" | GalleryCategory>("All");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const yearTabs: Array<TabOption<"All" | "2026" | "2025" | "2024">> = GALLERY_YEARS.map(
    (y) => ({ id: y, label: y === "All" ? "All Years" : y })
  );

  const catTabs: Array<TabOption<"All" | GalleryCategory>> = GALLERY_CATEGORIES.map((c) => ({
    id: c,
    label: c,
  }));

  const items = useMemo(
    () =>
      GALLERY_DATA.filter((item) => {
        if (yearFilter !== "All" && item.year !== yearFilter) return false;
        if (catFilter !== "All" && item.category !== catFilter) return false;
        return true;
      }),
    [yearFilter, catFilter]
  );

  const activeItem = activeIndex !== null ? items[activeIndex] ?? null : null;

  useEffect(() => {
    if (activeIndex === null || items.length === 0) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        setActiveIndex((prev) => (prev === null ? null : (prev + 1) % items.length));
      } else if (e.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + items.length) % items.length
        );
      }
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeIndex, items.length]);

  return (
    <div>
      <section className="border-b border-border bg-bg pb-12 pt-12 sm:pb-16 sm:pt-20">
        <div className="mx-auto max-w-container px-4 sm:px-6 lg:px-8">
          <SectionHeading
            as="h1"
            eyebrow="Visual Archive (Placeholder Visuals)"
            title="Moments from the main stage and courtyard."
            description="Filter across past editions and categories. Select any frame to open the full keyboard-navigable lightbox."
          />

          <div className="mt-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <Tabs
              items={yearTabs}
              value={yearFilter}
              onChange={(val) => {
                setYearFilter(val);
                setActiveIndex(null);
              }}
              layoutId="gallery-year-pill"
              ariaLabel="Filter gallery by year"
            />
            <Tabs
              items={catTabs}
              value={catFilter}
              onChange={(val) => {
                setCatFilter(val);
                setActiveIndex(null);
              }}
              layoutId="gallery-cat-pill"
              ariaLabel="Filter gallery by category"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-container px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        {items.length === 0 ? (
          <TBA
            badgeText="No Matching Frames"
            title="No archive frames match that year and category"
            description="Reset one of the filters above to explore the visual archive. Real 2026 & 2027 photos will populate here soon."
          />
        ) : (
          <div className="columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-3">
            {items.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                data-cursor="view"
                aria-label={`Open ${item.title} in lightbox`}
                className="block w-full break-inside-avoid text-left focus-visible:outline-accent"
              >
                <ImageWithText
                  src={item.src}
                  alt={item.alt}
                  width={item.width}
                  height={item.height}
                  variant="floorFade"
                  aspectClassName={cn(
                    item.aspect === "portrait"
                      ? "aspect-[4/5]"
                      : item.aspect === "square"
                        ? "aspect-square"
                        : "aspect-[3/2]"
                  )}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                >
                  <div className="flex items-end justify-between gap-3">
                    <div className="space-y-1.5">
                      <Badge variant="accent">
                        {item.year} • {item.category}
                      </Badge>
                      <h2 className="font-display text-lg font-semibold text-ink">
                        {item.title}
                      </h2>
                      <p className="text-xs text-ink-muted">{item.caption}</p>
                    </div>
                    <span
                      aria-hidden="true"
                      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-pill border border-border-strong bg-bg/75 text-ink"
                    >
                      <Maximize2 className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </ImageWithText>
              </button>
            ))}
          </div>
        )}
      </section>

      <Modal
        open={activeItem !== null}
        onClose={() => setActiveIndex(null)}
        title={activeItem?.title || "Gallery Lightbox"}
      >
        {activeItem && (
          <div className="flex flex-col">
            <div className="relative flex max-h-[70vh] items-center justify-center bg-bg">
              <Image
                src={activeItem.src}
                alt={activeItem.alt}
                width={activeItem.width}
                height={activeItem.height}
                className="max-h-[70vh] w-auto object-contain"
              />
            </div>
            <div className="flex flex-col justify-between gap-4 border-t border-border bg-surface p-5 sm:flex-row sm:items-center sm:px-6">
              <div className="space-y-1">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
                  {activeItem.year} • {activeItem.category}
                </p>
                <h3 className="font-display text-lg font-semibold text-ink">
                  {activeItem.title}
                </h3>
                <p className="text-sm text-ink-muted">{activeItem.caption}</p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((prev) =>
                      prev === null ? null : (prev - 1 + items.length) % items.length
                    )
                  }
                  aria-label="Previous image"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-pill border border-border-strong bg-surface-elevated text-ink transition-colors hover:border-accent hover:text-accent"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <span className="min-w-[3.5rem] text-center font-mono text-xs text-ink-muted tabular-nums-strict">
                  {(activeIndex ?? 0) + 1} / {items.length}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((prev) =>
                      prev === null ? null : (prev + 1) % items.length
                    )
                  }
                  aria-label="Next image"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-pill border border-border-strong bg-surface-elevated text-ink transition-colors hover:border-accent hover:text-accent"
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
