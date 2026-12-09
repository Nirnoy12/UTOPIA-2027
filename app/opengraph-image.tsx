import { ImageResponse } from "next/og";
import { BRAND_ASSETS } from "@/data/brand";
import { ACTIVE_SKIN_ID, SITE_CONFIG } from "@/data/site";
import { getSkinById } from "@/lib/skins";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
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
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div
            style={{
              display: "flex",
              padding: "10px 22px",
              borderRadius: "999px",
              border: `2px solid ${ink}`,
              backgroundColor: highlight,
              color: ink,
              fontSize: 20,
              fontWeight: 700,
              letterSpacing: "0.1em",
            }}
          >
            {`${SITE_CONFIG.dateLabel.toUpperCase()} • TENTATIVE`}
          </div>
          <div style={{ display: "flex", color: ink, opacity: 0.72, fontSize: 22, fontWeight: 600 }}>
            Venue: TBA
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              display: "flex",
              gap: "24px",
              fontSize: 96,
              fontWeight: 800,
              letterSpacing: "-0.04em",
              lineHeight: 0.9,
            }}
          >
            <span>{BRAND_ASSETS.wordmarkPrimary}</span>
            <span style={{ color: accent }}>{BRAND_ASSETS.wordmarkYear}</span>
          </div>
          <div style={{ display: "flex", fontSize: 30, opacity: 0.8, maxWidth: "880px" }}>
            {skin.tagline || SITE_CONFIG.tagline}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: `2px solid ${ink}`,
            paddingTop: "26px",
            fontSize: 24,
            fontWeight: 700,
            color: ink,
          }}
        >
          <div style={{ display: "flex", gap: "36px" }}>
            <span>15,000+ Footfall</span>
            <span>45+ Colleges</span>
            <span>30+ Live Stages</span>
          </div>
          <span style={{ fontSize: 16, opacity: 0.65 }}>{skin.copy.themeName}</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
