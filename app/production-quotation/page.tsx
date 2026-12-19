import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ProductionQuotationCard } from "@/components/ProductionQuotationCard";
import { PRODUCTION_QUOTATION, SITE_CONFIG } from "@/data/site";
import { ENV } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Production & Stage Quotation",
  description:
    "Official production quotation details, document links, submission instructions, and faculty coordinator contacts for UTOPIA 2K27 at MCKV Institute of Engineering.",
  alternates: { canonical: "/production-quotation" },
  openGraph: {
    title: `${PRODUCTION_QUOTATION.title} | ${SITE_CONFIG.name}`,
    description: PRODUCTION_QUOTATION.subtitle,
    url: `${ENV.siteUrl}/production-quotation`,
  },
};

export default function ProductionQuotationPage() {
  return (
    <div className="min-h-screen bg-bg pb-20 pt-24 text-ink sm:pt-28">
      <div className="mx-auto max-w-[1040px] px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border-2 border-[#18110f] bg-surface px-4 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#18110f] shadow-[3px_3px_0_#18110f] transition-colors hover:bg-[#18110f] hover:text-[#fcf6ea]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back to Home
          </Link>
        </div>

        <ProductionQuotationCard />
      </div>
    </div>
  );
}
