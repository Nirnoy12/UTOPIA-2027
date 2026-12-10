import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EventDetails } from "@/components/events/EventDetails";
import { EventHero } from "@/components/events/EventHero";
import { EVENTS_DATA } from "@/data/events";
import { GALLERY_DATA } from "@/data/gallery";

interface EventPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return EVENTS_DATA.map((event) => ({ slug: event.slug }));
}

export async function generateMetadata({ params }: EventPageProps): Promise<Metadata> {
  const { slug } = await params;
  const event = EVENTS_DATA.find((item) => item.slug === slug);
  return event
    ? { title: event.title, description: event.tagline }
    : { title: "Event not found" };
}

export default async function EventPage({ params }: EventPageProps) {
  const { slug } = await params;
  const index = EVENTS_DATA.findIndex((item) => item.slug === slug);
  if (index === -1) notFound();

  const event = EVENTS_DATA[index];
  const imageSrc = GALLERY_DATA[index % GALLERY_DATA.length].src;

  return (
    <>
      <EventHero event={event} imageSrc={imageSrc} />
      <EventDetails event={event} />
    </>
  );
}
