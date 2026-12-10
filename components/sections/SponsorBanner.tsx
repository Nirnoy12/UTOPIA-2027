"use client";

import Image from "next/image";
import { ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useSkin } from "@/components/skins/SkinProvider";
import { SPONSOR_FORM_URL } from "@/data/site";

export function SponsorBanner() {
  const { skin } = useSkin();

  return (
    <section className="relative overflow-hidden border-t border-[#fcf6ea]/15 bg-[#070910] py-20 text-[#fcf6ea]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <Image
          src="/images/art/sponsor-stage.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#070910] via-[#070910]/80 to-[#070910]" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-8 rounded-[2rem] border border-[#fcf6ea]/15 bg-[#0d111d]/75 p-8 shadow-[0_24px_70px_rgba(0,0,0,0.5)] backdrop-blur-xl lg:flex-row lg:items-center lg:p-12">
          <div className="max-w-2xl space-y-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-highlight/35 bg-highlight/12 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-highlight">
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              Partner With UTOPIA 2027
            </span>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#fcf6ea] sm:text-5xl">
              Put your brand on the waterfront stage.
            </h2>
            <p className="text-sm leading-relaxed text-[#fcf6ea]/80 sm:text-base">
              {skin.copy.sectionIntros.sponsors} Claim title naming, LED loops, courtyard arches, or custom experience booths before inventory locks.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Button
              href={SPONSOR_FORM_URL}
              external
              variant="primary"
              size="lg"
              magnetic
              cursorMode="magnetic"
              className="!rounded-full !border-0 !bg-accent !px-7 !text-[#fcf6ea] shadow-[0_12px_30px_rgba(217,56,30,0.4)] hover:!bg-highlight hover:!text-[#07090f]"
            >
              Become a Sponsor
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button
              href="/sponsors"
              variant="outline"
              size="lg"
              className="!rounded-full !border-[#fcf6ea]/25 !bg-[#fcf6ea]/5 !text-[#fcf6ea] hover:!border-highlight hover:!text-highlight"
            >
              View Tiers
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
