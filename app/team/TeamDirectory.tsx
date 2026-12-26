"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Github,
  Instagram,
  Linkedin,
  Mail,
  Maximize2,
  Phone,
  X,
} from "lucide-react";
import { RouteIntro } from "@/components/MotionSystem";
import { SponsorBanner } from "@/components/SponsorBanner";
import { TEAM_DATA, TEAM_GROUPS, TeamGroup, TeamMember } from "@/data/site";
import { MOTION_TOKENS, useDeviceCapabilities } from "@/lib/motion";
import { cn, EXTERNAL_LINK_PROPS } from "@/lib/utils";

const TeamSpiralCanvas = dynamic(
  () => import("./TeamSpiralCanvas").then((mod) => mod.TeamSpiralCanvas),
  { ssr: false }
);

type StagePhase = "scatter" | "spiral" | "angled" | "straight";
type FilterGroup = "All" | TeamGroup;

const GROUP_DESCRIPTIONS: Record<TeamGroup, string> = {
  Lead: "Overall fest organizers guiding UTOPIA 2K27 across every stage and committee.",
  Website: "Design, engineering, and interactive web experience behind UTOPIA 2K27.",
  Organizers: "Stage, event, hospitality, and operations organizers managing the fest.",
  "Media Team": "Photography, cinematography, reels, and visual coverage across UTOPIA 2K27.",
  Volunteers: "On-ground student volunteers powering logistics, check-ins, and event execution.",
};

export function TeamDirectory() {
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<number>(0);

  const [phase, setPhase] = useState<StagePhase>("scatter");
  const [activeGroup, setActiveGroup] = useState<FilterGroup>("All");
  const [desktopMode, setDesktopMode] = useState<"spiral" | "grid">("spiral");
  const [fullscreenMember, setFullscreenMember] = useState<TeamMember | null>(null);
  const [webglFailed, setWebglFailed] = useState(false);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const { isDesktopPointer, prefersReducedMotion, enableWebGL } = useDeviceCapabilities();

  const groupCounts = useMemo(() => {
    const counts: Record<FilterGroup, number> = {
      All: TEAM_DATA.length,
      Lead: 0,
      Website: 0,
      Organizers: 0,
      "Media Team": 0,
      Volunteers: 0,
    };
    for (const m of TEAM_DATA) {
      counts[m.group] = (counts[m.group] ?? 0) + 1;
    }
    return counts;
  }, []);

  const spiralMembers = useMemo<TeamMember[]>(
    () =>
      activeGroup === "All"
        ? TEAM_DATA
        : TEAM_DATA.filter((m) => m.group === activeGroup),
    [activeGroup]
  );

  const groupedSections = useMemo(() => {
    const groups = activeGroup === "All" ? TEAM_GROUPS : [activeGroup];
    return groups.map((group) => ({
      group,
      description: GROUP_DESCRIPTIONS[group],
      members: TEAM_DATA.filter((m) => m.group === group),
    }));
  }, [activeGroup]);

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
  }, [isDesktopPointer, prefersReducedMotion, activeGroup, desktopMode]);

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

  const useDesktopSpiral =
    isDesktopPointer && enableWebGL && !prefersReducedMotion && !webglFailed && desktopMode === "spiral";

  const renderMemberCard = (member: TeamMember) => (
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
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#2a1f1b] via-[#1c1412] to-[#120d0c] p-4 text-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-full border border-[#f5b841]/45 bg-[#d9381e]/15 font-display text-2xl font-extrabold tracking-tight text-[#fcf6ea]">
              {member.name
                .split(/\s+/)
                .filter(Boolean)
                .slice(0, 2)
                .map((p) => p[0])
                .join("")
                .toUpperCase()}
            </div>
            <span className="mt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-[#f5b841]/85">
              {member.group}
            </span>
          </div>
        )}
        <span className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#18110f]/85 text-[#fcf6ea]">
          <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
        </span>
      </div>

      <div className="mt-4">
        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#f5b841]">
          {member.group}
          {member.department ? ` · ${member.department}` : ""}
        </span>
        <h3 className="mt-0.5 font-display text-xl font-bold text-[#fcf6ea]">
          {member.name}
        </h3>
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
          {member.instagram && (
            <a
              href={member.instagram}
              {...EXTERNAL_LINK_PROPS}
              onClick={(e) => e.stopPropagation()}
              aria-label={`${member.name} Instagram`}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#fcf6ea]/25 bg-[#120e0d] text-[#fcf6ea] hover:border-[#f5b841] hover:text-[#f5b841]"
            >
              <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}
        </div>
        <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#f5b841]">
          Fullscreen ↗
        </span>
      </div>
    </article>
  );

  return (
    <div className="overflow-x-clip bg-bg text-ink">
      <RouteIntro variant="press-stamp" chapterCode="06" label="Our Team" />

      {/* ================================================================= */}
      {/* DESKTOP: 3D SPIRAL -> ANGLED -> STRAIGHTENED                      */}
      {/* ================================================================= */}
      {useDesktopSpiral && (
        <section
          ref={trackRef}
          aria-label="Interactive 3D Team Spiral Showcase"
          className={cn(
            "relative hidden lg:block",
            activeGroup === "All"
              ? "h-[1040vh]"
              : spiralMembers.length > 16
                ? "h-[760vh]"
                : "h-[520vh]"
          )}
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
                "pointer-events-none absolute inset-0 z-10 mx-auto flex max-w-[1360px] flex-col justify-between px-10 pb-20 pt-24 transition-opacity duration-500",
                phase === "scatter" ? "opacity-100" : "opacity-0"
              )}
            >
              <div className="flex items-start justify-between gap-8">
                <h1
                  className="font-display font-extrabold uppercase leading-[0.88] tracking-[-0.04em] text-[#18110f]"
                  style={{ fontSize: "clamp(3rem, 6.2vw, 5.6rem)" }}
                >
                  {TEAM_DATA.length} Minds.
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
                Lead organizers, website builders, event organizers, media crew, and student volunteers powering UTOPIA 2K27. Scroll gently to spiral, straighten, and inspect any pass fullscreen.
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
                Organizing Coalition · {spiralMembers.length} {activeGroup === "All" ? "Passes" : activeGroup}
              </span>
              <h2
                className="mt-3 font-display font-extrabold leading-[0.9] tracking-[-0.04em] text-[#18110f]"
                style={{ fontSize: "clamp(3rem, 5.5vw, 5rem)" }}
              >
                {activeGroup === "All" ? "Our Team" : activeGroup}
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-[#18110f]/75">
                {activeGroup === "All"
                  ? "Lead organizers, Website team, Organizers, Media Team, and Volunteers behind UTOPIA 2K27 at MCKV Institute of Engineering."
                  : GROUP_DESCRIPTIONS[activeGroup]}
              </p>
            </div>

            {/* Stage 5 Hint Pill */}
            <div
              className={cn(
                "pointer-events-none absolute bottom-16 left-1/2 z-20 -translate-x-1/2 rounded-full border-2 border-[#18110f] bg-[#1b1514] px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#fcf6ea] shadow-[3px_3px_0_#d9381e] transition-opacity duration-300",
                phase === "straight" ? "opacity-100" : "opacity-0"
              )}
            >
              {spiralMembers.length} Cards Straightened · Click Any Card Fullscreen
            </div>

            {/* Interactive Team Category Dock */}
            <div className="pointer-events-auto absolute bottom-4 left-1/2 z-30 flex max-w-[95vw] -translate-x-1/2 items-center gap-1 overflow-x-auto rounded-full border border-[#18110f]/20 bg-[#fcf6ea]/95 p-1.5 shadow-md backdrop-blur-md">
              {(["All", ...TEAM_GROUPS] as FilterGroup[]).map((group) => {
                const isActive = activeGroup === group;
                return (
                  <button
                    key={group}
                    type="button"
                    onClick={() => setActiveGroup(group)}
                    className={cn(
                      "whitespace-nowrap rounded-full px-3.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-wider transition-colors",
                      isActive
                        ? "bg-[#18110f] text-[#fcf6ea]"
                        : "text-[#18110f]/75 hover:bg-[#18110f]/10 hover:text-[#18110f]"
                    )}
                  >
                    {group} ({groupCounts[group]})
                  </button>
                );
              })}
              <span aria-hidden="true" className="mx-1 h-4 w-px bg-[#18110f]/20" />
              <button
                type="button"
                onClick={() => {
                  setDesktopMode("grid");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="whitespace-nowrap rounded-full border border-[#d9381e]/40 bg-[#d9381e]/10 px-3.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#d9381e] transition-colors hover:bg-[#d9381e] hover:text-[#fcf6ea]"
              >
                All Divisions Grid
              </button>
            </div>
          </div>

          <ul className="sr-only" aria-label="Verified Coordinator Directory Index">
            {spiralMembers.map((member) => (
              <li key={member.id}>
                <button type="button" onClick={() => setFullscreenMember(member)}>
                  {member.name} — {member.group} — {member.role}
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* ================================================================= */}
      {/* MOBILE / REDUCED-MOTION CATEGORIZED TEAM DIRECTORY                */}
      {/* ================================================================= */}
      {!useDesktopSpiral && (
        <section className="mx-auto max-w-[1360px] px-4 pb-14 pt-24 sm:px-6 sm:pt-28">
          <div className="border-b border-[#18110f]/15 pb-6 text-center sm:text-left">
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#d9381e]">
              UTOPIA 2K27 · Organizing Coalition ({TEAM_DATA.length})
            </span>
            <h1 className="mt-2 font-display text-4xl font-extrabold uppercase tracking-[-0.04em] text-[#18110f] sm:text-5xl">
              Our Team
            </h1>
            <p className="mx-auto mt-2 max-w-2xl text-sm text-[#18110f]/75 sm:mx-0">
              Lead organizers, Website team, Event Organizers, Media Team, and Volunteers of UTOPIA 2K27 at MCKV Institute of Engineering.
            </p>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-2 sm:justify-start">
              {(["All", ...TEAM_GROUPS] as FilterGroup[]).map((group) => {
                const isActive = activeGroup === group;
                return (
                  <button
                    key={group}
                    type="button"
                    onClick={() => setActiveGroup(group)}
                    className={cn(
                      "rounded-full border px-3.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-wider transition-colors",
                      isActive
                        ? "border-[#18110f] bg-[#18110f] text-[#fcf6ea]"
                        : "border-[#18110f]/20 bg-[#fcf6ea] text-[#18110f]/80 hover:border-[#18110f]/50"
                    )}
                  >
                    {group} ({groupCounts[group]})
                  </button>
                );
              })}
              {isDesktopPointer && enableWebGL && !prefersReducedMotion && !webglFailed && (
                <button
                  type="button"
                  onClick={() => {
                    setDesktopMode("spiral");
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="rounded-full border border-[#d9381e] bg-[#d9381e] px-3.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#fcf6ea] transition-colors hover:bg-[#b52c17]"
                >
                  Back to 3D Spiral
                </button>
              )}
            </div>
          </div>

          <div className="mt-8 space-y-12">
            {groupedSections.map(({ group, description, members }) => (
              <div key={group}>
                <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2 border-b border-[#18110f]/10 pb-3">
                  <div>
                    <h2 className="font-display text-2xl font-extrabold uppercase tracking-[-0.03em] text-[#18110f] sm:text-3xl">
                      {group}
                    </h2>
                    <p className="mt-1 text-xs text-[#18110f]/70">{description}</p>
                  </div>
                  <span className="rounded-full bg-[#18110f] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#fcf6ea]">
                    {members.length} Members
                  </span>
                </div>

                <div className="grid auto-rows-fr grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {members.map((member) => renderMemberCard(member))}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ================================================================= */}
      {/* FULLSCREEN CARD INSPECTOR MODAL (Portaled to body)                */}
      {/* ================================================================= */}
      {isClient &&
        createPortal(
          <AnimatePresence>
            {fullscreenMember && (
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-label={`${fullscreenMember.name} Fullscreen Card`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22 }}
                className="fixed inset-0 z-[200] flex items-center justify-center bg-[#120c0a]/82 p-3 backdrop-blur-xl sm:p-6"
                onClick={() => setFullscreenMember(null)}
              >
                <motion.div
                  initial={{ scale: 0.94, y: 16, opacity: 0 }}
                  animate={{ scale: 1, y: 0, opacity: 1 }}
                  exit={{ scale: 0.95, y: 10, opacity: 0 }}
                  transition={{ duration: 0.28, ease: MOTION_TOKENS.easings.enter }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative grid max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-[2rem] border-2 border-[#18110f] bg-[#1b1514] text-[#fcf6ea] shadow-[10px_10px_0_#d9381e] md:grid-cols-12 md:overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setFullscreenMember(null)}
                    aria-label="Close fullscreen card"
                    className="absolute right-4 top-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#FAF1E8]/25 bg-[#09080A] text-[#FAF1E8] shadow-sm transition-transform hover:scale-105"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>

                  {/* Expanded Uncropped Portrait Frame */}
                  <div className="relative flex min-h-[280px] w-full items-center justify-center bg-[#120d0c] p-3 sm:min-h-[380px] sm:p-5 md:col-span-6 md:min-h-[500px] md:max-h-[82vh]">
                    {fullscreenMember.image ? (
                      <div className="relative h-[42vh] min-h-[260px] w-full md:h-[min(560px,74vh)]">
                        <Image
                          src={fullscreenMember.image}
                          alt={fullscreenMember.name}
                          fill
                          priority
                          quality={90}
                          sizes="(max-width: 768px) 92vw, 560px"
                          className="object-contain"
                        />
                      </div>
                    ) : (
                      <div className="flex h-full min-h-[300px] w-full flex-col items-center justify-center bg-gradient-to-br from-[#2a1f1b] via-[#1c1412] to-[#120d0c] p-8 text-center">
                        <div className="flex h-28 w-28 items-center justify-center rounded-full border border-[#f5b841]/45 bg-[#d9381e]/15 font-display text-4xl font-extrabold text-[#fcf6ea]">
                          {fullscreenMember.name
                            .split(/\s+/)
                            .filter(Boolean)
                            .slice(0, 2)
                            .map((p) => p[0])
                            .join("")
                            .toUpperCase()}
                        </div>
                        <p className="mt-4 font-mono text-xs uppercase tracking-[0.22em] text-[#f5b841]/85">
                          {fullscreenMember.group}
                        </p>
                        <p className="mt-1 max-w-[24ch] text-xs text-[#FAF1E8]/60">
                          {fullscreenMember.role} · {fullscreenMember.department}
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
                        {fullscreenMember.instagram && (
                          <a
                            href={fullscreenMember.instagram}
                            {...EXTERNAL_LINK_PROPS}
                            className="inline-flex items-center gap-2 rounded-full bg-[#e1306c] px-5 py-2.5 text-xs font-semibold text-white transition-transform hover:-translate-y-0.5"
                          >
                            <Instagram className="h-4 w-4" aria-hidden="true" />
                            Instagram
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
          </AnimatePresence>,
          document.body
        )}

      <SponsorBanner />
    </div>
  );
}
