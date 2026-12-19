"use client";

import Image from "next/image";
import { ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui";
import { SPONSORS_PATH } from "@/data/site";

export function SponsorBanner() {
  return (
    <section className="relative overflow-hidden border-t border-ink/10 bg-bg py-14 text-ink sm:py-16 lg:py-20">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute -left-24 top-1/2 h-[380px] w-[380px] -translate-y-1/2 rounded-full opacity-70 blur-[110px]"
          style={{ background: "radial-gradient(circle, rgba(230,59,34,0.14), transparent 72%)" }}
        />
        <div
          className="absolute -right-24 top-1/2 h-[380px] w-[380px] -translate-y-1/2 rounded-full opacity-75 blur-[110px]"
          style={{ background: "radial-gradient(circle, rgba(245,184,65,0.2), transparent 72%)" }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
        <div className="relative flex flex-col justify-between gap-8 overflow-hidden rounded-[2rem] border border-ink/15 bg-[#1b1514] p-8 text-[#fcf6ea] shadow-[0_28px_70px_rgba(24,17,15,0.2)] lg:flex-row lg:items-center lg:p-12">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <Image
              src="/images/drive/dance-amber.webp"
              alt=""
              fill
              sizes="100vw"
              className="object-cover opacity-20"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#1b1514] via-[#1b1514]/88 to-[#1b1514]/95" />
          </div>

          <div className="relative z-10 flex max-w-2xl flex-col items-center space-y-3 text-center lg:items-start lg:text-left">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#f5b841]/50 bg-[#f5b841]/15 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#f5b841]">
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              Partner With UTOPIA 2K27
            </span>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#fcf6ea] sm:text-5xl">
              Put your brand on the UTOPIA 2K27 stage.
            </h2>
            <p className="text-sm leading-relaxed text-[#fcf6ea]/80 sm:text-base">
              Explore sponsorship opportunities and event partnerships at MCKV Institute of Engineering.
            </p>
          </div>

          <div className="relative z-10 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
            <Button
              href={SPONSORS_PATH}
              variant="primary"
              size="lg"
              magnetic
              cursorMode="magnetic"
              className="!rounded-full !border-0 !bg-gradient-to-r !from-[#d9381e] !via-[#eb5e28] !to-[#f5a832] !px-7 !font-bold !text-[#fcf6ea] shadow-[0_12px_30px_rgba(217,56,30,0.3)] hover:scale-[1.03]"
            >
              Become a Sponsor
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button
              href="/sponsors"
              variant="outline"
              size="lg"
              className="!rounded-full !border-[#fcf6ea]/30 !bg-[#fcf6ea]/10 !text-[#fcf6ea] hover:!border-[#f5b841] hover:!text-[#f5b841]"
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
