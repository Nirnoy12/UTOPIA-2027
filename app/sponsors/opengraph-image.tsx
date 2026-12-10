import { ImageResponse } from "next/og";
import { BRAND_ASSETS } from "@/data/brand";
import { ACTIVE_SKIN_ID } from "@/data/site";
import { getSkinById } from "@/lib/skins";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function SponsorsOGImage() {
  const skin = getSkinById(ACTIVE_SKIN_ID);
  const bg = skin.palette.canvas.themeColorHex;
  const ink = `hsl(${skin.palette.ink.h}, ${skin.palette.ink.s}%, ${skin.palette.ink.l}%)`;
  const accent = `hsl(${skin.palette.accent.h}, ${skin.palette.accent.s}%, ${skin.palette.accent.l}%)`;
  const highlight = `hsl(${skin.palette.highlight.h}, ${skin.palette.highlight.s}%, ${skin.palette.highlight.l}%)`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px",
          backgroundColor: bg,
          color: ink,
          border: `8px solid ${ink}`,
          fontFamily: "serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignSelf: "flex-start",
            padding: "10px 22px",
            borderRadius: "999px",
            backgroundColor: highlight,
            border: `2px solid ${ink}`,
            color: ink,
            fontSize: 20,
            fontWeight: 700,
          }}
        >
          {`PATRONAGE & SPONSORS • ${BRAND_ASSETS.wordmarkPrimary} ${BRAND_ASSETS.wordmarkYear}`}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "16px", fontSize: 68, fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.05 }}>
            <span>Partner with</span>
            <span style={{ color: accent }}>15,000+</span>
            <span>Campus Creators</span>
          </div>
          <div style={{ fontSize: 28, opacity: 0.78, maxWidth: "900px" }}>
            Title, Platinum, Gold, Silver &amp; Associate packages open for 29–30 January 2027 (Tentative).
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, color: accent, fontWeight: 700 }}>
          <span>Become a Sponsor • utopia-2027</span>
          <span style={{ color: ink, opacity: 0.7 }}>{skin.copy.themeName}</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
