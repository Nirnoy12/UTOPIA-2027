// FAKE DATA — Replace placeholder visual frames with real compressed festival photography before launch.

export type GalleryCategory = "Stage" | "Dance" | "Music" | "Crowd" | "Backstage";

export interface GalleryItem {
  id: string;
  title: string;
  year: "2026" | "2025" | "2024";
  category: GalleryCategory;
  caption: string;
  src: string;
  alt: string;
  aspect: "portrait" | "landscape" | "square";
  width: number;
  height: number;
}

export const GALLERY_YEARS: Array<"All" | "2026" | "2025" | "2024"> = [
  "All",
  "2026",
  "2025",
  "2024",
];

export const GALLERY_CATEGORIES: Array<"All" | GalleryCategory> = [
  "All",
  "Stage",
  "Dance",
  "Music",
  "Crowd",
  "Backstage",
];

export const GALLERY_DATA: GalleryItem[] = [
  {
    id: "gal-1",
    title: "Main Stage Opening Beam",
    year: "2026",
    category: "Stage",
    caption: "Full-width lighting rig & opening night crowd countdown.",
    src: "/images/gallery/gal-1.svg",
    alt: "Abstract main stage light beams over festival crowd silhouette (placeholder)",
    aspect: "landscape",
    width: 1200,
    height: 800,
  },
  {
    id: "gal-2",
    title: "Crew Synchrony Finals",
    year: "2026",
    category: "Dance",
    caption: "Inter-college crew finals drawing 4,000+ spectators at the amphitheatre.",
    src: "/images/gallery/gal-2.svg",
    alt: "Geometric stage dance formation silhouette artwork (placeholder)",
    aspect: "portrait",
    width: 800,
    height: 1050,
  },
  {
    id: "gal-3",
    title: "Acoustic & Synth Crossover",
    year: "2026",
    category: "Music",
    caption: "Midnight live band performance closing Day 01.",
    src: "/images/gallery/gal-3.svg",
    alt: "Acoustic waveform and concert spotlight illustration (placeholder)",
    aspect: "square",
    width: 900,
    height: 900,
  },
  {
    id: "gal-4",
    title: "Sponsor Experience Pavilion",
    year: "2025",
    category: "Crowd",
    caption: "Interactive youth activation zone during peak afternoon footfall.",
    src: "/images/gallery/gal-4.svg",
    alt: "Architectural festival booth and crowd atmosphere graphic (placeholder)",
    aspect: "landscape",
    width: 1200,
    height: 800,
  },
  {
    id: "gal-5",
    title: "Greenroom Soundcheck",
    year: "2025",
    category: "Backstage",
    caption: "Pre-show line check and stage cue rehearsal.",
    src: "/images/gallery/gal-5.svg",
    alt: "Minimalist backstage console and stage monitor illustration (placeholder)",
    aspect: "portrait",
    width: 800,
    height: 1050,
  },
  {
    id: "gal-6",
    title: "Encore Under Floodlights",
    year: "2024",
    category: "Crowd",
    caption: "Closing night anthem with 45+ visiting college contingents.",
    src: "/images/gallery/gal-6.svg",
    alt: "Wide festival audience horizon with warm floodlights (placeholder)",
    aspect: "landscape",
    width: 1200,
    height: 800,
  },
  {
    id: "gal-7",
    title: "Cypher Circle Heat",
    year: "2026",
    category: "Dance",
    caption: "Street freestyle quarter-finals in the central courtyard.",
    src: "/images/gallery/gal-7.svg",
    alt: "Circular cypher arena floor graphic (placeholder)",
    aspect: "square",
    width: 900,
    height: 900,
  },
  {
    id: "gal-8",
    title: "Laser & Truss Calibration",
    year: "2024",
    category: "Stage",
    caption: "Technical production team testing timecoded visuals.",
    src: "/images/gallery/gal-8.svg",
    alt: "Precision stage truss geometry placeholder visual",
    aspect: "portrait",
    width: 800,
    height: 1050,
  },
];
