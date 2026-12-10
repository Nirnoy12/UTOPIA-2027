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
    src: "/images/art/sponsor-stage.jpg",
    alt: "Main stage glowing beams illuminated above waterfront festival lanterns",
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
    src: "/images/art/dance-nritya.jpg",
    alt: "Two dancers suspended in vermilion and gold silk under crisp stage spotlight",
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
    src: "/images/art/music-alaap.jpg",
    alt: "Indie-fusion guitarist and percussionists performing through mist and amber spotlights",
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
    src: "/images/art/hero-courtyard.jpg",
    alt: "Blue-hour courtyard amphitheatre steps reflecting warm stage lights and mist",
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
    src: "/images/art/gallery-craft.jpg",
    alt: "Hand-carved wooden printing stamps, marigold flowers, charcoal brushes, and brass manjira",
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
    src: "/images/art/gallery-crowd.jpg",
    alt: "Night festival audience with raised hands facing soaring amber concert light beams",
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
    src: "/images/art/gallery-theatre.jpg",
    alt: "Dramatic street theatre performers sweeping cloth inside a chalk-ring stage",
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
    src: "/images/art/baithak-dusk.jpg",
    alt: "Acoustic baithak guitar and tabla circle framed by warm stone courtyard arches at dusk",
    aspect: "portrait",
    width: 800,
    height: 1050,
  },
];
