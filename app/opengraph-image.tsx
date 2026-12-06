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
          backgroundColor: "#09090b",
          color: "#f4f4f5",
          border: "1px solid #27272f",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div
            style={{
              display: "flex",
              padding: "10px 20px",
              borderRadius: "999px",
              border: "1px solid #f59e0b",
              color: "#f59e0b",
              fontSize: 20,
              fontWeight: 600,
              letterSpacing: "0.14em",
            }}
          >
            {`${SITE_CONFIG.dateLabel.toUpperCase()} • TENTATIVE`}
          </div>
          <div style={{ display: "flex", color: "#a1a1aa", fontSize: 22 }}>Venue: TBA</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div style={{ display: "flex", gap: "22px", fontSize: 88, fontWeight: 800, letterSpacing: "-0.04em", lineHeight: 1 }}>
            <span>UTOPIA</span>
            <span style={{ color: "#f59e0b" }}>2027</span>
          </div>
          <div style={{ display: "flex", fontSize: 30, color: "#b4b4be", maxWidth: "880px" }}>
            {`${SITE_CONFIG.tagline} Open for Title, Platinum & Activation Brand Partners.`}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "48px",
            borderTop: "1px solid #27272f",
            paddingTop: "28px",
            fontSize: 24,
            color: "#e4e4e7",
          }}
        >
          <span>15,000+ Expected Footfall</span>
          <span>45+ Colleges</span>
          <span>30+ Events</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
