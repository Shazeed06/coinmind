import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${site.name}: Free finance calculators, tools & AI`,
    short_name: site.name,
    description: site.description,
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#0e0e10",
    categories: ["finance", "productivity", "utilities"],
    icons: [
      { src: "/brand/wise-owl-48.png", sizes: "48x48", type: "image/png" },
      { src: "/brand/wise-owl-96.png", sizes: "96x96", type: "image/png" },
      { src: "/brand/wise-owl-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/brand/wise-owl-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/brand/wise-owl-192.png", sizes: "192x192", type: "image/png", purpose: "maskable" },
      { src: "/brand/wise-owl-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
      { src: "/brand/wise-owl-icon.svg", sizes: "any", type: "image/svg+xml" },
    ],
  };
}
