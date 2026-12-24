import type { Metadata } from "next";
import { GLOSSARY as GLOSSARY_META } from "@/lib/seo";

// This layout supplies the metadata for /glossary.
// Child routes (app/glossary/[slug]) export their own generateMetadata, which wins.
export const metadata: Metadata = GLOSSARY_META;

export default function GlossaryLayout({ children }: { children: React.ReactNode }) {
  return children;
}
