"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Sparkles } from "lucide-react";
import { RouteIntro } from "@/components/MotionSystem";
import { TransitionLink } from "@/components/ui";
import { SITE_CONFIG } from "@/data/site";
import { useDeviceCapabilities } from "@/lib/motion";
import { cn } from "@/lib/utils";

type CellState = 0 | 1 | 2; // 0 = empty, 1 = active festival tile, 2 = recessed interior cutout

interface LetterConfig {
  id: string;
  label: string;
  frontSrc: string;
  backSrc: string;
  grid: CellState[][];
}

const LETTER_CONFIGS: LetterConfig[] = [
  {
    id: "letter-s",
    label: "S",
    frontSrc: "/images/drive/fashion-runway.webp",
    backSrc: "/images/drive/dance-classical.webp",
    grid: [
      [1, 1, 1],
      [1, 0, 0],
      [1, 1, 1],
      [0, 0, 1],
      [1, 1, 1],
    ],
  },
  {
    id: "letter-o1",
    label: "O",
    frontSrc: "/images/drive/dance-folk.webp",
    backSrc: "/images/drive/singing-vocalist.webp",
    grid: [
      [1, 1, 1],
      [1, 2, 1],
      [1, 2, 1],
      [1, 2, 1],
      [1, 1, 1],
    ],
  },
  {
    id: "letter-o2",
    label: "O",
    frontSrc: "/images/drive/singing-stage.webp",
    backSrc: "/images/drive/fashion-finale.webp",
    grid: [
      [1, 1, 1],
      [1, 2, 1],
      [1, 2, 1],
      [1, 2, 1],
      [1, 1, 1],
    ],
  },
  {
    id: "letter-n",
    label: "N",
    frontSrc: "/images/drive/cooking-platter.webp",
    backSrc: "/images/drive/cosplay-showcase.webp",
    grid: [
      [1, 0, 0, 1],
      [1, 1, 0, 1],
      [1, 0, 1, 1],
      [1, 0, 0, 1],
      [1, 0, 0, 1],
    ],
  },
];

const ALT_BACK_FRAMES = [
  "/images/drive/dance-emerald.webp",
  "/images/drive/fashion-crimson.webp",
  "/images/drive/singing-duo.webp",
  "/images/drive/dance-saree.webp",
  "/images/drive/fashion-trio.webp",
  "/images/drive/singing-flute-mckvie.webp",
];

function SparkleCross({ angle }: { angle: number }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="text-accent transition-transform duration-300 ease-out"
      style={{ transform: `rotate(${angle}deg)` }}
    >
      <path
        d="M12 1L14.3 9.7L23 12L14.3 14.3L12 23L9.7 14.3L1 12L9.7 9.7L12 1Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function RevealingSoonView() {
  const { isDesktopPointer, prefersReducedMotion } = useDeviceCapabilities();
  const [flippedCells, setFlippedCells] = useState<Record<string, boolean>>({});
  const stageRef = useRef<HTMLDivElement>(null);
  const cornersRef = useRef(0);
  const [cornerAngle, setCornerAngle] = useState(0);

  const targetTiltRef = useRef({ rx: 0, ry: -8 });
  const currentTiltRef = useRef({ rx: 0, ry: -8 });

  useEffect(() => {
    if (prefersReducedMotion || !isDesktopPointer) return;

    let rafId = 0;
    const tick = () => {
      rafId = requestAnimationFrame(tick);
      const cur = currentTiltRef.current;
      const tgt = targetTiltRef.current;
      cur.rx += (tgt.rx - cur.rx) * 0.085;
      cur.ry += (tgt.ry - cur.ry) * 0.085;

      if (stageRef.current) {
        stageRef.current.style.transform = `perspective(1150px) rotateX(${cur.rx.toFixed(2)}deg) rotateY(${cur.ry.toFixed(2)}deg)`;
      }
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [prefersReducedMotion, isDesktopPointer]);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (prefersReducedMotion || !isDesktopPointer) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
    const ny = (e.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
    targetTiltRef.current = {
      ry: nx * 24,
      rx: -ny * 12,
    };
    const nextAngle = Math.round(nx * 90);
    if (Math.abs(nextAngle - cornersRef.current) >= 4) {
      cornersRef.current = nextAngle;
      setCornerAngle(nextAngle);
    }
  };

  const handlePointerLeave = () => {
    targetTiltRef.current = { rx: 0, ry: -6 };
  };

  const toggleCellFlip = (cellKey: string) => {
    setFlippedCells((prev) => ({
      ...prev,
      [cellKey]: !prev[cellKey],
    }));
  };

  return (
    <section
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-bg px-4 pb-14 pt-24 text-ink sm:px-8 sm:pt-28"
    >
      <RouteIntro variant="prism-glitch" chapterCode="U'27" label="Revealing Soon" />

      {/* Diffused Ambient Stage Glow */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute inset-0 scale-110 bg-cover bg-center opacity-[0.14] blur-3xl"
          style={{ backgroundImage: "url('/gallery/1.svg')" }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(62% 56% at 50% 52%, rgba(230, 59, 34, 0.22) 0%, rgba(245, 184, 65, 0.20) 48%, rgba(246, 239, 226, 0.96) 100%)",
          }}
        />
        <div className="absolute left-1/2 top-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-ink/[0.08] lg:h-[780px] lg:w-[780px]" />
        <div className="absolute left-1/2 top-1/2 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent/[0.15] lg:h-[560px] lg:w-[560px]" />
      </div>

      {/* Framed Architectural Canvas Box */}
      <div className="relative flex w-full max-w-[1160px] flex-col items-center justify-between rounded-2xl border-2 border-[#18110f] bg-[#1b1514] px-4 py-10 text-[#fcf6ea] shadow-[8px_8px_0_#d9381e] sm:px-10 sm:py-12">
        <div className="pointer-events-none absolute left-4 top-4 sm:left-6 sm:top-6">
          <SparkleCross angle={cornerAngle} />
        </div>
        <div className="pointer-events-none absolute right-4 top-4 sm:right-6 sm:top-6">
          <SparkleCross angle={-cornerAngle} />
        </div>
        <div className="pointer-events-none absolute bottom-4 left-4 sm:bottom-6 sm:left-6">
          <SparkleCross angle={-cornerAngle} />
        </div>
        <div className="pointer-events-none absolute bottom-4 right-4 sm:bottom-6 sm:right-6">
          <SparkleCross angle={cornerAngle} />
        </div>

        {/* Top Eyebrow: REVEALING SOON */}
        <div className="relative z-10 flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-highlight/40 bg-highlight/15 px-4 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.24em] text-highlight">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Revealing Soon</span>
          </div>
          <h1 className="mt-4 max-w-xl font-display text-2xl font-bold tracking-tight text-[#fcf6ea] sm:text-4xl">
            This page will come soon.
          </h1>
          <p className="mt-2 max-w-lg text-xs leading-relaxed text-[#fcf6ea]/70 sm:text-sm">
            We are preparing this {SITE_CONFIG.name} desk for {SITE_CONFIG.dateLabel} at{" "}
            {SITE_CONFIG.hostInstitute}. Meanwhile, explore our live program pages below.
          </p>
        </div>

        {/* Interactive 3D-Tilting "S O O N" Split-Artwork Mosaic Grids */}
        <div className="my-8 flex w-full items-center justify-center sm:my-10">
          <div
            ref={stageRef}
            role="img"
            aria-label="Interactive Revealing Soon mosaic grid"
            className="flex flex-wrap items-center justify-center gap-3 transition-transform duration-150 ease-out sm:gap-6 md:gap-8"
            style={{
              transformStyle: isDesktopPointer && !prefersReducedMotion ? "preserve-3d" : "flat",
              transform:
                !isDesktopPointer || prefersReducedMotion
                  ? "none"
                  : "perspective(1150px) rotateX(0deg) rotateY(-6deg)",
            }}
          >
            {LETTER_CONFIGS.map((letter, lIdx) => {
              const cols = letter.grid[0]?.length ?? 3;
              return (
                <div
                  key={letter.id}
                  className="grid gap-[3px] sm:gap-[4px]"
                  style={{
                    gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
                    transform: lIdx === 1 || lIdx === 2 ? "translateZ(22px)" : "translateZ(0px)",
                    transformStyle: "preserve-3d",
                  }}
                >
                  {letter.grid.map((row, rIdx) =>
                    row.map((cell, cIdx) => {
                      if (cell === 0) {
                        return (
                          <div
                            key={`${rIdx}-${cIdx}`}
                            aria-hidden="true"
                            className="h-5 w-5 sm:h-10 sm:w-10 md:h-11 md:w-11 lg:h-12 lg:w-12"
                          />
                        );
                      }

                      const cellKey = `${letter.id}-${rIdx}-${cIdx}`;
                      const isFlipped = Boolean(flippedCells[cellKey]);
                      const bgPos = `${(cIdx / Math.max(1, cols - 1)) * 100}% ${(rIdx / 4) * 100}%`;
                      const altSrc =
                        ALT_BACK_FRAMES[(lIdx * 5 + rIdx * 3 + cIdx) % ALT_BACK_FRAMES.length];

                      if (cell === 2) {
                        return (
                          <button
                            key={cellKey}
                            type="button"
                            onPointerEnter={() => isDesktopPointer && !prefersReducedMotion && toggleCellFlip(cellKey)}
                            onClick={() => toggleCellFlip(cellKey)}
                            aria-label={`Reveal tile in letter ${letter.label}`}
                            className="group relative h-5 w-5 overflow-hidden rounded-[3px] border border-[#fcf6ea]/[0.05] bg-[#040406]/95 transition-opacity duration-300 hover:border-[#fcf6ea]/25 sm:h-10 sm:w-10 md:h-11 md:w-11 lg:h-12 lg:w-12"
                          >
                            <div
                              className={cn(
                                "h-full w-full bg-cover transition-opacity duration-500",
                                isFlipped ? "opacity-45" : "opacity-[0.05]"
                              )}
                              style={{
                                backgroundImage: `url('${letter.frontSrc}')`,
                                backgroundSize: `${cols * 100}% 500%`,
                                backgroundPosition: bgPos,
                              }}
                            />
                          </button>
                        );
                      }

                      return (
                        <button
                          key={cellKey}
                          type="button"
                          onPointerEnter={() => isDesktopPointer && !prefersReducedMotion && toggleCellFlip(cellKey)}
                          onClick={() => toggleCellFlip(cellKey)}
                          data-cursor="view"
                          aria-label={`Flip festival tile ${rIdx + 1}-${cIdx + 1} of letter ${letter.label}`}
                          className="group relative h-5 w-5 cursor-pointer rounded-[3px] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-highlight sm:h-10 sm:w-10 md:h-11 md:w-11 lg:h-12 lg:w-12"
                          style={{ perspective: "600px" }}
                        >
                          <div
                            className="relative h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                            style={{
                              transformStyle: "preserve-3d",
                              transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)",
                            }}
                          >
                            <span
                              className="absolute inset-0 rounded-[3px] border border-[#fcf6ea]/15 bg-[#12131c] bg-cover shadow-[0_8px_20px_rgba(0,0,0,0.55)]"
                              style={{
                                backfaceVisibility: "hidden",
                                backgroundImage: `url('${letter.frontSrc}')`,
                                backgroundSize: `${cols * 100}% 500%`,
                                backgroundPosition: bgPos,
                              }}
                            />
                            <span
                              className="absolute inset-0 rounded-[3px] border border-highlight/45 bg-[#1a1216] bg-cover shadow-[0_8px_22px_rgba(200,75,38,0.35)]"
                              style={{
                                backfaceVisibility: "hidden",
                                transform: "rotateY(180deg)",
                                backgroundImage: `url('${isFlipped ? altSrc : letter.backSrc}')`,
                                backgroundSize: "240% 240%",
                                backgroundPosition: bgPos,
                              }}
                            />
                          </div>
                        </button>
                      );
                    })
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Navigation Recovery Links */}
        <div className="relative z-10 flex flex-col items-center gap-4 text-center">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#fcf6ea]/55">
            Continue exploring {SITE_CONFIG.name}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <TransitionLink
              href="/"
              className="inline-flex items-center gap-2 rounded-full border-2 border-[#18110f] bg-gradient-to-r from-[#d9381e] via-[#eb5e28] to-[#f5a832] px-7 py-2.5 font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#fcf6ea] shadow-[3px_3px_0_#18110f] transition-transform hover:-translate-y-0.5"
            >
              Back to Home
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </TransitionLink>
            <TransitionLink
              href="/events"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#fcf6ea]/25 bg-[#fcf6ea]/10 px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#fcf6ea] transition-colors hover:border-[#f5b841] hover:text-[#f5b841]"
            >
              Explore Events
            </TransitionLink>
            <TransitionLink
              href="/contact"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#fcf6ea]/25 bg-[#fcf6ea]/10 px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#fcf6ea] transition-colors hover:border-[#f5b841] hover:text-[#f5b841]"
            >
              Contact Desk
            </TransitionLink>
          </div>
        </div>
      </div>
    </section>
  );
}
