"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  Github,
  Linkedin,
  Mail,
  Maximize2,
  Phone,
  X,
} from "lucide-react";
import { RouteIntro } from "@/components/MotionSystem";
import { SponsorBanner } from "@/components/SponsorBanner";
import { TEAM_DATA, TeamMember } from "@/data/site";
import { MOTION_TOKENS, useDeviceCapabilities } from "@/lib/motion";
import { cn, EXTERNAL_LINK_PROPS } from "@/lib/utils";

const TeamSpiralCanvas = dynamic(
  () => import("./TeamSpiralCanvas").then((mod) => mod.TeamSpiralCanvas),
  { ssr: false }
);

type StagePhase = "scatter" | "spiral" | "angled" | "straight";

export function TeamDirectory() {
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<number>(0);

  const [phase, setPhase] = useState<StagePhase>("scatter");
  const [fullscreenMember, setFullscreenMember] = useState<TeamMember | null>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  const { isDesktopPointer, prefersReducedMotion, enableWebGL } = useDeviceCapabilities();

  // Build full 60-card 3D spiral roster seeded with verified coordinators + ready studio pass slots
  const spiralMembers = useMemo<TeamMember[]>(() => {
    const targetCount = 60;
    const out: TeamMember[] = [...TEAM_DATA];
    for (let i = out.length; i < targetCount; i += 1) {
      const slotNum = String(i + 1).padStart(2, "0");
      out.push({
        id: `pass-${slotNum}`,
        name: `Committee Member #${slotNum}`,
        role: "Organizing Committee Pass",
        group: "Event Coordinators",
        department: "UTOPIA 2K27",
        image: "",
        linkedin: "https://linkedin.com",
        github: "https://github.com",
      });
    }
    return out;
  }, []);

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

  const stepFullscreen = useCallback(
    (dir: -1 | 1) => {
      setFullscreenMember((curr) => {
        if (!curr) return null;
        const pool = spiralMembers.some((m) => m.id === curr.id) ? spiralMembers : TEAM_DATA;
        const idx = pool.findIndex((m) => m.id === curr.id);
        const next = (idx + dir + pool.length) % pool.length;
        return pool[next];
      });
    },
    [spiralMembers]
  );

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

  const useDesktopSpiral = isDesktopPointer && enableWebGL && !prefersReducedMotion && !webglFailed;

  return (
    <div className="overflow-x-clip bg-bg text-ink">
      <RouteIntro variant="press-stamp" chapterCode="06" label="Our Team" />

      {/* ================================================================= */}
      {/* DESKTOP: 60-CARD 3D SPIRAL -> ANGLED -> STRAIGHTENED              */}
      {/* ================================================================= */}
      {useDesktopSpiral && (
        <section
          ref={trackRef}
          aria-label="Interactive 60-Card 3D Team Spiral Showcase"
          className="relative hidden h-[860vh] lg:block"
        >
          <div className="sticky top-0 h-screen w-full overflow-hidden bg-bg">
            {/* Warm Crimson / Marigold Ambient Halos & Concentric Rings */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
              <div
                className="absolute -left-24 top-1/4 h-[440px] w-[440px] rounded-full opacity-75 blur-[120px]"
                style={{ background: "radial-gradient(circle, rgba(230,59,34,0.22), transparent 72%)" }}
              />
              <div
                className="absolute -right-24 bottom-1/4 h-[440px] w-[440px] rounded-full opacity-80 blur-[120px]"
                style={{ background: "radial-gradient(circle, rgba(245,184,65,0.28), transparent 72%)" }}
              />
              <div className="absolute left-1/2 top-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-ink/[0.08] lg:h-[780px] lg:w-[780px]" />
              <div className="absolute left-1/2 top-1/2 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent/[0.15] lg:h-[560px] lg:w-[560px]" />
            </div>

            <TeamSpiralCanvas
              members={spiralMembers}
              progressRef={progressRef}
              onSelectMember={setFullscreenMember}
              onContextError={() => setWebglFailed(true)}
            />

            {/* Stage 1 Hero Lockup */}
            <div
              className={cn(
                "pointer-events-none absolute inset-0 z-10 mx-auto flex max-w-[1360px] flex-col justify-between px-10 pb-10 pt-24 transition-opacity duration-500",
                phase === "scatter" ? "opacity-100" : "opacity-0"
              )}
            >
              <div className="flex items-start justify-between gap-8">
                <h1
                  className="font-display font-extrabold uppercase leading-[0.88] tracking-[-0.04em] text-[#18110f]"
                  style={{ fontSize: "clamp(3rem, 6.2vw, 5.6rem)" }}
                >
                  Sixty Minds.
                  <span className="block text-[#d9381e]">One Program.</span>
                </h1>
                <p
                  className="text-right font-display font-extrabold uppercase leading-[0.88] tracking-[-0.04em] text-[#18110f]"
                  style={{ fontSize: "clamp(2.4rem, 4.8vw, 4.4rem)" }}
                >
                  Scroll Slow
                  <span className="block italic text-[#d9381e]">To Unwrap</span>
                </p>
              </div>

              <p className="max-w-sm text-sm leading-relaxed text-[#18110f]/75">
                Verified program &amp; event coordinators alongside 60 organizing committee passes. Scroll gently to spiral, straighten, enlarge, and inspect any card fullscreen.
              </p>
            </div>

            {/* Stage 4 Side Editorial Callout alongside Angled Wall */}
            <div
              className={cn(
                "pointer-events-none absolute inset-y-0 right-0 z-10 flex w-[40%] flex-col justify-center pr-12 transition-all duration-500",
                phase === "angled" ? "translate-x-0 opacity-100" : "translate-x-8 opacity-0"
              )}
            >
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[#d9381e]">
                Organizing Coalition · {spiralMembers.length} Passes
              </span>
              <h2
                className="mt-3 font-display font-extrabold leading-[0.9] tracking-[-0.04em] text-[#18110f]"
                style={{ fontSize: "clamp(3rem, 5.5vw, 5rem)" }}
              >
                Our Team
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-[#18110f]/75">
                The minds and coordinators behind UTOPIA 2K27 at MCKV Institute of Engineering. Click any pass directly.
              </p>
            </div>

            {/* Stage 5 Hint Pill while panning enlarged 60 cards */}
            <div
              className={cn(
                "pointer-events-none absolute bottom-5 left-1/2 z-20 -translate-x-1/2 rounded-full border-2 border-[#18110f] bg-[#1b1514] px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#fcf6ea] shadow-[3px_3px_0_#d9381e] transition-opacity duration-300",
                phase === "straight" ? "opacity-100" : "opacity-0"
              )}
            >
              60 Cards Straightened · Click Any Card Fullscreen
            </div>
          </div>

          <ul className="sr-only" aria-label="Verified Coordinator Directory Index">
            {TEAM_DATA.map((member) => (
              <li key={member.id}>
                <button type="button" onClick={() => setFullscreenMember(member)}>
                  {member.name} — {member.role}
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* ================================================================= */}
      {/* MOBILE / REDUCED-MOTION CLEAN COORDINATOR GRID                    */}
      {/* ================================================================= */}
      {!useDesktopSpiral && (
        <section className="mx-auto max-w-[1360px] px-4 pb-14 pt-24 sm:px-6 sm:pt-28">
          <div className="border-b border-[#18110f]/15 pb-6 text-center sm:text-left">
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#d9381e]">
              UTOPIA 2K27 · Verified Coordinators ({TEAM_DATA.length})
            </span>
            <h1 className="mt-2 font-display text-4xl font-extrabold uppercase tracking-[-0.04em] text-[#18110f] sm:text-5xl">
              Our Team
            </h1>
            <p className="mx-auto mt-2 max-w-2xl text-sm text-[#18110f]/75 sm:mx-0">
              Verified program and event coordinators for UTOPIA 2K27 at MCKV Institute of Engineering.
            </p>
          </div>

          <div className="mt-8 grid auto-rows-fr grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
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
                className="flex h-full cursor-pointer flex-col justify-between overflow-hidden rounded-3xl border-2 border-[#18110f] bg-[#1b1514] p-4 text-[#fcf6ea] shadow-[6px_6px_0_#d9381e] transition-transform hover:-translate-y-0.5"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-[#221a18]">
                  {member.image ? (
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      quality={78}
                      sizes="(max-width: 640px) 88vw, 380px"
                      className="object-cover object-top"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center p-4 text-center">
                      <div className="flex h-14 w-14 items-center justify-center rounded-full border border-dashed border-[#fcf6ea]/25 bg-[#120e0d]/70">
                        <Camera className="h-5 w-5 text-[#f5b841]" aria-hidden="true" />
                      </div>
                      <span className="mt-2.5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#fcf6ea]/65">
                        Pass #{String(idx + 1).padStart(2, "0")} · Ready
                      </span>
                    </div>
                  )}
                  <span className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#18110f]/85 text-[#fcf6ea]">
                    <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>

                <div className="mt-4">
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#f5b841]">
                    {member.department ?? member.group}
                  </span>
                  <h2 className="mt-0.5 font-display text-xl font-bold text-[#fcf6ea]">
                    {member.name}
                  </h2>
                  <p className="mt-0.5 text-xs font-medium text-[#fcf6ea]/75">{member.role}</p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-[#fcf6ea]/15 pt-3">
                  <div className="flex flex-wrap items-center gap-2">
                    {member.phone && (
                      <a
                        href={`tel:${member.phone.replace(/\s+/g, "")}`}
                        onClick={(e) => e.stopPropagation()}
                        aria-label={`Call ${member.name}`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#fcf6ea]/25 bg-[#120e0d] text-[#fcf6ea] hover:border-[#f5b841] hover:text-[#f5b841]"
                      >
                        <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                    {member.email && (
                      <a
                        href={`mailto:${member.email}`}
                        onClick={(e) => e.stopPropagation()}
                        aria-label={`Email ${member.name}`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#fcf6ea]/25 bg-[#120e0d] text-[#fcf6ea] hover:border-[#f5b841] hover:text-[#f5b841]"
                      >
                        <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                    {member.linkedin && (
                      <a
                        href={member.linkedin}
                        {...EXTERNAL_LINK_PROPS}
                        onClick={(e) => e.stopPropagation()}
                        aria-label={`${member.name} LinkedIn`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#fcf6ea]/25 bg-[#120e0d] text-[#fcf6ea] hover:border-[#f5b841] hover:text-[#f5b841]"
                      >
                        <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                    {member.github && (
                      <a
                        href={member.github}
                        {...EXTERNAL_LINK_PROPS}
                        onClick={(e) => e.stopPropagation()}
                        aria-label={`${member.name} GitHub`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#fcf6ea]/25 bg-[#120e0d] text-[#fcf6ea] hover:border-[#f5b841] hover:text-[#f5b841]"
                      >
                        <Github className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#f5b841]">
                    Fullscreen ↗
                  </span>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* ================================================================= */}
      {/* FULLSCREEN CARD INSPECTOR MODAL                                   */}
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
            className="fixed inset-0 z-[95] flex items-center justify-center bg-[#18110f]/75 p-4 backdrop-blur-xl sm:p-8"
            onClick={() => setFullscreenMember(null)}
          >
            <motion.div
              initial={{ scale: 0.92, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.94, y: 12, opacity: 0 }}
              transition={{ duration: 0.34, ease: MOTION_TOKENS.easings.enter }}
              onClick={(e) => e.stopPropagation()}
              className="relative grid w-full max-w-4xl overflow-hidden rounded-[2rem] border-2 border-[#18110f] bg-[#1b1514] text-[#fcf6ea] shadow-[10px_10px_0_#d9381e] md:grid-cols-12"
            >
              <button
                type="button"
                onClick={() => setFullscreenMember(null)}
                aria-label="Close fullscreen card"
                className="absolute right-4 top-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#FAF1E8]/20 bg-[#09080A] text-[#FAF1E8] shadow-sm transition-transform hover:scale-105"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>

              {/* Expanded Portrait Frame */}
              <div className="relative aspect-[4/5] w-full bg-[#221a18] md:col-span-6 md:aspect-auto md:min-h-[480px]">
                {fullscreenMember.image ? (
                  <Image
                    src={fullscreenMember.image}
                    alt={fullscreenMember.name}
                    fill
                    quality={85}
                    sizes="(max-width: 768px) 92vw, 560px"
                    className="object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full min-h-[300px] w-full flex-col items-center justify-center p-8 text-center">
                    <div className="flex h-24 w-24 items-center justify-center rounded-full border border-dashed border-[#FAF1E8]/30 bg-[#09080A]/60">
                      <Camera className="h-8 w-8 text-highlight/80" aria-hidden="true" />
                    </div>
                    <p className="mt-4 font-mono text-xs uppercase tracking-[0.22em] text-[#FAF1E8]/70">
                      Organizing Committee Profile
                    </p>
                    <p className="mt-1 max-w-[24ch] text-xs text-[#FAF1E8]/50">
                      {fullscreenMember.group} · {fullscreenMember.department}
                    </p>
                  </div>
                )}
              </div>

              {/* Expanded Member Details */}
              <div className="flex flex-col justify-between p-6 sm:p-10 md:col-span-6">
                <div>
                  <span className="rounded-full bg-accent/15 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-highlight">
                    {fullscreenMember.group} · {fullscreenMember.department}
                  </span>

                  <h2 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-[#FAF1E8] sm:text-4xl">
                    {fullscreenMember.name}
                  </h2>
                  <p className="mt-2 text-base font-medium text-accent">
                    {fullscreenMember.role}
                  </p>

                  <p className="mt-5 text-sm leading-relaxed text-[#FAF1E8]/75">
                    Organizing committee pass for UTOPIA 2K27 at MCKV Institute of Engineering.
                  </p>

                  <div className="mt-7 flex flex-wrap gap-3">
                    {fullscreenMember.phone && (
                      <a
                        href={`tel:${fullscreenMember.phone.replace(/\s+/g, "")}`}
                        className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-xs font-semibold text-[#FAF1E8] transition-transform hover:-translate-y-0.5"
                      >
                        <Phone className="h-4 w-4" aria-hidden="true" />
                        {fullscreenMember.phone}
                      </a>
                    )}
                    {fullscreenMember.email && (
                      <a
                        href={`mailto:${fullscreenMember.email}`}
                        className="inline-flex items-center gap-2 rounded-full border border-[#FAF1E8]/25 bg-[#09080A] px-5 py-2.5 text-xs font-semibold text-[#FAF1E8] transition-transform hover:-translate-y-0.5"
                      >
                        <Mail className="h-4 w-4" aria-hidden="true" />
                        {fullscreenMember.email}
                      </a>
                    )}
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
                        className="inline-flex items-center gap-2 rounded-full border border-[#FAF1E8]/20 bg-[#2E2320] px-5 py-2.5 text-xs font-semibold text-[#FAF1E8] transition-transform hover:-translate-y-0.5"
                      >
                        <Github className="h-4 w-4" aria-hidden="true" />
                        GitHub
                      </a>
                    )}
                  </div>
                </div>

                <div className="mt-8 flex items-center justify-between border-t border-[#FAF1E8]/15 pt-5">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#FAF1E8]/55">
                    Pass {fullscreenMember.id.toUpperCase()}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => stepFullscreen(-1)}
                      aria-label="Previous team member"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#FAF1E8]/25 text-[#FAF1E8] hover:bg-[#FAF1E8] hover:text-[#09080A]"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => stepFullscreen(1)}
                      aria-label="Next team member"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#FAF1E8]/25 text-[#FAF1E8] hover:bg-[#FAF1E8] hover:text-[#09080A]"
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
