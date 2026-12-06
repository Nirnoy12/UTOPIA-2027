export type ThemePresetId = "obsidian-amber" | "midnight-crimson" | "slate-emerald";

const VALID_PRESETS: ThemePresetId[] = [
  "obsidian-amber",
  "midnight-crimson",
  "slate-emerald",
];

function normalizePreset(raw?: string): ThemePresetId {
  if (raw && VALID_PRESETS.includes(raw as ThemePresetId)) {
    return raw as ThemePresetId;
  }
  return "obsidian-amber";
}

export const ENV = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") || "https://utopia-2027.vercel.app",
  sponsorFormUrl: process.env.NEXT_PUBLIC_SPONSOR_FORM_URL || "https://forms.gle/REPLACE_ME",
  themePreset: normalizePreset(process.env.NEXT_PUBLIC_THEME_PRESET),
  enableThemeSwitcher: process.env.NEXT_PUBLIC_ENABLE_THEME_SWITCHER === "true",
  enableAnalytics: process.env.NEXT_PUBLIC_ENABLE_ANALYTICS === "true",
} as const;
