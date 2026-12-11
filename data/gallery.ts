// Real compressed festival photography mapped to /gallery/1.svg../gallery/30.svg.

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
    caption: "Closing night anthem with visiting college contingents.",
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
    title: "Main Stage & Live Bands",
    year: "2026",
    category: "Stage",
    tags: ["LIVE BANDS", "LIGHT RIG", "PRO-SHOW"],
    summary: "Crimson floodlights, live band sets, and high-voltage stage energy across the main UTOPIA amphitheatre.",
    frames: [
      { src: "/gallery/1.svg", label: "Red Stage Live Band" },
      { src: "/gallery/3.svg", label: "Spotlight Beam Solo" },
      { src: "/gallery/4.svg", label: "Crowd Lights & Red Beams" },
      { src: "/gallery/5.svg", label: "On-Stage Crew Celebration" },
      { src: "/gallery/12.svg", label: "Vocalist Reaching Crowd" },
      { src: "/gallery/13.svg", label: "Drummer Live Closeup" },
    ],
  },
  {
    id: "cl-2",
    title: "Nritya Sangram Classical",
    year: "2026",
    category: "Dance",
    tags: ["CLASSICAL", "FOLK", "CHOREOGRAPHY"],
    summary: "Classical and cultural soloists and saree ensembles commanding the mandala-lit stage.",
    frames: [
      { src: "/gallery/14.svg", label: "Mandala Classical Wide" },
      { src: "/gallery/15.svg", label: "Classical Expression Closeup" },
      { src: "/gallery/16.svg", label: "Gold Saree Stage Grace" },
      { src: "/gallery/17.svg", label: "Green Lehenga Spin" },
      { src: "/gallery/22.svg", label: "Saree Ensemble Pose" },
      { src: "/gallery/24.svg", label: "Swirl Backdrop Solo" },
    ],
  },
  {
    id: "cl-3",
    title: "Pro-Show Vocals & Night",
    year: "2026",
    category: "Music",
    tags: ["HEADLINER", "CONFETTI", "VOCALS"],
    summary: "Starry blue stage lighting, neon guitar solos, and confetti-filled pro-show encores.",
    frames: [
      { src: "/gallery/6.svg", label: "Blue Starry Stage Lights" },
      { src: "/gallery/7.svg", label: "Confetti Encore Drop" },
      { src: "/gallery/8.svg", label: "Smoke Jets & Crowd" },
      { src: "/gallery/9.svg", label: "Blue Stage Vocalist" },
      { src: "/gallery/10.svg", label: "Neon Backdrop Guitarist" },
      { src: "/gallery/11.svg", label: "Pink Stage Headliner" },
    ],
  },
  {
    id: "cl-4",
    title: "Vastra-Katha Runway",
    year: "2026",
    category: "Stage",
    tags: ["FASHION WALK", "HANDLOOM", "FINALE"],
    summary: "Campus couture and traditional silhouettes walking the UTOPIA fashion showcase finale.",
    frames: [
      { src: "/gallery/26.svg", label: "Gold Lehenga Runway Walk" },
      { src: "/gallery/27.svg", label: "Couple Runway Dip" },
      { src: "/gallery/28.svg", label: "Fashion Finale Lineup" },
      { src: "/gallery/25.svg", label: "Snow Backdrop Stage Trio" },
      { src: "/gallery/16.svg", label: "Traditional Saree Drape" },
      { src: "/gallery/17.svg", label: "Emerald Festive Ensemble" },
    ],
  },
  {
    id: "cl-5",
    title: "Crew Choreography Finals",
    year: "2026",
    category: "Dance",
    tags: ["HIP-HOP", "CONTEMPORARY", "CREW"],
    summary: "Midair leaps, backlit hip-hop formations, and inter-college dance crew battles.",
    frames: [
      { src: "/gallery/2.svg", label: "Wide Stage Crew Lights" },
      { src: "/gallery/18.svg", label: "Midair Duo Leap" },
      { src: "/gallery/19.svg", label: "Synchronized Duo Arms" },
      { src: "/gallery/20.svg", label: "Backlit Hip-Hop Crew" },
      { src: "/gallery/21.svg", label: "Backdrop Solo Smile" },
      { src: "/gallery/23.svg", label: "Expressive Group Formation" },
    ],
  },
  {
    id: "cl-6",
    title: "Midnight Crowd Energy",
    year: "2026",
    category: "Crowd",
    tags: ["MCKVIE LILUAH", "CROWD", "FINALE"],
    summary: "Thousands of voices, phone flashlights, and CO2 jets lighting up the night crowd.",
    frames: [
      { src: "/gallery/4.svg", label: "Phones & Red Light Beams" },
      { src: "/gallery/8.svg", label: "CO2 Jets Above Audience" },
      { src: "/gallery/12.svg", label: "Front-Row Crowd Reach" },
      { src: "/gallery/7.svg", label: "Confetti Storm Finale" },
      { src: "/gallery/29.svg", label: "Daytime Campus Crowd" },
      { src: "/gallery/30.svg", label: "Volunteer Candid Smile" },
    ],
  },
  {
    id: "cl-7",
    title: "Guitar, Drums & Encore",
    year: "2025",
    category: "Music",
    tags: ["GUITAR", "PERCUSSION", "ROCK"],
    summary: "Electric riffs, tight drum grooves, and dramatic stage silhouettes under concert beams.",
    frames: [
      { src: "/gallery/1.svg", label: "Full Band Crimson Wash" },
      { src: "/gallery/10.svg", label: "Electric Riff Neon Glow" },
      { src: "/gallery/13.svg", label: "Percussion Spotlight" },
      { src: "/gallery/3.svg", label: "Beam Silhouette Vocal" },
      { src: "/gallery/6.svg", label: "Starry Night Ballad" },
      { src: "/gallery/9.svg", label: "Electric Blue Acoustic" },
    ],
  },
  {
    id: "cl-8",
    title: "Campus & Backstage Spirit",
    year: "2025",
    category: "Backstage",
    tags: ["VOLUNTEERS", "TEAM", "CAMPUS"],
    summary: "Organizers, performers, and daytime campus crowds making every moment of UTOPIA happen.",
    frames: [
      { src: "/gallery/5.svg", label: "Stage Crew Victory" },
      { src: "/gallery/25.svg", label: "Trio Stage Showcase" },
      { src: "/gallery/28.svg", label: "Cast & Crew Finale" },
      { src: "/gallery/29.svg", label: "Campus Amphitheatre Gathering" },
      { src: "/gallery/30.svg", label: "Festival Team Moment" },
      { src: "/gallery/20.svg", label: "Backstage Silhouette Warmup" },
    ],
  },
];
