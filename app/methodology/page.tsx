import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { publisherRef } from "@/lib/ld";

export const metadata: Metadata = {
  title: { absolute: `How Our Calculators Work: Formulas and Sources · ${site.name}` },
  description: "The formula behind the SIP, EMI, income tax, FD, PPF, NPS, GST and EPF calculators, the official rule each one follows and what it leaves out.",
  alternates: { canonical: "/methodology" },
  openGraph: {
    locale: "en_IN",
    title: "How Our Calculators Work: Formulas and Sources",
    description: "The formula behind the SIP, EMI, income tax, FD, PPF, NPS, GST and EPF calculators, the official rule each one follows and what it leaves out.",
    url: `${site.url}/methodology`,
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: "How Our Calculators Work: Formulas and Sources",
    description: "The formula behind the SIP, EMI, income tax, FD, PPF, NPS, GST and EPF calculators, the official rule each one follows and what it leaves out.",
    images: ["/opengraph-image.png"],
  },
};

const METHODS = [
  {
    name: "SIP calculator",
    href: "/calculators/sip",
    formula: "FV = P × [((1 + r)^n - 1) / r] × (1 + r), where r is the yearly rate ÷ 12 and n is the number of months",
    source: "Standard formula for equal payments made at the start of each month",
    excludes: "Exit loads, tax and the ups and downs of real returns. Fund returns are already after the expense ratio.",
  },
  {
    name: "EMI calculator",
    href: "/calculators/emi",
    formula: "EMI = P × r × (1 + r)^n / ((1 + r)^n - 1), where r is the yearly rate ÷ 12",
    source: "Standard reducing-balance loan formula",
    excludes: "Processing fees, insurance, prepayment charges and later changes in a floating rate",
  },
  {
    name: "Income tax calculator",
    href: "/calculators/income-tax",
    formula: "Slab tax, minus the Section 87A rebate and marginal relief, plus surcharge above ₹50 lakh, plus 4% cess",
    source: "FY 2026-27 slabs. New regime: nil up to ₹4 lakh, then 5% to 30%. Standard deduction ₹75,000. Income Tax Department, incometaxindia.gov.in",
    excludes: "Capital gains and other income taxed at special rates, professional tax, and higher old-regime limits for senior citizens",
  },
  {
    name: "FD calculator",
    href: "/calculators/fd",
    formula: "A = P × (1 + r/n)^(n × t), with quarterly compounding unless you change it",
    source: "Standard compound interest formula. Many Indian banks compound fixed deposits quarterly.",
    excludes: "TDS, tax on the interest and the penalty for closing the deposit early",
  },
  {
    name: "PPF calculator",
    href: "/calculators/ppf",
    formula: "One deposit at the start of each year, with interest added once a year",
    source: "Public Provident Fund Scheme. The rate is 7.1% for October to December 2026.",
    excludes: "Loans, partial withdrawals, future rate changes and the smaller interest on deposits made later in the year",
  },
  {
    name: "NPS calculator",
    href: "/calculators/nps",
    formula: "Same monthly formula as the SIP calculator, then the balance is split between a lump sum and an annuity",
    source: "PFRDA exit rules and the NPS Trust",
    excludes: "Separate returns for equity and debt, Tier 2 accounts, and the annuity rate you will be offered at 60",
  },
  {
    name: "GST calculator",
    href: "/calculators/gst",
    formula: "Add GST: price × (1 + rate). Remove GST: price ÷ (1 + rate)",
    source: "Central Board of Indirect Taxes and Customs (CBIC). Main rates are 5%, 18% and 40%, with 3% on gold.",
    excludes: "Input tax credit, reverse charge and the composition scheme",
  },
  {
    name: "EPF calculator",
    href: "/calculators/epf",
    formula: "Employee 12% plus employer 12%, less the pension (EPS) share. Interest is worked out monthly and added once a year.",
    source: "EPFO, epfindia.gov.in. The wage ceiling is ₹25,000 a month from 17 September 2026.",
    excludes: "The pension you get from EPS, insurance benefits, withdrawals and future rate changes",
  },
];

export default function MethodologyPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "How the calculators work",
    description:
      "The formula behind the SIP, EMI, income tax, FD, PPF, NPS, GST and EPF calculators, the official rule each one follows and what it leaves out.",
    url: `${site.url}/methodology`,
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

        <h1 className="h1 text-text">How our calculators work</h1>
        <p className="body text-text-muted mt-4">
          {site.name} calculators use standard formulas and run in your browser. This page covers the eight most used: the formula, the rule or source behind it and what it leaves out. The tax and savings rules shown are for FY 2026-27, checked on 24 December 2026.
        </p>
        <p className="body text-text-muted mt-4">
          Results are estimates. If one does not match your bank statement or tax return, the items under &ldquo;Leaves out&rdquo; are the first place to look.
        </p>

        <div className="mt-12 space-y-8">
          {METHODS.map((m) => (
            <div key={m.name} className="card p-6">
              <h2 className="text-lg font-semibold text-text">
                <Link href={m.href} className="hover:text-brand underline-offset-2 hover:underline">{m.name}</Link>
              </h2>
              <div className="mt-4 space-y-3 text-sm">
                <div>
                  <p className="eyebrow text-text-muted">Formula</p>
                  <p className="text-text mt-1 font-mono text-xs">{m.formula}</p>
                </div>
                <div>
                  <p className="eyebrow text-text-muted">Rule or source</p>
                  <p className="text-text mt-1">{m.source}</p>
                </div>
                <div>
                  <p className="eyebrow text-text-muted">Leaves out</p>
                  <p className="text-text mt-1">{m.excludes}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 p-6 rounded-card bg-bg-alt border border-border">
          <h2 className="text-lg font-semibold text-text">Estimates, not advice</h2>
          <p className="body text-text-muted mt-2">
            Confirm the current rate or rule at the{" "}
            <Link href="/sources" className="text-brand underline underline-offset-2">official source</Link>{" "}
            before you act on a result. Past errors are on the{" "}
            <Link href="/corrections" className="text-brand underline underline-offset-2">corrections page</Link>.
          </p>
        </div>
      </div>
    </div>
  );
}
