"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Expand,
  Move,
  X,
} from "lucide-react";
import { RouteIntro } from "@/components/motion/RouteIntro";
import { SponsorBanner } from "@/components/sections/SponsorBanner";
import {
  GALLERY_CATEGORIES,
  GALLERY_CLUSTERS,
  GalleryCategory,
  GalleryCluster,
} from "@/data/gallery";
import { SPONSOR_FORM_URL } from "@/data/site";
import { MOTION_TOKENS, useDeviceCapabilities } from "@/lib/motion";
import { cn, EXTERNAL_LINK_PROPS } from "@/lib/utils";

const CurvedSpatialGallery = dynamic(
  () =>
    import("@/components/webgl/CurvedSpatialGallery").then(
      (mod) => mod.CurvedSpatialGallery
    ),
  { ssr: false }
);

export function GalleryArchive() {
  const [selectedCategory, setSelectedCategory] = useState<"All" | GalleryCategory>("All");
  const [hoveredCluster, setHoveredCluster] = useState<GalleryCluster | null>(null);
  const [zoomedCluster, setZoomedCluster] = useState<GalleryCluster | null>(null);
  const [singleFrameIdx, setSingleFrameIdx] = useState<number | null>(null);

  const coordXRef = useRef<HTMLSpanElement>(null);
  const coordZRef = useRef<HTMLSpanElement>(null);

  const { isDesktopPointer, prefersReducedMotion, enableWebGL } = useDeviceCapabilities();

  const filteredClusters = useMemo(() => {
    if (selectedCategory === "All") return GALLERY_CLUSTERS;
    return GALLERY_CLUSTERS.filter((c) => c.category === selectedCategory);
  }, [selectedCategory]);

  const useDesktopCanvas = isDesktopPointer && enableWebGL && !prefersReducedMotion;

  const stepCluster = useCallback(
    (dir: -1 | 1) => {
      if (!zoomedCluster || filteredClusters.length === 0) return;
      const idx = filteredClusters.findIndex((c) => c.id === zoomedCluster.id);
      const next = (idx + dir + filteredClusters.length) % filteredClusters.length;
      setZoomedCluster(filteredClusters[next]);
      setSingleFrameIdx(null);
    },
    [filteredClusters, zoomedCluster]
  );

  useEffect(() => {
    if (!zoomedCluster) return;
    const prevHtml = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (singleFrameIdx !== null) setSingleFrameIdx(null);
        else setZoomedCluster(null);
      } else if (e.key === "ArrowLeft" && singleFrameIdx === null) {
        stepCluster(-1);
      } else if (e.key === "ArrowRight" && singleFrameIdx === null) {
        stepCluster(1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = prevHtml;
      window.removeEventListener("keydown", onKey);
    };
  }, [zoomedCluster, singleFrameIdx, stepCluster]);

  return (
    <div className="bg-[#07080d] text-[#fcf6ea]">
      <RouteIntro
        variant="iris-portal"
        chapterCode="05"
        label="Spatial Grid Archive"
      />

      {/* ================================================================= */}
      {/* DESKTOP: GRIFLAN-STYLE CURVED OMNIDIRECTIONAL SPATIAL GRID STAGE   */}
      {/* ================================================================= */}
      {useDesktopCanvas ? (
        <section
          aria-label="Interactive Curved 3D Exhibition Grid"
          className="relative h-screen w-full overflow-hidden bg-[#07080d]"
        >
          <CurvedSpatialGallery
            clusters={filteredClusters}
            onHoverCluster={setHoveredCluster}
            onSelectCluster={(c) => {
              setZoomedCluster(c);
              setSingleFrameIdx(null);
            }}
            coordXRef={coordXRef}
            coordZRef={coordZRef}
          />

          {/* Top Coordinate Readouts & Category Filter Pills */}
          <div className="pointer-events-none absolute inset-x-0 top-24 z-20 mx-auto flex max-w-[1380px] items-center justify-between gap-4 px-6">
            <span
              ref={coordXRef}
              className="w-28 font-mono text-[11px] tracking-wider text-[#fcf6ea]/55 tabular-nums-strict"
            >
              -18.308716
            </span>

            <div
              role="tablist"
              aria-label="Filter gallery clusters"
              className="pointer-events-auto flex flex-wrap items-center justify-center gap-1.5 rounded-full border border-[#fcf6ea]/15 bg-[#090b12]/80 px-2.5 py-1.5 backdrop-blur-xl"
            >
              {GALLERY_CATEGORIES.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    role="tab"
                    aria-selected={active}
                    type="button"
                    onClick={() => {
                      setSelectedCategory(cat);
                      setHoveredCluster(null);
                    }}
                    className={cn(
                      "rounded-full px-3.5 py-1 text-xs font-semibold transition-colors",
                      active
                        ? "bg-[#fcf6ea] text-[#07080d]"
                        : "text-[#fcf6ea]/70 hover:text-[#fcf6ea]"
                    )}
                  >
                    {cat}
                  </button>
                );
              })}
              {filteredClusters[0] && (
                <button
                  type="button"
                  onClick={() => setZoomedCluster(filteredClusters[0])}
                  className="ml-1 inline-flex items-center gap-1 rounded-full bg-accent px-3.5 py-1 text-xs font-semibold text-[#fcf6ea] transition-colors hover:bg-highlight hover:text-[#07080d]"
                >
                  <Expand className="h-3 w-3" aria-hidden="true" />
                  Zoom Spotlight
                </button>
              )}
            </div>

            <span
              ref={coordZRef}
              className="w-28 text-right font-mono text-[11px] tracking-wider text-[#fcf6ea]/55 tabular-nums-strict"
            >
              -14.602815
            </span>
          </div>

          {/* Bottom Spatial Hover Tag / Floating Marquee HUD */}
          <div className="pointer-events-none absolute inset-x-0 bottom-6 z-20 flex justify-center px-4">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#fcf6ea]/20 bg-[#0b0e17]/88 px-5 py-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#fcf6ea] shadow-[0_14px_40px_rgba(0,0,0,0.65)] backdrop-blur-xl">
              <Move className="h-3.5 w-3.5 text-highlight" aria-hidden="true" />
              {hoveredCluster ? (
                <span>
                  {hoveredCluster.category} · {hoveredCluster.year} ·{" "}
                  <strong className="text-highlight">{hoveredCluster.title}</strong> · Click To Zoom
                </span>
              ) : (
                <span>
                  Archive Live · Drag Or Scroll To Fly · Click Any Cluster To Zoom In
                </span>
              )}
            </div>
          </div>
        </section>
      ) : (
        /* ================================================================= */
        /* MOBILE / REDUCED-MOTION TOUCH CLUSTER GALLERY                     */
        /* ================================================================= */
        <section className="mx-auto max-w-[1360px] px-4 pb-16 pt-28 sm:px-6">
          <div className="border-b border-[#fcf6ea]/15 pb-6">
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-highlight">
              Spatial Archive · {filteredClusters.length} Clusters
            </span>
            <h1 className="mt-2 font-display text-4xl font-extrabold uppercase tracking-[-0.04em]">
              Past Editions Grid.
            </h1>
            <p className="mt-2 text-sm text-[#fcf6ea]/75">
              Tap any multi-frame cluster to zoom into its full-screen photo mosaic.
            </p>

            <div role="tablist" aria-label="Filter gallery clusters" className="mt-5 flex flex-wrap gap-1.5">
              {GALLERY_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  role="tab"
                  aria-selected={selectedCategory === cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={cn(
                    "rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors",
                    selectedCategory === cat
                      ? "bg-[#fcf6ea] text-[#07080d]"
                      : "border border-[#fcf6ea]/20 text-[#fcf6ea]/75"
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {filteredClusters.map((cluster) => (
              <button
                key={cluster.id}
                type="button"
                onClick={() => {
                  setZoomedCluster(cluster);
                  setSingleFrameIdx(null);
                }}
                className="group overflow-hidden rounded-3xl border border-[#fcf6ea]/15 bg-[#0c0f18] p-3 text-left transition-transform active:scale-[0.99]"
              >
                <div className="grid grid-cols-3 gap-1.5 overflow-hidden rounded-2xl">
                  {cluster.frames.map((frame, i) => (
                    <div key={i} className="relative aspect-[4/3] w-full overflow-hidden bg-[#141824]">
                      <Image
                        src={frame.src}
                        alt={frame.label}
                        fill
                        sizes="30vw"
                        className="object-cover"
                      />
                    </div>
                  ))}
                </div>
                <div className="mt-3 flex items-center justify-between px-1">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-highlight">
                      {cluster.category} · {cluster.year}
                    </p>
                    <h2 className="mt-0.5 font-display text-xl font-bold text-[#fcf6ea]">
                      {cluster.title}
                    </h2>
                  </div>
                  <span className="rounded-full border border-[#fcf6ea]/20 p-2 text-[#fcf6ea]">
                    <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* ================================================================= */}
      {/* FULLSCREEN ZOOMED CLUSTER VIEW (VIDEO 00:10 -> 00:20 EXACT MATCH) */}
      {/* ================================================================= */}
      <AnimatePresence>
        {zoomedCluster && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${zoomedCluster.title} Zoomed Showcase`}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.36, ease: MOTION_TOKENS.easings.enter }}
            className="fixed inset-0 z-[80] overflow-y-auto bg-[#07080d] text-[#fcf6ea]"
          >
            {/* Sticky Zoomed Cluster Controls */}
            <div className="sticky top-0 z-30 flex flex-wrap items-center justify-between gap-3 border-b border-[#fcf6ea]/15 bg-[#07080d]/85 px-4 py-3.5 backdrop-blur-xl sm:px-8">
              <button
                type="button"
                onClick={() => {
                  setSingleFrameIdx(null);
                  setZoomedCluster(null);
                }}
                className="inline-flex items-center gap-2 rounded-full border border-[#fcf6ea]/25 bg-[#fcf6ea]/10 px-4 py-2 text-xs font-semibold text-[#fcf6ea] transition-colors hover:bg-[#fcf6ea] hover:text-[#07080d]"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                Return To Spatial Grid
              </button>

              <div className="hidden items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-highlight sm:flex">
                <span>{zoomedCluster.category}</span>
                <span>·</span>
                <span>{zoomedCluster.year}</span>
                <span>·</span>
                <span className="text-[#fcf6ea]">{zoomedCluster.title}</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => stepCluster(-1)}
                  aria-label="Previous gallery cluster"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#fcf6ea]/20 text-[#fcf6ea] hover:bg-[#fcf6ea] hover:text-[#07080d]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => stepCluster(1)}
                  aria-label="Next gallery cluster"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#fcf6ea]/20 text-[#fcf6ea] hover:bg-[#fcf6ea] hover:text-[#07080d]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setZoomedCluster(null)}
                  aria-label="Close zoomed showcase"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-accent text-[#fcf6ea] hover:bg-highlight hover:text-[#07080d]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Overhead 3x2 Gap-Tight Mosaic + Floating Tag Pill (Exact 00:11–00:17 Match) */}
            <div className="relative mx-auto max-w-[1440px] p-3 sm:p-5">
              <div className="relative grid gap-2 sm:gap-3 md:grid-cols-3">
                {zoomedCluster.frames.map((frame, fIdx) => (
                  <button
                    key={fIdx}
                    type="button"
                    onClick={() => setSingleFrameIdx(fIdx)}
                    data-cursor="view"
                    className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#10131e] text-left"
                  >
                    <Image
                      src={frame.src}
                      alt={frame.label}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#07080d]/80 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                    <span className="absolute bottom-3 left-3 font-mono text-[10px] uppercase tracking-[0.18em] text-[#fcf6ea] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      0{fIdx + 1} · {frame.label}
                    </span>
                  </button>
                ))}

                {/* Floating Center Intersection Glass Tag Pill */}
                <div className="pointer-events-none hidden md:flex md:absolute md:left-1/2 md:top-1/2 md:z-20 md:-translate-x-1/2 md:-translate-y-1/2">
                  <span className="rounded-full border border-[#fcf6ea]/25 bg-[#090b12]/90 px-5 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#fcf6ea] shadow-[0_14px_38px_rgba(0,0,0,0.65)] backdrop-blur-xl">
                    + {zoomedCluster.tags.join("  •  ")} +
                  </span>
                </div>
              </div>

              {/* Cluster Story Summary Footer + Quick Sponsor CTA */}
              <div className="mt-6 flex flex-col justify-between gap-6 rounded-3xl border border-[#fcf6ea]/15 bg-[#0d1019] p-6 sm:flex-row sm:items-center sm:p-8">
                <div className="space-y-1.5">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-highlight">
                    Edition {zoomedCluster.year} · {zoomedCluster.category}
                  </span>
                  <h2 className="font-display text-3xl font-bold tracking-tight">
                    {zoomedCluster.title}
                  </h2>
                  <p className="max-w-2xl text-sm leading-relaxed text-[#fcf6ea]/75">
                    {zoomedCluster.summary}
                  </p>
                </div>

                <a
                  href={SPONSOR_FORM_URL}
                  {...EXTERNAL_LINK_PROPS}
                  className="inline-flex shrink-0 items-center gap-2 rounded-full bg-accent px-6 py-3 text-xs font-semibold text-[#fcf6ea] transition-colors hover:bg-highlight hover:text-[#07080d]"
                >
                  Become a Sponsor
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Optional Level-3 Single Photo Zoom */}
            {singleFrameIdx !== null && zoomedCluster.frames[singleFrameIdx] && (
              <div
                onClick={() => setSingleFrameIdx(null)}
                className="fixed inset-0 z-[95] flex items-center justify-center bg-[#07080d]/95 p-4 backdrop-blur-2xl"
              >
                <button
                  type="button"
                  onClick={() => setSingleFrameIdx(null)}
                  aria-label="Close single frame"
                  className="absolute right-6 top-6 rounded-full border border-[#fcf6ea]/25 bg-[#fcf6ea]/10 p-2.5 text-[#fcf6ea]"
                >
                  <X className="h-5 w-5" />
                </button>
                <div
                  onClick={(e) => e.stopPropagation()}
                  className="relative aspect-[16/10] w-full max-w-5xl overflow-hidden rounded-2xl border border-[#fcf6ea]/15"
                >
                  <Image
                    src={zoomedCluster.frames[singleFrameIdx].src}
                    alt={zoomedCluster.frames[singleFrameIdx].label}
                    fill
                    sizes="95vw"
                    className="object-contain"
                  />
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Accessible Footer Sponsor Strip anchored cleanly below non-desktop view */}
      {!useDesktopCanvas && <SponsorBanner />}
    </div>
  );
}
