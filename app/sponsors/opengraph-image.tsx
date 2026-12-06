import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function SponsorsOGImage() {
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
            backgroundColor: "rgba(245, 158, 11, 0.16)",
            border: "1px solid #f59e0b",
            color: "#f59e0b",
            fontSize: 20,
            fontWeight: 600,
          }}
        >
          SPONSORSHIP DECK • UTOPIA 2027
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "16px", fontSize: 70, fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.06 }}>
            <span>Partner with</span>
            <span style={{ color: "#f59e0b" }}>15,000+</span>
            <span>Youth Creators</span>
          </div>
          <div style={{ fontSize: 28, color: "#b4b4be", maxWidth: "900px" }}>
            Title, Platinum, Gold, Silver &amp; Associate packages open for 20 January 2027 (Tentative).
          </div>
        </div>

        <div style={{ fontSize: 24, color: "#f59e0b", fontWeight: 700 }}>
          utopia-2027 • Become a Sponsor
        </div>
      </div>
    ),
    { ...size }
  );
}
