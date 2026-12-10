import { ImageResponse } from "next/og";

export const alt = "UTOPIA 2027 festival poster";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
          height: "100%",
          padding: 64,
          background: "#0B0A10",
          color: "#F2EDE3",
        }}
      >
        <div style={{ display: "flex", fontSize: 26, letterSpacing: 6, color: "#FF5A2B" }}>
          29–30 JANUARY 2027 • TENTATIVE
        </div>
        <div style={{ display: "flex", fontSize: 150, fontWeight: 900, lineHeight: 0.9 }}>UTOPIA 2027</div>
        <div style={{ display: "flex", fontSize: 30, color: "#6FE0C2" }}>
          Annual College Cultural, Music and Dance Festival
        </div>
      </div>
    ),
    { ...size },
  );
}
