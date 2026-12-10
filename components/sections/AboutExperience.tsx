import { ArrowRight, Calendar, Compass, MapPin, Music, Palette, Sparkles, Users } from "lucide-react";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { SponsorBanner } from "@/components/sections/SponsorBanner";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TBA } from "@/components/ui/TBA";
import { SITE_CONFIG } from "@/data/site";

const FESTIVAL_PILLARS = [
  {
    id: "music-dance",
    eyebrow: "Stages & Battles",
    title: "Music, Rhythm & Crew Dance",
    description:
      "From afternoon dhol and brass processions to high-energy inter-college dance battles and acoustic dusk baithaks on the open-air courtyard stage.",
    icon: Music,
    href: "/events",
    cta: "Browse Competitions",
  },
  {
    id: "theatre-fashion",
    eyebrow: "Expression & Craft",
    title: "Fashion, Theatre & Literature",
    description:
      "Runway showcases, street theatre (nukkad natak), spoken-word stages, and literary contests giving student collectives a full-campus spotlight.",
    icon: Sparkles,
    href: "/schedule",
    cta: "View Schedule",
  },
  {
    id: "contingents",
    eyebrow: "Campus Ecosystem",
    title: "45+ Visiting College Contingents",
    description:
      "Two days of welcoming cultural societies, student performers, alumni, and creative clubs from across the city and state onto one shared campus.",
    icon: Users,
    href: "/team",
    cta: "Meet the Team",
  },
  {
    id: "art-craft",
    eyebrow: "Atmosphere",
    title: "Hand-Painted Installations & Stalls",
    description:
      "Courtyard murals, interactive brand booths, artisanal craft corners, and food pop-ups built around warm hospitality and lived-in print craft.",
    icon: Palette,
    href: "/gallery",
    cta: "Explore Gallery",
  },
] as const;

export function AboutExperience() {
  return (
    <div>
      {/* 1. Editorial Intro + Edition Snapshot */}
      <section className="border-b border-border bg-bg pb-16 pt-12 sm:pb-24 sm:pt-20">
        <div className="mx-auto max-w-container px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
            <div className="space-y-6 lg:col-span-8">
              <Badge variant="accent">
                <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                About {SITE_CONFIG.name} • {SITE_CONFIG.edition}
              </Badge>

              <SectionHeading
                as="h1"
                eyebrow={SITE_CONFIG.about.eyebrow}
                title={SITE_CONFIG.about.heading}
                description={SITE_CONFIG.about.body}
              />

              <div className="flex flex-wrap gap-3 pt-2">
                <Button href="/events" variant="primary" size="lg" magnetic cursorMode="magnetic">
                  Explore Events
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button href="/sponsors" variant="secondary" size="lg" cursorMode="view">
                  Explore Sponsorships
                </Button>
                <Button href="/team" variant="outline" size="lg">
                  Organizing Team
                </Button>
              </div>
            </div>

            <div className="lg:col-span-4">
              <Card elevation={3} className="space-y-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
                  Edition Snapshot
                </p>
                <div className="space-y-3 text-sm">
                  <div className="flex items-start justify-between gap-4 border-b border-border pb-2.5">
                    <span className="inline-flex items-center gap-1.5 text-ink-muted">
                      <Calendar className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                      Date
                    </span>
                    <span className="text-right font-medium text-ink">
                      {SITE_CONFIG.dateLabel} (Tentative)
                    </span>
                  </div>
                  <div className="flex items-start justify-between gap-4 border-b border-border pb-2.5">
                    <span className="inline-flex items-center gap-1.5 text-ink-muted">
                      <MapPin className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                      Venue
                    </span>
                    <span className="text-right font-medium text-ink">
                      {SITE_CONFIG.venueShort} — Courtyard &amp; Open-Air Stage
                    </span>
                  </div>
                  <div className="flex items-start justify-between gap-4 border-b border-border pb-2.5">
                    <span className="text-ink-muted">Host Campus</span>
                    <span className="text-right font-medium text-ink">
                      {SITE_CONFIG.hostInstitute}
                    </span>
                  </div>
                  <div className="flex items-start justify-between gap-4">
                    <span className="text-ink-muted">Theme Status</span>
                    <span className="text-right font-semibold text-accent">
                      {SITE_CONFIG.themeStatus}
                    </span>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Scale & Reach Highlights */}
      <section className="mx-auto max-w-container px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <ScrollReveal>
          <SectionHeading
            eyebrow="Festival Footprint"
            title="Built for packed steps, loud choruses, and city-wide student reach."
            description="Every winter, UTOPIA brings together performers, competitors, and audiences across multiple stages and campus zones."
          />
        </ScrollReveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SITE_CONFIG.stats.map((stat) => (
            <Card key={stat.id} elevation={2} interactive>
              <p className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                {stat.prefix}
                <span className="tabular-nums-strict">
                  {stat.value.toLocaleString("en-IN")}
                </span>
                <span className="text-accent">{stat.suffix}</span>
              </p>
              <p className="mt-2 font-medium text-ink">{stat.label}</p>
              <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">{stat.detail}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* 3. Four Pillars of UTOPIA */}
      <section className="border-y border-border bg-surface/45 py-16 sm:py-24">
        <div className="mx-auto max-w-container px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeading
              eyebrow="What Happens at UTOPIA"
              title="Four corners of campus culture under one winter sky."
              description="Explore the competitions, performances, and student-led spaces that shape the two-day festival."
            />
          </ScrollReveal>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {FESTIVAL_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <Card
                  key={pillar.id}
                  elevation={2}
                  interactive
                  className="flex flex-col justify-between gap-6"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
                        {pillar.eyebrow}
                      </span>
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-pill border border-border-strong bg-bg text-accent">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </div>
                    <h3 className="font-display text-2xl font-bold tracking-tight text-ink">
                      {pillar.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-ink-muted">{pillar.description}</p>
                  </div>

                  <div>
                    <Button href={pillar.href} variant="outline" size="sm" cursorMode="view">
                      {pillar.cta}
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Button>
                  </div>
                </Card>
              );
            })}
          </div>

          <div className="mt-12">
            <TBA
              badgeText="Theme & Venue Pending"
              title="2027 Theme Reveal & Official Campus Map Coming Soon"
              description="While our core committee locks in the official 2027 theme and final venue map, sponsors and college contingents can already review tiers, stages, and contact leads."
              showSponsorCta
            />
          </div>
        </div>
      </section>

      {/* 4. Sponsor CTA Band */}
      <SponsorBanner />
    </div>
  );
}
