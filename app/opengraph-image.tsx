import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = `${site.name} | Wise with money — Free Finance Calculators`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0e0e10",
          padding: 72,
          fontFamily: "sans-serif",
          borderTop: "10px solid #f4b21b",
        }}
      >
        {/* Wise Owl Brand Lockup */}
        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
          <svg width="84" height="84" viewBox="0 0 100 100" fill="none">
            <path d="M 19.8 37.3 L 34.7 26.8 L 50 37.3 L 65.3 26.8 L 80.2 37.3" stroke="#fdf1d3" strokeWidth="6.6" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="34.7" cy="53.5" r="15.25" fill="#f4b21b" />
            <circle cx="34.7" cy="53.5" r="10.8" stroke="#fdf1d3" strokeWidth="1.35" />
            <circle cx="34.7" cy="53.5" r="5.4" fill="#0e0e10" />
            <circle cx="65.3" cy="53.5" r="15.25" fill="#f4b21b" />
            <circle cx="65.3" cy="53.5" r="10.8" stroke="#fdf1d3" strokeWidth="1.35" />
            <circle cx="65.3" cy="53.5" r="5.4" fill="#0e0e10" />
            <polygon points="43.8,68.1 56.2,68.1 50,77.2" fill="#f4b21b" />
          </svg>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", fontSize: 44, fontWeight: 700, lineHeight: 1 }}>
              <span style={{ color: "#ffffff" }}>coin</span>
              <span style={{ color: "#f4b21b" }}>mind</span>
            </div>
            <div style={{ fontSize: 13, letterSpacing: 4, color: "#fdf1d3", marginTop: 8 }}>
              FREE FINANCE CALCULATORS
            </div>
          </div>
        </div>

        {/* Headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              fontSize: 66,
              fontWeight: 700,
              color: "#ffffff",
              lineHeight: 1.08,
              letterSpacing: -1,
            }}
          >
            Wise with money.
          </div>
          <div style={{ fontSize: 30, color: "#d6d3cc", lineHeight: 1.35 }}>
            57+ free India calculators · Live IPO tracker · AI financial guides
          </div>
        </div>

        {/* Footer bar */}
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ height: 8, width: 72, background: "#f4b21b", borderRadius: 999 }} />
          <div style={{ fontSize: 26, color: "#fdf1d3", marginLeft: 8 }}>coinmind.in</div>
        </div>
      </div>
    ),
    { ...size }
  );
}
