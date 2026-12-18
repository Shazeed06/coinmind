import { ImageResponse } from "next/og";

export const contentType = "image/png";
export const size = { width: 1200, height: 630 };

export default function TwitterImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 1200,
          height: 630,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#0e0e10",
          fontFamily: "sans-serif",
          borderTop: "10px solid #f4b21b",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <svg width="76" height="76" viewBox="0 0 100 100" fill="none">
            <path d="M 19.8 37.3 L 34.7 26.8 L 50 37.3 L 65.3 26.8 L 80.2 37.3" stroke="#fdf1d3" strokeWidth="6.6" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="34.7" cy="53.5" r="15.25" fill="#f4b21b" />
            <circle cx="34.7" cy="53.5" r="10.8" stroke="#fdf1d3" strokeWidth="1.35" />
            <circle cx="34.7" cy="53.5" r="5.4" fill="#0e0e10" />
            <circle cx="65.3" cy="53.5" r="15.25" fill="#f4b21b" />
            <circle cx="65.3" cy="53.5" r="10.8" stroke="#fdf1d3" strokeWidth="1.35" />
            <circle cx="65.3" cy="53.5" r="5.4" fill="#0e0e10" />
            <polygon points="43.8,68.1 56.2,68.1 50,77.2" fill="#f4b21b" />
          </svg>
          <div style={{ display: "flex", fontSize: 40, fontWeight: 700 }}>
            <span style={{ color: "#ffffff" }}>coin</span>
            <span style={{ color: "#f4b21b" }}>mind</span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ fontSize: 64, fontWeight: 700, color: "#ffffff", lineHeight: 1.1 }}>
            Wise with money.
          </div>
          <div style={{ fontSize: 28, color: "#d6d3cc" }}>
            SIP · EMI · Income Tax · FD · PPF · NPS · Indian IPOs
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ height: 8, width: 72, background: "#f4b21b", borderRadius: 999 }} />
          <div style={{ fontSize: 24, color: "#fdf1d3" }}>coinmind.in</div>
        </div>
      </div>
    ),
    { ...size }
  );
}
