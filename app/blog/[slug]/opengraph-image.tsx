import { ImageResponse } from "next/og";
import { posts } from "@/lib/data";
import { site } from "@/lib/site";

export const alt = "CoinMind guide";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OgImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  const title = post?.title ?? site.tagline;
  const category = post?.category ?? "Personal Finance";
  const tag = post ? `${category} · ${post.readMinutes} min read` : "";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#ffffff",
          borderTop: "10px solid #f4b21b",
          padding: 72,
          fontFamily: "sans-serif",
        }}
      >
        {/* Wise Owl Brand */}
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <svg width="56" height="56" viewBox="0 0 100 100" fill="none">
            <path d="M 19.8 37.3 L 34.7 26.8 L 50 37.3 L 65.3 26.8 L 80.2 37.3" stroke="#0e0e10" strokeWidth="6.6" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="34.7" cy="53.5" r="15.25" fill="#f4b21b" />
            <circle cx="34.7" cy="53.5" r="10.8" stroke="#fdf1d3" strokeWidth="1.35" />
            <circle cx="34.7" cy="53.5" r="5.4" fill="#0e0e10" />
            <circle cx="65.3" cy="53.5" r="15.25" fill="#f4b21b" />
            <circle cx="65.3" cy="53.5" r="10.8" stroke="#fdf1d3" strokeWidth="1.35" />
            <circle cx="65.3" cy="53.5" r="5.4" fill="#0e0e10" />
            <polygon points="43.8,68.1 56.2,68.1 50,77.2" fill="#0e0e10" />
          </svg>
          <div style={{ display: "flex", fontSize: 32, fontWeight: 700 }}>
            <span style={{ color: "#0e0e10" }}>coin</span>
            <span style={{ color: "#f4b21b" }}>mind</span>
          </div>
        </div>

        {/* Title */}
        <div style={{ display: "flex", flexDirection: "column", gap: 14, maxWidth: 960 }}>
          <div
            style={{
              fontSize: 58,
              fontWeight: 700,
              color: "#0e0e10",
              lineHeight: 1.12,
              letterSpacing: -0.5,
            }}
          >
            {title}
          </div>
          {tag && (
            <div style={{ fontSize: 26, color: "#5b5b64", fontWeight: 500 }}>
              {tag}
            </div>
          )}
        </div>

        {/* Footer */}
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ height: 8, width: 64, background: "#0e0e10", borderRadius: 999 }} />
          <div style={{ height: 8, width: 32, background: "#f4b21b", borderRadius: 999 }} />
          <div style={{ fontSize: 22, color: "#5b5b64", marginLeft: 8 }}>coinmind.in</div>
        </div>
      </div>
    ),
    { ...size }
  );
}
