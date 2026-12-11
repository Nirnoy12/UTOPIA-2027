"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { RouteIntro } from "@/components/motion/RouteIntro";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { SPONSOR_FORM_URL } from "@/data/site";
import { useDeviceCapabilities } from "@/lib/motion";
import { cn, EXTERNAL_LINK_PROPS } from "@/lib/utils";

type CellState = 0 | 1 | 2; // 0 = empty space, 1 = active art cell, 2 = dim interior cutout (center of '0')

interface DigitConfig {
  id: string;
  label: string;
  frontSrc: string;
  backSrc: string;
  /** 4 rows x 3 cols mask */
  grid: CellState[][];
}

const DIGIT_CONFIGS: DigitConfig[] = [
  {
    id: "four-left",
    label: "4",
    frontSrc: "/images/art/dance-nritya.jpg",
    backSrc: "/images/art/fashion-vastra.jpg",
    grid: [
      [1, 0, 1],
      [1, 0, 1],
      [1, 1, 1],
      [0, 0, 1],
    ],
  },
  {
    id: "zero-center",
    label: "0",
    frontSrc: "/images/art/sponsor-stage.jpg",
    backSrc: "/images/art/gallery-crowd.jpg",
    grid: [
      [1, 1, 1],
      [1, 2, 1],
      [1, 2, 1],
      [1, 1, 1],
    ],
  },
  {
    id: "four-right",
    label: "4",
    frontSrc: "/images/art/music-alaap.jpg",
    backSrc: "/images/art/baithak-dusk.jpg",
    grid: [
      [1, 0, 1],
      [1, 0, 1],
      [1, 1, 1],
      [0, 0, 1],
    ],
  },
];

const ALT_BACK_FRAMES = [
  "/images/art/hero-courtyard.jpg",
  "/images/art/dance-cypher.jpg",
  "/images/art/gallery-theatre.jpg",
  "/images/art/gallery-craft.jpg",
  "/images/art/fashion-vastra.jpg",
  "/images/art/baithak-dusk.jpg",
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

export default function NotFound() {
  const { isDesktopPointer, prefersReducedMotion } = useDeviceCapabilities();
  const [flippedCells, setFlippedCells] = useState<Record<string, boolean>>({});
  const stageRef = useRef<HTMLDivElement>(null);
  const cornersRef = useRef(0);
  const [cornerAngle, setCornerAngle] = useState(0);

  const targetTiltRef = useRef({ rx: 0, ry: -10 });
  const currentTiltRef = useRef({ rx: 0, ry: -10 });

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
      ry: nx * 30,
      rx: -ny * 14,
    };
    const nextAngle = Math.round(nx * 90);
    if (Math.abs(nextAngle - cornersRef.current) >= 4) {
      cornersRef.current = nextAngle;
      setCornerAngle(nextAngle);
    }
  };

  const handlePointerLeave = () => {
    targetTiltRef.current = { rx: 0, ry: -8 };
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
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#050507] px-4 pb-16 pt-28 text-[#fcf6ea] sm:px-8"
    >
      <RouteIntro variant="prism-glitch" chapterCode="404" label="Signal Lost" />

      {/* Diffused Ambient Stage Glow & Soft Backlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          className="absolute inset-0 scale-110 bg-cover bg-center opacity-[0.14] blur-3xl"
          style={{ backgroundImage: "url('/images/art/dance-nritya.jpg')" }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(62% 56% at 50% 52%, rgba(200, 75, 38, 0.24) 0%, rgba(16, 12, 18, 0.72) 55%, rgba(5, 5, 7, 0.98) 100%)",
          }}
        />
      </div>

      {/* Framed Architectural Canvas Box matching the Reference Corner Crosshairs */}
      <div className="relative flex w-full max-w-[1160px] flex-col items-center justify-between rounded-2xl border border-[#fcf6ea]/10 bg-[#07070b]/60 px-4 py-10 shadow-[0_30px_100px_rgba(0,0,0,0.8)] backdrop-blur-sm sm:px-10 sm:py-12">
        {/* Four Animated Corner Crosshair Stars */}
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

        {/* Top Eyebrow: PAGE (404) ERROR */}
        <div className="relative z-10 flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.26em] text-[#fcf6ea]/75">
            <span>PAGE</span>
            <span className="inline-flex items-center rounded-full border border-[#fcf6ea]/35 px-3 py-0.5 text-[11px] font-semibold tracking-[0.18em] text-[#fcf6ea]">
              404
            </span>
            <span>ERROR</span>
          </div>
          <h1 className="mt-3 max-w-md text-xs font-medium tracking-wide text-[#fcf6ea]/65 sm:text-sm">
            Don&apos;t worry, this stage just wandered into backstage.
          </h1>
        </div>

        {/* Interactive 3D-Tilting "4 0 4" Split-Artwork Mosaic Grids */}
        <div className="my-8 flex w-full items-center justify-center sm:my-10">
          <div
            ref={stageRef}
            role="img"
            aria-label="Interactive 404 stage mosaic grid"
            className="grid grid-cols-3 items-center gap-3 transition-transform duration-150 ease-out sm:gap-7 md:gap-10"
            style={{
              transformStyle: "preserve-3d",
              transform: prefersReducedMotion
                ? "none"
                : "perspective(1150px) rotateX(0deg) rotateY(-8deg)",
            }}
          >
            {DIGIT_CONFIGS.map((digit, dIdx) => (
              <div
                key={digit.id}
                className="grid grid-cols-3 gap-[3px] sm:gap-[5px]"
                style={{
                  transform: dIdx === 1 ? "translateZ(26px)" : "translateZ(0px)",
                  transformStyle: "preserve-3d",
                }}
              >
                {digit.grid.map((row, rIdx) =>
                  row.map((cell, cIdx) => {
                    if (cell === 0) {
                      return (
                        <div
                          key={`${rIdx}-${cIdx}`}
                          aria-hidden="true"
                          className="h-7 w-7 sm:h-14 sm:w-14 md:h-16 md:w-16 lg:h-[74px] lg:w-[74px]"
                        />
                      );
                    }

                    const cellKey = `${digit.id}-${rIdx}-${cIdx}`;
                    const isFlipped = Boolean(flippedCells[cellKey]);
                    const bgPos = `${cIdx * 50}% ${rIdx * 33.333}%`;
                    const altSrc =
                      ALT_BACK_FRAMES[(dIdx * 5 + rIdx * 3 + cIdx) % ALT_BACK_FRAMES.length];

                    if (cell === 2) {
                      // Deeply recessed hollow pane inside '0' so the 404 silhouette reads effortlessly
                      return (
                        <button
                          key={cellKey}
                          type="button"
                          onPointerEnter={() => !prefersReducedMotion && toggleCellFlip(cellKey)}
                          onClick={() => toggleCellFlip(cellKey)}
                          aria-label={`Reveal hidden tile in digit ${digit.label}`}
                          className="group relative h-7 w-7 overflow-hidden rounded-[3px] border border-[#fcf6ea]/[0.04] bg-[#040406]/95 transition-opacity duration-300 hover:border-[#fcf6ea]/20 sm:h-14 sm:w-14 md:h-16 md:w-16 lg:h-[74px] lg:w-[74px]"
                        >
                          <div
                            className={cn(
                              "h-full w-full bg-cover transition-opacity duration-500",
                              isFlipped ? "opacity-40" : "opacity-[0.04]"
                            )}
                            style={{
                              backgroundImage: `url('${digit.frontSrc}')`,
                              backgroundSize: "300% 400%",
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
                        onPointerEnter={() => !prefersReducedMotion && toggleCellFlip(cellKey)}
                        onClick={() => toggleCellFlip(cellKey)}
                        data-cursor="view"
                        aria-label={`Flip festival tile ${rIdx + 1}-${cIdx + 1} of numeral ${digit.label}`}
                        className="group relative h-7 w-7 cursor-pointer rounded-[3px] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-highlight sm:h-14 sm:w-14 md:h-16 md:w-16 lg:h-[74px] lg:w-[74px]"
                        style={{ perspective: "600px" }}
                      >
                        <div
                          className="relative h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                          style={{
                            transformStyle: "preserve-3d",
                            transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)",
                          }}
                        >
                          {/* Front Cropped Tile */}
                          <span
                            className="absolute inset-0 rounded-[3px] border border-[#fcf6ea]/15 bg-[#12131c] bg-cover shadow-[0_8px_20px_rgba(0,0,0,0.55)]"
                            style={{
                              backfaceVisibility: "hidden",
                              backgroundImage: `url('${digit.frontSrc}')`,
                              backgroundSize: "300% 400%",
                              backgroundPosition: bgPos,
                            }}
                          />
                          {/* Back Flipped Pop-Art Contrast Tile */}
                          <span
                            className="absolute inset-0 rounded-[3px] border border-highlight/45 bg-[#1a1216] bg-cover shadow-[0_8px_22px_rgba(200,75,38,0.35)]"
                            style={{
                              backfaceVisibility: "hidden",
                              transform: "rotateY(180deg)",
                              backgroundImage: `url('${isFlipped ? altSrc : digit.backSrc}')`,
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
            ))}
          </div>
        </div>

        {/* Bottom Prompt & Return / Sponsor CTAs */}
        <div className="relative z-10 flex flex-col items-center gap-3.5 text-center">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#fcf6ea]/55">
            Shall we start over?
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <TransitionLink
              href="/"
              className="inline-flex items-center justify-center rounded-md bg-accent px-7 py-2.5 font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#fcf6ea] shadow-[0_10px_28px_rgba(200,75,38,0.35)] transition-transform hover:-translate-y-0.5 hover:bg-highlight hover:text-[#07090f]"
            >
              Go Back
            </TransitionLink>
            <a
              href={SPONSOR_FORM_URL}
              {...EXTERNAL_LINK_PROPS}
              className="inline-flex items-center gap-1.5 rounded-md border border-[#fcf6ea]/20 bg-[#fcf6ea]/5 px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#fcf6ea]/85 transition-colors hover:border-highlight hover:text-highlight"
            >
              Become a Sponsor
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
