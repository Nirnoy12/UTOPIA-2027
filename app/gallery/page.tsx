import type { Metadata } from "next";
import { GalleryMosaic } from "@/components/gallery/GalleryMosaic";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Stage, dance, music and crowd moments from past editions of UTOPIA.",
};

export default function GalleryPage() {
  return <GalleryMosaic />;
}
