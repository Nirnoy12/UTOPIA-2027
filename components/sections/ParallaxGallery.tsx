"use client";

import { MouseEvent as ReactMouseEvent, useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ChevronLeft, ChevronRight, Maximize2, Sparkles, X } from "lucide-react";
import { useSkin } from "@/components/skins/SkinProvider";
import { audioEngine, MOTION_TOKENS } from "@/lib/motion";
import { cn } from "@/lib/utils";

const TOTAL = 30;
const COPIES = [0, 1, 2] as const;
const SPEEDS = [1, 1.4, 0.75]; // depth speed of each horizontal row
const DRIFT = 0.035; // auto scroll, px per ms
const CHIME_FREQS = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25];

type LaunchState =
  | { type: "flip"; dx: number; dy: number; scale: number }
  | { type: "slide"; dir: number };

export function ParallaxGallery() {
  const { skin } = useSkin();
  const InteractiveRing = skin.motifs.InteractiveRing;

  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const selectedRef = useRef<number | null>(null);

  const [rowCount, setRowCount] = useState(3);
  const [selected, setSelected] = useState<number | null>(null);
  const [hoveredNum, setHoveredNum] = useState<number | null>(null);
  const [launch, setLaunch] = useState<LaunchState>({ type: "slide", dir: 1 });

  // 3D interactive tilt values for the zoomed print
  const tiltXRaw = useMotionValue(0);
  const tiltYRaw = useMotionValue(0);
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);
  const rotateX = useSpring(tiltXRaw, { stiffness: 220, damping: 22 });
  const rotateY = useSpring(tiltYRaw, { stiffness: 220, damping: 22 });
  const glareBg = useTransform(
    [glareX, glareY],
    ([gx, gy]: number[]) =>
      `radial-gradient(circle at ${gx}% ${gy}%, rgba(255,255,255,0.28) 0%, rgba(255,255,255,0.06) 35%, transparent 70%)`
  );

  useEffect(() => {
    selectedRef.current = selected;
  }, [selected]);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 640px)");
    const apply = () => setRowCount(mq.matches ? 2 : 3);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  // Load each image just before it enters the horizontal viewport
  useEffect(() => {
    const root = stage.current;
    if (!root) return;

    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const img = entry.target as HTMLImageElement;
          if (img.dataset.src && !img.getAttribute("src")) {
            img.src = img.dataset.src;
          }
          io.unobserve(img);
        }),
      { root, rootMargin: "40% 70%" }
    );
    root.querySelectorAll("img[data-src]").forEach((img) => io.observe(img));
    return () => io.disconnect();
  }, [rowCount]);

  // Infinite horizontal row loop + smooth scroll parallax + physical velocity skew
  useEffect(() => {
    const el = section.current;
    if (!el) return;

    const tracks = Array.from(el.querySelectorAll<HTMLDivElement>("[data-track]"));
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const target = () => Math.max(0, -el.getBoundingClientRect().top);
    let pos = target();
    let drift = 0;
    let last = 0;
    let skew = 0;
    let raf = 0;

    const tick = (now: number) => {
      const dt = last ? Math.min(now - last, 50) : 16;
      last = now;
      if (!reduce && selectedRef.current === null) {
        drift += dt * DRIFT;
      }

      const nextTarget = target();
      const delta = nextTarget - pos;
      pos += delta * (reduce ? 1 : 1 - Math.exp(-dt / 110));

      const targetSkew = reduce ? 0 : Math.max(-2.2, Math.min(2.2, delta * 0.03));
      skew += (targetSkew - skew) * 0.14;

      tracks.forEach((track, i) => {
        const loop = track.scrollWidth / COPIES.length;
        if (!loop) return;
        const speed = reduce ? 1 : SPEEDS[i % SPEEDS.length];
        const x = ((pos + drift) * speed) % loop;
        const dirSkew = i === 1 ? -skew : skew;
        // Middle row glides left -> right; outer rows glide right -> left
        track.style.transform = `translate3d(${i === 1 ? x - loop : -x}px, 0, 0) skewX(${dirSkew.toFixed(2)}deg)`;
      });
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [rowCount]);

  const playFrameTone = useCallback(
    (num: number) => {
      audioEngine.triggerString(
        CHIME_FREQS[(num - 1) % CHIME_FREQS.length],
        skin.playable.strings.waveProfile
      );
    },
    [skin.playable.strings.waveProfile]
  );

  const openPhoto = useCallback(
    (num: number, buttonEl?: HTMLButtonElement | null) => {
      if (buttonEl) {
        const rect = buttonEl.getBoundingClientRect();
        const targetHeight = Math.min(window.innerHeight * 0.68, window.innerWidth * 0.84 * 1.25);
        const targetWidth = targetHeight * 0.8;
        const dx = rect.left + rect.width / 2 - window.innerWidth / 2;
        const dy = rect.top + rect.height / 2 - window.innerHeight / 2;
        const scale = Math.max(0.22, Math.min(0.85, rect.width / Math.max(targetWidth, 1)));
        setLaunch({ type: "flip", dx, dy, scale });
      } else {
        setLaunch({ type: "slide", dir: 1 });
      }
      tiltXRaw.set(0);
      tiltYRaw.set(0);
      setSelected(num);
      playFrameTone(num);
    },
    [playFrameTone, tiltXRaw, tiltYRaw]
  );

  const stepPhoto = useCallback(
    (dir: 1 | -1) => {
      setLaunch({ type: "slide", dir });
      tiltXRaw.set(0);
      tiltYRaw.set(0);
      setSelected((prev) => {
        if (prev === null) return null;
        const next = ((prev - 1 + dir + TOTAL) % TOTAL) + 1;
        playFrameTone(next);
        return next;
      });
    },
    [playFrameTone, tiltXRaw, tiltYRaw]
  );

  const jumpToPhoto = useCallback(
    (num: number) => {
      setSelected((prev) => {
        if (prev === null || prev === num) return num;
        setLaunch({ type: "slide", dir: num > prev ? 1 : -1 });
        tiltXRaw.set(0);
        tiltYRaw.set(0);
        playFrameTone(num);
        return num;
      });
    },
    [playFrameTone, tiltXRaw, tiltYRaw]
  );

  // Keyboard controls & scroll lock when zoomed image modal is open
  useEffect(() => {
    if (selected === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
      else if (e.key === "ArrowLeft") stepPhoto(-1);
      else if (e.key === "ArrowRight") stepPhoto(1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [selected, stepPhoto]);

  const handleStageTilt = (e: ReactMouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5;
    const ny = (e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5;
    tiltYRaw.set(nx * 12);
    tiltXRaw.set(-ny * 10);
    glareX.set((nx + 0.5) * 100);
    glareY.set((ny + 0.5) * 100);
  };

  const resetStageTilt = () => {
    tiltXRaw.set(0);
    tiltYRaw.set(0);
    glareX.set(50);
    glareY.set(50);
  };

  const rows = Array.from({ length: rowCount }, (_, r) =>
    Array.from({ length: TOTAL }, (_, i) => i + 1).filter((n) => (n - 1) % rowCount === r)
  );

  return (
    <section ref={section} aria-labelledby="gallery-title" className="relative h-[400vh] w-full bg-bg">
      <div
        ref={stage}
        className={cn(
          "sticky top-[var(--nav-height)] flex h-[calc(100svh-var(--nav-height))] w-full flex-col overflow-hidden transition-[transform,filter] duration-500 ease-enter",
          selected !== null ? "scale-[0.955] blur-sm" : "scale-100 blur-0"
        )}
      >
        <div className="pointer-events-none absolute left-4 top-4 z-20 flex items-center gap-2.5 sm:left-6 sm:top-5">
          <h1
            id="gallery-title"
            className="rounded-md border border-ink bg-bg/95 px-4 py-1.5 font-display text-2xl font-bold tracking-tight text-ink shadow-[2px_2px_0_var(--color-text)] backdrop-blur-sm sm:text-4xl"
          >
            Gallery
          </h1>
          <span className="hidden items-center gap-1.5 rounded-pill border border-ink/25 bg-surface-elevated/95 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-ink backdrop-blur-sm sm:inline-flex">
            <Sparkles className="h-3 w-3 text-accent" aria-hidden="true" />
            Scroll or Click Any Frame
          </span>
        </div>

        {/* Full-bleed horizontal rows filling the entire viewport */}
        <div className="flex h-full w-full flex-col gap-3 py-3 sm:gap-4 sm:py-4">
          {rows.map((nums, r) => (
            <div key={r} className="min-h-0 flex-1 overflow-hidden">
              <div data-track className="flex h-full w-max items-stretch will-change-transform">
                {COPIES.map((copy) =>
                  nums.map((n) => {
                    const isFocused = hoveredNum === n;
                    const isDimmed = hoveredNum !== null && hoveredNum !== n;
                    return (
                      <div key={`${copy}-${n}`} className="h-full shrink-0 pr-3 sm:pr-4">
                        <button
                          type="button"
                          onClick={(e) => openPhoto(n, e.currentTarget)}
                          onMouseEnter={() => setHoveredNum(n)}
                          onMouseLeave={() => setHoveredNum((prev) => (prev === n ? null : prev))}
                          data-cursor="view"
                          aria-label={`Open UTOPIA gallery photo ${n}`}
                          className={cn(
                            "group relative block h-full w-auto aspect-[4/5] overflow-hidden rounded-lg border bg-surface text-left transition-all duration-300 ease-enter focus-visible:outline-accent",
                            isFocused
                              ? "z-10 scale-[1.03] border-ink shadow-[4px_4px_0_var(--color-text)]"
                              : isDimmed
                                ? "border-border opacity-75"
                                : "border-border hover:border-ink"
                          )}
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            data-src={`/gallery/${n}.svg`}
                            alt={copy === 0 ? `UTOPIA gallery photo ${n}` : ""}
                            width={800}
                            height={1000}
                            decoding="async"
                            onLoad={(e) => (e.currentTarget.style.opacity = "1")}
                            className="h-full w-full object-cover opacity-0 transition-[opacity,transform] duration-500 ease-enter group-hover:scale-110"
                          />

                          {/* Editorial viewfinder registration corners + frame badge on hover */}
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute left-2.5 top-2.5 rounded-sm border border-ink/30 bg-bg/90 px-1.5 py-0.5 font-mono text-[10px] font-bold tracking-[0.14em] text-ink opacity-0 backdrop-blur-sm transition-all duration-fast group-hover:translate-y-0 group-hover:opacity-100 -translate-y-1"
                          >
                            {String(n).padStart(2, "0")}
                          </span>
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute bottom-2.5 right-2.5 inline-flex h-8 w-8 items-center justify-center rounded-pill border border-ink bg-highlight text-highlight-ink opacity-0 shadow-[2px_2px_0_var(--color-text)] transition-all duration-fast group-hover:scale-100 group-hover:opacity-100 scale-90"
                          >
                            <Maximize2 className="h-3.5 w-3.5" />
                          </span>
                        </button>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Shared-Coordinate Cinema Spotlight Lightbox */}
      <AnimatePresence>
        {selected !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`Spotlight view of UTOPIA gallery photo ${selected}`}
            data-cursor="default"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24, ease: MOTION_TOKENS.easings.enter }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[85] flex flex-col items-center justify-between overflow-hidden bg-bg/88 px-4 pb-5 pt-4 backdrop-blur-xl sm:px-8 sm:pb-6 sm:pt-5"
          >
            {/* Ambient radial exhibition spotlight + slow rotating skin motif behind photo */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
            >
              <div
                className="h-[72vmin] w-[72vmin] rounded-full opacity-35 blur-3xl"
                style={{
                  background:
                    "radial-gradient(circle, var(--color-highlight) 0%, var(--color-accent-soft) 45%, transparent 72%)",
                }}
              />
              <motion.div
                initial={{ scale: 0.78, opacity: 0, rotate: -18 }}
                animate={{ scale: 1, opacity: 0.18, rotate: 18 }}
                exit={{ scale: 0.85, opacity: 0 }}
                transition={{
                  scale: { duration: 0.65, ease: MOTION_TOKENS.easings.enter },
                  opacity: { duration: 0.45 },
                  rotate: { duration: 24, repeat: Infinity, repeatType: "reverse", ease: "linear" },
                }}
                className="absolute h-[min(78vw,78vh)] w-[min(78vw,78vh)] text-ink"
              >
                <InteractiveRing className="h-full w-full" />
              </motion.div>
            </div>

            {/* Top exhibition header bar */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative z-20 flex w-full max-w-5xl items-center justify-between"
            >
              <div className="inline-flex items-center gap-2 rounded-pill border border-ink bg-surface-elevated px-3.5 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-ink shadow-[2px_2px_0_var(--color-text)]">
                <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
                <span>Frame {String(selected).padStart(2, "0")} / {TOTAL}</span>
              </div>

              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close zoomed image"
                className="inline-flex h-10 w-10 items-center justify-center rounded-pill border border-ink bg-surface-elevated text-ink shadow-[2px_2px_0_var(--color-text)] transition-colors hover:bg-highlight hover:text-highlight-ink sm:h-11 sm:w-11"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Center 3D Tilting Stage + Shared-Coordinate Pop-Out Photo */}
            <div className="relative z-20 flex min-h-0 flex-1 w-full items-center justify-center py-3">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  stepPhoto(-1);
                }}
                aria-label="Previous photo"
                className="absolute left-0 z-30 inline-flex h-10 w-10 items-center justify-center rounded-pill border border-ink bg-surface-elevated text-ink shadow-[2px_2px_0_var(--color-text)] transition-transform hover:-translate-x-0.5 hover:bg-highlight hover:text-highlight-ink sm:left-4 sm:h-12 sm:w-12"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <div
                onClick={(e) => e.stopPropagation()}
                onMouseMove={handleStageTilt}
                onMouseLeave={resetStageTilt}
                style={{ perspective: 1200 }}
                className="relative flex items-center justify-center"
              >
                <AnimatePresence mode="wait" custom={launch}>
                  <motion.div
                    key={selected}
                    custom={launch}
                    initial={
                      launch.type === "flip"
                        ? {
                          x: launch.dx,
                          y: launch.dy,
                          scale: launch.scale,
                          rotateZ: selected % 2 === 0 ? -4 : 4,
                          opacity: 0.7,
                          clipPath: "inset(8% 8% 8% 8% round 14px)",
                        }
                        : {
                          x: launch.dir * 84,
                          scale: 0.9,
                          rotateY: launch.dir * -14,
                          opacity: 0,
                        }
                    }
                    animate={{
                      x: 0,
                      y: 0,
                      scale: 1,
                      rotateZ: 0,
                      rotateY: 0,
                      opacity: 1,
                      clipPath: "inset(0% 0% 0% 0% round 16px)",
                    }}
                    exit={
                      launch.type === "slide"
                        ? {
                          x: -launch.dir * 84,
                          scale: 0.9,
                          rotateY: launch.dir * 14,
                          opacity: 0,
                          transition: { duration: 0.18, ease: MOTION_TOKENS.easings.exit },
                        }
                        : {
                          scale: 0.84,
                          opacity: 0,
                          transition: { duration: 0.2, ease: MOTION_TOKENS.easings.exit },
                        }
                    }
                    transition={{
                      type: "spring",
                      stiffness: 260,
                      damping: 25,
                      mass: 0.85,
                    }}
                    style={{
                      rotateX,
                      rotateY,
                      transformStyle: "preserve-3d",
                    }}
                    className="relative aspect-[4/5] w-[min(78vw,54svh)] overflow-hidden rounded-2xl border-2 border-ink bg-surface shadow-[8px_8px_0_var(--color-text),0_28px_60px_-14px_rgba(0,0,0,0.35)] sm:w-[min(70vw,54svh)]"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={`/gallery/${selected}.svg`}
                      alt={`UTOPIA gallery photo ${selected}`}
                      width={800}
                      height={1000}
                      className="h-full w-full object-cover"
                    />

                    {/* Specular optical glare overlay reacting to pointer tilt */}
                    <motion.div
                      aria-hidden="true"
                      style={{ background: glareBg }}
                      className="pointer-events-none absolute inset-0"
                    />

                    {/* Crisp inner print frame corner marks */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-3 rounded-lg border border-ink-inverted/25"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-4 left-4 rounded-pill border border-ink bg-bg/90 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-ink shadow-[2px_2px_0_var(--color-text)]"
                    >
                      UTOPIA 2027 • ARCHIVE #{String(selected).padStart(2, "0")}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  stepPhoto(1);
                }}
                aria-label="Next photo"
                className="absolute right-0 z-30 inline-flex h-10 w-10 items-center justify-center rounded-pill border border-ink bg-surface-elevated text-ink shadow-[2px_2px_0_var(--color-text)] transition-transform hover:translate-x-0.5 hover:bg-highlight hover:text-highlight-ink sm:right-4 sm:h-12 sm:w-12"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            {/* Bottom interactive 30-frame contact sheet filmstrip */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative z-20 flex max-w-full items-center gap-1.5 overflow-x-auto rounded-pill border border-ink bg-surface-elevated/95 px-3 py-2 shadow-[3px_3px_0_var(--color-text)] backdrop-blur-md"
            >
              {Array.from({ length: TOTAL }, (_, idx) => {
                const num = idx + 1;
                const active = num === selected;
                return (
                  <button
                    key={num}
                    type="button"
                    onClick={() => jumpToPhoto(num)}
                    aria-label={`Jump to photo ${num}`}
                    aria-current={active ? "true" : undefined}
                    className={cn(
                      "relative h-9 w-7 shrink-0 overflow-hidden rounded-sm border transition-all duration-fast",
                      active
                        ? "scale-110 border-accent ring-2 ring-highlight"
                        : "border-border opacity-60 hover:opacity-100"
                    )}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={`/gallery/${num}.svg`}
                      alt=""
                      width={80}
                      height={100}
                      className="h-full w-full object-cover"
                    />
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
