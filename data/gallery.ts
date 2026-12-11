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

export interface GalleryCluster {
  id: string;
  title: string;
  year: "2026" | "2025" | "2024";
  category: GalleryCategory;
  tags: string[];
  summary: string;
  /** Six curated frames arranged inside the 3x2 cluster tile */
  frames: Array<{
    src: string;
    label: string;
  }>;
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

export const GALLERY_CLUSTERS: GalleryCluster[] = [
  {
    id: "cl-1",
    title: "Main Stage Opening",
    year: "2026",
    category: "Stage",
    tags: ["AMPHITHEATRE", "LIGHT RIG", "PRO-SHOW"],
    summary: "Timber eaves, brutalist stage concrete beams, and amber floodlights cutting across waterfront mist at opening countdown.",
    frames: [
      { src: "/images/art/sponsor-stage.jpg", label: "Waterfront Lantern Pavilion" },
      { src: "/images/art/hero-courtyard.jpg", label: "Blue-Hour Amphitheatre Steps" },
      { src: "/images/art/gallery-crowd.jpg", label: "Full Crowd Horizon" },
      { src: "/images/art/music-alaap.jpg", label: "Warm Stage Haze" },
      { src: "/images/art/dance-nritya.jpg", label: "Spotlight Silk Opener" },
      { src: "/images/art/baithak-dusk.jpg", label: "Lantern Twilight Check" },
    ],
  },
  {
    id: "cl-2",
    title: "Nritya Sangram Finals",
    year: "2026",
    category: "Dance",
    tags: ["CHOREOGRAPHY", "CLASSICAL FUSION", "SILK"],
    summary: "Inter-college synchronized crew finals blending classical stance geometry with billowing vermilion silk and high-beam overhead keys.",
    frames: [
      { src: "/images/art/dance-nritya.jpg", label: "Ensemble Leap Finale" },
      { src: "/images/art/dance-cypher.jpg", label: "Spotlit Duo Extension" },
      { src: "/images/art/hero-courtyard.jpg", label: "Wet Stone Stage Flow" },
      { src: "/images/art/gallery-theatre.jpg", label: "Chalk Ring Floorwork" },
      { src: "/images/art/gallery-crowd.jpg", label: "Standing Ovation" },
      { src: "/images/art/sponsor-stage.jpg", label: "Stage Wings Cue" },
    ],
  },
  {
    id: "cl-3",
    title: "Alaap & Distortion",
    year: "2026",
    category: "Music",
    tags: ["LIVE BANDS", "PERCUSSION", "ACOUSTIC"],
    summary: "Electric guitar riffs trading bars with tabla and brass percussion under marigold backlight and fog.",
    frames: [
      { src: "/images/art/music-alaap.jpg", label: "Lead Guitar & Haze" },
      { src: "/images/art/baithak-dusk.jpg", label: "Courtyard Tabla Circle" },
      { src: "/images/art/gallery-crowd.jpg", label: "Encore Beam Wash" },
      { src: "/images/art/sponsor-stage.jpg", label: "Night Concert Rig" },
      { src: "/images/art/gallery-craft.jpg", label: "Brass Manjira Detail" },
      { src: "/images/art/hero-courtyard.jpg", label: "Evening Echo Test" },
    ],
  },
  {
    id: "cl-4",
    title: "Vastra-Katha Walk",
    year: "2026",
    category: "Stage",
    tags: ["HANDLOOM", "RUNWAY", "EDITORIAL"],
    summary: "Architectural campus fashion ensembles pairing sculpted metallic silhouettes with handwoven textile drapes down stone colonnades.",
    frames: [
      { src: "/images/art/fashion-vastra.jpg", label: "Stone Colonnade Stride" },
      { src: "/images/art/dance-nritya.jpg", label: "Crimson Zari Texture" },
      { src: "/images/art/gallery-craft.jpg", label: "Atelier Swatch & Block" },
      { src: "/images/art/hero-courtyard.jpg", label: "Courtyard Runway Line" },
      { src: "/images/art/sponsor-stage.jpg", label: "Finale Illumination" },
      { src: "/images/art/dance-cypher.jpg", label: "Movement Silhouette" },
    ],
  },
  {
    id: "cl-5",
    title: "Midnight Crowd Waves",
    year: "2025",
    category: "Crowd",
    tags: ["45+ COLLEGES", "NIGHT FINALE", "15K FOOTFALL"],
    summary: "Fifteen thousand voices raised inside the main amphitheatre bowl beneath crisp white and crimson light shafts.",
    frames: [
      { src: "/images/art/gallery-crowd.jpg", label: "Main Bowl Encore" },
      { src: "/images/art/sponsor-stage.jpg", label: "Lantern Waterfront" },
      { src: "/images/art/music-alaap.jpg", label: "Headliner Drop" },
      { src: "/images/art/hero-courtyard.jpg", label: "Dusk Arrival Tiers" },
      { src: "/images/art/baithak-dusk.jpg", label: "Campus Lantern Step" },
      { src: "/images/art/fashion-vastra.jpg", label: "VIP Pavilion Guest" },
    ],
  },
  {
    id: "cl-6",
    title: "Baithak At Dusk",
    year: "2025",
    category: "Music",
    tags: ["UNPLUGGED", "CARVED ARCHES", "LANTERNS"],
    summary: "Intimate golden-hour acoustic storytelling surrounded by hanging brass lanterns and warm campus arches.",
    frames: [
      { src: "/images/art/baithak-dusk.jpg", label: "Guitar & Tabla Circle" },
      { src: "/images/art/gallery-craft.jpg", label: "Hand-Carved Props" },
      { src: "/images/art/music-alaap.jpg", label: "Amber Haze Session" },
      { src: "/images/art/hero-courtyard.jpg", label: "Courtyard Sunset" },
      { src: "/images/art/gallery-theatre.jpg", label: "Spoken Word Circle" },
      { src: "/images/art/sponsor-stage.jpg", label: "Dusk Transition" },
    ],
  },
  {
    id: "cl-7",
    title: "Street Theatre Ring",
    year: "2024",
    category: "Dance",
    tags: ["DRAMATICS", "CHALK CIRCLE", "ENSEMBLE"],
    summary: "Raw acoustic movement and dramatic courtyard theatre drawn inside crisp cobblestone chalk lines.",
    frames: [
      { src: "/images/art/gallery-theatre.jpg", label: "Chalk Ring Climax" },
      { src: "/images/art/dance-cypher.jpg", label: "Freestyle Duet" },
      { src: "/images/art/dance-nritya.jpg", label: "Ensemble Geometry" },
      { src: "/images/art/fashion-vastra.jpg", label: "Monochrome Wardrobe" },
      { src: "/images/art/hero-courtyard.jpg", label: "Courtyard Floor" },
      { src: "/images/art/baithak-dusk.jpg", label: "Pre-Show Circle" },
    ],
  },
  {
    id: "cl-8",
    title: "Print & Atelier Bench",
    year: "2024",
    category: "Backstage",
    tags: ["WOODBLOCK", "MARIGOLD", "FINE ARTS"],
    summary: "Behind-the-scenes artisan prep with carved teak printing blocks, brass manjira cymbals, and handmade cotton rag sheets.",
    frames: [
      { src: "/images/art/gallery-craft.jpg", label: "Teak Blocks & Paper" },
      { src: "/images/art/fashion-vastra.jpg", label: "Loom Fitting Check" },
      { src: "/images/art/baithak-dusk.jpg", label: "Instrument Tuning" },
      { src: "/images/art/music-alaap.jpg", label: "Line Check Monitor" },
      { src: "/images/art/sponsor-stage.jpg", label: "DMX Rig Calibration" },
      { src: "/images/art/gallery-theatre.jpg", label: "Costume Prop Prep" },
    ],
  },
];
