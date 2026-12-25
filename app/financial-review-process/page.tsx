import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { publisherRef } from "@/lib/ld";

export const metadata: Metadata = {
  title: { absolute: `How We Check Financial Figures · ${site.name}` },
  description: "How CoinMind checks a tax slab, interest rate or formula before it goes into a calculator, when it is checked again, and what this process leaves out.",
  alternates: { canonical: `${site.url}/financial-review-process` },
  openGraph: {
    locale: "en_IN",
    title: "How We Check Financial Figures",
    description: "How CoinMind checks a tax slab, interest rate or formula before it goes into a calculator, when it is checked again, and what this process leaves out.",
    url: `${site.url}/financial-review-process`,
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: "How We Check Financial Figures",
    description: "How CoinMind checks a tax slab, interest rate or formula before it goes into a calculator, when it is checked again, and what this process leaves out.",
    images: ["/opengraph-image.png"],
  },
};

const STEPS = [
  {
    step: "1",
    title: "Start from the official rule",
    body: "Tax rules come from the Income-tax Act and the Finance Act. EPF rules come from EPFO, small savings rates from the Finance Ministry and lending rules from the RBI. Another website's calculator is not a source.",
  },
  {
    step: "2",
    title: "Use one calculation in every place",
    body: "The income tax calculator and the salary pages use the same tax code, and so do the SIP tables. When a rule changes in one place it changes everywhere. Older pages that still had their own copy of the maths caused the salary errors we fixed in December 2026.",
  },
  {
    step: "3",
    title: "Say what is assumed",
    body: "A result is only as good as its assumptions. A SIP projection assumes the same return every year. A gold price here is an estimate built from the world price, import duty and GST. The page should say so next to the figure.",
  },
  {
    step: "4",
    title: "Check again when a rule changes",
    body: "The main dates are the Union Budget, RBI policy meetings, the quarterly small savings notice and EPFO's yearly rate. We do not promise a fixed number of days, so look for the date on the page and confirm important figures at the official source.",
  },
  {
    step: "5",
    title: "Log the errors",
    body: "When a wrong number or rule is fixed, it goes on the corrections page with the date and what changed.",
  },
];

export default function FinancialReviewProcessPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "How CoinMind checks financial figures",
    url: `${site.url}/financial-review-process`,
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

        <h1 className="h1 text-text">How we check financial figures</h1>
        <p className="body text-text-muted mt-4">
          Every rate, tax slab and formula on {site.name} should trace back to an official source, such as the Income-tax Act or an RBI notice. We use one calculation across related pages, state what it assumes, check it again when the rule changes and log any error we find.
        </p>

        <div className="mt-12 space-y-6">
          {STEPS.map((s) => (
            <div key={s.step} className="card p-6 flex gap-5">
              <div className="shrink-0 w-10 h-10 rounded-full bg-brand/10 flex items-center justify-center text-brand font-bold">
                {s.step}
              </div>
              <div>
                <h2 className="font-semibold text-text">{s.title}</h2>
                <p className="text-sm text-text-muted mt-2">{s.body}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 p-6 rounded-card bg-bg-alt border border-border">
          <h2 className="font-semibold text-text">What this process does not include</h2>
          <p className="text-sm text-text-muted mt-2">
            {site.name} is a small independent site. No outside auditor, practising Chartered Accountant or SEBI-registered adviser signs off its pages. {site.author.fullName}, who runs the site, is responsible for what is published. For a tax filing or a large decision, ask a qualified professional.
          </p>
        </div>

        <div className="mt-6 p-6 rounded-card bg-bg-alt border border-border">
          <h2 className="font-semibold text-text">Official sources we use</h2>
          <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
            {[
              { name: "Income Tax Department", url: "https://www.incometaxindia.gov.in" },
              { name: "Reserve Bank of India", url: "https://www.rbi.org.in" },
              { name: "SEBI", url: "https://www.sebi.gov.in" },
              { name: "EPFO", url: "https://www.epfindia.gov.in" },
              { name: "PFRDA / NPS Trust", url: "https://www.npstrust.org.in" },
              { name: "National Savings Institute", url: "https://www.nsiindia.gov.in" },
              { name: "CBIC (GST)", url: "https://www.cbic.gov.in" },
              { name: "Finance Ministry", url: "https://www.finmin.nic.in" },
            ].map((s) => (
              <a
                key={s.name}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand underline underline-offset-2"
              >
                {s.name}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 space-y-3 text-sm text-text-muted">
          <p>
            Related:{" "}
            <Link href="/methodology" className="text-brand underline underline-offset-2">How the calculators work</Link>
            {" · "}
            <Link href="/corrections" className="text-brand underline underline-offset-2">Corrections log</Link>
            {" · "}
            <Link href="/editorial-policy" className="text-brand underline underline-offset-2">Editorial policy</Link>
            {" · "}
            <Link href="/sources" className="text-brand underline underline-offset-2">Official sources</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
