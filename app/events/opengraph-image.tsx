import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function EventsOGImage() {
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
          backgroundColor: "#09090b",
          color: "#f4f4f5",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            alignSelf: "flex-start",
            padding: "10px 20px",
            borderRadius: "999px",
            border: "1px solid #3f3f4a",
            color: "#f59e0b",
            fontSize: 20,
            fontWeight: 600,
          }}
        >
          EVENTS &amp; LINEUP • UTOPIA 2027
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div style={{ fontSize: 74, fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.05 }}>
            Dance • Music • Fashion • Gaming
          </div>
          <div style={{ fontSize: 28, color: "#b4b4be" }}>
            30+ inter-college flagship stages &amp; INR 5L+ prize pool.
          </div>
        </div>

        <div style={{ fontSize: 24, color: "#a1a1aa" }}>
          20 January 2027 (Tentative) • Venue TBA
        </div>
      </div>
    ),
    { ...size }
  );
}
