import type { ThemeSkinId } from "@/lib/skins/contract";

const VALID_SKIN_IDS: ThemeSkinId[] = [
  "tradition-meets-tomorrow",
  "beyond-the-ordinary",
  "echoes-of-euphoria",
  "retro-reimagined",
  "a-symphony-of-dreams",
];

function normalizeSkinId(raw?: string): ThemeSkinId {
  if (raw && VALID_SKIN_IDS.includes(raw as ThemeSkinId)) {
    return raw as ThemeSkinId;
  }
  return "tradition-meets-tomorrow";
}

const rawSponsorUrl = process.env.NEXT_PUBLIC_SPONSOR_FORM_URL?.trim();
const resolvedSponsorUrl =
  rawSponsorUrl && !rawSponsorUrl.includes("REPLACE_") ? rawSponsorUrl : "/revealing-soon";

export const ENV = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") || "https://utopia-2027.vercel.app",
  sponsorFormUrl: resolvedSponsorUrl,
  themePreset: normalizeSkinId(process.env.NEXT_PUBLIC_THEME_PRESET),
  enableThemeSwitcher: process.env.NEXT_PUBLIC_ENABLE_THEME_SWITCHER === "true",
  enableAnalytics: process.env.NEXT_PUBLIC_ENABLE_ANALYTICS === "true",
} as const;
