"use client";

import { ArrowUpRight } from "lucide-react";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { SponsorBanner } from "@/components/sections/SponsorBanner";
import { useSkin } from "@/components/skins/SkinProvider";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { ImageWithText } from "@/components/ui/ImageWithText";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TEAM_DATA, TEAM_GROUPS } from "@/data/team";
import { EXTERNAL_LINK_PROPS } from "@/lib/utils";

export function TeamDirectory() {
  const { skin } = useSkin();
  const Divider = skin.motifs.Divider;

  return (
    <div>
      <section className="border-b border-ink bg-bg pb-12 pt-12 sm:pb-16 sm:pt-20">
        <div className="mx-auto max-w-container px-4 sm:px-6 lg:px-8">
          <SectionHeading
            as="h1"
            eyebrow="The Guild Masthead • Placeholder Roster"
            title="The student organizers & mentors holding the festival together."
            description="Every faculty coordinator, core convener, department head, and web builder. Names and roles stay visible at rest across desktop and touch devices."
          />
        </div>
      </section>

      <Divider />

      <section className="mx-auto max-w-container space-y-20 px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        {TEAM_GROUPS.map((groupName, gIdx) => {
          const members = TEAM_DATA.filter((m) => m.group === groupName);
          if (members.length === 0) return null;

          return (
            <div key={groupName} className="space-y-8">
              <ScrollReveal>
                <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-ink pb-4">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-sm font-bold text-accent">
                      0{gIdx + 1}
                    </span>
                    <h2 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                      {groupName}
                    </h2>
                  </div>
                  <Badge variant="highlight">
                    {members.length} {members.length === 1 ? "Member" : "Members"}
                  </Badge>
                </div>
              </ScrollReveal>

              {/* Swipeable horizontal cohort decks on mobile; clean multi-col grid on desktop */}
              <div className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 sm:grid sm:grid-cols-2 sm:overflow-visible sm:pb-0 lg:grid-cols-3">
                {members.map((member) => (
                  <div
                    key={member.id}
                    className="group relative min-w-[78vw] snap-center sm:min-w-0"
                  >
                    {/* Two-Plate Risograph Second-Plate Registration Accent behind Card */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 translate-x-1.5 translate-y-1.5 rounded-lg border border-accent bg-accent/20 transition-transform duration-fast group-hover:translate-x-0 group-hover:translate-y-0"
                    />
                    <Card
                      elevation={2}
                      className="relative flex h-full flex-col justify-between border-2 border-ink bg-surface-elevated p-4 sm:p-5"
                    >
                      <div>
                        <ImageWithText
                          src={member.image}
                          alt={`${member.name} — ${member.role}`}
                          width={600}
                          height={720}
                          variant="box"
                          aspectClassName="aspect-[5/6]"
                          sizes="(max-width: 640px) 80vw, (max-width: 1024px) 50vw, 33vw"
                        >
                          <div className="space-y-1">
                            {member.department && (
                              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-accent">
                                {member.department}
                              </p>
                            )}
                            <h3 className="font-display text-xl font-bold text-ink">
                              {member.name}
                            </h3>
                            <p className="text-xs font-medium text-ink-muted">{member.role}</p>
                          </div>
                        </ImageWithText>
                      </div>

                      {(member.linkedin || member.instagram) && (
                        <div className="mt-4 flex flex-wrap gap-2 px-1">
                          {member.linkedin && (
                            <a
                              href={member.linkedin}
                              {...EXTERNAL_LINK_PROPS}
                              className="inline-flex items-center gap-1 rounded-pill border border-ink px-3 py-1 text-xs font-semibold text-ink transition-colors hover:bg-accent hover:text-accent-ink"
                            >
                              LinkedIn
                              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                            </a>
                          )}
                          {member.instagram && (
                            <a
                              href={member.instagram}
                              {...EXTERNAL_LINK_PROPS}
                              className="inline-flex items-center gap-1 rounded-pill border border-ink px-3 py-1 text-xs font-semibold text-ink transition-colors hover:bg-accent hover:text-accent-ink"
                            >
                              Instagram
                              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                            </a>
                          )}
                        </div>
                      )}
                    </Card>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </section>

      <SponsorBanner
        eyebrow="Work With Our Team"
        heading="Dedicated sponsorship coordinators from first pitch to festival wrap."
      />
    </div>
  );
}
