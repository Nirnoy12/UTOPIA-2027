import { getSkinById } from "@/lib/skins";

// Select the festival skin at build time; public requests cannot override it.
export const activeSkin = getSkinById(process.env.THEME_PRESET);
