// FAKE DATA — Images are generated stand-ins. Replace with real festival photography before launch.

export type GalleryCategory = "Stage" | "Dance" | "Music" | "Crowd" | "Backstage";
export type GalleryAspect = "portrait" | "landscape" | "square";

export interface GalleryItem {
  id: string;
  title: string;
  category: GalleryCategory;
  caption: string;
  src: string;
  alt: string;
  aspect: GalleryAspect;
}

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
    title: "Dhol Under Strobes",
    category: "Music",
    caption: "Opening-night percussion battle in the courtyard.",
    src: "/images/gallery/g1.png",
    alt: "Long-exposure photo of a dhol drummer with motion-blurred sticks under warm stage light",
    aspect: "landscape",
  },
  {
    id: "gal-2",
    title: "Crew Battle Circle",
    category: "Dance",
    caption: "Crew finals drawing a ring of spectators under one spotlight.",
    src: "/images/gallery/g2.png",
    alt: "Dancers in a spotlit circle with dust hanging in the beam",
    aspect: "portrait",
  },
  {
    id: "gal-3",
    title: "Handloom Runway",
    category: "Stage",
    caption: "Concept fashion walk with textiles caught mid-turn.",
    src: "/images/gallery/g3.png",
    alt: "Fashion runway in ember light with handloom fabric in motion",
    aspect: "landscape",
  },
  {
    id: "gal-4",
    title: "Acoustic Under the Tree",
    category: "Music",
    caption: "Afternoon baithak circle on the open lawn.",
    src: "/images/gallery/g4.png",
    alt: "Musicians seated in a circle under a tree at dusk with string instruments silhouetted",
    aspect: "square",
  },
  {
    id: "gal-5",
    title: "Night Concert Haze",
    category: "Crowd",
    caption: "Closing-night crowd under the main LED wall.",
    src: "/images/gallery/g5.png",
    alt: "Crowd silhouettes in front of a glowing LED screen during a night concert",
    aspect: "landscape",
  },
  {
    id: "gal-6",
    title: "Banners & Marigolds",
    category: "Backstage",
    caption: "Hand-painted banners hung between old courtyard pillars.",
    src: "/images/gallery/g6.png",
    alt: "Hand-painted festival banners and marigold garlands between stone pillars at night",
    aspect: "portrait",
  },
];
