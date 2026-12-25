import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { publisherRef } from "@/lib/ld";

export const metadata: Metadata = {
  title: { absolute: `Official Sources for Tax, Savings and Loan Rates · ${site.name}` },
  description: "The government and regulator websites CoinMind uses for income tax, PPF, EPF, NPS, GST, RBI and fuel price figures, with a link to check each one yourself.",
  alternates: { canonical: `${site.url}/sources` },
  openGraph: {
    locale: "en_IN",
    title: "Official Sources",
    description: "The government and regulator websites CoinMind uses for income tax, PPF, EPF, NPS, GST, RBI and fuel price figures, with a link to check each one yourself.",
    url: `${site.url}/sources`,
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Official Sources",
    description: "The government and regulator websites CoinMind uses for income tax, PPF, EPF, NPS, GST, RBI and fuel price figures, with a link to check each one yourself.",
    images: ["/opengraph-image.png"],
  },
};

const SOURCES = [
  {
    category: "Income tax",
    items: [
      {
        name: "Income Tax Department, Government of India",
        url: "https://www.incometaxindia.gov.in",
        purpose: "Tax slabs, rebates, deductions, exemptions, TDS rates, capital gains rules",
        used: ["Income Tax Calculator", "HRA Calculator", "TDS Calculator", "Capital Gains Calculator"],
      },
      {
        name: "Finance Act (Union Budget)",
        url: "https://www.indiabudget.gov.in",
        purpose: "Annual changes to tax rates, slabs and deductions",
        used: ["Income Tax Calculator"],
      },
    ],
  },
  {
    category: "Investments and mutual funds",
    items: [
      {
        name: "Association of Mutual Funds in India (AMFI)",
        url: "https://www.amfiindia.com",
        purpose: "Mutual fund data, NAVs and fund category definitions",
        used: ["SIP Calculator", "Goal SIP Calculator", "Step-Up SIP Calculator"],
      },
      {
        name: "SEBI",
        url: "https://www.sebi.gov.in",
        purpose: "Mutual fund regulations, capital market rules, investor protection guidelines",
        used: ["SIP Calculator", "Capital Gains Calculator"],
      },
    ],
  },
  {
    category: "Banking and deposits",
    items: [
      {
        name: "Reserve Bank of India (RBI)",
        url: "https://www.rbi.org.in",
        purpose: "Repo rate, bank lending and deposit rules",
        used: ["FD Calculator", "EMI Calculator", "Home Loan Eligibility Calculator", "RD Calculator"],
      },
    ],
  },
  {
    category: "Savings schemes",
    items: [
      {
        name: "National Savings Institute / India Post",
        url: "https://www.nsiindia.gov.in",
        purpose: "PPF interest rate, NSC, POMIS, Sukanya Samriddhi Yojana rules",
        used: ["PPF Calculator", "NSC Calculator", "Post Office MIS Calculator", "Sukanya Samriddhi Calculator"],
      },
    ],
  },
  {
    category: "Provident fund and pension",
    items: [
      {
        name: "Employees' Provident Fund Organisation (EPFO)",
        url: "https://www.epfindia.gov.in",
        purpose: "EPF interest rate, contribution rules, EPS, withdrawal conditions",
        used: ["EPF Calculator"],
      },
      {
        name: "Pension Fund Regulatory and Development Authority (PFRDA) / NPS Trust",
        url: "https://www.npstrust.org.in",
        purpose: "NPS contribution rules, annuity provisions, tier-1 and tier-2 accounts",
        used: ["NPS Calculator"],
      },
    ],
  },
  {
    category: "GST",
    items: [
      {
        name: "Central Board of Indirect Taxes and Customs (CBIC)",
        url: "https://www.cbic.gov.in",
        purpose: "GST rates and rules",
        used: ["GST Calculator"],
      },
    ],
  },
  {
    category: "Gratuity",
    items: [
      {
        name: "Ministry of Labour and Employment",
        url: "https://labour.gov.in",
        purpose: "Gratuity eligibility, formula and ceiling",
        used: ["Gratuity Calculator"],
      },
    ],
  },
  {
    category: "Fuel prices",
    items: [
      {
        name: "Petroleum Planning & Analysis Cell (PPAC)",
        url: "https://ppac.gov.in",
        purpose: "Petrol and diesel prices in Delhi, Mumbai, Chennai and Kolkata, excise duty and state VAT",
        used: ["Petrol price pages", "Diesel price pages"],
      },
    ],
  },
  {
    category: "Inflation",
    items: [
      {
        name: "Ministry of Statistics and Programme Implementation (MoSPI)",
        url: "https://mospi.gov.in",
        purpose: "CPI inflation data, WPI data",
        used: ["Inflation Calculator"],
      },
    ],
  },
];

export default function SourcesPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "Official Sources",
    description: "The official sources CoinMind uses for tax, savings, loan and price figures.",
    url: `${site.url}/sources`,
    publisher: publisherRef(),
    dateModified: "2026-12-24",
  };

  return (
    <div className="container-main py-24">
      <div className="max-w-[720px] mx-auto">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        <h1 className="h1 text-text">Official sources</h1>
        <p className="body text-text-muted mt-4">
          Tax slabs on {site.name} come from the Income Tax Department, PPF and small savings rates from the Finance Ministry, EPF rules from EPFO and lending rules from the RBI. Use the links below to check a figure yourself before you act on it.
        </p>
        <p className="body text-text-muted mt-3">
          Some market prices have no official source for every city. Those pages name the source they use: published fuel price lists for most petrol and diesel cities, and an open exchange-rate feed for currency.
        </p>

        <div className="mt-12 space-y-10">
          {SOURCES.map((group) => (
            <section key={group.category}>
              <h2 className="h3 text-text">{group.category}</h2>
              <div className="mt-4 space-y-4">
                {group.items.map((src) => (
                  <div key={src.name} className="card p-5">
                    <a
                      href={src.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-brand hover:underline"
                    >
                      {src.name} ↗
                    </a>
                    <p className="text-sm text-text-muted mt-2">{src.purpose}</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {src.used.map((u) => (
                        <span key={u} className="text-xs bg-bg-alt border border-border rounded-full px-2.5 py-1 text-text-muted">
                          {u}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>

        <div className="mt-12 p-6 rounded-card bg-bg-alt border border-border text-sm text-text-muted">
          <p>
            <strong className="text-text">Missing a source?</strong> If a figure does not match its official source, email{" "}
            <a href={`mailto:${site.email}`} className="text-brand underline underline-offset-2">{site.email}</a>.
          </p>
          <p className="mt-2">
            Related:{" "}
            <Link href="/methodology" className="text-brand underline underline-offset-2">How the calculators work</Link>
            {" · "}
            <Link href="/financial-review-process" className="text-brand underline underline-offset-2">How we check figures</Link>
            {" · "}
            <Link href="/corrections" className="text-brand underline underline-offset-2">Corrections log</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
