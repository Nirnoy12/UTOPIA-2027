// BRAND ASSET REGISTRY — Single source of truth for the <Logo />, Favicon, and OG Cards.
// Replace only this file and /public/brand/* once the logo competition winner is chosen.

export interface BrandAssetsConfig {
  /** Flip to true only after dropping final SVGs into /public/brand/ */
  isFinalLogo: boolean;
  wordmarkPrimary: string;
  wordmarkYear: string;
  monogramText: string;
  placeholderAriaLabel: string;
  placeholderNotice: string;
  assets: {
    logoColorSvg: string;
    logoMonoInkSvg: string;
    logoMonoLightSvg: string;
    markColorSvg: string;
    markMonoSvg: string;
    favicon512Png: string;
    ogBadgeSvg: string;
  };
  clearSpaceRatio: number; // minimum 0.5x emblem height padding
  minWidthPx: {
    lockup: number;
    monogram: number;
  };
}

export const BRAND_ASSETS: BrandAssetsConfig = {
  isFinalLogo: false,
  wordmarkPrimary: "UTOPIA",
  wordmarkYear: "2027",
  monogramText: "U'27",
  placeholderAriaLabel: "UTOPIA 2027 (placeholder wordmark pending final logo)",
  placeholderNotice: "Wordmark Placeholder • Official Logo Pending",
  assets: {
    logoColorSvg: "/brand/logo-color.svg",
    logoMonoInkSvg: "/brand/logo-mono-ink.svg",
    logoMonoLightSvg: "/brand/logo-mono-light.svg",
    markColorSvg: "/brand/mark-color.svg",
    markMonoSvg: "/brand/mark-mono.svg",
    favicon512Png: "/brand/icon-512.png",
    ogBadgeSvg: "/brand/mark-color.svg",
  },
  clearSpaceRatio: 0.5,
  minWidthPx: {
    lockup: 112,
    monogram: 24,
  },
};
