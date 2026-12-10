"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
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
import { TEAM_DATA, TeamMember } from "@/data/team";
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
  const [fullscreenMember, setFullscreenMember] = useState<TeamMember | null>(null);

  const { isDesktopPointer, prefersReducedMotion, enableWebGL } = useDeviceCapabilities();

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
        p < 0.14 ? "scatter" : p < 0.49 ? "spiral" : p < 0.67 ? "angled" : "straight";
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

  const useDesktopSpiral = isDesktopPointer && enableWebGL && !prefersReducedMotion;

  return (
    <div className="overflow-x-clip bg-[#f5f5f7] text-[#111217]">
      <RouteIntro
        variant="press-stamp"
        chapterCode="06"
        label="Our Team"
      />

      {/* ================================================================= */}
      {/* DESKTOP: ONE UNIFIED 60-CARD 3D SPIRAL -> ANGLED -> STRAIGHTENED  */}
      {/* ================================================================= */}
      {useDesktopSpiral && (
        <section
          ref={trackRef}
          aria-label="Interactive 60-Card 3D Team Showcase"
          className="relative hidden h-[860vh] lg:block"
        >
          <div className="sticky top-0 h-screen w-full overflow-hidden">
            <TeamSpiralCanvas
              members={TEAM_DATA}
              progressRef={progressRef}
              onSelectMember={setFullscreenMember}
            />

            {/* Stage 1 Hero Lockup */}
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
                  Sixty Minds.
                  <span className="block text-accent">One Festival.</span>
                </h1>
                <p
                  className="text-right font-display font-extrabold uppercase leading-[0.88] tracking-[-0.04em] text-[#111217]"
                  style={{ fontSize: "clamp(2.4rem, 4.8vw, 4.4rem)" }}
                >
                  Scroll Slow
                  <span className="block italic text-[#5c5f6a]">To Unwrap</span>
                </p>
              </div>

              <p className="max-w-sm text-sm leading-relaxed text-[#111217]/75">
                All 60 organizing passes carry empty studio frames ready for portraits. Scroll gently to spiral, straighten, enlarge, and inspect any card fullscreen.
              </p>
            </div>

            {/* Stage 4 Side Editorial Callout alongside Angled 60-Card Wall */}
            <div
              className={cn(
                "pointer-events-none absolute inset-y-0 right-0 z-10 flex w-[40%] flex-col justify-center pr-12 transition-all duration-500",
                phase === "angled"
                  ? "translate-x-0 opacity-100"
                  : "translate-x-8 opacity-0"
              )}
            >
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent">
                Organizing Coalition · {TEAM_DATA.length} Passes
              </span>
              <h2
                className="mt-3 font-display font-extrabold leading-[0.9] tracking-[-0.04em] text-[#111217]"
                style={{ fontSize: "clamp(3rem, 5.5vw, 5rem)" }}
              >
                Our Team
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-[#4f525c]">
                Students, designers, stage engineers, and faculty conveners behind UTOPIA 2027. Continue scrolling to straighten and scale every card — click any LinkedIn icon, GitHub icon, or card frame directly.
              </p>
            </div>

            {/* Stage 5 Subtle Hint Pill while panning enlarged 60 cards */}
            <div
              className={cn(
                "pointer-events-none absolute bottom-5 left-1/2 z-20 -translate-x-1/2 rounded-full border border-[#111217]/15 bg-white/90 px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#111217] shadow-md backdrop-blur-md transition-opacity duration-300",
                phase === "straight" ? "opacity-100" : "opacity-0"
              )}
            >
              60 Cards Straightened · Click Any Card Fullscreen or LinkedIn / GitHub
            </div>
          </div>

          {/* Screen-reader + Keyboard Accessibility DOM Index (zero duplicate visual layout) */}
          <ul className="sr-only" aria-label="Full 60-Member Directory Index">
            {TEAM_DATA.map((member) => (
              <li key={member.id}>
                <button type="button" onClick={() => setFullscreenMember(member)}>
                  {member.name} — {member.role}
                </button>
                {member.linkedin && (
                  <a href={member.linkedin} {...EXTERNAL_LINK_PROPS}>
                    {member.name} LinkedIn
                  </a>
                )}
                {member.github && (
                  <a href={member.github} {...EXTERNAL_LINK_PROPS}>
                    {member.name} GitHub
                  </a>
                )}
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* ================================================================= */}
      {/* MOBILE / REDUCED-MOTION CLEAN STRAIGHTENED 60-CARD VIEW           */}
      {/* ================================================================= */}
      {!useDesktopSpiral && (
        <section className="mx-auto max-w-[1360px] px-4 pb-20 pt-28 sm:px-6">
          <div className="border-b border-[#111217]/15 pb-6">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
              60 Organizing Passes
            </span>
            <h1 className="mt-2 font-display text-4xl font-extrabold uppercase tracking-[-0.04em] text-[#111217]">
              Our Team
            </h1>
            <p className="mt-2 text-sm text-[#4f525c]">
              Tap any card to expand fullscreen. LinkedIn and GitHub profiles sit on every card.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {TEAM_DATA.map((member, idx) => (
              <article
                key={member.id}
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
                className="flex cursor-pointer flex-col justify-between overflow-hidden rounded-[1.5rem] border border-[#111217]/15 bg-white p-4 shadow-sm"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-[#ebeaef]">
                  {member.image ? (
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      sizes="90vw"
                      className="object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center p-4 text-center">
                      <div className="flex h-14 w-14 items-center justify-center rounded-full border border-dashed border-[#111217]/25 bg-white/60">
                        <Camera className="h-5 w-5 text-[#111217]/45" aria-hidden="true" />
                      </div>
                      <span className="mt-2.5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#111217]/45">
                        Slot #{String(idx + 1).padStart(2, "0")} · Ready
                      </span>
                    </div>
                  )}
                  <span className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#111217]/80 text-white">
                    <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>

                <div className="mt-4">
                  <h2 className="font-display text-xl font-bold text-[#111217]">
                    {member.name}
                  </h2>
                  <p className="mt-0.5 text-xs font-medium text-[#5c5f6a]">{member.role}</p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-[#111217]/10 pt-3">
                  <div className="flex items-center gap-2">
                    {member.linkedin && (
                      <a
                        href={member.linkedin}
                        {...EXTERNAL_LINK_PROPS}
                        onClick={(e) => e.stopPropagation()}
                        aria-label={`${member.name} LinkedIn profile`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#111217]/15 bg-[#f5f5f7] text-[#111217]"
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
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#111217]/15 bg-[#f5f5f7] text-[#111217]"
                      >
                        <Github className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-accent">
                    Fullscreen ↗
                  </span>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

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

              {/* Expanded Empty Portrait Frame */}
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

              {/* Expanded Member Details */}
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
                    Part of the 60-member UTOPIA 2027 student &amp; faculty organizing team coordinating production, campus partnerships, staging, and digital craft.
                  </p>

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

                <div className="mt-8 flex items-center justify-between border-t border-[#111217]/15 pt-5">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#5c5f6a]">
                    Pass {fullscreenMember.id.toUpperCase()} / 60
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
