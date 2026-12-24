import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import FaqAccordion from "@/components/FaqAccordion";
import { getLiveIpos, groupIpos } from "@/lib/ipo-live";
import IpoCardGrid from "@/components/IpoCardGrid";
import { IPO_PIPELINE, PIPELINE_CHECKED } from "@/lib/ipo-pipeline";

export const metadata: Metadata = {
  title: { absolute: "Upcoming IPO 2027 List: Expected Dates, Sizes & SEBI Status | CoinMind" },
  description:
    "Biggest IPOs expected in India in 2027: Razorpay, PhonePe, Zepto, Tata Sons, Acko and more. Expected month, issue size and how far each one has got with SEBI.",
  keywords: ["upcoming IPO 2027", "IPO 2027", "upcoming IPO 2027 list India", "biggest IPO 2027", "Razorpay IPO", "PhonePe IPO", "Zepto IPO"],
  alternates: { canonical: `${site.url}/ipos/upcoming-ipo-2027` },
  openGraph: {
    locale: "en_IN",
    title: "Upcoming IPO 2027 List: Expected Dates, Sizes & SEBI Status",
    description:
      "Biggest IPOs expected in India in 2027: Razorpay, PhonePe, Zepto, Tata Sons, Acko and more. Expected month, issue size and how far each one has got with SEBI.",
    url: `${site.url}/ipos/upcoming-ipo-2027`,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Upcoming IPO 2027 List: Expected Dates, Sizes & SEBI Status",
    description:
      "Biggest IPOs expected in India in 2027: Razorpay, PhonePe, Zepto, Tata Sons, Acko and more. Expected month, issue size and how far each one has got with SEBI.",
    images: ["/opengraph-image"],
  },
};

const faqs = [
  { q: "Which big IPOs are coming in 2027?", a: "Razorpay, PhonePe, Zepto, Acko and Cult.fit are the best-known companies working towards a 2027 listing. Tata Sons could also list in 2027, but its largest shareholder is contesting that in court." },
  { q: "Which will be the first big IPO of 2027?", a: "Razorpay looks furthest ahead, with a reported target of February 2027. No date is confirmed until it files a red herring prospectus." },
  { q: "Will the PhonePe IPO come in 2027?", a: "Reports point to February or March 2027. PhonePe paused its plan in March 2026 and is expected to file updated papers first. The issue would be an offer for sale, so existing shareholders would get the money." },
  { q: "How long does an IPO take after SEBI approval?", a: "A company has 12 months from SEBI’s final comments to launch, or 18 months if it used the confidential route. Many launch within a few months, some let the approval lapse, as Hero FinCorp did in September 2026." },
  { q: "Can I apply for a 2027 IPO now?", a: "No. You can only apply between the opening and closing dates, which are announced a few days ahead. Be careful with anyone offering an early allotment or guaranteed shares." },
];

export default async function UpcomingIpo2027Page() {
  const { open, upcoming } = groupIpos(await getLiveIpos());
  const dated = [...open, ...upcoming];

  const url = `${site.url}/ipos/upcoming-ipo-2027`;
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: "Upcoming IPO 2027 List: Expected Dates, Sizes & SEBI Status",
      description: "Biggest IPOs expected in India in 2027: Razorpay, PhonePe, Zepto, Tata Sons, Acko and more. Expected month, issue size and how far each one has got with SEBI.",
      url,
      author: { "@type": "Person", name: site.author.fullName, url: `${site.url}/authors/${site.author.slug}` },
      publisher: { "@type": "Organization", name: site.name, url: site.url },
      datePublished: "2026-12-24",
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
        { "@type": "ListItem", position: 3, name: "Upcoming IPO 2027", item: url },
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
            <span className="text-ink-soft font-medium">Upcoming IPO 2027</span>
          </nav>
          <h1 className="font-display text-3xl sm:text-[2.6rem] font-semibold text-ink tracking-tight leading-[1.08]">
            Upcoming IPO 2027: Expected List, Dates and Sizes
          </h1>
          <p className="mt-3 text-base sm:text-lg text-ink-soft leading-relaxed max-w-[68ch]">Razorpay, PhonePe, Zepto, Acko and possibly Tata Sons are among the largest IPOs expected in India in 2027. None has a confirmed opening date yet. The months below come from press reports and company filings, and they often slip.</p>
        </div>
      </section>

      <section className="py-10 sm:py-12 bg-paper-2/40">
        <div className="container-main max-w-[960px] space-y-10">
          <div>
            <h2 className="font-display text-xl sm:text-2xl font-semibold text-ink mb-4">IPOs expected in 2027</h2>
            <div className="overflow-x-auto rounded-[20px] border border-line bg-white">
              <table className="w-full min-w-[720px] text-sm">
                <thead>
                  <tr className="text-left text-xs text-ink-faint border-b border-line">
                    {["Company", "Expected", "Size", "Where it stands"].map((h) => (
                      <th key={h} className="px-4 py-3 font-medium">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {IPO_PIPELINE.map((p) => (
                    <tr key={p.name} className="border-b border-line last:border-0 align-top">
                      <td className="px-4 py-3">
                        {p.slug ? (
                          <Link href={`/ipos/${p.slug}`} className="font-semibold text-ink underline decoration-line-strong underline-offset-2 hover:text-gold-ink">{p.name}</Link>
                        ) : (
                          <span className="font-semibold text-ink">{p.name}</span>
                        )}
                        <span className="block text-xs text-ink-faint">{p.business}</span>
                      </td>
                      <td className="px-4 py-3 text-ink">{p.window}</td>
                      <td className="px-4 py-3 text-ink-soft">{p.size}</td>
                      <td className="px-4 py-3 text-ink-soft">{p.stage}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs text-ink-faint">Last checked {PIPELINE_CHECKED}. “Fresh” money goes to the company; an offer for sale pays existing shareholders.</p>
          </div>

          {dated.length > 0 && (
            <div>
              <h2 className="font-display text-xl sm:text-2xl font-semibold text-ink mb-4">IPOs with confirmed dates</h2>
              <IpoCardGrid ipos={dated} />
            </div>
          )}

          <div className="rounded-[24px] border border-line bg-white p-6 sm:p-7 text-sm text-ink-soft leading-relaxed space-y-3">
            <h2 className="font-display text-xl font-semibold text-ink">How to read the status column</h2>
            <p><strong className="text-ink">Draft filed.</strong> The company has sent its papers to SEBI. Review usually takes a few months, and the company may be asked for changes.</p>
            <p><strong className="text-ink">SEBI comments received.</strong> The company may launch once it answers them. It then has 12 months, or 18 months if it filed confidentially.</p>
            <p><strong className="text-ink">Red herring prospectus filed.</strong> This is the real signal. Opening and closing dates are now fixed, and the price band follows within days.</p>
          </div>

          <div className="rounded-[24px] border border-line bg-white p-6 sm:p-7 text-sm text-ink-soft leading-relaxed space-y-3">
            <h2 className="font-display text-xl font-semibold text-ink">What to check before you apply</h2>
            <p><strong className="text-ink">Where the money goes.</strong> In a pure offer for sale, such as PhonePe’s, the company gets nothing.</p>
            <p><strong className="text-ink">Profit or loss.</strong> Razorpay, PhonePe, Zepto, Acko and Cult.fit all reported a loss for FY26. Loss-making companies usually reserve only 10% of the offer for retail investors, so allotment is harder.</p>
            <p><strong className="text-ink">Price against listed rivals.</strong> Compare the valuation with similar companies already trading, not with the size of the brand.</p>
          </div>

          <div>
            <h2 className="font-display text-xl font-semibold text-ink mb-3">More IPO pages</h2>
            <div className="flex flex-wrap gap-2 text-xs font-semibold">
              {[["IPOs this week", "/ipos/upcoming-ipo"], ["All IPOs", "/ipos"], ["Tata Sons IPO", "/ipos/tata-sons-ipo"], ["Acko IPO", "/ipos/acko-ipo"], ["Razorpay IPO", "/ipos/razorpay-ipo"], ["PhonePe IPO", "/ipos/phonepe-ipo"], ["Zepto IPO", "/ipos/zepto-ipo"], ["How to check allotment", "/ipos/ipo-allotment-status"]].map(([label, href]) => (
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
