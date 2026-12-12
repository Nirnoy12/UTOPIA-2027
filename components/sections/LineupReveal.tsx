"use client";

import Image from "next/image";
import { CSSProperties, ReactNode, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import { Calendar, Disc3, Mic2, Music2, Radio, Sparkles, Zap } from "lucide-react";
import { MOTION_TOKENS, useBeatClock, useDeviceCapabilities } from "@/lib/motion";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

const GOLD = "var(--color-highlight)";
const RED = "var(--color-accent)";

type DayFilter = "all" | "day-1" | "day-2";

interface BeamConfig {
  left: string;
  tilt: number;
  color: string;
}

const TICKER_ITEMS = [
  "29 JANUARY 2027 · DAY 01 · LIVE BAND PERFORMANCE (REVEAL SOON)",
  "30 JANUARY 2027 · DAY 02 · GUEST ARTIST PERFORMANCE (REVEAL SOON)",
  "30 JANUARY 2027 · DAY 02 · DJ PERFORMANCE (REVEAL SOON)",
  "UTOPIA 2K27 · MCKV INSTITUTE OF ENGINEERING · LILUAH, HOWRAH",
];

/**
 * Interactive Concert Stage Card:
 * - Theatrical scroll-lit volumetric beams + sway animation
 * - Pointer-tracked radial spotlight + subtle 3D tilt on desktop
 * - Boosts intensity when Stage Lights are charged
 */
function Stage({
  image,
  beams,
  boosted,
  className,
  children,
}: {
  image: string;
  beams: BeamConfig[];
  boosted?: boolean;
  className: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  const [lit, setLit] = useState(false);
  const [spot, setSpot] = useState({ x: 50, y: 40, active: false });
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const { isDesktopPointer, prefersReducedMotion } = useDeviceCapabilities();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setLit(true);
          io.disconnect();
        }
      },
      { threshold: 0.18 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <article
      ref={ref}
      onPointerMove={(e) => {
        if (!isDesktopPointer || prefersReducedMotion) return;
        const rect = e.currentTarget.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / Math.max(1, rect.width);
        const ny = (e.clientY - rect.top) / Math.max(1, rect.height);
        setSpot({ x: nx * 100, y: ny * 100, active: true });
        setTilt({ rx: (0.5 - ny) * 5.5, ry: (nx - 0.5) * 6.5 });
      }}
      onPointerLeave={() => {
        setSpot((prev) => ({ ...prev, active: false }));
        setTilt({ rx: 0, ry: 0 });
      }}
      className={cn(
        "lineup-stage-card group relative isolate flex flex-col justify-end overflow-hidden rounded-3xl border bg-[#05060b] transition-all duration-500 ease-out",
        boosted
          ? "border-highlight/60 shadow-[0_24px_70px_rgba(245,184,65,0.18)]"
          : "border-[#fcf6ea]/15 hover:border-highlight/45 shadow-[0_20px_50px_rgba(0,0,0,0.55)]",
        className
      )}
      style={
        prefersReducedMotion || !isDesktopPointer
          ? undefined
          : {
              transform: `perspective(1200px) rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg)`,
            }
      }
    >
      <Image
        src={image}
        alt=""
        fill
        sizes="(max-width: 1024px) 100vw, 1360px"
        className={cn(
          "-z-20 object-cover transition-all duration-[1800ms] ease-out motion-reduce:transition-none",
          lit
            ? boosted
              ? "scale-105 opacity-70 saturate-125"
              : "scale-100 opacity-55 group-hover:scale-[1.03] group-hover:opacity-65"
            : "scale-110 opacity-10"
        )}
      />

      {/* Interactive pointer spotlight */}
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-0 -z-10 transition-opacity duration-300 motion-reduce:hidden",
          spot.active || boosted ? "opacity-100" : "opacity-0"
        )}
        style={{
          background: `radial-gradient(520px circle at ${spot.x}% ${spot.y}%, ${
            boosted ? "rgba(245, 184, 65, 0.24)" : "rgba(245, 184, 65, 0.15)"
          }, transparent 70%)`,
        }}
      />

      {/* Volumetric stage light beams */}
      {beams.map((b, i) => (
        <span
          key={`${b.left}-${i}`}
          aria-hidden="true"
          className={cn(
            "stage-beam-sway pointer-events-none absolute top-0 -z-10 h-full w-2/5 origin-top mix-blend-screen transition-opacity duration-1000 motion-reduce:transition-none",
            lit ? (boosted ? "opacity-85" : "opacity-50 group-hover:opacity-75") : "opacity-0"
          )}
          style={
            {
              left: b.left,
              "--beam-tilt": `${b.tilt}deg`,
              animationDelay: `${i * 0.7}s`,
              transitionDelay: `${260 + i * 200}ms`,
              background: `linear-gradient(${b.color}, transparent 82%)`,
              clipPath: "polygon(47% 0, 53% 0, 100% 100%, 0 100%)",
            } as CSSProperties
          }
        />
      ))}

      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-t from-[#05060b] via-[#05060b]/60 to-transparent"
      />
      <div className="relative z-10 p-6 sm:p-10">{children}</div>
    </article>
  );
}

const dayClass = "font-display text-6xl font-extrabold leading-none tracking-tighter sm:text-8xl";
const headClass = "font-display text-3xl font-bold tracking-tight sm:text-5xl";

export function LineupReveal() {
  const sectionRef = useRef<HTMLElement>(null);
  const [dayFilter, setDayFilter] = useState<DayFilter>("all");
  const [lightsCharged, setLightsCharged] = useState(false);
  const beatSnapshot = useBeatClock("beat");
  const { prefersReducedMotion } = useDeviceCapabilities();

  // GSAP curtain-wipe reveal on scroll into the live lineup stage
  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".lineup-reveal-header", {
        y: 26,
        opacity: 0,
        duration: 0.85,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      });

      gsap.from(".lineup-stage-card", {
        clipPath: "inset(14% 0% 0% 0% round 1.5rem)",
        y: 28,
        duration: 0.9,
        stagger: 0.14,
        ease: "power3.out",
        clearProps: "clipPath,transform",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 72%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  const showDay1 = dayFilter === "all" || dayFilter === "day-1";
  const showDay2 = dayFilter === "all" || dayFilter === "day-2";

  return (
    <section
      id="ch-03"
      ref={sectionRef}
      aria-label="Day-wise live performances"
      className="relative overflow-x-clip border-t border-[#fcf6ea]/15 bg-[#070910] pb-24 pt-0 text-[#fcf6ea] sm:pb-32"
    >
      {/* Full-Bleed Kinetic Date & Reveal Ticker Strip */}
      <div className="relative overflow-hidden border-b border-highlight/30 bg-[#0d111d] py-3.5">
        <div className="utopia-marquee-track flex items-center gap-10 whitespace-nowrap font-mono text-[11px] font-bold uppercase tracking-[0.24em] text-highlight">
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
            <span key={idx} className="inline-flex items-center gap-4">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              {item}
            </span>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-[1360px] px-4 pt-16 sm:px-6 sm:pt-24 lg:px-10">
        {/* Highlighted Section Masthead + Interactive Controls */}
        <div className="lineup-reveal-header mb-14 flex flex-col justify-between gap-6 border-b border-[#fcf6ea]/15 pb-8 lg:flex-row lg:items-end">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-highlight/50 bg-highlight/15 px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-highlight">
                <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                29 – 30 January 2027
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/50 bg-accent/15 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#fcf6ea]">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-highlight opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-highlight" />
                </span>
                Lineup Reveal Soon
              </span>
            </div>

            <h2
              className="font-display font-extrabold uppercase leading-[0.9] tracking-[-0.04em] text-[#fcf6ea]"
              style={{ fontSize: "clamp(2.4rem, 5.4vw, 4.6rem)" }}
            >
              Three Major Live Attractions.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Day Switcher with shared Framer Motion pill */}
            <div
              role="tablist"
              aria-label="Filter live performances by day"
              className="inline-flex rounded-full border border-[#fcf6ea]/15 bg-[#0d111d] p-1"
            >
              {(
                [
                  { id: "all", label: "All Nights" },
                  { id: "day-1", label: "Day 01 · 29 Jan" },
                  { id: "day-2", label: "Day 02 · 30 Jan" },
                ] as const
              ).map((tab) => {
                const active = dayFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setDayFilter(tab.id)}
                    className={cn(
                      "relative z-10 rounded-full px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors",
                      active ? "text-[#07090f]" : "text-[#fcf6ea]/75 hover:text-[#fcf6ea]"
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="lineup-day-pill"
                        transition={MOTION_TOKENS.springs.spring}
                        className="absolute inset-0 -z-10 rounded-full bg-highlight"
                      />
                    )}
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Interactive Stage Lighting Surge Button */}
            <button
              type="button"
              aria-pressed={lightsCharged}
              onClick={() => setLightsCharged((prev) => !prev)}
              className={cn(
                "inline-flex items-center gap-2 rounded-full border px-4 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.14em] transition-all duration-300",
                lightsCharged
                  ? "border-highlight bg-highlight text-[#07090f] shadow-[0_0_28px_rgba(245,184,65,0.45)]"
                  : "border-[#fcf6ea]/25 bg-[#fcf6ea]/5 text-[#fcf6ea] hover:border-highlight hover:text-highlight"
              )}
            >
              <Zap className="h-3.5 w-3.5" aria-hidden="true" />
              {lightsCharged ? "Stage Lights Full" : "Flare Stage Lights"}
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={dayFilter}
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease: MOTION_TOKENS.easings.enter }}
          >
            {/* ======================== DAY 01: BAND PERFORMANCE ======================== */}
            {showDay1 && (
              <div>
                <div className="mb-6 flex flex-wrap items-baseline justify-between gap-3">
                  <div className="flex items-baseline gap-4">
                    <p className={cn(dayClass, "text-highlight")}>DAY 01</p>
                    <span className="rounded-full border border-highlight/40 bg-highlight/10 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-highlight">
                      29 January 2027
                    </span>
                  </div>
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#fcf6ea]/75 sm:text-sm">
                    Friday, 29 January 2027 · The Band Experience
                  </p>
                </div>

                <Stage
                  image="/images/art/music-alaap.jpg"
                  boosted={lightsCharged}
                  className="min-h-[540px] sm:min-h-[600px]"
                  beams={[
                    { left: "-5%", tilt: -18, color: RED },
                    { left: "30%", tilt: 0, color: GOLD },
                    { left: "65%", tilt: 18, color: RED },
                  ]}
                >
                  {/* Animated acoustic waveform decoration */}
                  <div
                    aria-hidden="true"
                    className="mb-6 flex items-center gap-1.5 opacity-80"
                  >
                    <Music2 className="mr-2 h-4 w-4 text-highlight" />
                    {[28, 52, 76, 44, 92, 62, 84, 38, 68, 48, 88, 54, 72, 34].map((h, i) => {
                      const activePulse = beatSnapshot.beat % 4 === i % 4;
                      return (
                        <span
                          key={i}
                          className={cn(
                            "w-1 rounded-full transition-all duration-300",
                            activePulse || lightsCharged ? "bg-highlight" : "bg-[#fcf6ea]/35"
                          )}
                          style={{
                            height: `${Math.round(
                              (lightsCharged ? Math.min(100, h * 1.2) : h) * 0.34
                            )}px`,
                          }}
                        />
                      );
                    })}
                  </div>

                  <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-highlight/40 bg-highlight/15 px-3.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-highlight backdrop-blur-md">
                    <Sparkles className="h-3 w-3" aria-hidden="true" />
                    Day 01 · Live Band Attraction
                  </span>
                  <h3 className={cn(headClass, "max-w-3xl")}>
                    THE STAGE BELONGS TO THE MUSIC.
                  </h3>
                  <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#fcf6ea]/80 sm:text-base">
                    Feel the rhythm, experience the energy, and get ready for an unforgettable live musical band performance at UTOPIA 2K27.
                  </p>
                  <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#fcf6ea]/20 pt-5">
                    <p className="font-display text-xl font-bold text-highlight sm:text-2xl">
                      BAND PERFORMANCE — Revealing Soon
                    </p>
                    <span className="inline-flex items-center gap-2 rounded-full border border-[#fcf6ea]/25 bg-[#fcf6ea]/10 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#fcf6ea]/90">
                      <Radio className="h-3.5 w-3.5 text-highlight" aria-hidden="true" />
                      Identity Undisclosed
                    </span>
                  </div>
                </Stage>
              </div>
            )}

            {/* ======================== DAY 02: SINGER (ARTIST) + DJ ======================== */}
            {showDay2 && (
              <div className={showDay1 ? "mt-24" : ""}>
                <div className="mb-6 flex flex-wrap items-baseline justify-between gap-3">
                  <div className="flex items-baseline gap-4">
                    <p className={cn(dayClass, "text-accent")}>DAY 02</p>
                    <span className="rounded-full border border-accent/50 bg-accent/15 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#fcf6ea]">
                      30 January 2027
                    </span>
                  </div>
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#fcf6ea]/75 sm:text-sm">
                    Saturday, 30 January 2027 · The Grand Live Experience
                  </p>
                </div>

                <h3 className={cn(headClass, "max-w-4xl")}>
                  ONE NIGHT. TWO EXPERIENCES. INFINITE ENERGY.
                </h3>
                <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#fcf6ea]/80 sm:text-base">
                  From unforgettable live vocals to electrifying DJ beats, Day 02 brings the ultimate finale of our annual cultural program at MCKV Institute of Engineering.
                </p>

                <div className="mt-10 grid gap-6 lg:grid-cols-12">
                  {/* Guest Artist (Singer) */}
                  <Stage
                    image="/images/art/hero-courtyard.jpg"
                    boosted={lightsCharged}
                    className="min-h-[480px] sm:min-h-[520px] lg:col-span-5"
                    beams={[{ left: "30%", tilt: 0, color: GOLD }]}
                  >
                    {/* Orbital Spotlight Ring */}
                    <div
                      aria-hidden="true"
                      className={cn(
                        "mb-8 inline-flex h-14 w-14 items-center justify-center rounded-full border border-highlight/45 bg-highlight/10 text-highlight transition-transform duration-700 group-hover:scale-110",
                        lightsCharged && "shadow-[0_0_24px_rgba(245,184,65,0.45)]"
                      )}
                    >
                      <Mic2 className="h-6 w-6" />
                    </div>
                    <span className="mb-3 block w-fit rounded-full border border-highlight/40 bg-highlight/15 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-highlight">
                      Day 02 · Guest Singer
                    </span>
                    <h4 className={headClass}>ARTIST PERFORMANCE</h4>
                    <p className="mt-2 text-sm text-[#fcf6ea]/80 sm:text-base">
                      One Guest Artist Live
                    </p>
                    <p className="mt-6 border-t border-[#fcf6ea]/20 pt-4 font-display text-xl font-bold text-highlight">
                      Artist reveal soon
                    </p>
                  </Stage>

                  {/* DJ Performance with Beat-Synced Spectrum Analyzer */}
                  <Stage
                    image="/images/art/gallery-crowd.jpg"
                    boosted={lightsCharged}
                    className="min-h-[480px] sm:min-h-[520px] lg:col-span-7"
                    beams={[
                      { left: "0%", tilt: -28, color: RED },
                      { left: "60%", tilt: 28, color: RED },
                    ]}
                  >
                    <div aria-hidden="true" className="mb-8 flex h-16 items-end gap-1.5">
                      {[40, 70, 55, 100, 65, 85, 45, 90, 60, 75, 35, 80, 50, 92, 62, 78].map(
                        (h, i) => {
                          const onBeat = !prefersReducedMotion && beatSnapshot.beat === i;
                          const nearBeat =
                            !prefersReducedMotion &&
                            Math.abs(beatSnapshot.beat - i) <= 1;
                          const scaleHeight = onBeat
                            ? 100
                            : nearBeat
                              ? Math.min(98, h + 15)
                              : lightsCharged
                                ? Math.min(95, h + 10)
                                : h;
                          return (
                            <span
                              key={i}
                              className={cn(
                                "flex-1 rounded-sm transition-all duration-200",
                                onBeat
                                  ? "bg-highlight shadow-[0_0_16px_rgba(245,184,65,0.65)]"
                                  : "bg-accent/85 group-hover:bg-accent"
                              )}
                              style={{ height: `${scaleHeight}%` }}
                            />
                          );
                        }
                      )}
                    </div>
                    <div className="mb-3 flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/50 bg-accent/20 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#fcf6ea]">
                        <Disc3
                          className={cn(
                            "h-3.5 w-3.5 text-highlight",
                            !prefersReducedMotion && "animate-spin"
                          )}
                          style={{ animationDuration: lightsCharged ? "2.4s" : "6s" }}
                          aria-hidden="true"
                        />
                        Day 02 · Closing Set
                      </span>
                    </div>
                    <h4 className={headClass}>DJ PERFORMANCE</h4>
                    <p className="mt-2 text-sm text-[#fcf6ea]/80 sm:text-base">
                      One DJ Live
                    </p>
                    <p className="mt-6 border-t border-[#fcf6ea]/20 pt-4 font-display text-xl font-bold text-highlight">
                      DJ reveal soon
                    </p>
                  </Stage>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
