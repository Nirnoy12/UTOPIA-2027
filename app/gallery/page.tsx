import type { Metadata } from "next";
import { GalleryArchive } from "@/components/sections/GalleryArchive";
import { SITE_CONFIG } from "@/data/site";
import { ENV } from "@/lib/env";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Explore UTOPIA 2K27 cultural program photography and visual highlights across stage, dance, music, crowd, and backstage categories.",
  alternates: { canonical: "/gallery" },
  openGraph: {
    title: `Gallery | ${SITE_CONFIG.name}`,
    description: "Visual highlights from UTOPIA stages and student crowds.",
    url: `${ENV.siteUrl}/gallery`,
  },
};

export default function GalleryPage() {
  return <GalleryArchive />;
}
