import {
  BioRhyme,
  Bricolage_Grotesque,
  Cormorant_Garamond,
  DM_Sans,
  Figtree,
  Fraunces,
  Plus_Jakarta_Sans,
  Syne,
  Work_Sans,
} from "next/font/google";

// Display & Body font loaders scoped to their explicit weight caps (<= 3 weights each)
export const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-display-tradition",
  display: "swap",
});

export const figtree = Figtree({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans-tradition",
  display: "swap",
});

export const syne = Syne({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-display-beyond",
  display: "swap",
});

export const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans-jakarta",
  display: "swap",
});

export const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-display-euphoria",
  display: "swap",
});

export const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans-dm",
  display: "swap",
});

export const bioRhyme = BioRhyme({
  subsets: ["latin"],
  weight: ["400", "700", "800"],
  variable: "--font-display-retro",
  display: "swap",
});

export const workSans = Work_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans-work",
  display: "swap",
});

export const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display-symphony",
  display: "swap",
});

export const SKIN_FONT_CLASSES = [
  fraunces.variable,
  figtree.variable,
  syne.variable,
  plusJakarta.variable,
  bricolage.variable,
  dmSans.variable,
  bioRhyme.variable,
  workSans.variable,
  cormorant.variable,
].join(" ");
