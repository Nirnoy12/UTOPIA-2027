"use client";

import Image from "next/image";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { HOME_SPONSORS, type HomeSponsorLogo } from "@/data/homeSponsors";
import { SPONSORS_PATH } from "@/data/site";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { EXTERNAL_LINK_PROPS } from "@/lib/utils";

function SponsorLogoTile({ sponsor }: { sponsor: HomeSponsorLogo }) {
  const cardBody = (
    <div className="group flex h-24 w-56 shrink-0 items-center justify-center rounded-2xl border border-highlight/30 bg-[#0d111d]/90 px-5 py-3 shadow-[0_10px_30px_rgba(0,0,0,0.45)] backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-highlight hover:bg-[#13192b] sm:h-28 sm:w-64">
      {sponsor.logo ? (
        <div className="relative h-full w-full">
          <Image
            src={sponsor.logo}
            alt={sponsor.name}
            fill
            sizes="256px"
            className="object-contain p-1.5 transition-transform duration-300 group-hover:scale-105"
          />
        </div>
      ) : (
        <div className="flex flex-col items-center text-center">
          <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-highlight">
            {sponsor.name}
          </span>
          <span className="mt-1 font-display text-sm font-semibold text-[#fcf6ea]/85">
            {sponsor.tier ?? "Logo Coming Soon"}
          </span>
        </div>
      )}
    </div>
  );

  if (sponsor.href) {
    return (
      <a
        href={sponsor.href}
        {...EXTERNAL_LINK_PROPS}
        aria-label={sponsor.name}
        className="block focus-visible:outline-none"
      >
        {cardBody}
      </a>
    );
  }

  return cardBody;
}

export function HomeSponsorMarquee() {
  if (HOME_SPONSORS.length === 0) return null;

  return (
    <div className="mt-12 rounded-3xl border border-highlight/35 bg-[#0a0e1a]/85 py-7 shadow-[0_20px_50px_rgba(0,0,0,0.5)] backdrop-blur-md sm:py-9">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 px-5 sm:px-8">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-highlight/45 bg-highlight/15 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-highlight">
            <Sparkles className="h-3 w-3" aria-hidden="true" />
            Official Sponsors &amp; Partners
          </span>
        </div>
        <TransitionLink
          href={SPONSORS_PATH}
          className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#fcf6ea]/80 transition-colors hover:text-highlight"
        >
          Partner With UTOPIA 2K27
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </TransitionLink>
      </div>

      {/* Left-to-Right Seamless Infinite Marquee with Edge Fades */}
      <div className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-[#0a0e1a] to-transparent sm:w-20"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[#0a0e1a] to-transparent sm:w-20"
        />

        <div className="utopia-marquee-track-ltr flex items-center gap-5 px-2.5">
          <div className="flex items-center gap-5">
            {HOME_SPONSORS.map((sponsor) => (
              <SponsorLogoTile key={sponsor.id} sponsor={sponsor} />
            ))}
          </div>
          <div aria-hidden="true" className="flex items-center gap-5">
            {HOME_SPONSORS.map((sponsor) => (
              <SponsorLogoTile key={`dup-${sponsor.id}`} sponsor={sponsor} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
