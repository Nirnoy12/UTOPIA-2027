"use client";

import Image from "next/image";
import { BadgeCheck, Instagram, Linkedin } from "lucide-react";
import { RouteIntro } from "@/components/motion/RouteIntro";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { SponsorBanner } from "@/components/sections/SponsorBanner";
import { TEAM_DATA, TEAM_GROUPS } from "@/data/team";
import { EXTERNAL_LINK_PROPS } from "@/lib/utils";

const PASS_BACKDROPS = [
  "/images/art/hero-courtyard.jpg",
  "/images/art/baithak-dusk.jpg",
  "/images/art/gallery-craft.jpg",
  "/images/art/sponsor-stage.jpg",
] as const;

function getInitials(name: string) {
  return name
    .replace(/^(Dr\.|Prof\.)\s*/i, "")
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function TeamDirectory() {
  return (
    <div className="overflow-x-clip bg-[#070910] text-[#fcf6ea]">
      <RouteIntro
        variant="press-stamp"
        chapterCode="06"
        label="Backstage Passes"
      />

      <section className="mx-auto max-w-[1360px] px-4 pb-20 pt-28 sm:px-6 sm:pt-36 lg:px-10">
        <div className="border-b border-[#fcf6ea]/15 pb-8">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-highlight/40 bg-highlight/12 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-highlight">
            <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" />
            Festival Organizing Coalition (Placeholders)
          </span>
          <h1
            className="mt-4 font-display font-extrabold uppercase leading-[0.88] tracking-[-0.04em] text-[#fcf6ea]"
            style={{ fontSize: "clamp(2.8rem, 6.2vw, 5.4rem)" }}
          >
            Backstage Committee Passes.
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#fcf6ea]/75 sm:text-base">
            Faculty stewards, student conveners, sponsorship leads, and craft engineers guiding UTOPIA 2027 toward launch night.
          </p>
        </div>

        <div className="mt-14 space-y-16">
          {TEAM_GROUPS.map((groupName, gIdx) => {
            const members = TEAM_DATA.filter((m) => m.group === groupName);
            return (
              <div key={groupName}>
                <div className="mb-6 flex items-baseline justify-between border-b border-[#fcf6ea]/15 pb-3">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-xs font-bold text-highlight">
                      0{gIdx + 1}
                    </span>
                    <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
                      {groupName}
                    </h2>
                  </div>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#fcf6ea]/55">
                    {members.length} Passes Issued
                  </span>
                </div>

                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {members.map((member, mIdx) => {
                    const bgPhoto = PASS_BACKDROPS[(gIdx + mIdx) % PASS_BACKDROPS.length];
                    return (
                      <ScrollReveal key={member.id} delay={mIdx * 0.05}>
                        <article className="group relative overflow-hidden rounded-3xl border border-[#fcf6ea]/15 bg-[#0d111d] p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-highlight/60 hover:shadow-[0_18px_46px_rgba(245,184,65,0.14)]">
                          {/* Subtle Lanyard Punch Slot */}
                          <div
                            aria-hidden="true"
                            className="mx-auto mb-5 h-1.5 w-12 rounded-full border border-[#fcf6ea]/25 bg-[#070910]"
                          />

                          {/* Moody Monogram Credential Emblem backed by cropped festival photography */}
                          <div className="flex items-center gap-4">
                            <div className="relative flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-highlight/40 bg-[#070910]">
                              <Image
                                src={bgPhoto}
                                alt=""
                                fill
                                sizes="64px"
                                className="object-cover opacity-45 blur-[1px] transition-transform duration-500 group-hover:scale-110"
                              />
                              <span className="relative z-10 font-display text-xl font-extrabold tracking-tight text-highlight">
                                {getInitials(member.name)}
                              </span>
                            </div>

                            <div className="min-w-0">
                              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
                                {member.department ?? groupName}
                              </span>
                              <h3 className="truncate font-display text-xl font-bold text-[#fcf6ea]">
                                {member.name}
                              </h3>
                              <p className="text-xs text-[#fcf6ea]/75">{member.role}</p>
                            </div>
                          </div>

                          <div className="mt-5 flex items-center justify-between border-t border-[#fcf6ea]/15 pt-4">
                            <span className="font-mono text-[10px] uppercase tracking-widest text-[#fcf6ea]/45">
                              ALL ACCESS · U27-{member.id.toUpperCase()}
                            </span>
                            <div className="flex items-center gap-2">
                              {member.linkedin && (
                                <a
                                  href={member.linkedin}
                                  {...EXTERNAL_LINK_PROPS}
                                  aria-label={`${member.name} LinkedIn`}
                                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#fcf6ea]/20 text-[#fcf6ea]/75 transition-colors hover:border-highlight hover:text-highlight"
                                >
                                  <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
                                </a>
                              )}
                              {member.instagram && (
                                <a
                                  href={member.instagram}
                                  {...EXTERNAL_LINK_PROPS}
                                  aria-label={`${member.name} Instagram`}
                                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#fcf6ea]/20 text-[#fcf6ea]/75 transition-colors hover:border-highlight hover:text-highlight"
                                >
                                  <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
                                </a>
                              )}
                            </div>
                          </div>
                        </article>
                      </ScrollReveal>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <SponsorBanner />
    </div>
  );
}
