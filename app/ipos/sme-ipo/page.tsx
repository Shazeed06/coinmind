import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { authorRef, publisherRef } from "@/lib/ld";
import FaqAccordion from "@/components/FaqAccordion";

const TITLE = "SME IPO: Minimum Investment, Rules and Risks";
const DESCRIPTION =
  "An SME IPO needs more than ₹2 lakh per application today. SEBI has approved ₹1 lakh, but it is not in force yet. See the rules, risks and how to apply.";

export const metadata: Metadata = {
  title: { absolute: `${TITLE} | CoinMind` },
  description: DESCRIPTION,
  keywords: [
    "SME IPO",
    "SME IPO minimum investment",
    "SME IPO rules",
    "what is SME IPO",
    "NSE Emerge IPO",
    "BSE SME IPO",
    "SME IPO lot size",
  ],
  alternates: { canonical: `${site.url}/ipos/sme-ipo` },
  openGraph: {
    locale: "en_IN",
    title: TITLE,
    description: DESCRIPTION,
    url: `${site.url}/ipos/sme-ipo`,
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

const RULE_CHANGES = [
  { rule: "Minimum application", now: "2 lots, worth more than ₹2 lakh", approved: "₹1 lakh" },
  { rule: "Minimum number of people who must get shares", now: "200", approved: "500" },
  { rule: "Trading after listing", now: "In fixed lots", approved: "One share at a time, after a separate circular" },
  { rule: "Market maker (a firm that must quote buy and sell prices)", now: "Compulsory for a set period", approved: "Not compulsory, after a separate circular" },
  { rule: "Profit the company needs", now: "Operating profit of ₹1 crore or more in two of the last three years", approved: "Average operating profit of ₹3 crore or more over three years, or a larger share sold to institutions" },
];

const RISKS = [
  { title: "Large amount in one company", body: "One SME application ties up more than ₹2 lakh. The same money could be spread over about 13 mainboard lots." },
  { title: "Hard to sell", body: "SME shares trade in fixed lots and have fewer buyers. You may have to wait, or accept a lower price, to get out." },
  { title: "Sharp price moves", body: "When few shares change hands, a small order can move the price a lot in either direction." },
  { title: "Less information", body: "The exchange reviews an SME offer document, not SEBI. Few analysts follow these companies after listing." },
  { title: "Small business risk", body: "Many SME companies depend on a few customers or one product. Losing one can hurt profit badly." },
];

const HOW_TO_APPLY = [
  { title: "Open the IPO section of your broker app or bank", body: "The demat account you use for mainboard IPOs works for SME IPOs too." },
  { title: "Read the offer document", body: "Look at who the customers are, how much debt there is, and what the IPO money will be used for." },
  { title: "Bid for two lots at a price inside the band", body: "Individual investors cannot choose the cut-off price in an SME IPO. You type the price yourself." },
  { title: "Accept the UPI request by 5 pm on closing day", body: "Bidding closes at 4 pm. You cannot lower or cancel an SME bid once it is placed." },
  { title: "Check your allotment", body: "Results come out one working day after closing. If you get nothing, the money is released the next working day." },
];

const FAQS = [
  {
    q: "Has the SME IPO minimum come down to ₹1 lakh?",
    a: "Not yet. SEBI's board approved the cut on 22 December 2026, and reports say the new rules have a 90-day changeover after they are notified. Until then the minimum stays above ₹2 lakh.",
  },
  {
    q: "Can I sell SME IPO shares on listing day?",
    a: "Yes, if there are buyers. SME shares are bought and sold in fixed lots for now, so you cannot sell a few shares at a time.",
  },
  {
    q: "Can an SME company move to the main board?",
    a: "Yes. A company listed on NSE Emerge or BSE SME can shift to the main board after it meets the exchange's size, profit and listing-period rules. There is no guarantee that it will.",
  },
  {
    q: "How are SME IPO gains taxed?",
    a: "The same way as other listed shares. Gains within 12 months are taxed at 20%. After 12 months, gains above ₹1.25 lakh a year are taxed at 12.5%. A 4% cess is added to the tax.",
  },
];

export default function SmeIpoPage() {
  const pageUrl = `${site.url}/ipos/sme-ipo`;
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
        { "@type": "ListItem", position: 3, name: "SME IPO", item: pageUrl },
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
            <span>SME IPO</span>
          </nav>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-text tracking-tight leading-tight">
            SME IPO: Minimum Investment, Rules and Risks
          </h1>
          <p className="mt-3 text-text-muted max-w-[680px] leading-relaxed">
            An SME IPO is a share sale by a small or medium company that lists on NSE Emerge or BSE SME, not the main board. An individual must apply for two lots worth more than ₹2 lakh. SEBI approved a cut to ₹1 lakh on 22 December 2026, but it is not in force yet.
          </p>
          <p className="mt-2 text-xs text-text-muted">Last updated: {LAST_UPDATED}</p>
        </div>
      </section>

      <div className="bg-paper-2/40">
        <div className="container-main max-w-[900px] py-10 sm:py-14 space-y-8">

          {/* Rules now and approved */}
          <div className="rounded-2xl border border-border bg-white p-5">
            <h2 className="font-bold text-text mb-3">SME IPO rules today and what SEBI has approved</h2>
            <p className="text-sm text-text-muted mb-4">
              The rules in the middle column apply now. SEBI&apos;s board cleared the changes in the last column on 22 December 2026. They start only after SEBI notifies them.
            </p>
            <div className="overflow-x-auto rounded-xl border border-border">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-paper-2 text-ink-soft border-b border-line">
                    <th className="text-left px-4 py-3 font-semibold">Rule</th>
                    <th className="text-left px-4 py-3 font-semibold">Now</th>
                    <th className="text-left px-4 py-3 font-semibold">Approved, not in force</th>
                  </tr>
                </thead>
                <tbody>
                  {RULE_CHANGES.map((row) => (
                    <tr key={row.rule} className="border-b border-border last:border-0 align-top">
                      <th scope="row" className="text-left px-4 py-3 font-medium text-text">{row.rule}</th>
                      <td className="px-4 py-3 text-text-muted">{row.now}</td>
                      <td className="px-4 py-3 text-text-muted">{row.approved}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-text-muted mt-3">
              Sources: <a href={NSE_CIRCULAR} target="_blank" rel="noopener noreferrer" className="text-gold-ink underline underline-offset-2">NSE circular of June 2025</a> for the current bidding rules and <a href={SEBI_NEWS} target="_blank" rel="noopener noreferrer" className="text-gold-ink underline underline-offset-2">Business Today&apos;s report</a> on the approved changes.
            </p>
          </div>

          {/* Cost */}
          <div className="rounded-2xl border border-border bg-white p-5">
            <h2 className="font-bold text-text mb-3">Why an SME IPO costs more than ₹2 lakh</h2>
            <p className="text-sm text-text-muted leading-relaxed">
              The high SME IPO minimum is deliberate. SEBI wants only people who can afford a loss to apply for small, risky companies. Since July 2025 an individual has had to bid for two lots, and the total must be above ₹2 lakh. A mainboard IPO usually costs ₹13,000 to ₹15,000 for one lot.
            </p>
          </div>

          {/* Risks */}
          <div className="rounded-2xl border border-border bg-white p-5">
            <h2 className="font-bold text-text mb-3">Risks of an SME IPO</h2>
            <p className="text-sm text-text-muted mb-4">
              SME IPOs carry more risk than mainboard IPOs, mainly because the companies are small and the shares are hard to sell.
            </p>
            <div className="space-y-3">
              {RISKS.map((r) => (
                <div key={r.title} className="border-b border-border last:border-0 pb-3 last:pb-0">
                  <p className="font-medium text-text text-sm">{r.title}</p>
                  <p className="text-sm text-text-muted mt-1">{r.body}</p>
                </div>
              ))}
            </div>
          </div>

          {/* How to apply */}
          <div className="rounded-2xl border border-border bg-white p-5">
            <h2 className="font-bold text-text mb-4">How to apply for an SME IPO</h2>
            <ol className="space-y-3 text-sm text-text-muted">
              {HOW_TO_APPLY.map((item, i) => (
                <li key={item.title} className="flex gap-3">
                  <span className="h-6 w-6 rounded-full bg-brand/10 text-brand font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">{i + 1}</span>
                  <div>
                    <p className="font-medium text-text">{item.title}</p>
                    <p className="mt-0.5">{item.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* FAQ */}
          <section className="space-y-4">
            <h2 className="font-display text-xl sm:text-2xl text-ink">SME IPO: common questions</h2>
            <FaqAccordion items={FAQS} />
          </section>

          {/* Related links */}
          <div className="rounded-2xl border border-line bg-white p-5">
            <h2 className="font-bold text-ink mb-3">Related IPO pages</h2>
            <div className="flex flex-wrap gap-2 text-xs sm:text-sm">
              <Link href="/ipos/mainboard-vs-sme-ipo" className="rounded-full bg-paper-2 border border-line text-ink px-3 py-1 font-medium hover:border-line-strong">Mainboard vs SME IPO</Link>
              <Link href="/ipos/ipo-allotment-status" className="rounded-full bg-paper-2 border border-line text-ink px-3 py-1 font-medium hover:border-line-strong">How to check IPO allotment</Link>
              <Link href="/ipos/upcoming-ipo" className="rounded-full bg-paper-2 border border-line text-ink px-3 py-1 font-medium hover:border-line-strong">Upcoming IPOs and dates</Link>
              <Link href="/glossary/ipo" className="rounded-full bg-paper-2 border border-line text-ink px-3 py-1 font-medium hover:border-line-strong">What is an IPO?</Link>
              <Link href="/calculators/capital-gains" className="rounded-full bg-paper-2 border border-line text-ink px-3 py-1 font-medium hover:border-line-strong">Capital gains tax calculator</Link>
              <Link href="/ipos" className="rounded-full bg-ink text-white px-3 py-1 font-medium hover:opacity-90">All IPOs →</Link>
            </div>
          </div>

          {/* Disclaimer */}
          <div className="rounded-xl border border-line bg-paper-2 p-4">
            <p className="text-sm text-ink-soft">
              <strong>Disclaimer:</strong> This page is for information only and is not investment advice. SME IPO rules are changing, so check the offer document and the NSE or BSE circular before you apply.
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
