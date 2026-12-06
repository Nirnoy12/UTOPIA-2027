import { ImageResponse } from "next/og";
import { SITE_CONFIG } from "@/data/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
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
          backgroundColor: "#F6EFE2",
          color: "#1D1916",
          border: "8px solid #1D1916",
          fontFamily: "serif",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div
            style={{
              display: "flex",
              padding: "10px 22px",
              borderRadius: "999px",
              border: "2px solid #1D1916",
              backgroundColor: "#F59E0B",
              color: "#1D1916",
              fontSize: 20,
              fontWeight: 700,
              letterSpacing: "0.1em",
            }}
          >
            {`${SITE_CONFIG.dateLabel.toUpperCase()} • TENTATIVE`}
          </div>
          <div style={{ display: "flex", color: "#5C5249", fontSize: 22, fontWeight: 600 }}>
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
            <span>UTOPIA</span>
            <span style={{ color: "#C23522" }}>2027</span>
          </div>
          <div style={{ display: "flex", fontSize: 30, color: "#4A413A", maxWidth: "880px" }}>
            {SITE_CONFIG.tagline}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "42px",
            borderTop: "2px solid #1D1916",
            paddingTop: "26px",
            fontSize: 24,
            fontWeight: 700,
            color: "#1D1916",
          }}
        >
          <span>15,000+ Footfall</span>
          <span>45+ Colleges</span>
          <span>30+ Live Stages</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
