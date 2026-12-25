import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { publisherRef } from "@/lib/ld";
import { LegalPage } from "@/components/LegalPage";
import { AlertCircle } from "lucide-react";

export const metadata: Metadata = {
  title: { absolute: `Disclaimer · ${site.name}` },
  description: "CoinMind is not a SEBI-registered adviser. Calculator results are estimates, not financial, tax or investment advice. Confirm figures before you act.",
  alternates: { canonical: `${site.url}/disclaimer` },
  openGraph: {
    type: "website",
    url: `${site.url}/disclaimer`,
    siteName: site.name,
    locale: "en_IN",
    title: `Disclaimer · ${site.name}`,
    description: "CoinMind is not a SEBI-registered adviser. Calculator results are estimates, not financial, tax or investment advice. Confirm figures before you act.",
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630 }],
  },
};

export default function DisclaimerPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Disclaimer",
    url: `${site.url}/disclaimer`,
    publisher: publisherRef(),
    dateModified: "2026-12-24",
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <LegalPage
        pill="Disclaimer"
        title="Disclaimer"
        subtitle={`${site.name} is not a SEBI-registered investment adviser. Calculators are educational estimates and not financial, tax or investment advice.`}
        lastUpdated="24 December 2026"
        icon={<AlertCircle className="h-6 w-6 text-amber-400" />}
      >
        <div className="mb-6 p-4 rounded-xl bg-amber-50 border border-amber-200">
          <p className="font-semibold text-amber-900">
            {site.name} is not a SEBI-registered investment adviser, broker, bank or regulated financial services provider.
          </p>
          <p className="mt-1 text-sm text-amber-800">
            Nothing on this website constitutes financial, investment, tax, legal or professional advice.
          </p>
        </div>

        <div className="space-y-10">
          <section>
            <h2 className="h3 text-text">Educational purpose</h2>
            <p className="body text-text-muted mt-3">
              All calculators, guides, articles and tools on {site.name} are provided for <strong>educational and informational purposes only</strong>. They are designed to help you understand financial concepts, not to replace professional advice.
            </p>
          </section>

          <section>
            <h2 className="h3 text-text">Calculator outputs are estimates</h2>
            <p className="body text-text-muted mt-3">
              Calculator results are mathematical estimates based on the formula, assumptions and inputs shown. They are not forecasts, guarantees or predictions of actual financial outcomes. Your actual result will differ because returns, interest rates, rules, fees and taxes change.
            </p>
            <ul className="mt-3 space-y-2 text-text-muted body">
              <li className="flex items-start gap-2"><span className="text-brand shrink-0">▸</span> SIP projections assume constant returns. Actual mutual fund returns vary and are not guaranteed.</li>
              <li className="flex items-start gap-2"><span className="text-brand shrink-0">▸</span> Tax calculations are illustrative. Your actual tax depends on your full income, all deductions, and may require professional computation.</li>
              <li className="flex items-start gap-2"><span className="text-brand shrink-0">▸</span> Interest rate-based calculators use publicly available rates that may change.</li>
              <li className="flex items-start gap-2"><span className="text-brand shrink-0">▸</span> Retirement and inflation projections depend on long-term assumptions that will not hold exactly.</li>
              <li className="flex items-start gap-2"><span className="text-brand shrink-0">▸</span> Gold, silver and currency figures are reference estimates. Fuel prices are the price on the date shown. Your jeweller, bank or pump sets the price you pay.</li>
            </ul>
          </section>

          <section>
            <h2 className="h3 text-text">No investment advice</h2>
            <p className="body text-text-muted mt-3">
              Nothing on {site.name} should be interpreted as a recommendation to buy, sell or hold any specific financial product, security, mutual fund, insurance policy or investment. We do not recommend specific funds, stocks or financial products.
            </p>
          </section>

          <section>
            <h2 className="h3 text-text">Past returns do not predict future returns</h2>
            <p className="body text-text-muted mt-3">
              A past return or rate shown on the site is a record of what happened. It does not tell you what an investment will earn next.
            </p>
          </section>

          <section>
            <h2 className="h3 text-text">Consult a professional</h2>
            <p className="body text-text-muted mt-3">
              Before a large decision about tax, investing, insurance, retirement or a loan, consult a qualified professional: a SEBI-registered investment adviser, a Chartered Accountant, or another licensed financial professional.
            </p>
          </section>

          <section>
            <h2 className="h3 text-text">No liability</h2>
            <p className="body text-text-muted mt-3">
              {site.name} and its operators are not liable for any financial loss, missed opportunity or other consequences arising from reliance on the information or tools on this site. Use the site at your own risk.
            </p>
          </section>

          <section>
            <h2 className="h3 text-text">Accuracy</h2>
            <p className="body text-text-muted mt-3">
              Rates and rules change, and we make mistakes. The ones we have found are on the <Link href="/corrections" className="text-brand underline underline-offset-2">corrections page</Link>. Check the current rate or rule with the official body before you act. See our <Link href="/sources" className="text-brand underline underline-offset-2">official sources</Link> page.
            </p>
          </section>
        </div>
      </LegalPage>
    </>
  );
}
