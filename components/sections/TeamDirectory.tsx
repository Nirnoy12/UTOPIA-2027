"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDown,
  Camera,
  ChevronLeft,
  ChevronRight,
  Github,
  Linkedin,
  Maximize2,
  X,
} from "lucide-react";
import { RouteIntro } from "@/components/motion/RouteIntro";
import { SponsorBanner } from "@/components/sections/SponsorBanner";
import { TEAM_DATA, TEAM_GROUPS, TeamGroup, TeamMember } from "@/data/team";
import { MOTION_TOKENS, useDeviceCapabilities } from "@/lib/motion";
import { cn, EXTERNAL_LINK_PROPS } from "@/lib/utils";

const TeamSpiralCanvas = dynamic(
  () => import("@/components/webgl/TeamSpiralCanvas").then((mod) => mod.TeamSpiralCanvas),
  { ssr: false }
);

type StagePhase = "scatter" | "spiral" | "angled" | "straight";

export function TeamDirectory() {
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<number>(0);

  const [phase, setPhase] = useState<StagePhase>("scatter");
  const [activeGroup, setActiveGroup] = useState<"All" | TeamGroup>("All");
  const [fullscreenMember, setFullscreenMember] = useState<TeamMember | null>(null);

  const { isDesktopPointer, prefersReducedMotion, enableWebGL } = useDeviceCapabilities();

  const filteredMembers = useMemo(() => {
    if (activeGroup === "All") return TEAM_DATA;
    return TEAM_DATA.filter((m) => m.group === activeGroup);
  }, [activeGroup]);

  // Drive smooth Three.js spiral progress strictly via ref + coarse phase state switches
  useEffect(() => {
    if (!isDesktopPointer || prefersReducedMotion) return;

    const onScroll = () => {
      const track = trackRef.current;
      if (!track) return;
      const rect = track.getBoundingClientRect();
      const total = Math.max(track.offsetHeight - window.innerHeight, 1);
      const p = Math.max(0, Math.min(1, -rect.top / total));
      progressRef.current = p;

      const nextPhase: StagePhase =
        p < 0.2 ? "scatter" : p < 0.54 ? "spiral" : p < 0.78 ? "angled" : "straight";
      setPhase((prev) => (prev === nextPhase ? prev : nextPhase));
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isDesktopPointer, prefersReducedMotion]);

  const stepFullscreen = useCallback((dir: -1 | 1) => {
    setFullscreenMember((curr) => {
      if (!curr) return null;
      const idx = TEAM_DATA.findIndex((m) => m.id === curr.id);
      const next = (idx + dir + TEAM_DATA.length) % TEAM_DATA.length;
      return TEAM_DATA[next];
    });
  }, []);

  useEffect(() => {
    if (!fullscreenMember) return;
    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setFullscreenMember(null);
      if (e.key === "ArrowLeft") stepFullscreen(-1);
      if (e.key === "ArrowRight") stepFullscreen(1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [fullscreenMember, stepFullscreen]);

  const jumpToGrid = () => {
    document.getElementById("crew-grid")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="overflow-x-clip bg-[#f5f5f7] text-[#111217]">
      <RouteIntro
        variant="press-stamp"
        chapterCode="06"
        label="Crew Spiral"
      />

      {/* ================================================================= */}
      {/* DESKTOP: 3D SCATTER -> CYLINDER -> SPIRAL -> ANGLED -> STRAIGHTEN */}
      {/* ================================================================= */}
      {isDesktopPointer && enableWebGL && !prefersReducedMotion && (
        <section
          ref={trackRef}
          aria-label="Interactive 3D Organizing Crew Spiral"
          className="relative hidden h-[390vh] lg:block"
        >
          <div className="sticky top-0 h-screen w-full overflow-hidden">
            <TeamSpiralCanvas
              members={TEAM_DATA}
              progressRef={progressRef}
              onSelectMember={setFullscreenMember}
            />

            {/* Phase 1 Hero Headline Overlay (00:00 - 00:03 Premotio scatter style) */}
            <div
              className={cn(
                "pointer-events-none absolute inset-0 z-10 mx-auto flex max-w-[1360px] flex-col justify-between px-10 pb-12 pt-28 transition-opacity duration-500",
                phase === "scatter" ? "opacity-100" : "opacity-0"
              )}
            >
              <div className="flex items-start justify-between gap-8">
                <h1
                  className="font-display font-extrabold uppercase leading-[0.88] tracking-[-0.04em] text-[#111217]"
                  style={{ fontSize: "clamp(3rem, 6.2vw, 5.6rem)" }}
                >
                  Designed
                  <span className="block text-accent">By The Crew</span>
                </h1>
                <p
                  className="text-right font-display font-extrabold uppercase leading-[0.88] tracking-[-0.04em] text-[#111217]"
                  style={{ fontSize: "clamp(2.4rem, 4.8vw, 4.4rem)" }}
                >
                  Scroll To
                  <span className="block italic text-[#5c5f6a]">Unwrap (16)</span>
                </p>
              </div>

              <div className="flex items-end justify-between">
                <p className="max-w-sm text-sm leading-relaxed text-[#111217]/75">
                  Empty studio frames ready for our 2027 portraits. Scroll through the turbine spiral to flatten the wall, or click any card mid-flight.
                </p>
                <button
                  type="button"
                  onClick={jumpToGrid}
                  className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-[#111217]/20 bg-white/85 px-4 py-2 text-xs font-semibold text-[#111217] shadow-sm backdrop-blur-md transition-colors hover:bg-[#111217] hover:text-white"
                >
                  Skip to Straight Cards
                  <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Phase 4 Side Editorial Callout alongside Left Tilted 3D Wall */}
            <div
              className={cn(
                "pointer-events-none absolute inset-y-0 right-0 z-10 flex w-[42%] flex-col justify-center pr-12 transition-all duration-500",
                phase === "angled"
                  ? "translate-x-0 opacity-100"
                  : "translate-x-8 opacity-0"
              )}
            >
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent">
                Organizing Coalition · 16 Passes
              </span>
              <h2
                className="mt-3 font-display font-extrabold leading-[0.9] tracking-[-0.04em] text-[#111217]"
                style={{ fontSize: "clamp(2.4rem, 4.5vw, 4.1rem)" }}
              >
                Keep scrolling to straighten the grid.
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-[#4f525c]">
                Each frame holds LinkedIn &amp; GitHub profiles plus a dedicated camera slot ready for final team photography. Click any plate now or inspect the full grid right below.
              </p>
            </div>

            {/* Subtle Straightened Arrival Pill */}
            <div
              className={cn(
                "pointer-events-none absolute bottom-6 left-1/2 z-20 -translate-x-1/2 rounded-full border border-[#111217]/15 bg-white/90 px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#111217] shadow-md backdrop-blur-md transition-opacity duration-300",
                phase === "straight" ? "opacity-100" : "opacity-0"
              )}
            >
              Grid Straightened · Scroll Down To Interact &amp; Open Fullscreen
            </div>
          </div>
        </section>
      )}

      {/* ================================================================= */}
      {/* STRAIGHTENED INTERACTIVE STUDENT CARDS GRID (MOBILE + DESKTOP)     */}
      {/* ================================================================= */}
      <section
        id="crew-grid"
        className="mx-auto max-w-[1360px] px-4 pb-24 pt-24 sm:px-6 lg:px-10 lg:pt-16"
      >
        <div className="flex flex-col justify-between gap-6 border-b border-[#111217]/15 pb-8 lg:flex-row lg:items-end">
          <div className="space-y-2">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-accent">
              Straightened Roster · Click Any Card For Fullscreen
            </span>
            <h2
              className={cn(
                "font-display font-extrabold uppercase leading-[0.9] tracking-[-0.04em] text-[#111217]",
                isDesktopPointer && enableWebGL && !prefersReducedMotion
                  ? "text-4xl sm:text-5xl"
                  : "text-4xl sm:text-6xl"
              )}
            >
              The UTOPIA 2027 Team.
            </h2>
            {(!isDesktopPointer || !enableWebGL || prefersReducedMotion) && (
              <p className="max-w-xl text-sm text-[#4f525c]">
                Tap any card to expand fullscreen. LinkedIn and GitHub profiles sit on every card alongside empty studio frames ready for portraits.
              </p>
            )}
          </div>

          {/* Cohort Filter Pills */}
          <div role="tablist" aria-label="Team cohorts" className="flex flex-wrap gap-1.5">
            {(["All", ...TEAM_GROUPS] as const).map((group) => {
              const active = activeGroup === group;
              return (
                <button
                  key={group}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setActiveGroup(group)}
                  className={cn(
                    "rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors",
                    active
                      ? "bg-[#111217] text-white"
                      : "border border-[#111217]/15 bg-white text-[#4f525c] hover:border-[#111217] hover:text-[#111217]"
                  )}
                >
                  {group}
                </button>
              );
            })}
          </div>
        </div>

        {/* Straightened 4x4 Interactive Card Grid */}
        <motion.div
          layout
          className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {filteredMembers.map((member, idx) => (
            <motion.article
              key={member.id}
              layout
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.42,
                delay: (idx % 4) * 0.05,
                ease: MOTION_TOKENS.easings.enter,
              }}
              onClick={() => setFullscreenMember(member)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setFullscreenMember(member);
                }
              }}
              tabIndex={0}
              role="button"
              aria-label={`Open ${member.name} card fullscreen`}
              data-cursor="view"
              className="group relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-[1.5rem] border border-[#111217]/15 bg-white p-4 shadow-[0_8px_28px_rgba(17,18,23,0.06)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#111217]/40 hover:shadow-[0_20px_48px_rgba(17,18,23,0.14)] focus-visible:outline-accent"
            >
              {/* Empty Portrait Slot Ready For Real Photo Fitting */}
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-[#ebeaef]">
                {member.image ? (
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    sizes="(max-width: 768px) 90vw, 24vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center p-4 text-center">
                    <div className="relative flex h-16 w-16 items-center justify-center rounded-full border border-dashed border-[#111217]/25 bg-white/60 transition-transform duration-300 group-hover:scale-110">
                      <Camera className="h-5 w-5 text-[#111217]/45" aria-hidden="true" />
                    </div>
                    <span className="mt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-[#111217]/45">
                      Photo Frame Ready
                    </span>
                    <span className="mt-1 font-mono text-[9px] text-[#111217]/35">
                      Slot #{String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>
                )}

                {/* Corner Tag + Hover Expand Icon */}
                <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider text-[#111217] backdrop-blur-sm">
                  {member.department ?? member.group}
                </span>
                <span className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#111217]/80 text-white opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100">
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </div>

              {/* Card Body: Student Name + Role */}
              <div className="mt-4">
                <h3 className="font-display text-xl font-bold tracking-tight text-[#111217]">
                  {member.name}
                </h3>
                <p className="mt-0.5 line-clamp-1 text-xs font-medium text-[#5c5f6a]">
                  {member.role}
                </p>
              </div>

              {/* Footer Icons: LinkedIn + GitHub (click stopped so card modal doesn't conflict) */}
              <div className="mt-4 flex items-center justify-between border-t border-[#111217]/10 pt-3">
                <div className="flex items-center gap-2">
                  {member.linkedin && (
                    <a
                      href={member.linkedin}
                      {...EXTERNAL_LINK_PROPS}
                      onClick={(e) => e.stopPropagation()}
                      aria-label={`${member.name} LinkedIn profile`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#111217]/15 bg-[#f5f5f7] text-[#111217] transition-colors hover:border-[#0a66c2] hover:bg-[#0a66c2] hover:text-white"
                    >
                      <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                  {member.github && (
                    <a
                      href={member.github}
                      {...EXTERNAL_LINK_PROPS}
                      onClick={(e) => e.stopPropagation()}
                      aria-label={`${member.name} GitHub profile`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#111217]/15 bg-[#f5f5f7] text-[#111217] transition-colors hover:border-[#111217] hover:bg-[#111217] hover:text-white"
                    >
                      <Github className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>

                <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-accent group-hover:underline">
                  Fullscreen ↗
                </span>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </section>

      {/* ================================================================= */}
      {/* FULLSCREEN STUDENT CARD INSPECTOR MODAL                           */}
      {/* ================================================================= */}
      <AnimatePresence>
        {fullscreenMember && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${fullscreenMember.name} Fullscreen Card`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24 }}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-[#070910]/90 p-4 backdrop-blur-xl sm:p-8"
            onClick={() => setFullscreenMember(null)}
          >
            <motion.div
              initial={{ scale: 0.92, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.94, y: 12, opacity: 0 }}
              transition={{ duration: 0.34, ease: MOTION_TOKENS.easings.enter }}
              onClick={(e) => e.stopPropagation()}
              className="relative grid w-full max-w-4xl overflow-hidden rounded-[2rem] border border-[#fcf6ea]/15 bg-[#fcfaf5] text-[#111217] shadow-2xl md:grid-cols-12"
            >
              <button
                type="button"
                onClick={() => setFullscreenMember(null)}
                aria-label="Close fullscreen card"
                className="absolute right-4 top-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#111217]/15 bg-white text-[#111217] shadow-sm transition-transform hover:scale-105"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>

              {/* Empty Portrait Frame (Expanded Fullscreen Size) */}
              <div className="relative aspect-[4/5] w-full bg-[#e6e4ea] md:col-span-6 md:aspect-auto md:min-h-[480px]">
                {fullscreenMember.image ? (
                  <Image
                    src={fullscreenMember.image}
                    alt={fullscreenMember.name}
                    fill
                    sizes="(max-width: 768px) 95vw, 450px"
                    className="object-cover"
                  />
                ) : (
                  <div className="flex h-full min-h-[300px] w-full flex-col items-center justify-center p-8 text-center">
                    <div className="flex h-24 w-24 items-center justify-center rounded-full border border-dashed border-[#111217]/30 bg-white/75">
                      <Camera className="h-8 w-8 text-[#111217]/45" aria-hidden="true" />
                    </div>
                    <p className="mt-4 font-mono text-xs uppercase tracking-[0.22em] text-[#111217]/60">
                      Team Member Portrait Pending
                    </p>
                    <p className="mt-1 max-w-[24ch] text-xs text-[#111217]/45">
                      Add photo path in data/team.ts to drop right into this frame.
                    </p>
                  </div>
                )}
              </div>

              {/* Expanded Member Profile & Actions */}
              <div className="flex flex-col justify-between p-6 sm:p-10 md:col-span-6">
                <div>
                  <span className="rounded-full bg-[#111217] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#f5b841]">
                    {fullscreenMember.group} · {fullscreenMember.department}
                  </span>

                  <h2 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-[#111217] sm:text-4xl">
                    {fullscreenMember.name}
                  </h2>
                  <p className="mt-2 text-base font-medium text-accent">
                    {fullscreenMember.role}
                  </p>

                  <p className="mt-5 text-sm leading-relaxed text-[#4f525c]">
                    Part of the UTOPIA 2027 student &amp; faculty organizing team coordinating production, campus partnerships, staging, and digital craft.
                  </p>

                  {/* Explicit LinkedIn & GitHub Pill Links */}
                  <div className="mt-7 flex flex-wrap gap-3">
                    {fullscreenMember.linkedin && (
                      <a
                        href={fullscreenMember.linkedin}
                        {...EXTERNAL_LINK_PROPS}
                        className="inline-flex items-center gap-2 rounded-full bg-[#0a66c2] px-5 py-2.5 text-xs font-semibold text-white transition-transform hover:-translate-y-0.5"
                      >
                        <Linkedin className="h-4 w-4" aria-hidden="true" />
                        LinkedIn
                      </a>
                    )}
                    {fullscreenMember.github && (
                      <a
                        href={fullscreenMember.github}
                        {...EXTERNAL_LINK_PROPS}
                        className="inline-flex items-center gap-2 rounded-full bg-[#111217] px-5 py-2.5 text-xs font-semibold text-white transition-transform hover:-translate-y-0.5"
                      >
                        <Github className="h-4 w-4" aria-hidden="true" />
                        GitHub
                      </a>
                    )}
                  </div>
                </div>

                {/* Prev / Next Navigation Footer */}
                <div className="mt-8 flex items-center justify-between border-t border-[#111217]/15 pt-5">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#5c5f6a]">
                    Pass {fullscreenMember.id.toUpperCase()}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => stepFullscreen(-1)}
                      aria-label="Previous team member"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#111217]/20 text-[#111217] hover:bg-[#111217] hover:text-white"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => stepFullscreen(1)}
                      aria-label="Next team member"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#111217]/20 text-[#111217] hover:bg-[#111217] hover:text-white"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <SponsorBanner />
    </div>
  );
}
