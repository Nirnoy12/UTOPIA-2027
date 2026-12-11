"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { ArrowRight } from "lucide-react";
import { RouteIntro } from "@/components/motion/RouteIntro";
import { SponsorBanner } from "@/components/sections/SponsorBanner";
import {
  DayOneStage,
  EventsViewMode,
} from "@/components/sections/events/DayOneStage";
import { DayTwoStage } from "@/components/sections/events/DayTwoStage";
import { OffstageStage } from "@/components/sections/events/OffstageStage";
import { EVENTS_DATA } from "@/data/events";

export function EventsExplorer() {
  const [activeView, setActiveView] = useState<EventsViewMode>("choose");

  const day1Events = useMemo(
    () => EVENTS_DATA.filter((e) => e.dayTrack === "day-1"),
    []
  );
  const day2Events = useMemo(
    () => EVENTS_DATA.filter((e) => e.dayTrack === "day-2"),
    []
  );
  const offstageEvents = useMemo(
    () => EVENTS_DATA.filter((e) => e.dayTrack === "offstage"),
    []
  );

  const switchView = (mode: EventsViewMode) => {
    setActiveView(mode);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  };

  if (activeView === "day-1") {
    return (
      <div className="bg-[#121316]">
        <RouteIntro variant="deck-fan" chapterCode="03" label="On-Stage Events" />
        <DayOneStage events={day1Events} onSwitchView={switchView} />
      </div>
    );
  }

  if (activeView === "day-2") {
    return (
      <div className="bg-[#09090d]">
        <RouteIntro variant="deck-fan" chapterCode="03" label="Live Performances" />
        <DayTwoStage events={day2Events} onSwitchView={switchView} />
        <SponsorBanner />
      </div>
    );
  }

  if (activeView === "offstage") {
    return (
      <div className="bg-[#08090d]">
        <RouteIntro variant="deck-fan" chapterCode="03" label="Off-Stage Events" />
        <OffstageStage events={offstageEvents} onSwitchView={switchView} />
        <SponsorBanner />
      </div>
    );
  }

  return (
    <div className="overflow-x-clip bg-bg text-ink">
      <RouteIntro variant="deck-fan" chapterCode="03" label="Events & Lineup" />

      {/* Fits cleanly inside a single viewport (zero scrolling needed) */}
      <section className="mx-auto flex min-h-[100dvh] max-w-[1440px] flex-col gap-3 px-4 pb-5 pt-[6.5rem] sm:gap-4 sm:px-8 lg:h-[100dvh] lg:overflow-hidden lg:pb-6 lg:pt-[calc(var(--nav-height)+1.15rem)]">
        <h1
          className="shrink-0 font-display font-extrabold uppercase leading-[0.88] tracking-[-0.04em] text-ink"
          style={{ fontSize: "clamp(2.2rem, 4.4vw, 3.8rem)" }}
        >
          Explore Events.
        </h1>

        {/* On-Stage & Live Performances dominate the viewport cleanly */}
        <div className="grid flex-1 gap-3.5 md:grid-cols-2 md:gap-5">
          <button
            type="button"
            onClick={() => switchView("day-1")}
            data-cursor="view"
            className="group relative flex min-h-[210px] items-end overflow-hidden rounded-[1.75rem] border border-ink/20 bg-[#08090d] p-6 text-left text-[#fcf6ea] shadow-elev-3 transition-transform duration-500 hover:-translate-y-1 sm:rounded-[2rem] sm:p-9"
          >
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
              <Image
                src="/images/art/dance-nritya.jpg"
                alt="On-Stage Events"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover opacity-55 transition-transform duration-700 group-hover:scale-105 group-hover:opacity-70"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#08090d] via-[#08090d]/45 to-transparent" />
            </div>

            <h2
              className="relative z-10 font-display font-extrabold uppercase leading-[0.88] tracking-[-0.04em]"
              style={{ fontSize: "clamp(2.6rem, 5vw, 4.5rem)" }}
            >
              On-Stage Events
            </h2>
          </button>

          <button
            type="button"
            onClick={() => switchView("day-2")}
            data-cursor="view"
            className="group relative flex min-h-[210px] items-end overflow-hidden rounded-[1.75rem] border border-ink/20 bg-[#120d10] p-6 text-left text-[#fcf6ea] shadow-elev-3 transition-transform duration-500 hover:-translate-y-1 sm:rounded-[2rem] sm:p-9"
          >
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
              <Image
                src="/images/art/fashion-vastra.jpg"
                alt="Live Performances"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover opacity-55 transition-transform duration-700 group-hover:scale-105 group-hover:opacity-70"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0d090c] via-[#0d090c]/45 to-transparent" />
            </div>

            <h2
              className="relative z-10 font-display font-extrabold uppercase leading-[0.88] tracking-[-0.04em]"
              style={{ fontSize: "clamp(2.6rem, 5vw, 4.5rem)" }}
            >
              Live Performances
            </h2>
          </button>
        </div>

        {/* Full-Width Off-Stage Events Card Directly Below Both — Zero Scrolling */}
        <button
          type="button"
          onClick={() => switchView("offstage")}
          data-cursor="view"
          className="group flex shrink-0 items-center justify-between rounded-[1.5rem] border border-ink/20 bg-[#0b0d14] px-6 py-5 text-left text-[#fcf6ea] shadow-elev-3 transition-colors duration-300 hover:bg-[#141826] sm:rounded-[1.75rem] sm:px-9 sm:py-6"
        >
          <h2 className="font-display text-2xl font-extrabold uppercase tracking-[-0.03em] sm:text-4xl">
            Off-Stage Events
          </h2>
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#fcf6ea]/25 bg-[#fcf6ea]/10 text-[#fcf6ea] transition-transform duration-300 group-hover:translate-x-1 group-hover:bg-highlight group-hover:text-[#07090f]">
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </span>
        </button>
      </section>
    </div>
  );
}
