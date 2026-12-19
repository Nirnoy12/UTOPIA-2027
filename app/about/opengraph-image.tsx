import { ImageResponse } from "next/og";
import { FESTIVAL_COLORS, SITE_CONFIG } from "@/data/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function AboutOGImage() {
  const bg = FESTIVAL_COLORS.parchment;
  const ink = FESTIVAL_COLORS.cocoa;
  const accent = FESTIVAL_COLORS.emberInk;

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
          border: `8px solid ${FESTIVAL_COLORS.ember}`,
          fontFamily: "serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 20,
            fontWeight: 700,
            letterSpacing: "0.12em",
          }}
        >
          <span
            style={{
              display: "flex",
              padding: "10px 22px",
              borderRadius: "999px",
              backgroundColor: accent,
              color: bg,
            }}
          >
            ABOUT UTOPIA 2K27
          </span>
          <span style={{ opacity: 0.65 }}>MCKVIE · LILUAH · HOWRAH</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "18px",
              fontSize: 82,
              fontWeight: 800,
              letterSpacing: "-0.04em",
              lineHeight: 0.98,
            }}
          >
            <span>Echoes of</span>
            <span style={{ color: accent }}>Euphoria.</span>
          </div>
          <div style={{ display: "flex", fontSize: 28, opacity: 0.78, maxWidth: "900px" }}>
            The annual cultural program of MCKV Institute of Engineering.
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
          }}
        >
          <span>{SITE_CONFIG.dateLabel}</span>
          <span style={{ color: accent }}>{SITE_CONFIG.name} · THEME 2027</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
