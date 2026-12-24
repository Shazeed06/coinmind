import type { Metadata } from "next";
import { calculators, posts } from "@/lib/data";
import { GLOSSARY } from "@/lib/glossary";
import { aiToolDetails } from "@/lib/aiToolDetails";
import SearchClient, { type Result } from "./SearchClient";

export const metadata: Metadata = {
  title: "Search",
  description: "Search CoinMind's calculators, tools, guides, glossary terms and AI tool reviews.",
  alternates: { canonical: "/search" },
  robots: { index: false, follow: true },
};

// Built on the server so only titles and one-line descriptions reach the browser.
// `href` is only set for the handful of tools that live outside /tools/<slug>.
const toolNames: { slug: string; title: string; desc: string; href?: string }[] = [
  { slug: "compress-image", title: "Compress Image", desc: "Shrink JPG, PNG and WebP file sizes" },
  { slug: "image-converter", title: "Image Converter", desc: "Convert between JPG, PNG, WebP formats" },
  { slug: "image-to-pdf", title: "Image to PDF", desc: "Convert images to PDF documents" },
  { slug: "merge-pdf", title: "Merge PDF", desc: "Combine multiple PDFs into one file" },
  { slug: "split-pdf", title: "Split PDF", desc: "Extract pages from a PDF" },
  { slug: "resume-builder", title: "Resume Builder", desc: "Create ATS-friendly resume", href: "/resume-builder" },
  { slug: "password-generator", title: "Password Generator", desc: "Create secure passwords" },
  { slug: "qr-code-generator", title: "QR Code Generator", desc: "Custom QR codes with logo" },
  { slug: "invoice-generator", title: "Invoice Generator", desc: "Professional invoices as PDF" },
  { slug: "budget-planner", title: "Budget Planner", desc: "Track monthly income and expenses" },
  { slug: "ai-summarizer", title: "AI Text Summarizer", desc: "Summarize articles with AI" },
  { slug: "ai-paraphraser", title: "AI Paraphrasing Tool", desc: "Rewrite text with different tones" },
  { slug: "ai-grammar-checker", title: "AI Grammar Checker", desc: "Fix grammar and spelling" },
  { slug: "ai-email-writer", title: "AI Email Writer", desc: "Generate professional emails" },
  { slug: "word-counter", title: "Word Counter", desc: "Count words and characters" },
  { slug: "unit-converter", title: "Unit Converter", desc: "Convert length, weight, temperature" },
  { slug: "color-picker", title: "Color Picker", desc: "HEX, RGB and HSL color values" },
];

const allResults: Result[] = [
  ...calculators.filter((c) => c.live).map((c) => ({
    title: c.title, href: `/calculators/${c.slug}`, desc: c.blurb, type: "Calculator" as const,
  })),
  ...posts.map((p) => ({
    title: p.title, href: `/blog/${p.slug}`, desc: p.excerpt, type: "Guide" as const,
  })),
  ...toolNames.map((t) => ({
    title: t.title, href: t.href ?? `/tools/${t.slug}`, desc: t.desc, type: "Tool" as const,
  })),
  ...GLOSSARY.map((g) => ({
    title: g.term, href: `/glossary/${g.slug}`, desc: g.short, type: "Glossary" as const,
  })),
  ...aiToolDetails.map((d) => ({
    title: d.name, href: `/ai-tools/${d.slug}`,     desc: d.overview.slice(0, 120), type: "AI Tool" as const,
  })),
];

export default function SearchPage() {
  return <SearchClient allResults={allResults} />;
}
