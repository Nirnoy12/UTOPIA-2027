import Link from "next/link";
import { ButtonLink } from "@/components/site/ButtonLink";
import { Reveal } from "@/components/site/Reveal";
import { EVENTS_DATA, type EventItem } from "@/data/events";

interface EventDetailsProps {
  event: EventItem;
}

const FACT_LABELS: Array<{ key: "dateLabel" | "timeLabel" | "venue" | "teamSize" | "prizePool"; label: string }> = [
  { key: "dateLabel", label: "Date" },
  { key: "timeLabel", label: "Time" },
  { key: "venue", label: "Venue" },
  { key: "teamSize", label: "Team" },
  { key: "prizePool", label: "Prize pool" },
];

export function EventDetails({ event }: EventDetailsProps) {
  const related = EVENTS_DATA.filter((item) => item.id !== event.id).slice(0, 3);

  return (
    <div className="flex flex-col gap-32 px-6 py-32 md:px-10">
      <div className="grid gap-16 md:grid-cols-[1.2fr_1fr]">
        <Reveal className="flex flex-col gap-8">
          <p className="font-body text-xs uppercase tracking-[0.22em] text-jade">About this event</p>
          <p className="font-display text-[clamp(1.5rem,3vw,2.5rem)] uppercase leading-tight">{event.description}</p>
        </Reveal>

        <Reveal delay={0.1}>
          <dl className="flex flex-col divide-y divide-foreground/12 border-y border-foreground/12">
            {FACT_LABELS.map((fact) => (
              <div key={fact.key} className="flex items-baseline justify-between gap-6 py-4">
                <dt className="font-body text-xs uppercase tracking-[0.16em] text-foreground/50">{fact.label}</dt>
                <dd className="text-right text-lg">{event[fact.key]}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-10 flex flex-col items-start gap-4">
            {event.isTBA ? (
              <p className="text-foreground/70">Registration and headliner details open once the 2027 schedule locks.</p>
            ) : (
              <ButtonLink href={event.registrationUrl} external>
                Register for {event.title}
              </ButtonLink>
            )}
          </div>
        </Reveal>
      </div>

      <Reveal>
        <section aria-labelledby="rules-heading" className="grid gap-10 md:grid-cols-[1fr_2fr]">
          <h2 id="rules-heading" className="font-display text-4xl uppercase leading-none md:text-5xl">
            Rules
          </h2>
          <ol className="flex flex-col">
            {event.rules.map((rule, index) => (
              <li key={rule} className="grid grid-cols-[3rem_1fr] gap-4 border-t border-foreground/12 py-6 text-lg text-foreground/80">
                <span className="font-display text-ember">{String(index + 1).padStart(2, "0")}</span>
                <span>{rule}</span>
              </li>
            ))}
          </ol>
        </section>
      </Reveal>

      <Reveal>
        <section aria-labelledby="more-heading" className="flex flex-col gap-10">
          <h2 id="more-heading" className="font-display text-4xl uppercase leading-none md:text-5xl">
            More events
          </h2>
          <ul className="grid gap-px bg-foreground/12 md:grid-cols-3">
            {related.map((item) => (
              <li key={item.id} className="bg-background">
                <Link
                  href={`/events/${item.slug}`}
                  data-cursor="action"
                  className="group flex h-full flex-col gap-4 p-8 transition-colors duration-500 hover:bg-surface"
                >
                  <span className="font-body text-xs uppercase tracking-[0.16em] text-ember">{item.serial}</span>
                  <span className="font-display text-2xl uppercase leading-tight group-hover:text-ember">{item.title}</span>
                  <span className="text-sm text-foreground/60">{item.subtitle}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </Reveal>
    </div>
  );
}
