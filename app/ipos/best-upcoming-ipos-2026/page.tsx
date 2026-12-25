import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { authorRef, publisherRef } from "@/lib/ld";
import FaqAccordion from "@/components/FaqAccordion";
import IpoCardGrid from "@/components/IpoCardGrid";
import { getLiveIpos, groupIpos } from "@/lib/ipo-live";

export const metadata: Metadata = {
  title: { absolute: "Best Upcoming IPOs Compared: Price, Profit, Debt | CoinMind" },
  description:
    "Transline, Oswal Cables and Shriram Food IPOs side by side: price against profit, debt, where the money goes and the main risk of each. No recommendations.",
  keywords: ["best upcoming IPO", "best IPO to apply", "best IPO", "which IPO to apply", "upcoming IPO review"],
  alternates: { canonical: `${site.url}/ipos/best-upcoming-ipos-2026` },
  openGraph: {
    locale: "en_IN",
    title: "Best Upcoming IPOs Compared: Price, Profit, Debt",
    description:
      "Transline, Oswal Cables and Shriram Food IPOs side by side: price against profit, debt, where the money goes and the main risk of each. No recommendations.",
    url: `${site.url}/ipos/best-upcoming-ipos-2026`,
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Best Upcoming IPOs Compared: Price, Profit, Debt",
    description:
      "Transline, Oswal Cables and Shriram Food IPOs side by side: price against profit, debt, where the money goes and the main risk of each. No recommendations.",
    images: ["/opengraph-image.png"],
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
  { label: "Latest results", values: ["₹2.27 Cr loss, Apr–Jun 2026", "₹44.23 Cr profit, Apr–Sep 2026", "₹13.76 Cr profit, Apr–Jun 2026"] },
  { label: "Latest borrowings", values: ["₹113.72 Cr (Jun 2026)", "₹314.13 Cr (Sep 2026)", "₹325.80 Cr, fund-based (Oct 2026)"] },
  { label: "Main risk", values: ["Loss in the latest quarter; 93% of June orders from government", "Rising debt and negative cash flow in FY26", "China suspended its export registration"] },
];

const faqs = [
  { q: "Which of these three IPOs is the best?", a: "We do not rank or recommend IPOs. Transline grew profit fastest in FY26 but made a loss in the June 2026 quarter, and none of the money reaches the company. Oswal Cables is raising money for a new plant but has the highest price against FY26 profit. Shriram Food has the lowest price against FY26 profit, thin margins and a suspended registration in China." },
  { q: "What should I read in an IPO prospectus?", a: "Four things tell you most: where the money goes, whether profit turns into cash, how much debt there is, and how the price compares with similar listed companies." },
  { q: "Is a high GMP a sign of a good IPO?", a: "Not by itself. GMP is an unofficial quote that shows short-term demand. It says nothing about the business, and SEBI told regulated entities in December 2026 not to publish it." },
  { q: "What tax applies if I sell on listing day?", a: "Profit on listed shares sold within 12 months is a short-term capital gain, taxed at 20% plus cess. After 12 months the rate is 12.5% on gains above ₹1.25 lakh a year." },
];

export default async function BestUpcomingIposPage() {
  const ipos = await getLiveIpos();
  const { awaiting } = groupIpos(ipos);
  // The three issues share one timetable, so the first one sets the wording.
  const status = ipos.find((i) => i.slug === COLUMNS[0].slug)?.status;
  const timing =
    status === "Upcoming"
      ? "are due to open on 28 December 2026 and close on 30 December"
      : status === "Open"
        ? "are open for bids until 30 December 2026"
        : "closed on 30 December 2026";

  const url = `${site.url}/ipos/best-upcoming-ipos-2026`;
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: "Best Upcoming IPOs Compared: Price, Profit, Debt",
      description: "Transline, Oswal Cables and Shriram Food IPOs side by side: price against profit, debt, where the money goes and the main risk of each. No recommendations.",
      url,
      author: authorRef(),
      publisher: publisherRef(),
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
            Best upcoming IPOs: three issues compared
          </h1>
          <p className="mt-3 text-base sm:text-lg text-ink-soft leading-relaxed max-w-[68ch]">Transline Technologies, Oswal Cables and Shriram Food Industry {timing}. Transline grew profit fastest in FY26 but then made a quarterly loss. Oswal puts the most new money into its business. Shriram has the lowest price against FY26 profit, but that profit fell. This is a comparison of facts, not a ranking.</p>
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
            <h2 className="font-display text-xl font-semibold text-ink">What the figures show for each IPO</h2>
            <p><strong className="text-ink">Transline Technologies</strong> kept the most profit from each rupee of FY26 income. It then lost ₹2.27 crore in the June 2026 quarter, when fewer projects were carried out. Its free cash flow was negative in both FY25 and FY26.</p>
            <p><strong className="text-ink">Oswal Cables</strong> made ₹44.23 crore in the six months to September 2026, more than in all of FY26. At that pace the price is about 26 times yearly profit. On FY26 profit alone it is about 80 times.</p>
            <p><strong className="text-ink">Shriram Food Industry</strong> has the lowest multiple of the three. Profit fell 24% in FY26, and borrowings rose after March 2026. China, 16.59% of FY26 revenue, has suspended its registration, and India sometimes restricts rice exports.</p>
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
