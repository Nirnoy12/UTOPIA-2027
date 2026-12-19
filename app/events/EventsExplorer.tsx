"use client";

import Image from "next/image";
import { PointerEvent as ReactPointerEvent, useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { RouteIntro } from "@/components/MotionSystem";
import { SponsorBanner } from "@/components/SponsorBanner";
import { DayOneStage, EventsViewMode } from "./DayOneStage";
import { DayTwoStage } from "./DayTwoStage";
import { OffstageStage } from "./OffstageStage";
import styles from "./HoneycombEvents.module.css";
import { EVENTS_DATA } from "@/data/events";
import { useDeviceCapabilities } from "@/lib/motion";

const HONEYCOMB_TRACKS: Array<{
  mode: Exclude<EventsViewMode, "choose">;
  code: string;
  title: string;
  subtitle: string;
  image: string;
  glow: string;
}> = [
  {
    mode: "day-1",
    code: "01",
    title: "On-Stage Competitions",
    subtitle: "Octet · Dance · Fashion · Bands",
    image: "/images/drive/dance-classical.webp",
    glow: "rgba(230, 59, 34, 0.34)",
  },
  {
    mode: "day-2",
    code: "02",
    title: "Live Performances",
    subtitle: "Guest Artist · Band · DJ",
    image: "/gallery/7.svg",
    glow: "rgba(245, 184, 65, 0.32)",
  },
  {
    mode: "offstage",
    code: "03",
    title: "Off-Stage Events",
    subtitle: "Cooking · Cosplay · Art",
    image: "/images/drive/cooking-platter.webp",
    glow: "rgba(255, 107, 53, 0.32)",
  },
];

export function EventsExplorer() {
  const [activeView, setActiveView] = useState<EventsViewMode>("choose");
  const [hoveredTrack, setHoveredTrack] = useState<string | null>(null);
  const [hexTilt, setHexTilt] = useState<Record<string, { rx: number; ry: number }>>({});
  const stageRef = useRef<HTMLElement>(null);
  const hexWrapRef = useRef<HTMLDivElement>(null);
  const leftPillarRef = useRef<HTMLDivElement>(null);
  const rightPillarRef = useRef<HTMLDivElement>(null);
  const { isDesktopPointer, prefersReducedMotion } = useDeviceCapabilities();

  const day1Events = useMemo(
    () => EVENTS_DATA.filter((e) => e.dayTrack === "day-1"),
    []
  );
  const day2Events = useMemo(
    () => EVENTS_DATA.filter((e) => e.dayTrack === "day-2"),
    []
  );
  const offstageEvents = useMemo(
    () => EVENTS_DATA.filter((e) => e.dayTrack === "offstage"),
    []
  );

  useEffect(() => {
    if (activeView !== "choose" || !isDesktopPointer || prefersReducedMotion || !stageRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".events-pillar", {
        y: 26,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });
      gsap.from(".hex-item", {
        scale: 0.88,
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });
    }, stageRef);

    if (!isDesktopPointer) return () => ctx.revert();

    const hexX = hexWrapRef.current ? gsap.quickTo(hexWrapRef.current, "x", { duration: 0.6, ease: "power3.out" }) : null;
    const hexY = hexWrapRef.current ? gsap.quickTo(hexWrapRef.current, "y", { duration: 0.6, ease: "power3.out" }) : null;
    const leftY = leftPillarRef.current ? gsap.quickTo(leftPillarRef.current, "y", { duration: 0.7, ease: "power3.out" }) : null;
    const rightY = rightPillarRef.current ? gsap.quickTo(rightPillarRef.current, "y", { duration: 0.7, ease: "power3.out" }) : null;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      hexX?.(nx * 14);
      hexY?.(ny * 10);
      leftY?.(-ny * 18);
      rightY?.(ny * 18);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      ctx.revert();
      window.removeEventListener("pointermove", onMove);
    };
  }, [activeView, isDesktopPointer, prefersReducedMotion]);

  const switchView = (mode: EventsViewMode) => {
    setActiveView(mode);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  };

  const handlePillarLight = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!isDesktopPointer || prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = Math.round(((e.clientX - rect.left) / Math.max(rect.width, 1)) * 100);
    const py = Math.round(((e.clientY - rect.top) / Math.max(rect.height, 1)) * 100);
    e.currentTarget.style.setProperty("--px", `${px}%`);
    e.currentTarget.style.setProperty("--py", `${py}%`);
  };

  const handleHexMove = (mode: string, e: ReactPointerEvent<HTMLButtonElement>) => {
    if (!isDesktopPointer || prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5;
    const ny = (e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5;
    setHexTilt((prev) => ({
      ...prev,
      [mode]: { rx: -ny * 14, ry: nx * 16 },
    }));
  };

  const handleHexLeave = (mode: string) => {
    setHoveredTrack(null);
    setHexTilt((prev) => ({ ...prev, [mode]: { rx: 0, ry: 0 } }));
  };

  if (activeView === "day-1") {
    return (
      <div className="bg-bg text-ink">
        <RouteIntro variant="deck-fan" chapterCode="03" label="On-Stage Events" />
        <DayOneStage events={day1Events} onSwitchView={switchView} />
      </div>
    );
  }

  if (activeView === "day-2") {
    return (
      <div className="bg-bg text-ink">
        <RouteIntro variant="deck-fan" chapterCode="03" label="Live Performances" />
        <DayTwoStage events={day2Events} onSwitchView={switchView} />
        <SponsorBanner />
      </div>
    );
  }

  if (activeView === "offstage") {
    return (
      <div className="bg-bg text-ink">
        <RouteIntro variant="deck-fan" chapterCode="03" label="Off-Stage Events" />
        <OffstageStage events={offstageEvents} onSwitchView={switchView} />
        <SponsorBanner />
      </div>
    );
  }

  const activeGlow =
    HONEYCOMB_TRACKS.find((t) => t.mode === hoveredTrack)?.glow ?? "rgba(217, 56, 30, 0.22)";

  return (
    <div className="relative overflow-x-clip bg-bg text-ink">
      <RouteIntro variant="deck-fan" chapterCode="03" label="Events & Lineup" />

      <section
        ref={stageRef}
        className="relative flex min-h-[100dvh] flex-col justify-center overflow-x-clip pb-8 pt-[5.25rem] sm:pt-24 lg:min-h-[100dvh] lg:py-[calc(var(--nav-height)+0.75rem)]"
      >
        {/* Warm Sunlit Stage Halos & Concentric Acoustic Rings */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <div
            className="absolute left-1/2 top-1/2 h-[660px] w-[660px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-75 blur-[130px] transition-colors duration-700"
            style={{ background: `radial-gradient(circle, ${activeGlow}, transparent 70%)` }}
          />
          <div
            className="absolute -left-24 top-1/4 h-[420px] w-[420px] rounded-full opacity-75 blur-[110px]"
            style={{ background: "radial-gradient(circle, rgba(230,59,34,0.22), transparent 72%)" }}
          />
          <div
            className="absolute -right-24 bottom-1/4 h-[420px] w-[420px] rounded-full opacity-80 blur-[110px]"
            style={{ background: "radial-gradient(circle, rgba(245,184,65,0.28), transparent 72%)" }}
          />
          <div className="absolute left-1/2 top-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-ink/[0.08] lg:h-[760px] lg:w-[760px]" />
          <div className="absolute left-1/2 top-1/2 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent/[0.15] lg:h-[550px] lg:w-[550px]" />
        </div>

        <h1 className="sr-only">Explore Events</h1>

        {/* Main Stage Grid Occupying Full Width & Height */}
        <div className="relative z-10 mx-auto flex w-full max-w-[1520px] flex-1 flex-col justify-between gap-2 px-4 sm:px-8 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:items-center lg:gap-4">
          {/* Mobile Larger Header Row / Desktop Wide Symmetrical Pillars */}
          <div aria-hidden="true" className="flex items-center justify-between gap-3 lg:contents">
            <span className="inline-flex flex-1 select-none items-center justify-center rounded-xl border-2 border-[#18110f] bg-gradient-to-r from-[#d9381e] via-[#eb5e28] to-[#f5a832] py-2.5 font-display text-[clamp(1.85rem,7.8vw,2.8rem)] font-extrabold uppercase leading-none tracking-[0.04em] text-[#fcf6ea] shadow-[4px_4px_0_#18110f,0_0_24px_rgba(235,94,40,0.35)] lg:hidden">
              Explore
            </span>

            {/* Left Wide Symmetrical Pillar with Ambient Halo, Specular Sweep & Cursor Glow */}
            <div ref={leftPillarRef} className="events-pillar relative hidden justify-self-center lg:flex">
              <div
                className="pointer-events-none absolute -inset-6 -z-10 rounded-3xl opacity-75 blur-2xl"
                style={{
                  background:
                    "radial-gradient(circle at 50% 45%, rgba(245, 168, 50, 0.55), rgba(217, 56, 30, 0.35) 55%, transparent 80%)",
                }}
              />
              <div
                onPointerMove={handlePillarLight}
                className={`${styles.pillarCard} flex h-[clamp(22rem,66dvh,610px)] w-[clamp(6.75rem,12vw,12rem)] flex-col items-center justify-between rounded-2xl border-2 border-[#18110f] bg-gradient-to-b from-[#d9381e] via-[#eb5e28] to-[#f5a832] py-5 font-display text-[clamp(3.6rem,6.4dvh,5rem)] font-extrabold uppercase leading-none text-[#fcf6ea]`}
              >
                <div className={styles.pillarSpot} />
                <div className={styles.pillarSheen} />
                {"EXPLORE".split("").map((char, idx) => (
                  <span
                    key={`exp-${idx}`}
                    className="relative z-10 flex w-full items-center justify-center drop-shadow-[0_2px_10px_rgba(24,17,15,0.28)]"
                  >
                    {char}
                  </span>
                ))}
              </div>
            </div>

            <span className="inline-flex flex-1 select-none items-center justify-center rounded-xl border-2 border-[#18110f] bg-gradient-to-r from-[#d9381e] via-[#eb5e28] to-[#f5a832] py-2.5 font-display text-[clamp(1.85rem,7.8vw,2.8rem)] font-extrabold uppercase leading-none tracking-[0.04em] text-[#fcf6ea] shadow-[4px_4px_0_#18110f,0_0_24px_rgba(245,168,50,0.35)] lg:hidden">
              Events
            </span>

            {/* Right Wide Symmetrical Pillar with Ambient Halo, Specular Sweep & Cursor Glow */}
            <div
              ref={rightPillarRef}
              className="events-pillar relative hidden justify-self-center lg:order-3 lg:flex"
            >
              <div
                className="pointer-events-none absolute -inset-6 -z-10 rounded-3xl opacity-75 blur-2xl"
                style={{
                  background:
                    "radial-gradient(circle at 50% 45%, rgba(245, 168, 50, 0.55), rgba(217, 56, 30, 0.35) 55%, transparent 80%)",
                }}
              />
              <div
                onPointerMove={handlePillarLight}
                className={`${styles.pillarCard} flex h-[clamp(22rem,66dvh,610px)] w-[clamp(6.75rem,12vw,12rem)] flex-col items-center justify-between rounded-2xl border-2 border-[#18110f] bg-gradient-to-b from-[#d9381e] via-[#eb5e28] to-[#f5a832] py-5 font-display text-[clamp(3.6rem,6.4dvh,5rem)] font-extrabold uppercase leading-none text-[#fcf6ea]`}
              >
                <div className={styles.pillarSpot} />
                <div className={styles.pillarSheen} />
                {"EVENTS".split("").map((char, idx) => (
                  <span
                    key={`evt-${idx}`}
                    className="relative z-10 flex w-full items-center justify-center drop-shadow-[0_2px_10px_rgba(24,17,15,0.28)]"
                  >
                    {char}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Center Dynamic 3-Hex Honeycomb */}
          <div ref={hexWrapRef} className={`${styles.honeycombStage} lg:order-2`}>
            <div className={styles.honeycomb}>
              {HONEYCOMB_TRACKS.map((track, idx) => {
                const tilt = hexTilt[track.mode];
                const isHovered = hoveredTrack === track.mode;
                const floatDelay =
                  idx === 1 ? styles.cellFloatDelay2 : idx === 2 ? styles.cellFloatDelay3 : "";
                return (
                  <button
                    key={track.mode}
                    type="button"
                    onClick={() => switchView(track.mode)}
                    onPointerMove={(e) => handleHexMove(track.mode, e)}
                    onMouseEnter={() => setHoveredTrack(track.mode)}
                    onMouseLeave={() => handleHexLeave(track.mode)}
                    data-cursor="view"
                    aria-label={`${track.title} — ${track.subtitle}`}
                    className={`${styles.cell} ${styles.cellFloat} ${floatDelay} hex-item`}
                    style={{
                      transform:
                        isHovered && tilt
                          ? `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateY(-6px) scale(1.04)`
                          : undefined,
                    }}
                  >
                    <div className={styles.imageBox}>
                      <Image
                        src={track.image}
                        alt={track.title}
                        fill
                        priority
                        sizes="(max-width: 640px) 220px, 415px"
                        className={styles.image}
                      />
                      <div className={styles.hexGlint} />
                    </div>
                    <div className={styles.title}>
                      <small className="font-mono">{track.code} · TRACK</small>
                      <span className="font-display text-base sm:text-xl xl:text-2xl">
                        {track.title}
                      </span>
                      <small className="font-mono !text-[#fcf6ea]/85">{track.subtitle}</small>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
