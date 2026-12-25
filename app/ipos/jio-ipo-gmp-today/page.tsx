import type { Metadata } from "next";
import Link from "next/link";
import IpoDematCta from "@/components/IpoDematCta";
import { site } from "@/lib/site";
import { authorRef, publisherRef } from "@/lib/ld";
import FaqAccordion from "@/components/FaqAccordion";

const TITLE = "Jio IPO GMP: ₹244 Before Listing at ₹1,358";
const DESCRIPTION =
  "The last reported Jio IPO GMP was ₹244 on 27 Oct 2026, which pointed to ₹1,363. Jio shares listed the next day at ₹1,358, against a ₹1,119 issue price.";

export const metadata: Metadata = {
  title: { absolute: `${TITLE} | CoinMind` },
  description: DESCRIPTION,
  keywords: [
    "Jio IPO GMP",
    "Jio Platforms IPO GMP",
    "Jio IPO GMP history",
    "Jio IPO listing gain",
  ],
  alternates: { canonical: `${site.url}/ipos/jio-ipo-gmp-today` },
  openGraph: {
    locale: "en_IN",
    title: TITLE,
    description: DESCRIPTION,
    url: `${site.url}/ipos/jio-ipo-gmp-today`,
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

/** Grey market premium as reported in dated news articles, against the ₹1,119 issue price. */
const REPORTED_GMP = [
  { date: "26 Oct 2026", gmp: "₹247", implied: "₹1,366", source: "IPO Guru", href: "https://www.ipoguru.in/news/jio-platforms-ipo-listing-28-october-gmp" },
  { date: "27 Oct 2026", gmp: "₹244", implied: "₹1,363", source: "Free Press Journal", href: "https://www.freepressjournal.in/business/jio-shares-may-list-at-21-premium-as-gmp-reaches-244-ahead-of-debut" },
];

const FAQS = [
  {
    q: "Is there a Jio IPO GMP today?",
    a: "No. Grey market premium is quoted only before a share lists. Jio Platforms has traded on NSE and BSE since 28 October 2026, so only its market price matters now.",
  },
  {
    q: "How much did Jio IPO investors gain on listing?",
    a: "Jio Platforms opened ₹239 above the ₹1,119 issue price. On one lot of 12 shares that was ₹2,868 before tax and charges.",
  },
  {
    q: "Does a high GMP mean a share will list higher?",
    a: "Not always. GMP is an unofficial quote from a few dealers, and it can change within hours. The Jio GMP was close to the real listing price, but other IPOs have opened far from theirs.",
  },
];

export default function JioIpoGmpTodayPage() {
  const pageUrl = `${site.url}/ipos/jio-ipo-gmp-today`;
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
        { "@type": "ListItem", position: 3, name: "Jio IPO", item: `${site.url}/ipos/reliance-jio-ipo` },
        { "@type": "ListItem", position: 4, name: "Jio IPO GMP", item: pageUrl },
      ],
    },
  ];

  return (
    <div className="bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="py-10 sm:py-12 border-b border-line bg-white">
        <div className="container-main max-w-[900px]">
          <nav className="flex items-center gap-1.5 text-xs sm:text-sm text-ink-faint mb-5 flex-wrap">
            <Link href="/" className="hover:text-gold-ink">Home</Link>
            <span>›</span>
            <Link href="/ipos" className="hover:text-gold-ink">IPO Tracker</Link>
            <span>›</span>
            <Link href="/ipos/reliance-jio-ipo" className="hover:text-gold-ink">Jio IPO</Link>
            <span>›</span>
            <span className="text-ink-soft font-medium">Jio IPO GMP</span>
          </nav>

          <h1 className="font-display text-3xl sm:text-[2.5rem] font-semibold text-ink tracking-tight leading-[1.08]">
            Jio IPO GMP: last premium and actual listing price
          </h1>
          <p className="mt-3 text-base sm:text-lg text-ink-soft leading-relaxed">
            Jio IPO has no GMP now, because Jio Platforms is already listed. The last reported GMP was ₹244 on 27 October 2026, which pointed to a listing price of ₹1,363. The shares opened the next day at ₹1,358, 21.36% above the ₹1,119 issue price and ₹5 below what the GMP suggested.
          </p>
          <p className="mt-2 text-xs text-ink-faint">Last updated: {LAST_UPDATED}</p>
        </div>
      </section>

      <section className="py-10 bg-paper-2/40">
        <div className="container-main max-w-[900px] space-y-6">
          <div className="rounded-[24px] bg-white border border-line overflow-hidden">
            <div className="p-6 sm:p-7">
              <h2 className="font-display text-xl font-semibold text-ink mb-2">Jio IPO GMP against the actual listing</h2>
              <p className="text-sm text-ink-soft leading-relaxed">
                Add the GMP to the ₹1,119 issue price to get the listing price it pointed to.
              </p>
            </div>
            <div className="overflow-x-auto border-t border-line">
              <table className="w-full text-sm text-left">
                <thead>
                  <tr className="border-b border-line text-[11px] uppercase tracking-wider text-ink-faint bg-paper-2/40">
                    <th className="px-6 py-3">Date</th>
                    <th className="px-4 py-3">Reported GMP</th>
                    <th className="px-4 py-3">Price it pointed to</th>
                    <th className="px-6 py-3">Reported by</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {REPORTED_GMP.map((row) => (
                    <tr key={row.date}>
                      <th scope="row" className="px-6 py-3 font-medium text-ink whitespace-nowrap">{row.date}</th>
                      <td className="px-4 py-3 text-ink-soft">{row.gmp}</td>
                      <td className="px-4 py-3 text-ink-soft">{row.implied}</td>
                      <td className="px-6 py-3">
                        <a href={row.href} target="_blank" rel="noopener noreferrer" className="text-ink underline underline-offset-2">{row.source}</a>
                      </td>
                    </tr>
                  ))}
                  <tr className="bg-gold-soft/40 font-semibold text-ink">
                    <th scope="row" className="px-6 py-3 whitespace-nowrap">28 Oct 2026</th>
                    <td className="px-4 py-3">Listed</td>
                    <td className="px-4 py-3">₹1,358 (actual)</td>
                    <td className="px-6 py-3">NSE and BSE opening price</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="rounded-[24px] bg-ink text-white p-6 sm:p-7">
            <h2 className="font-display text-xl font-semibold text-white mb-2">Why this page shows old GMP figures only</h2>
            <p className="text-sm text-white/75 leading-relaxed">
              GMP is an unofficial price that no exchange checks. On 16 December 2026{" "}
              <a href="https://www.sebi.gov.in/sebi_data/attachdocs/dec-2026/1797420314167.pdf" target="_blank" rel="noopener noreferrer" className="text-white underline underline-offset-2">
                SEBI told exchanges, brokers and other regulated firms not to publish it
              </a>
              . CoinMind does not publish GMP for IPOs that have yet to list. The Jio figures are kept only to compare them with the real listing price.
            </p>
            <div className="mt-4 flex flex-wrap gap-2 text-xs">
              <Link href="/ipos/reliance-jio-ipo" className="rounded-full bg-gold text-ink px-4 py-1.5 font-bold">
                Jio share price and results
              </Link>
              <Link href="/ipos/ipo-gmp-today" className="rounded-full bg-white/15 text-white px-4 py-1.5 font-semibold">
                What IPO GMP means
              </Link>
            </div>
          </div>

          <div className="rounded-[24px] bg-white border border-line p-6 sm:p-7">
            <h2 className="font-display text-xl font-semibold text-ink mb-4">Jio IPO GMP: common questions</h2>
            <FaqAccordion items={FAQS} />
          </div>

          <div className="rounded-[24px] bg-white border border-line p-6">
            <h2 className="font-display text-base font-semibold text-ink mb-3">Related pages</h2>
            <div className="flex flex-wrap gap-2 text-xs">
              <Link href="/ipos/jio-ipo-allotment-status" className="rounded-full bg-paper-2 border border-line px-3.5 py-1.5 font-semibold text-ink hover:border-line-strong">Jio IPO allotment status</Link>
              <Link href="/ipos/ntpc-green-energy-ipo" className="rounded-full bg-paper-2 border border-line px-3.5 py-1.5 font-semibold text-ink hover:border-line-strong">NTPC Green Energy IPO GMP history</Link>
              <Link href="/ipos/upcoming-ipo" className="rounded-full bg-paper-2 border border-line px-3.5 py-1.5 font-semibold text-ink hover:border-line-strong">Upcoming IPOs and dates</Link>
              <Link href="/calculators/capital-gains" className="rounded-full bg-paper-2 border border-line px-3.5 py-1.5 font-semibold text-ink hover:border-line-strong">Capital gains tax calculator</Link>
            </div>
          </div>

          <IpoDematCta />
        </div>
      </section>
    </div>
  );
}
