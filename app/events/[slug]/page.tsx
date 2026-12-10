import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Calendar, CheckCircle2, MapPin, Ticket, Trophy, Users } from "lucide-react";
import { SponsorBanner } from "@/components/sections/SponsorBanner";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { ImageWithText } from "@/components/ui/ImageWithText";
import { TBA } from "@/components/ui/TBA";
import { EVENTS_DATA } from "@/data/events";
import { SITE_CONFIG } from "@/data/site";
import { ENV } from "@/lib/env";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return EVENTS_DATA.map((event) => ({ slug: event.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const event = EVENTS_DATA.find((e) => e.slug === slug);
  if (!event) return { title: "Event Not Found" };

  return {
    title: `${event.title} (${event.subtitle})`,
    description: event.tagline,
    alternates: { canonical: `/events/${event.slug}` },
    openGraph: {
      title: `${event.title} — ${event.subtitle} | ${SITE_CONFIG.name}`,
      description: event.tagline,
      url: `${ENV.siteUrl}/events/${event.slug}`,
    },
  };
}

export default async function EventDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const event = EVENTS_DATA.find((e) => e.slug === slug);
  if (!event) notFound();

  return (
    <div>
      <section className="mx-auto max-w-container px-4 pb-16 pt-10 sm:px-6 sm:pt-14 lg:px-8">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
          <Button href="/events" variant="ghost" size="sm">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to All Events
          </Button>
          <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-accent">
            <Ticket className="h-3.5 w-3.5" aria-hidden="true" />
            Ticket {event.serial} • {event.category}
          </span>
        </div>

        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <ImageWithText
              src={event.image}
              alt={`${event.title} — ${event.subtitle}`}
              width={1200}
              height={750}
              variant="floorFade"
              aspectClassName="aspect-[16/10]"
              priority
              sizes="(max-width: 1024px) 100vw, 60vw"
            >
              <div className="space-y-2.5">
                <div className="flex flex-wrap gap-2">
                  <Badge variant="highlight">
                    {event.category} • {event.subtitle}
                  </Badge>
                  {event.isTBA && <Badge variant="tba">Lineup TBA</Badge>}
                </div>
                <h1 className="font-display text-3xl font-extrabold tracking-tight text-ink sm:text-5xl">
                  {event.title}
                </h1>
              </div>
            </ImageWithText>

            <div className="space-y-4">
              <h2 className="font-display text-2xl font-bold text-ink">About This Stage</h2>
              <p className="max-w-[65ch] text-base leading-relaxed text-ink-muted">
                {event.description}
              </p>
            </div>

            <div className="space-y-4 pt-2">
              <h2 className="font-display text-2xl font-bold text-ink">Rules &amp; Guidelines</h2>
              <ul className="space-y-3">
                {event.rules.map((rule) => (
                  <li key={rule} className="flex items-start gap-3 text-sm leading-relaxed text-ink-muted">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
            </div>

            {event.isTBA && (
              <TBA
                badgeText="Pro-Show Announcement Pending"
                title="Headline Artist & Final Set Times Announcing Soon"
                description="Follow official updates or become a Title / Platinum partner to co-present this closing night performance."
                showSponsorCta
              />
            )}
          </div>

          <div className="lg:col-span-5">
            <Card elevation={4} className="sticky top-24 space-y-6 border-2 border-ink">
              <div className="space-y-1 border-b border-dashed border-border-strong pb-4">
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-accent">
                  Stage Broadsheet Specs • {event.serial}
                </p>
                <p className="text-sm font-medium text-ink">{event.subtitle}</p>
              </div>

              <div className="space-y-4 text-sm">
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 text-ink-muted">
                    <Trophy className="h-4 w-4 text-accent" aria-hidden="true" />
                    Prize Pool
                  </span>
                  <span className="font-bold text-ink">{event.prizePool}</span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 text-ink-muted">
                    <Users className="h-4 w-4 text-accent" aria-hidden="true" />
                    Team Size
                  </span>
                  <span className="font-medium text-ink">{event.teamSize}</span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 text-ink-muted">
                    <Calendar className="h-4 w-4 text-accent" aria-hidden="true" />
                    Date &amp; Time
                  </span>
                  <span className="font-medium text-ink">
                    {event.dateLabel} • {event.timeLabel}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 text-ink-muted">
                    <MapPin className="h-4 w-4 text-accent" aria-hidden="true" />
                    Venue
                  </span>
                  <span className="font-medium text-ink">{event.venue}</span>
                </div>
              </div>

              <div className="space-y-3 border-t border-border pt-5">
                <Button
                  href={event.registrationUrl}
                  external
                  variant="primary"
                  size="lg"
                  className="w-full"
                >
                  Register Team (Placeholder)
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button href="/schedule" variant="outline" size="md" className="w-full">
                  View Full Schedule
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </section>

      <SponsorBanner />
    </div>
  );
}
