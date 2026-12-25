import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { authorRef, publisherRef } from "@/lib/ld";
import FaqAccordion from "@/components/FaqAccordion";
import IpoCardGrid from "@/components/IpoCardGrid";
import { describeCalendar, getLiveIpos, groupIpos } from "@/lib/ipo-live";
import { shortDate } from "@/lib/ipo-status";
import { IPO_PIPELINE } from "@/lib/ipo-pipeline";

export const metadata: Metadata = {
  title: { absolute: "Upcoming IPO List: Dates, Price Bands & Lot Size | CoinMind" },
  description:
    "Upcoming IPOs in India with dates, price bands, lot sizes and minimum amounts, plus allotment and listing dates, IPOs expected in 2027 and how to apply.",
  keywords: ["upcoming IPO", "upcoming IPO this week", "upcoming IPO list", "new IPO", "IPO calendar", "upcoming IPO 2027"],
  alternates: { canonical: `${site.url}/ipos/upcoming-ipo` },
  openGraph: {
    locale: "en_IN",
    title: "Upcoming IPO List: Dates, Price Bands & Lot Size",
    description:
      "Upcoming IPOs in India with dates, price bands, lot sizes and minimum amounts, plus allotment and listing dates, IPOs expected in 2027 and how to apply.",
    url: `${site.url}/ipos/upcoming-ipo`,
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Upcoming IPO List: Dates, Price Bands & Lot Size",
    description:
      "Upcoming IPOs in India with dates, price bands, lot sizes and minimum amounts, plus allotment and listing dates, IPOs expected in 2027 and how to apply.",
    images: ["/opengraph-image.png"],
  },
};

const STEPS = [
  { title: "Open a demat account", body: "You need a demat and trading account with a SEBI-registered broker, and a PAN." },
  { title: "Keep the money in your bank account", body: "One mainboard lot costs a little under ₹15,000. The amount is blocked when you apply, not taken out." },
  { title: "Apply in your broker’s app", body: "Choose the IPO, pick at least one lot and select the cut-off price. That means you accept the final price, whatever it is within the band." },
  { title: "Approve the UPI request", body: "Approve it before 5 PM on the closing day. An application without an approved mandate is rejected." },
  { title: "Check allotment", body: "Allotment usually comes one working day after the issue closes, and listing two working days after that." },
];

export default async function UpcomingIpoPage() {
  const groups = groupIpos(await getLiveIpos());
  const calendar = describeCalendar(groups);
  const current = [...groups.open, ...groups.upcoming];
  const faqs = [
    { q: "Which IPOs are opening this week?", a: calendar },
    { q: "Where are IPO dates announced first?", a: "In the company’s red herring prospectus (RHP), which you can read on the SEBI, BSE and NSE websites. Dates published before the RHP are estimates." },
    { q: "What is the difference between a DRHP and an RHP?", a: "The DRHP is the draft a company files with SEBI for review. It has no dates or price. The RHP comes after SEBI’s comments and carries the opening and closing dates." },
    { q: "How much money do I need to apply for an IPO?", a: "A little under ₹15,000 for one lot of most mainboard IPOs. SME IPOs need more than ₹2 lakh, because individuals must apply for at least two lots. SEBI’s board approved cutting that to ₹1 lakh on 22 December 2026, but the change had not taken effect by 24 December." },
    { q: "Can I apply for more than one lot to improve my chances?", a: "Not in a heavily subscribed IPO. When retail demand is higher than the shares available, allotment is by lottery and each successful applicant gets one lot. Two applications on the same PAN are rejected." },
  ];

  const url = `${site.url}/ipos/upcoming-ipo`;
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: "Upcoming IPO List: Dates, Price Bands & Lot Size",
      description: "Upcoming IPOs in India with dates, price bands, lot sizes and minimum amounts, plus allotment and listing dates, IPOs expected in 2027 and how to apply.",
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
        { "@type": "ListItem", position: 3, name: "Upcoming IPOs", item: url },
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
            <span className="text-ink-soft font-medium">Upcoming IPOs</span>
          </nav>
          <h1 className="font-display text-3xl sm:text-[2.6rem] font-semibold text-ink tracking-tight leading-[1.08]">
            Upcoming IPOs in India: this week and next
          </h1>
          <p className="mt-3 text-base sm:text-lg text-ink-soft leading-relaxed max-w-[68ch]">{calendar}</p>
        </div>
      </section>

      <section className="py-10 sm:py-12 bg-paper-2/40">
        <div className="container-main max-w-[960px] space-y-10">
          {current.length > 0 && (
            <div>
              <h2 className="font-display text-xl sm:text-2xl font-semibold text-ink mb-4">IPO dates, price bands and lot sizes</h2>
              <IpoCardGrid ipos={current} />
              <div className="mt-4 overflow-x-auto rounded-[20px] border border-line bg-white">
                <table className="w-full min-w-[860px] text-sm">
                  <thead>
                    <tr className="text-left text-xs text-ink-faint border-b border-line">
                      {["IPO", "Price band", "One lot", "Minimum amount", "Opens", "Closes", "Allotment", "Listing"].map((h) => (
                        <th key={h} className="px-4 py-3 font-medium">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {current.map((i) => (
                      <tr key={i.slug} className="border-b border-line last:border-0">
                        <td className="px-4 py-3 font-medium text-ink">
                          <Link href={`/ipos/${i.slug}`} className="underline decoration-line-strong underline-offset-2 hover:text-gold-ink">{i.name}</Link>
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap">{i.priceBand}</td>
                        <td className="px-4 py-3 whitespace-nowrap">{i.lotSize} shares</td>
                        <td className="px-4 py-3 whitespace-nowrap">₹{(i.lotSize * i.upperPrice * (i.type === "SME" ? 2 : 1)).toLocaleString("en-IN")}</td>
                        {(["open", "close", "allot", "list"] as const).map((k) => (
                          <td key={k} className="px-4 py-3 whitespace-nowrap">{i.dates ? shortDate(i.dates[k]) : "—"}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {groups.awaiting.length > 0 && (
            <div>
              <h2 className="font-display text-xl sm:text-2xl font-semibold text-ink mb-4">Closed, listing soon</h2>
              <IpoCardGrid ipos={groups.awaiting} />
            </div>
          )}

          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
              <h2 className="font-display text-xl sm:text-2xl font-semibold text-ink">Big IPOs expected in 2027</h2>
              <Link href="/ipos/upcoming-ipo-2027" className="text-xs font-semibold text-gold-ink hover:underline">Full 2027 list →</Link>
            </div>
            <ul className="rounded-[20px] border border-line bg-white divide-y divide-line">
              {IPO_PIPELINE.filter((p) => p.slug).map((p) => (
                <li key={p.name} className="p-4 sm:px-5 flex flex-wrap justify-between gap-x-6 gap-y-1 text-sm">
                  <Link href={`/ipos/${p.slug}`} className="font-semibold text-ink hover:text-gold-ink">{p.name}</Link>
                  <span className="text-ink-soft">{p.window}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[24px] border border-line bg-white p-6 sm:p-7">
            <h2 className="font-display text-xl sm:text-2xl font-semibold text-ink mb-4">How to apply for an upcoming IPO</h2>
            <ol className="space-y-3.5 text-sm text-ink-soft">
              {STEPS.map((s, i) => (
                <li key={s.title} className="flex gap-3">
                  <span className="h-6 w-6 rounded-full bg-gold-soft text-gold-ink font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">{i + 1}</span>
                  <div>
                    <p className="font-semibold text-ink">{s.title}</p>
                    <p className="mt-0.5 leading-relaxed">{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div>
            <h2 className="font-display text-xl font-semibold text-ink mb-3">More IPO pages</h2>
            <div className="flex flex-wrap gap-2 text-xs font-semibold">
              {[["All IPOs", "/ipos"], ["IPO GMP explained", "/ipos/ipo-gmp-today"], ["Check IPO allotment", "/ipos/ipo-allotment-status"], ["Mainboard vs SME IPO", "/ipos/mainboard-vs-sme-ipo"], ["IPOs compared", "/ipos/best-upcoming-ipos-2026"], ["Jio share price and listing", "/ipos/reliance-jio-ipo"], ["NSE share price and listing", "/ipos/nse-ipo"], ["OYO share price and listing", "/ipos/oyo-ipo"]].map(([label, href]) => (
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
