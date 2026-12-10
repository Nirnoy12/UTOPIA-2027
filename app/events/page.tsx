import type { Metadata } from "next";
import { EventsDeck } from "@/components/events/EventsDeck";

export const metadata: Metadata = {
  title: "Events",
  description: "Nine inter-college competitions across dance, music, fashion, debate, esports, and film.",
};

export default function EventsPage() {
  return <EventsDeck />;
}
