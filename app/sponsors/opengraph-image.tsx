import { ImageResponse } from "next/og";
import { SPONSOR_STATS } from "@/data/sponsors";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function SponsorsOGImage() {
  const bg = "#181917";
  const ink = "#f5f2ea";
  const accent = "#e9ca83";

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
          border: `8px solid ${accent}`,
          fontFamily: "serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignSelf: "flex-start",
            padding: "10px 22px",
            borderRadius: "999px",
            backgroundColor: accent,
            color: bg,
            fontSize: 20,
            fontWeight: 700,
          }}
        >
          UTOPIA 2027 · SPONSORSHIP
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "16px", fontSize: 68, fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.05 }}>
            <span>Put your brand</span>
            <span style={{ color: accent }}>in the spotlight.</span>
          </div>
          <div style={{ fontSize: 28, opacity: 0.78, maxWidth: "900px" }}>
            Festival tiers and partnerships for individual events.
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, color: accent, fontWeight: 700 }}>
          {SPONSOR_STATS.map(({ id, value, suffix, label }) => (
            <span key={id}>{value.toLocaleString("en-IN")}{suffix} {label}</span>
          ))}
        </div>
      </div>
    ),
    { ...size }
  );
}
