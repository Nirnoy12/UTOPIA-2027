"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Maximize2, MoveHorizontal } from "lucide-react";
import { SponsorBanner } from "@/components/sections/SponsorBanner";
import { useSkin } from "@/components/skins/SkinProvider";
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
import { velocityType } from "@/lib/motion";
import { cn } from "@/lib/utils";

export function GalleryArchive() {
  const { skin } = useSkin();
  const [yearFilter, setYearFilter] = useState<"All" | "2026" | "2025" | "2024">("All");
  const [catFilter, setCatFilter] = useState<"All" | GalleryCategory>("All");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const railRef = useRef<HTMLDivElement>(null);
  const dragStateRef = useRef({ active: false, startX: 0, scrollLeft: 0, moved: false });
  const Divider = skin.motifs.Divider;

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

  const handleRailPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = railRef.current;
    if (!el || e.pointerType !== "mouse") return;
    dragStateRef.current = {
      active: true,
      startX: e.pageX - el.offsetLeft,
      scrollLeft: el.scrollLeft,
      moved: false,
    };
  };

  const handleRailPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = railRef.current;
    if (!el || !dragStateRef.current.active) return;
    const x = e.pageX - el.offsetLeft;
    const delta = x - dragStateRef.current.startX;
    if (Math.abs(delta) > 6) dragStateRef.current.moved = true;
    el.scrollLeft = dragStateRef.current.scrollLeft - delta * 1.15;
    velocityType(el, delta * 20, 2.8);
  };

  const handleRailPointerEnd = () => {
    const el = railRef.current;
    dragStateRef.current.active = false;
    if (el) velocityType(el, 0, 2.8);
  };

  return (
    <div>
      <section className="border-b border-ink bg-bg pb-12 pt-12 sm:pb-16 sm:pt-20">
        <div className="mx-auto max-w-container px-4 sm:px-6 lg:px-8">
          <SectionHeading
            as="h1"
            eyebrow="Clothesline Exhibition • Placeholder Visuals"
            title="Frames pulled from packed stands & open stages."
            description="Drag horizontally across the exhibition twine on desktop, swipe strips on mobile, or select any print to inspect full-size with arrow keys."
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

      <Divider />

      <section className="mx-auto max-w-container px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        {items.length === 0 ? (
          <TBA
            badgeText="No Matching Frames"
            title="No exhibition frames match that filter"
            description="Reset a year or category tab to view all past festival frames. Real 2027 photos will populate cleanly once uploaded."
          />
        ) : (
          <div className="space-y-12">
            {/* Signature Clothesline Draggable Rail */}
            <div className="space-y-3">
              <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
                <span className="inline-flex items-center gap-1.5">
                  <MoveHorizontal className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  Drag Exhibition Rail (Velocity Skew &amp; Rack Focus)
                </span>
                <span>{items.length} Prints</span>
              </div>

              <div className="relative border-t-2 border-dashed border-ink/40 pt-5">
                <div
                  ref={railRef}
                  data-cursor="drag"
                  onPointerDown={handleRailPointerDown}
                  onPointerMove={handleRailPointerMove}
                  onPointerUp={handleRailPointerEnd}
                  onPointerLeave={handleRailPointerEnd}
                  className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-5 select-none lg:cursor-grab lg:active:cursor-grabbing"
                >
                  {items.map((item, idx) => {
                    const dimmed = hoveredId !== null && hoveredId !== item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onPointerEnter={() => setHoveredId(item.id)}
                        onPointerLeave={() => setHoveredId(null)}
                        onClick={() => {
                          if (!dragStateRef.current.moved) setActiveIndex(idx);
                        }}
                        data-cursor="view"
                        aria-label={`Open ${item.title} in lightbox`}
                        className={cn(
                          "group min-w-[78vw] shrink-0 snap-center text-left transition-all duration-fast focus-visible:outline-accent sm:min-w-[44vw] lg:min-w-[23rem]",
                          dimmed && "opacity-70"
                        )}
                      >
                        <ImageWithText
                          src={item.src}
                          alt={item.alt}
                          width={item.width}
                          height={item.height}
                          variant="floorFade"
                          aspectClassName={
                            item.aspect === "portrait" ? "aspect-[4/5]" : "aspect-[4/3]"
                          }
                          sizes="(max-width: 640px) 80vw, 380px"
                          className="border-2 border-ink transition-transform duration-fast group-hover:scale-[1.02]"
                        >
                          <div className="flex items-end justify-between gap-2">
                            <div className="space-y-1">
                              <Badge variant="highlight">
                                {item.year} • {item.category}
                              </Badge>
                              <h2 className="font-display text-lg font-bold text-ink">
                                {item.title}
                              </h2>
                            </div>
                            <span
                              aria-hidden="true"
                              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-pill border border-ink bg-surface-elevated text-ink"
                            >
                              <Maximize2 className="h-3.5 w-3.5" />
                            </span>
                          </div>
                        </ImageWithText>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Responsive Archive Grid */}
            <div className="columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-3">
              {items.map((item, idx) => (
                <button
                  key={`${item.id}-grid`}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  data-cursor="view"
                  aria-label={`Inspect ${item.title} in lightbox`}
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
                    className="border border-ink/80"
                  >
                    <div className="space-y-1">
                      <Badge variant="accent">
                        {item.year} • {item.category}
                      </Badge>
                      <h3 className="font-display text-lg font-bold text-ink">{item.title}</h3>
                      <p className="text-xs text-ink-muted">{item.caption}</p>
                    </div>
                  </ImageWithText>
                </button>
              ))}
            </div>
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
            <div className="relative flex max-h-[68vh] items-center justify-center bg-bg p-3">
              <Image
                src={activeItem.src}
                alt={activeItem.alt}
                width={activeItem.width}
                height={activeItem.height}
                className="max-h-[65vh] w-auto object-contain"
              />
            </div>
            <div className="flex flex-col justify-between gap-4 border-t border-ink bg-surface p-5 sm:flex-row sm:items-center sm:px-6">
              <div className="space-y-1">
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-accent">
                  {activeItem.year} • {activeItem.category}
                </p>
                <h3 className="font-display text-lg font-bold text-ink">{activeItem.title}</h3>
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
                  className="inline-flex h-10 w-10 items-center justify-center rounded-pill border border-ink bg-surface-elevated text-ink shadow-[2px_2px_0_var(--color-text)] transition-colors hover:text-accent"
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
                  className="inline-flex h-10 w-10 items-center justify-center rounded-pill border border-ink bg-surface-elevated text-ink shadow-[2px_2px_0_var(--color-text)] transition-colors hover:text-accent"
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
