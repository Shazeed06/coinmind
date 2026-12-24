import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import FaqAccordion from "@/components/FaqAccordion";
import IpoCardGrid from "@/components/IpoCardGrid";
import { getLiveIpos, groupIpos } from "@/lib/ipo-live";

export const metadata: Metadata = {
  title: { absolute: "Best Upcoming IPOs Compared: Valuation, Profit, Debt & Risk | CoinMind" },
  description:
    "Transline, Oswal Cables and Shriram Food side by side: valuation, profit growth, debt, where the money goes and the main risk. Facts to help you choose, no tips.",
  keywords: ["best upcoming IPO", "best IPO to apply", "best IPO", "which IPO to apply", "upcoming IPO review"],
  alternates: { canonical: `${site.url}/ipos/best-upcoming-ipos-2026` },
  openGraph: {
    locale: "en_IN",
    title: "Best Upcoming IPOs Compared: Valuation, Profit, Debt & Risk",
    description:
      "Transline, Oswal Cables and Shriram Food side by side: valuation, profit growth, debt, where the money goes and the main risk. Facts to help you choose, no tips.",
    url: `${site.url}/ipos/best-upcoming-ipos-2026`,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Best Upcoming IPOs Compared: Valuation, Profit, Debt & Risk",
    description:
      "Transline, Oswal Cables and Shriram Food side by side: valuation, profit growth, debt, where the money goes and the main risk. Facts to help you choose, no tips.",
    images: ["/opengraph-image"],
  },
};

const COLUMNS = [
  { name: "Transline Technologies", slug: "transline-technologies-ipo" },
  { name: "Oswal Cables", slug: "oswal-cables-ipo" },
  { name: "Shriram Food Industry", slug: "shriram-food-industry-ipo" },
];

const ROWS: { label: string; values: [string, string, string] }[] = [
  { label: "Business", values: ["Video surveillance and biometrics", "Power conductors and cables", "Rice exports"] },
  { label: "Dates", values: ["28–30 Dec 2026", "28–30 Dec 2026", "28–30 Dec 2026"] },
  { label: "One lot", values: ["₹14,840", "₹14,946", "₹14,820"] },
  { label: "Issue size", values: ["₹429.07 Cr", "₹435 Cr", "₹150.43 Cr"] },
  { label: "Money to the company", values: ["None", "₹300 Cr", "₹120.79 Cr"] },
  { label: "FY26 profit", values: ["₹70.28 Cr", "₹28.93 Cr", "₹32.35 Cr"] },
  { label: "Change from FY25", values: ["+45%", "−3%", "−24%"] },
  { label: "Value ÷ FY26 profit", values: ["33.8 times", "79.6 times", "18.5 times"] },
  { label: "Profit per ₹100 of income", values: ["₹14.35", "₹4.62", "₹2.35"] },
  { label: "Latest borrowings", values: ["₹110.71 Cr", "₹314.13 Cr", "₹254.51 Cr"] },
  { label: "Biggest risk", values: ["93% of orders come from government", "Rising debt and negative cash flow in FY26", "China suspended its export registration"] },
];

const faqs = [
  { q: "Which is the best IPO to apply for now?", a: "There is no single answer, and we do not give recommendations. Transline has the strongest profit growth but none of the money reaches the company. Oswal Cables raises money for expansion and had a very strong half-year, but it is expensive on FY26 profit. Shriram Food is the cheapest on FY26 profit but has thin margins and lost access to China." },
  { q: "How do I judge whether an IPO is good?", a: "Check four things in the prospectus: where the money goes, whether profit turns into cash, how much debt there is, and how the price compares with similar listed companies." },
  { q: "Is a high GMP a sign of a good IPO?", a: "Not by itself. GMP is an unofficial quote that shows short-term demand. It says nothing about the business and can change within hours." },
  { q: "Should I sell on listing day?", a: "That depends on why you applied. Profit on listed shares sold within 12 months is taxed at 20% plus cess. If you applied because you like the business, the listing-day price matters less than its results over the next few years." },
];

export default async function BestUpcomingIposPage() {
  const { awaiting } = groupIpos(await getLiveIpos());

  const url = `${site.url}/ipos/best-upcoming-ipos-2026`;
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: "Best Upcoming IPOs Compared: Valuation, Profit, Debt & Risk",
      description: "Transline, Oswal Cables and Shriram Food side by side: valuation, profit growth, debt, where the money goes and the main risk. Facts to help you choose, no tips.",
      url,
      author: { "@type": "Person", name: site.author.fullName, url: `${site.url}/authors/${site.author.slug}` },
      publisher: { "@type": "Organization", name: site.name, url: site.url },
      datePublished: "2026-10-18",
      dateModified: "2026-12-24",
      mainEntityOfPage: url,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
        { "@type": "ListItem", position: 2, name: "IPOs", item: `${site.url}/ipos` },
        { "@type": "ListItem", position: 3, name: "IPOs compared", item: url },
      ],
    },
  ];

  return (
    <div className="bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="py-10 sm:py-12 border-b border-line bg-white">
        <div className="container-main max-w-[960px]">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs sm:text-sm text-ink-faint mb-5 flex-wrap">
            <Link href="/" className="hover:text-gold-ink">Home</Link>
            <span>›</span>
            <Link href="/ipos" className="hover:text-gold-ink">IPOs</Link>
            <span>›</span>
            <span className="text-ink-soft font-medium">IPOs compared</span>
          </nav>
          <h1 className="font-display text-3xl sm:text-[2.6rem] font-semibold text-ink tracking-tight leading-[1.08]">
            Best Upcoming IPOs: How the Current Issues Compare
          </h1>
          <p className="mt-3 text-base sm:text-lg text-ink-soft leading-relaxed max-w-[68ch]">Three mainboard IPOs run from 28 to 30 December 2026. Transline Technologies has the fastest profit growth, Oswal Cables puts the most new money into its business, and Shriram Food Industry has the lowest price for its FY26 profit. Here is how they compare on the facts.</p>
        </div>
      </section>

      <section className="py-10 sm:py-12 bg-paper-2/40">
        <div className="container-main max-w-[960px] space-y-10">
          <div className="overflow-x-auto rounded-[20px] border border-line bg-white">
            <table className="w-full min-w-[680px] text-sm">
              <thead>
                <tr className="text-left border-b border-line">
                  <th className="px-4 py-3" />
                  {COLUMNS.map((c) => (
                    <th key={c.slug} className="px-4 py-3 font-semibold">
                      <Link href={`/ipos/${c.slug}`} className="text-ink underline decoration-line-strong underline-offset-2 hover:text-gold-ink">{c.name}</Link>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {ROWS.map((r) => (
                  <tr key={r.label} className="border-b border-line last:border-0 align-top">
                    <th scope="row" className="px-4 py-3 text-left font-medium text-ink-faint">{r.label}</th>
                    {r.values.map((v, i) => (
                      <td key={COLUMNS[i].slug} className="px-4 py-3 text-ink">{v}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="rounded-[24px] border border-line bg-white p-6 sm:p-7 text-sm text-ink-soft leading-relaxed space-y-3">
            <h2 className="font-display text-xl font-semibold text-ink">What the numbers say</h2>
            <p><strong className="text-ink">Transline Technologies</strong> keeps the most profit from each rupee it earns, but customers pay slowly. Its free cash flow was negative in both FY25 and FY26.</p>
            <p><strong className="text-ink">Oswal Cables</strong> made ₹44.23 crore in the six months to September 2026, more than in all of FY26. If that pace lasts, the price is about 26 times yearly profit instead of 80. If it does not, the issue looks costly.</p>
            <p><strong className="text-ink">Shriram Food Industry</strong> looks cheap for a reason. Profit fell in FY26, borrowings rose after March 2026, and it earns a small margin on a product whose exports the government sometimes restricts.</p>
          </div>

          {awaiting.length > 0 && (
            <div>
              <h2 className="font-display text-xl sm:text-2xl font-semibold text-ink mb-4">Just closed</h2>
              <IpoCardGrid ipos={awaiting} />
            </div>
          )}

          <div>
            <h2 className="font-display text-xl font-semibold text-ink mb-3">More IPO pages</h2>
            <div className="flex flex-wrap gap-2 text-xs font-semibold">
              {[["IPOs this week", "/ipos/upcoming-ipo"], ["Upcoming IPO 2027", "/ipos/upcoming-ipo-2027"], ["All IPOs", "/ipos"], ["IPO GMP explained", "/ipos/ipo-gmp-today"], ["Capital gains tax calculator", "/calculators/capital-gains"]].map(([label, href]) => (
                <Link key={href} href={href} className="rounded-full bg-white border border-line text-ink px-3.5 py-1.5 hover:border-line-strong">{label}</Link>
              ))}
            </div>
          </div>

          <div className="rounded-[24px] bg-white border border-line p-6 sm:p-7">
            <h2 className="font-display text-xl font-semibold text-ink mb-4">Common questions</h2>
            <FaqAccordion items={faqs} />
          </div>

          <p className="text-xs text-ink-faint leading-relaxed">
            Dates before allotment and listing are tentative and can change. This page is for information only and is not a recommendation to buy or avoid any IPO.
          </p>
        </div>
      </section>
    </div>
  );
}
