import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { publisherRef } from "@/lib/ld";
import { LegalPage } from "@/components/LegalPage";
import { BookOpen } from "lucide-react";

export const metadata: Metadata = {
  title: { absolute: `Editorial Policy · ${site.name}` },
  description: "Who writes CoinMind, how AI tools are used, how the site makes money, and what advertisers cannot change. Includes how to report an error on any page.",
  alternates: { canonical: `${site.url}/editorial-policy` },
  openGraph: {
    type: "website",
    url: `${site.url}/editorial-policy`,
    siteName: site.name,
    locale: "en_IN",
    title: `Editorial Policy · ${site.name}`,
    description: "Who writes CoinMind, how AI tools are used, how the site makes money, and what advertisers cannot change. Includes how to report an error on any page.",
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630 }],
  },
};

export default function EditorialPolicyPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "Editorial Policy",
    url: `${site.url}/editorial-policy`,
    publisher: publisherRef(),
    dateModified: "2026-12-24",
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <LegalPage
        pill="Editorial Policy"
        title="Editorial policy"
        subtitle={`${site.name} is written and run by ${site.author.fullName}. AI tools help with research, drafting and code. Google ads pay for the site, and no company pays to be covered, ranked or reviewed.`}
        lastUpdated="24 December 2026"
        icon={<BookOpen className="h-6 w-6 text-[#f4b21b]" />}
      >
        <div className="space-y-10">
          <section>
            <h2 className="h3 text-text">Who writes the site</h2>
            <p className="body text-text-muted mt-3">
              <Link href={`/authors/${site.author.slug}`} className="text-brand underline underline-offset-2">{site.author.fullName}</Link>{" "}
              founded {site.name} and is responsible for every page on it. There is no separate editorial team. The site is for general information and does not give personal advice.
            </p>
          </section>

          <section>
            <h2 className="h3 text-text">How AI tools are used</h2>
            <p className="body text-text-muted mt-3">
              We use AI tools to help research, draft and edit pages, and to write code. AI tools make mistakes with numbers, so rates and rules should come from an official source and not from the tool. When a mistake gets through, we fix it and log it.
            </p>
          </section>

          <section>
            <h2 className="h3 text-text">Money and independence</h2>
            <p className="body text-text-muted mt-3">
              {site.name} shows Google AdSense ads. Google chooses the ads, and we do not see or approve each one. We do not accept payment for reviews, rankings or placement. There are no affiliate offers on the calculators today. The{" "}
              <Link href="/affiliate-disclosure" className="text-brand underline underline-offset-2">
                affiliate disclosure
              </Link>{" "}
              explains what would change if we add them.
            </p>
          </section>

          <section>
            <h2 className="h3 text-text">What we avoid</h2>
            <ul className="mt-3 space-y-2 text-text-muted body list-disc pl-5">
              <li>Telling you which fund, stock, loan or policy to buy.</li>
              <li>Presenting a projected return as if it were promised.</li>
              <li>Claiming SEBI registration or any official approval. We have none.</li>
              <li>Claiming to have tested a product when the page is based on published information.</li>
            </ul>
          </section>

          <section>
            <h2 className="h3 text-text">Checking and correcting</h2>
            <p className="body text-text-muted mt-3">
              The{" "}
              <Link href="/financial-review-process" className="text-brand underline underline-offset-2">
                figure-checking process
              </Link>{" "}
              covers rates, slabs and formulas. Errors that changed a number or a rule are listed on the{" "}
              <Link href="/corrections" className="text-brand underline underline-offset-2">corrections page</Link>. To report one, email{" "}
              <a href={`mailto:${site.email}`} className="text-brand underline underline-offset-2">{site.email}</a>.
            </p>
          </section>
        </div>
      </LegalPage>
    </>
  );
}
