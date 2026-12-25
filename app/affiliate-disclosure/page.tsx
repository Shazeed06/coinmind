import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { publisherRef } from "@/lib/ld";
import { LegalPage } from "@/components/LegalPage";
import { ExternalLink } from "lucide-react";

export const metadata: Metadata = {
  title: { absolute: `Affiliate Disclosure · ${site.name}` },
  description: "CoinMind is paid for by Google AdSense ads. The calculators carry no affiliate offers today. Here is how a paid link would be labelled if we add one.",
  alternates: { canonical: `${site.url}/affiliate-disclosure` },
  openGraph: {
    type: "website",
    url: `${site.url}/affiliate-disclosure`,
    siteName: site.name,
    locale: "en_IN",
    title: `Affiliate Disclosure · ${site.name}`,
    description: "CoinMind is paid for by Google AdSense ads. The calculators carry no affiliate offers today. Here is how a paid link would be labelled if we add one.",
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630 }],
  },
};

export default function AffiliateDisclosurePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Affiliate Disclosure",
    url: `${site.url}/affiliate-disclosure`,
    publisher: publisherRef(),
    dateModified: "2026-12-24",
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <LegalPage
        pill="Affiliate Disclosure"
        title="Affiliate disclosure"
        subtitle={`${site.name} is free to use and paid for by Google AdSense ads. As of 24 December 2026, the calculators and tools carry no affiliate offers.`}
        lastUpdated="24 December 2026"
        icon={<ExternalLink className="h-6 w-6 text-[#6b9cff]" />}
      >
        <div className="space-y-10">
          <section>
            <h2 className="h3 text-text">How the site makes money</h2>
            <p className="body text-text-muted mt-3">
              {site.name} shows ads through Google AdSense. Google decides which ads appear and pays us when they are seen or clicked. An ad on a page is not our recommendation. You can change how Google personalises ads at{" "}
              <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer" className="text-brand underline underline-offset-2">adssettings.google.com</a>.
            </p>
          </section>

          <section>
            <h2 className="h3 text-text">Affiliate links today</h2>
            <p className="body text-text-muted mt-3">
              An affiliate link pays the site a commission if you sign up or buy after clicking it. The site has space for such offers from brokers, lenders, card issuers and insurers, but none is switched on. No calculator or tool page earns a commission.
            </p>
          </section>

          <section>
            <h2 className="h3 text-text">If we add affiliate links</h2>
            <ul className="mt-3 space-y-2 text-text-muted body list-disc pl-5">
              <li>Each one will have a note beside it saying that we may earn a commission.</li>
              <li>It will not change a calculator result or the order of any list.</li>
              <li>The company will not see or approve the page before it is published.</li>
              <li>This page will be updated to say which kinds of company pay us.</li>
            </ul>
          </section>

          <section>
            <h2 className="h3 text-text">Questions</h2>
            <p className="body text-text-muted mt-3">
              If you think a page is influenced by a company, email{" "}
              <a href={`mailto:${site.email}`} className="text-brand underline underline-offset-2">{site.email}</a>. {site.name} is not a broker or a financial adviser: see the{" "}
              <Link href="/disclaimer" className="text-brand underline underline-offset-2">disclaimer</Link>.
            </p>
          </section>
        </div>
      </LegalPage>
    </>
  );
}
