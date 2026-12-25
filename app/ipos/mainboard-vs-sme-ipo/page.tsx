import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { authorRef, publisherRef } from "@/lib/ld";
import FaqAccordion from "@/components/FaqAccordion";

const TITLE = "Mainboard vs SME IPO: Difference Explained";
const DESCRIPTION =
  "A mainboard IPO usually costs ₹13,000 to ₹15,000 for one lot. An SME IPO needs more than ₹2 lakh. Compare size, rules, risk and ease of selling.";

export const metadata: Metadata = {
  title: { absolute: `${TITLE} | CoinMind` },
  description: DESCRIPTION,
  keywords: [
    "mainboard vs SME IPO",
    "difference between mainboard and SME IPO",
    "mainboard IPO meaning",
    "SME IPO vs mainboard IPO",
    "mainboard IPO minimum investment",
  ],
  alternates: { canonical: `${site.url}/ipos/mainboard-vs-sme-ipo` },
  openGraph: {
    locale: "en_IN",
    title: TITLE,
    description: DESCRIPTION,
    url: `${site.url}/ipos/mainboard-vs-sme-ipo`,
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/opengraph-image.png"],
  },
};

const LAST_UPDATED = "24 December 2026";
const NSE_CIRCULAR = "https://nsearchives.nseindia.com/content/circulars/IPO68604.pdf";
const SEBI_NEWS =
  "https://www.businesstoday.in/markets/ipo-corner/story/sebi-cuts-sme-ipo-minimum-investment-from-rs2-lakh-to-rs1-lakh-allows-single-share-trading-575129-2026-12-22";

const COMPARISON = [
  { feature: "Where it lists", mainboard: "Main board of NSE, BSE or both", sme: "NSE Emerge or BSE SME" },
  { feature: "Company size", mainboard: "Larger companies", sme: "Small and medium companies" },
  { feature: "Minimum application", mainboard: "1 lot, usually ₹13,000 to ₹15,000", sme: "2 lots, more than ₹2 lakh" },
  { feature: "Cut-off price option", mainboard: "Yes, for retail investors", sme: "No. You must type a price" },
  { feature: "Lower or cancel a bid", mainboard: "Retail investors can, until bidding closes", sme: "Not allowed" },
  { feature: "People who must get shares", mainboard: "At least 1,000", sme: "At least 200" },
  { feature: "Who reviews the offer document", mainboard: "SEBI and the exchanges", sme: "The exchange" },
  { feature: "Trading after listing", mainboard: "One share at a time", sme: "In fixed lots" },
  { feature: "Ease of selling", mainboard: "Usually easy", sme: "Can be slow" },
  { feature: "Risk", mainboard: "High", sme: "Higher" },
];

const FAQS = [
  {
    q: "How do I know if an IPO is mainboard or SME?",
    a: "Look at the first page of the offer document or your broker app. If it says NSE Emerge or BSE SME, it is an SME IPO. The minimum amount is a quick clue too: about ₹15,000 means mainboard, and more than ₹2 lakh means SME.",
  },
  {
    q: "Can I use the same demat account for both?",
    a: "Yes. One demat account and one bank account or UPI ID in your name are enough for both mainboard and SME IPOs.",
  },
  {
    q: "Do SME IPOs give better listing gains?",
    a: "Neither type gives better returns by rule. Some SME shares jump on listing and others fall, and SME shares can be harder to sell at the price you see.",
  },
  {
    q: "Can an SME company move to the main board?",
    a: "Yes, once it meets the exchange's size, profit and listing-period rules. The shares then trade like any other mainboard stock.",
  },
];

export default function MainboardVsSmeIpoPage() {
  const pageUrl = `${site.url}/ipos/mainboard-vs-sme-ipo`;
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: TITLE,
      description: DESCRIPTION,
      url: pageUrl,
      author: authorRef(),
      publisher: publisherRef(),
      datePublished: "2026-10-18",
      dateModified: "2026-12-24",
      mainEntityOfPage: pageUrl,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: FAQS.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: site.url },
        { "@type": "ListItem", position: 2, name: "IPO Tracker", item: `${site.url}/ipos` },
        { "@type": "ListItem", position: 3, name: "Mainboard vs SME IPO", item: pageUrl },
      ],
    },
  ];

  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero */}
      <section className="section-pad bg-white border-b border-border">
        <div className="container-main max-w-[900px]">
          <nav className="flex items-center gap-1.5 text-sm text-text-muted mb-6 flex-wrap">
            <Link href="/" className="hover:text-brand">Home</Link>
            <span>›</span>
            <Link href="/ipos" className="hover:text-brand">IPO Tracker</Link>
            <span>›</span>
            <span>Mainboard vs SME IPO</span>
          </nav>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-text tracking-tight leading-tight">
            Mainboard vs SME IPO: What Is the Difference?
          </h1>
          <p className="mt-3 text-text-muted max-w-[680px] leading-relaxed">
            A mainboard IPO is from a larger company that lists on the main board of NSE or BSE. One lot usually costs ₹13,000 to ₹15,000. An SME IPO is from a smaller company that lists on NSE Emerge or BSE SME. It needs more than ₹2 lakh, and the shares are harder to sell.
          </p>
          <p className="mt-2 text-xs text-text-muted">Last updated: {LAST_UPDATED}</p>
        </div>
      </section>

      <div className="bg-paper-2/40">
        <div className="container-main max-w-[900px] py-10 sm:py-14 space-y-8">

          {/* Comparison table */}
          <div className="rounded-2xl border border-border bg-white p-5">
            <h2 className="font-bold text-text mb-4">Mainboard and SME IPO compared</h2>
            <div className="overflow-x-auto rounded-xl border border-border">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-paper-2 text-ink-soft border-b border-line">
                    <th className="text-left px-4 py-3 font-semibold">Feature</th>
                    <th className="text-left px-4 py-3 font-semibold">Mainboard IPO</th>
                    <th className="text-left px-4 py-3 font-semibold">SME IPO</th>
                  </tr>
                </thead>
                <tbody>
                  {COMPARISON.map((row) => (
                    <tr key={row.feature} className="border-b border-border last:border-0 align-top">
                      <th scope="row" className="text-left px-4 py-3 font-medium text-text">{row.feature}</th>
                      <td className="px-4 py-3 text-text-muted">{row.mainboard}</td>
                      <td className="px-4 py-3 text-text-muted">{row.sme}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-text-muted mt-3">
              Rules as of {LAST_UPDATED}. Current SME bidding rules are in the <a href={NSE_CIRCULAR} target="_blank" rel="noopener noreferrer" className="text-gold-ink underline underline-offset-2">NSE circular of June 2025</a>.
            </p>
          </div>

          {/* Mainboard */}
          <div className="rounded-2xl border border-border bg-white p-5">
            <h2 className="font-bold text-text mb-3">What is a mainboard IPO?</h2>
            <p className="text-sm text-text-muted leading-relaxed">
              A mainboard IPO is a share sale by a company that will trade on the main board of NSE, BSE or both. SEBI checks the draft papers first. The lot is kept small so that ordinary investors can apply. One lot cost ₹13,428 in the{" "}
              <Link href="/ipos/reliance-jio-ipo" className="text-gold-ink underline underline-offset-2">Jio IPO</Link>{" "}
              and ₹14,840 in the{" "}
              <Link href="/ipos/ss-retail-ipo" className="text-gold-ink underline underline-offset-2">SS Retail IPO</Link>.
            </p>
          </div>

          {/* SME */}
          <div className="rounded-2xl border border-border bg-white p-5">
            <h2 className="font-bold text-text mb-3">What is an SME IPO?</h2>
            <p className="text-sm text-text-muted leading-relaxed">
              An SME IPO is a share sale by a small or medium company on NSE Emerge or BSE SME. The rules for the company are lighter, and the minimum for the investor is higher, because the risk is greater. The{" "}
              <Link href="/ipos/sme-ipo" className="text-gold-ink underline underline-offset-2">SME IPO guide</Link>{" "}
              explains the risks and how to apply.
            </p>
          </div>

          {/* Coming change */}
          <div className="rounded-2xl bg-paper-2 border border-line border-l-4 border-l-gold p-5">
            <h2 className="font-bold text-ink mb-2">The SME minimum is set to fall to ₹1 lakh</h2>
            <p className="text-sm text-ink-soft leading-relaxed">
              SEBI&apos;s board approved a lower SME IPO minimum of ₹1 lakh on 22 December 2026, according to <a href={SEBI_NEWS} target="_blank" rel="noopener noreferrer" className="text-gold-ink underline underline-offset-2">Business Today</a>. It also cleared trading in single shares and raised the number of people who must get shares from 200 to 500. None of this applies until SEBI notifies the new rules.
            </p>
          </div>

          {/* Which */}
          <div className="rounded-2xl border border-border bg-white p-5">
            <h2 className="font-bold text-text mb-3">What to check before you pick either type</h2>
            <p className="text-sm text-text-muted mb-3">Mainboard or SME is only a label. These questions matter more for your money.</p>
            <ul className="list-disc pl-5 space-y-1.5 text-sm text-text-muted">
              <li>Can you leave this money invested for years if the price falls?</li>
              <li>Would losing most of it change your plans? An SME application puts more than ₹2 lakh in one company.</li>
              <li>Does the company make a profit, and does its cash flow support that profit?</li>
              <li>How much of the IPO money goes to the company, and how much to people selling their shares?</li>
            </ul>
          </div>

          {/* FAQ */}
          <section className="space-y-4">
            <h2 className="font-display text-xl sm:text-2xl text-ink">Mainboard vs SME IPO: common questions</h2>
            <FaqAccordion items={FAQS} />
          </section>

          {/* Related links */}
          <div className="rounded-2xl border border-line bg-white p-5">
            <h2 className="font-bold text-ink mb-3">Related IPO pages</h2>
            <div className="flex flex-wrap gap-2 text-xs sm:text-sm">
              <Link href="/ipos/sme-ipo" className="rounded-full bg-paper-2 border border-line text-ink px-3 py-1 font-medium hover:border-line-strong">SME IPO guide</Link>
              <Link href="/ipos/upcoming-ipo" className="rounded-full bg-paper-2 border border-line text-ink px-3 py-1 font-medium hover:border-line-strong">Upcoming IPOs and dates</Link>
              <Link href="/ipos/ipo-allotment-status" className="rounded-full bg-paper-2 border border-line text-ink px-3 py-1 font-medium hover:border-line-strong">How to check IPO allotment</Link>
              <Link href="/glossary/ipo" className="rounded-full bg-paper-2 border border-line text-ink px-3 py-1 font-medium hover:border-line-strong">What is an IPO?</Link>
              <Link href="/glossary/demat-account" className="rounded-full bg-paper-2 border border-line text-ink px-3 py-1 font-medium hover:border-line-strong">What is a demat account?</Link>
              <Link href="/ipos" className="rounded-full bg-ink text-white px-3 py-1 font-medium hover:opacity-90">All IPOs →</Link>
            </div>
          </div>

          {/* Disclaimer */}
          <div className="rounded-xl border border-line bg-paper-2 p-4">
            <p className="text-sm text-ink-soft">
              <strong>Disclaimer:</strong> This page is for information only and is not investment advice. Lot sizes differ for each IPO and rules change, so check the offer document before you apply.
            </p>
          </div>

          <div className="text-center">
            <Link href="/ipos" className="inline-flex items-center gap-2 text-sm font-medium text-brand hover:underline underline-offset-2">
              ← View all IPOs on the CoinMind IPO calendar
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
}
