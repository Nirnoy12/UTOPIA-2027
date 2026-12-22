"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Expand,
  Move,
  X,
} from "lucide-react";
import { RouteIntro } from "@/components/MotionSystem";
import { SponsorBanner } from "@/components/SponsorBanner";
import { GALLERY_CLUSTERS, GalleryCluster } from "@/data/site";
import { useDeviceCapabilities } from "@/lib/motion";
import { cn } from "@/lib/utils";

const CurvedSpatialGallery = dynamic(
  () =>
    import("./CurvedSpatialGallery").then(
      (mod) => mod.CurvedSpatialGallery
    ),
  { ssr: false }
);

export function GalleryArchive() {
  const [hoveredCluster, setHoveredCluster] = useState<GalleryCluster | null>(null);
  const [zoomedCluster, setZoomedCluster] = useState<GalleryCluster | null>(null);
  const [activeModalCluster, setActiveModalCluster] = useState<GalleryCluster | null>(null);
  const [singleFrame, setSingleFrame] = useState<{
    cluster: GalleryCluster;
    frameIdx: number;
  } | null>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  const trackRef = useRef<HTMLDivElement>(null);
  const scrollProgressRef = useRef<number>(0);
  const modalScrollRef = useRef<HTMLDivElement>(null);
  const cycleGroupRefs = useRef<(HTMLDivElement | null)[]>([]);
  const clusterItemRefs = useRef<Record<string, HTMLElement | null>>({});
  const suppressWrapUntilRef = useRef<number>(0);

  const { isDesktopPointer, prefersReducedMotion, enableWebGL } = useDeviceCapabilities();

  const clusters = GALLERY_CLUSTERS;
  const cycleCount = 3;
  const centerCycle = Math.floor(cycleCount / 2);

  const useDesktopCanvas = isDesktopPointer && enableWebGL && !prefersReducedMotion && !webglFailed;

  // Bind tall sticky scroll runway on desktop so scrolling glides gently across the dome
  useEffect(() => {
    if (!useDesktopCanvas) return;

    const updateProgress = () => {
      const el = trackRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = Math.max(1, rect.height - window.innerHeight);
      const raw = -rect.top / total;
      scrollProgressRef.current = Math.max(0, Math.min(1, raw));
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, [useDesktopCanvas]);

  const closeZoomedModal = useCallback(() => {
    setSingleFrame(null);
    setZoomedCluster(null);
    setActiveModalCluster(null);
  }, []);

  const currentModalCluster = activeModalCluster ?? zoomedCluster;

  const stepCluster = useCallback(
    (dir: -1 | 1) => {
      if (!currentModalCluster || clusters.length === 0) return;
      const rootEl = modalScrollRef.current;
      if (!rootEl) return;

      const focusY = rootEl.scrollTop + rootEl.clientHeight * 0.45;
      const orderedEls: { el: HTMLElement; cluster: GalleryCluster }[] = [];
      for (let cycleIdx = 0; cycleIdx < cycleCount; cycleIdx += 1) {
        for (const c of clusters) {
          const el = clusterItemRefs.current[`${cycleIdx}-${c.id}`];
          if (el) orderedEls.push({ el, cluster: c });
        }
      }
      if (orderedEls.length === 0) return;

      let bestIdx = 0;
      let bestDist = Infinity;
      orderedEls.forEach(({ el }, i) => {
        const center = el.offsetTop + el.offsetHeight * 0.5;
        const d = Math.abs(center - focusY);
        if (d < bestDist) {
          bestDist = d;
          bestIdx = i;
        }
      });

      const targetIdx = Math.max(0, Math.min(orderedEls.length - 1, bestIdx + dir));
      const targetItem = orderedEls[targetIdx];
      suppressWrapUntilRef.current = performance.now() + 550;
      setSingleFrame(null);
      setActiveModalCluster(targetItem.cluster);
      rootEl.scrollTo({
        top: Math.max(0, targetItem.el.offsetTop - 92),
        behavior: "smooth",
      });
    },
    [currentModalCluster, clusters, cycleCount]
  );

  // Align scrolled showcase position BEFORE first paint so opening is one seamless motion
  useLayoutEffect(() => {
    if (!zoomedCluster) return;
    const rootEl = modalScrollRef.current;
    const target = clusterItemRefs.current[`${centerCycle}-${zoomedCluster.id}`];
    if (rootEl && target) {
      rootEl.scrollTop = Math.max(0, target.offsetTop - 92);
    }
  }, [zoomedCluster, centerCycle]);

  // Infinite vertical wrapping inside zoomed archive
  useEffect(() => {
    if (!zoomedCluster) return;

    setActiveModalCluster(zoomedCluster);
    const prevHtml = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";

    const rootEl = modalScrollRef.current;
    let scrollRaf = 0;

    const syncActiveClusterFromScroll = () => {
      if (!rootEl) return;
      const focusY = rootEl.scrollTop + rootEl.clientHeight * 0.45;
      let closestCluster: GalleryCluster | null = null;
      let closestDist = Infinity;

      for (let cycleIdx = 0; cycleIdx < cycleCount; cycleIdx += 1) {
        for (const cluster of clusters) {
          const el = clusterItemRefs.current[`${cycleIdx}-${cluster.id}`];
          if (!el) continue;
          const center = el.offsetTop + el.offsetHeight * 0.5;
          const dist = Math.abs(center - focusY);
          if (dist < closestDist) {
            closestDist = dist;
            closestCluster = cluster;
          }
        }
      }

      if (closestCluster) {
        setActiveModalCluster((prev) =>
          prev?.id === closestCluster?.id ? prev : closestCluster
        );
      }
    };

    const onModalScroll = () => {
      if (!rootEl) return;

      const c0 = cycleGroupRefs.current[0];
      const c1 = cycleGroupRefs.current[1];
      const centerGroup = cycleGroupRefs.current[centerCycle];

      if (
        c0 &&
        c1 &&
        centerGroup &&
        performance.now() > suppressWrapUntilRef.current
      ) {
        const cycleHeight = c1.offsetTop - c0.offsetTop;
        if (cycleHeight > 0) {
          const centerStart = centerGroup.offsetTop;
          if (rootEl.scrollTop < centerStart - cycleHeight * 0.45) {
            rootEl.scrollTop += cycleHeight;
          } else if (rootEl.scrollTop > centerStart + cycleHeight * 1.45) {
            rootEl.scrollTop -= cycleHeight;
          }
        }
      }

      if (!scrollRaf) {
        scrollRaf = requestAnimationFrame(() => {
          scrollRaf = 0;
          syncActiveClusterFromScroll();
        });
      }
    };

    rootEl?.addEventListener("scroll", onModalScroll, { passive: true });

    return () => {
      if (scrollRaf) cancelAnimationFrame(scrollRaf);
      rootEl?.removeEventListener("scroll", onModalScroll);
      document.documentElement.style.overflow = prevHtml;
    };
  }, [zoomedCluster, clusters, cycleCount, centerCycle]);

  // Keyboard navigation
  useEffect(() => {
    if (!zoomedCluster) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (singleFrame !== null) setSingleFrame(null);
        else closeZoomedModal();
      } else if (e.key === "ArrowLeft" && singleFrame === null) {
        stepCluster(-1);
      } else if (e.key === "ArrowRight" && singleFrame === null) {
        stepCluster(1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [zoomedCluster, singleFrame, closeZoomedModal, stepCluster]);

  const activeIndex = currentModalCluster
    ? Math.max(
        0,
        clusters.findIndex((c) => c.id === currentModalCluster.id)
      )
    : 0;

  return (
    <div className="bg-[#07080d] text-[#fcf6ea]">
      <RouteIntro
        variant="iris-portal"
        chapterCode="05"
        label="Spatial Grid Archive"
      />

      {/* ================================================================= */}
      {/* DESKTOP: 520vh STICKY TRACK + CURVED OMNIDIRECTIONAL SPATIAL STAGE */}
      {/* ================================================================= */}
      {useDesktopCanvas ? (
        <div
          ref={trackRef}
          aria-label="Interactive Curved 3D Exhibition Grid"
          className="relative h-[520vh] w-full bg-[#07080d]"
        >
          <section className="sticky top-0 h-screen w-full overflow-hidden bg-[#07080d]">
            <CurvedSpatialGallery
              clusters={clusters}
              scrollProgressRef={scrollProgressRef}
              onHoverCluster={setHoveredCluster}
              onSelectCluster={(c) => {
                setZoomedCluster(c);
                setActiveModalCluster(c);
                setSingleFrame(null);
              }}
              onContextError={() => setWebglFailed(true)}
              isOpen={Boolean(zoomedCluster)}
            />

            {/* Bottom Hover Cluster Indicator */}
            <div
              className={cn(
                "pointer-events-none absolute inset-x-0 bottom-6 z-20 flex justify-center px-4 transition-opacity duration-300",
                zoomedCluster ? "opacity-0" : "opacity-100"
              )}
            >
              <div className="inline-flex items-center gap-2.5 rounded-full border border-[#fcf6ea]/20 bg-[#0b0e17]/88 px-5 py-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#fcf6ea] shadow-[0_14px_40px_rgba(0,0,0,0.65)] backdrop-blur-xl">
                <Move className="h-3.5 w-3.5 text-highlight" aria-hidden="true" />
                {hoveredCluster ? (
                  <span>
                    {hoveredCluster.category} · {hoveredCluster.year} ·{" "}
                    <strong className="text-highlight">{hoveredCluster.title}</strong> · Click To Open
                  </span>
                ) : (
                  <span>
                    Archive Live · Drag Or Scroll Slowly Through The Horizon · Click Any Grid
                  </span>
                )}
              </div>
            </div>
          </section>
        </div>
      ) : (
        /* ================================================================= */
        /* MOBILE / REDUCED-MOTION TOUCH CLUSTER GALLERY                     */
        /* ================================================================= */
        <section className="mx-auto max-w-[1360px] px-4 pb-14 pt-24 sm:px-6 sm:pt-28">
          <div className="border-b border-[#fcf6ea]/15 pb-6 text-center sm:text-left">
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-highlight">
              Spatial Archive · {clusters.length} Clusters
            </span>
            <h1 className="mt-2 font-display text-4xl font-extrabold uppercase tracking-[-0.04em]">
              Past Editions Grid.
            </h1>
            <p className="mx-auto mt-2 max-w-xl text-sm text-[#fcf6ea]/75 sm:mx-0">
              Tap any multi-frame grid to open smoothly into the infinite showcase.
            </p>
          </div>

          <div className="mt-8 grid auto-rows-fr gap-6 sm:grid-cols-2">
            {clusters.map((cluster) => (
              <button
                key={cluster.id}
                type="button"
                onClick={() => {
                  setZoomedCluster(cluster);
                  setActiveModalCluster(cluster);
                  setSingleFrame(null);
                }}
                className="group flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-[#fcf6ea]/15 bg-[#0c0f18] p-3.5 text-left transition-transform active:scale-[0.99]"
              >
                <div className="grid grid-cols-3 gap-1.5 overflow-hidden rounded-2xl">
                  {cluster.frames.map((frame, i) => (
                    <div key={i} className="relative aspect-[4/3] w-full overflow-hidden bg-[#141824]">
                      <Image
                        src={frame.src}
                        alt={frame.label}
                        fill
                        unoptimized={frame.src.startsWith("data:")}
                        sizes="30vw"
                        className="object-contain p-0.5"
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
      {/* FULLSCREEN INFINITELY SCROLLABLE PURE PHOTO GRID (SINGLE MOTION)  */}
      {/* ================================================================= */}
      <AnimatePresence>
        {zoomedCluster && currentModalCluster && (
          <motion.div
            ref={modalScrollRef}
            data-lenis-prevent
            role="dialog"
            aria-modal="true"
            aria-label={`${currentModalCluster.title} Zoomed Showcase`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={
              useDesktopCanvas
                ? { delay: 0.16, duration: 0.36, ease: [0.16, 1, 0.3, 1] }
                : { duration: 0.3, ease: [0.16, 1, 0.3, 1] }
            }
            className="fixed inset-0 z-[58] overflow-y-auto bg-[#07080d] pt-16 text-[#fcf6ea] lg:pt-[var(--nav-height)]"
          >
            {/* Minimal Sticky Controls Below Always-Visible Navbar */}
            <div className="sticky top-0 z-30 flex flex-wrap items-center justify-between gap-3 border-b border-[#fcf6ea]/10 bg-[#07080d]/90 px-4 py-3 backdrop-blur-xl sm:px-8">
              <button
                type="button"
                onClick={closeZoomedModal}
                className="inline-flex items-center gap-2 rounded-full border border-[#fcf6ea]/25 bg-[#fcf6ea]/10 px-4 py-2 text-xs font-semibold text-[#fcf6ea] transition-colors hover:bg-[#fcf6ea] hover:text-[#07080d]"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                Return To Spatial Grid
              </button>

              <div className="hidden items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-highlight sm:flex">
                <span className="text-[#fcf6ea]/55 tabular-nums-strict">
                  0{activeIndex + 1} / 0{clusters.length}
                </span>
                <span>·</span>
                <span>{currentModalCluster.category}</span>
                <span>·</span>
                <span>{currentModalCluster.year}</span>
                <span>·</span>
                <span className="text-[#fcf6ea]">{currentModalCluster.title}</span>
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
                  onClick={closeZoomedModal}
                  aria-label="Close zoomed showcase"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-accent text-[#fcf6ea] hover:bg-highlight hover:text-[#07080d]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Infinite Vertical Loop of Pure 3x2 Photo Grids Divided Only by Clean Dark Space */}
            <div className="mx-auto max-w-[1440px] px-3 pt-10 sm:px-6 sm:pt-16">
              {Array.from({ length: cycleCount }).map((_, cycleIdx) => (
                <div
                  key={cycleIdx}
                  ref={(el) => {
                    cycleGroupRefs.current[cycleIdx] = el;
                  }}
                  className="flex flex-col gap-32 pb-32 sm:gap-44 sm:pb-44"
                >
                  {clusters.map((cluster) => {
                    const itemKey = `${cycleIdx}-${cluster.id}`;
                    return (
                      <section
                        key={itemKey}
                        ref={(el) => {
                          clusterItemRefs.current[itemKey] = el;
                        }}
                        aria-label={cluster.title}
                        className="relative"
                      >
                        <div className="relative grid gap-2 sm:gap-3 md:grid-cols-3">
                          {cluster.frames.map((frame, fIdx) => (
                            <button
                              key={fIdx}
                              type="button"
                              onClick={() => setSingleFrame({ cluster, frameIdx: fIdx })}
                              data-cursor="view"
                              className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#10131e] text-left"
                            >
                              <Image
                                src={frame.src}
                                alt={frame.label}
                                fill
                                unoptimized={frame.src.startsWith("data:")}
                                sizes="(max-width: 768px) 100vw, 33vw"
                                className="object-contain p-1 transition-transform duration-700 group-hover:scale-105"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-[#07080d]/80 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                              <span className="absolute bottom-3 left-3 font-mono text-[10px] uppercase tracking-[0.18em] text-[#fcf6ea] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                                0{fIdx + 1} · {frame.label}
                              </span>
                            </button>
                          ))}

                          {/* Subtle Floating Intersection Tag Pill */}
                          <div className="pointer-events-none hidden md:flex md:absolute md:left-1/2 md:top-1/2 md:z-20 md:-translate-x-1/2 md:-translate-y-1/2">
                            <span className="rounded-full border border-[#fcf6ea]/25 bg-[#090b12]/90 px-5 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#fcf6ea] shadow-[0_14px_38px_rgba(0,0,0,0.65)] backdrop-blur-xl">
                              + {cluster.tags.join("  •  ")} +
                            </span>
                          </div>
                        </div>
                      </section>
                    );
                  })}
                </div>
              ))}
            </div>

            {/* Optional Level-3 Single Photo Zoom */}
            {singleFrame && singleFrame.cluster.frames[singleFrame.frameIdx] && (
              <div
                onClick={() => setSingleFrame(null)}
                className="fixed inset-0 z-[95] flex items-center justify-center bg-[#07080d]/95 p-4 backdrop-blur-2xl"
              >
                <button
                  type="button"
                  onClick={() => setSingleFrame(null)}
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
                    src={singleFrame.cluster.frames[singleFrame.frameIdx].src}
                    alt={singleFrame.cluster.frames[singleFrame.frameIdx].label}
                    fill
                    unoptimized={singleFrame.cluster.frames[singleFrame.frameIdx].src.startsWith("data:")}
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
