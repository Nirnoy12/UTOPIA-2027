import type { CSSProperties } from "react";
import { ThemeSkin, ThemeSkinId } from "@/lib/skins/contract";
import { beyondTheOrdinarySkin } from "@/lib/skins/beyondTheOrdinary";
import { echoesOfEuphoriaSkin } from "@/lib/skins/echoesOfEuphoria";
import { retroReimaginedSkin } from "@/lib/skins/retroReimagined";
import { symphonyOfDreamsSkin } from "@/lib/skins/symphonyOfDreams";
import { traditionMeetsTomorrowSkin } from "@/lib/skins/traditionMeetsTomorrow";

export const DEFAULT_SKIN_ID: ThemeSkinId = "tradition-meets-tomorrow";

export const THEME_SKINS: Record<ThemeSkinId, ThemeSkin> = {
  "tradition-meets-tomorrow": traditionMeetsTomorrowSkin,
  "beyond-the-ordinary": beyondTheOrdinarySkin,
  "echoes-of-euphoria": echoesOfEuphoriaSkin,
  "retro-reimagined": retroReimaginedSkin,
  "a-symphony-of-dreams": symphonyOfDreamsSkin,
};

export const THEME_SKIN_LIST: ThemeSkin[] = [
  traditionMeetsTomorrowSkin,
  beyondTheOrdinarySkin,
  echoesOfEuphoriaSkin,
  retroReimaginedSkin,
  symphonyOfDreamsSkin,
];

export function isValidSkinId(value?: string | null): value is ThemeSkinId {
  return Boolean(value && Object.prototype.hasOwnProperty.call(THEME_SKINS, value));
}

export function getSkinById(id?: string | null): ThemeSkin {
  if (id && isValidSkinId(id)) {
    return THEME_SKINS[id];
  }
  return THEME_SKINS[DEFAULT_SKIN_ID];
}

export function applySkinToDocument(skin: ThemeSkin): void {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  root.setAttribute("data-theme", skin.id);
  root.setAttribute("data-skin", skin.id);

  const { palette, fonts, motion } = skin;
  root.style.setProperty("--paper-h", String(palette.canvas.h));
  root.style.setProperty("--paper-s", `${palette.canvas.s}%`);
  root.style.setProperty(
    "--color-bg",
    `hsl(${palette.canvas.h}, ${palette.canvas.s}%, ${palette.canvas.l}%)`
  );
  root.style.setProperty("--color-surface", palette.canvas.surfaceHsl);
  root.style.setProperty("--color-surface-elevated", palette.canvas.elevatedHsl);
  root.style.setProperty("--color-border", palette.canvas.borderHsl);
  root.style.setProperty("--color-border-strong", palette.canvas.borderStrongHsl);

  root.style.setProperty("--ink-h", String(palette.ink.h));
  root.style.setProperty("--ink-s", `${palette.ink.s}%`);
  root.style.setProperty(
    "--color-text",
    `hsl(${palette.ink.h}, ${palette.ink.s}%, ${palette.ink.l}%)`
  );
  root.style.setProperty("--color-text-muted", palette.ink.mutedHsl);
  root.style.setProperty("--color-text-subtle", palette.ink.subtleHsl);
  root.style.setProperty("--color-ink-inverted", palette.ink.invertedHsl);

  root.style.setProperty("--accent-h", String(palette.accent.h));
  root.style.setProperty("--accent-s", `${palette.accent.s}%`);
  root.style.setProperty("--accent-l", `${palette.accent.l}%`);
  root.style.setProperty(
    "--color-accent",
    `hsl(${palette.accent.h}, ${palette.accent.s}%, ${palette.accent.l}%)`
  );
  root.style.setProperty("--color-accent-hover", palette.accent.hoverHsl);
  root.style.setProperty("--color-accent-ink", palette.accent.onAccentHsl);
  root.style.setProperty("--color-accent-soft", palette.accent.softHsla);

  root.style.setProperty("--highlight-h", String(palette.highlight.h));
  root.style.setProperty("--highlight-s", `${palette.highlight.s}%`);
  root.style.setProperty("--highlight-l", `${palette.highlight.l}%`);
  root.style.setProperty(
    "--color-highlight",
    `hsl(${palette.highlight.h}, ${palette.highlight.s}%, ${palette.highlight.l}%)`
  );
  root.style.setProperty("--color-highlight-ink", palette.highlight.onHighlightHsl);
  root.style.setProperty("--color-highlight-soft", palette.highlight.softHsla);

  root.style.setProperty("--grain-opacity", palette.grain.enabled ? String(palette.grain.opacity) : "0");
  root.style.setProperty("--font-display", fonts.displayVar);
  root.style.setProperty("--font-sans", fonts.bodyVar);
  root.style.setProperty("--display-leading", String(fonts.displayLeading));
  root.style.setProperty("--display-tracking", fonts.displayTracking);

  root.style.setProperty("--ease-enter", `cubic-bezier(${motion.easings.press.join(",")})`);
  root.style.setProperty("--ease-emphasized", `cubic-bezier(${motion.easings.whip.join(",")})`);
}

export function getSkinRootStyle(skin: ThemeSkin): CSSProperties {
  return {
    "--font-display": skin.fonts.displayVar,
    "--font-sans": skin.fonts.bodyVar,
    "--grain-opacity": skin.palette.grain.enabled ? String(skin.palette.grain.opacity) : "0",
  } as CSSProperties;
}
