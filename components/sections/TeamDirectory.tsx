import { ArrowUpRight } from "lucide-react";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { SponsorBanner } from "@/components/sections/SponsorBanner";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { ImageWithText } from "@/components/ui/ImageWithText";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TEAM_DATA, TEAM_GROUPS } from "@/data/team";
import { EXTERNAL_LINK_PROPS } from "@/lib/utils";

export function TeamDirectory() {
  return (
    <div>
      <section className="border-b border-border bg-bg pb-12 pt-12 sm:pb-16 sm:pt-20">
        <div className="mx-auto max-w-container px-4 sm:px-6 lg:px-8">
          <SectionHeading
            as="h1"
            eyebrow="Organizing Committee (Placeholder Roster)"
            title="The people producing UTOPIA 2027."
            description="Every coordinator, department head, and technical builder behind the festival. Names and roles are always visible across desktop and touch devices."
          />
        </div>
      </section>

      <section className="mx-auto max-w-container space-y-20 px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        {TEAM_GROUPS.map((groupName) => {
          const members = TEAM_DATA.filter((m) => m.group === groupName);
          if (members.length === 0) return null;

          return (
            <div key={groupName} className="space-y-8">
              <ScrollReveal>
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
                  <h2 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                    {groupName}
                  </h2>
                  <Badge variant="neutral">
                    {members.length} {members.length === 1 ? "Member" : "Members"}
                  </Badge>
                </div>
              </ScrollReveal>

              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {members.map((member) => (
                  <Card key={member.id} elevation={2} interactive className="overflow-hidden p-4 sm:p-5">
                    <ImageWithText
                      src={member.image}
                      alt={`${member.name} — ${member.role}`}
                      width={600}
                      height={720}
                      variant="floorFade"
                      aspectClassName="aspect-[5/6]"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    >
                      <div className="space-y-1.5">
                        {member.department && (
                          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
                            {member.department}
                          </p>
                        )}
                        <h3 className="font-display text-xl font-bold text-ink">
                          {member.name}
                        </h3>
                        <p className="text-sm text-ink-muted">{member.role}</p>
                      </div>
                    </ImageWithText>

                    {(member.linkedin || member.instagram) && (
                      <div className="mt-4 flex flex-wrap gap-2 px-1">
                        {member.linkedin && (
                          <a
                            href={member.linkedin}
                            {...EXTERNAL_LINK_PROPS}
                            className="inline-flex items-center gap-1 rounded-pill border border-border px-3 py-1 text-xs font-medium text-ink-muted transition-colors hover:border-accent hover:text-accent"
                          >
                            LinkedIn
                            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                          </a>
                        )}
                        {member.instagram && (
                          <a
                            href={member.instagram}
                            {...EXTERNAL_LINK_PROPS}
                            className="inline-flex items-center gap-1 rounded-pill border border-border px-3 py-1 text-xs font-medium text-ink-muted transition-colors hover:border-accent hover:text-accent"
                          >
                            Instagram
                            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    )}
                  </Card>
                ))}
              </div>
            </div>
          );
        })}
      </section>

      <SponsorBanner
        eyebrow="Direct Sponsorship Desk"
        heading="Want to speak directly with our Sponsorship Lead?"
      />
    </div>
  );
}
