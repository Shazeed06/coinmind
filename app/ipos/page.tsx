import type { Metadata } from "next";
import Link from "next/link";
import IpoGmpTracker from "@/components/IpoGmpTracker";
import IpoCardGrid from "@/components/IpoCardGrid";
import { describeCalendar, getLiveIpos, groupIpos } from "@/lib/ipo-live";
import { site } from "@/lib/site";
import FaqAccordion from "@/components/FaqAccordion";

export const metadata: Metadata = {
  title: { absolute: "IPO Calendar 2026–27: Open, Upcoming & Listed IPOs in India | CoinMind" },
  description:
    "See which IPOs are open today, what opens next, and how recent listings are trading. Price bands, lot sizes, subscription, allotment and listing dates in one table.",
  keywords: ["IPO", "IPO calendar", "IPO open today", "upcoming IPO", "IPO list", "new IPO", "IPO listing today", "IPO subscription status"],
  alternates: { canonical: `${site.url}/ipos` },
  openGraph: {
    locale: "en_IN",
    title: "IPO Calendar 2026–27: Open, Upcoming & Listed IPOs in India",
    description:
      "See which IPOs are open today, what opens next, and how recent listings are trading. Price bands, lot sizes, subscription, allotment and listing dates in one table.",
    url: `${site.url}/ipos`,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: "IPO Calendar 2026–27: Open, Upcoming & Listed IPOs in India",
    description:
      "See which IPOs are open today, what opens next, and how recent listings are trading. Price bands, lot sizes, subscription, allotment and listing dates in one table.",
    images: ["/opengraph-image"],
  },
};

export default async function IposPage() {
  const ipos = await getLiveIpos();
  const groups = groupIpos(ipos);
  const calendar = describeCalendar(groups);
  const current = [...groups.open, ...groups.upcoming];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "IPO Calendar 2026–27: Open, Upcoming and Listed IPOs in India",
    description: "Open and upcoming Indian IPOs with price bands, lot sizes, subscription, allotment and listing dates.",
    url: `${site.url}/ipos`,
    author: { "@type": "Person", name: site.author.fullName, url: `${site.url}/authors/${site.author.slug}` },
    publisher: { "@type": "Organization", name: site.name, url: site.url },
    dateModified: "2026-12-24",
  };

  return (
    <div className="bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Minimal Coin Header */}
      <section className="py-10 sm:py-12 border-b border-line bg-white">
        <div className="container-main">
          <h1 className="font-display text-3xl sm:text-[2.75rem] font-semibold text-ink tracking-tight leading-[1.08]">
            IPO Calendar: Open, Upcoming and Listed IPOs in India
          </h1>
          <p className="mt-3 text-base sm:text-lg text-ink-soft max-w-[68ch] leading-relaxed">{calendar}</p>
          <div className="mt-5 flex flex-wrap gap-2 text-xs font-medium text-ink-soft">
            <Link href="/ipos/upcoming-ipo" className="rounded-full bg-paper-2 border border-line px-3.5 py-1.5 hover:border-line-strong text-ink font-semibold">
              Upcoming IPOs
            </Link>
            <Link href="/ipos/upcoming-ipo-2027" className="rounded-full bg-paper-2 border border-line px-3.5 py-1.5 hover:border-line-strong text-ink font-semibold">
              IPO list 2027
            </Link>
            <Link href="/ipos/best-upcoming-ipos-2026" className="rounded-full bg-paper-2 border border-line px-3.5 py-1.5 hover:border-line-strong text-ink font-semibold">
              IPOs compared
            </Link>
            <Link href="/ipos/ipo-allotment-status" className="rounded-full bg-paper-2 border border-line px-3.5 py-1.5 hover:border-line-strong text-ink font-semibold">
              Allotment status
            </Link>
            <Link href="/ipos/ipo-gmp-today" className="rounded-full bg-paper-2 border border-line px-3.5 py-1.5 hover:border-line-strong text-ink font-semibold">
              IPO GMP
            </Link>
            <Link href="/ipos/mainboard-vs-sme-ipo" className="rounded-full bg-paper-2 border border-line px-3.5 py-1.5 hover:border-line-strong text-ink font-semibold">
              Mainboard vs SME
            </Link>
          </div>
        </div>
      </section>

      <section className="py-10 sm:py-12 bg-paper-2/40">
        <div className="container-main space-y-10">
          <IpoGmpTracker ipos={ipos} />

          {current.length > 0 && (
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
                <h2 className="font-display text-xl sm:text-2xl font-semibold text-ink">Open and upcoming IPOs</h2>
                <Link href="/ipos/upcoming-ipo-2027" className="text-xs font-semibold text-gold-ink hover:underline">
                  Expected in 2027 →
                </Link>
              </div>
              <IpoCardGrid ipos={current} />
            </div>
          )}

          {groups.awaiting.length > 0 && (
            <div>
              <h2 className="font-display text-xl sm:text-2xl font-semibold text-ink mb-4">Closed, waiting to list</h2>
              <IpoCardGrid ipos={groups.awaiting} />
            </div>
          )}

          <div>
            <h2 className="font-display text-xl sm:text-2xl font-semibold text-ink mb-4">Recently listed IPOs and their share prices</h2>
            <IpoCardGrid ipos={groups.listed} />
          </div>

          {/* Step-by-Step Guide */}
          <div className="rounded-[24px] border border-line bg-white p-6 sm:p-7">
            <h2 className="font-display text-lg sm:text-xl font-semibold text-ink mb-4">
              How to Apply for an IPO in India
            </h2>
            <ol className="space-y-3.5 text-sm text-ink-soft">
              {[
                { step: "1", title: "Open a Demat + Trading Account", body: "You need an active SEBI-registered Demat account and PAN before applying for any mainboard or SME IPO." },
                { step: "2", title: "Link your bank account (ASBA / UPI)", body: "IPO bids block money via ASBA or UPI mandates rather than debiting immediately. Funds leave your account only if allotted." },
                { step: "3", title: "Bid during the official RHP window", body: "Log in to your broker app → IPO section → Select the issue → Choose lot size → Approve your UPI mandate or ASBA request before cut-off time." },
                { step: "4", title: "Check basis of allotment", body: "Verify allotment strictly on BSE, NSE, or the RHP registrar portal (MUFG Intime / KFintech / Bigshare) using your PAN." },
                { step: "5", title: "Demat credit & listing day", body: "Under SEBI's T+3 rule, shares are credited one day before listing and unallotted mandates are released automatically." },
              ].map((item) => (
                <li key={item.step} className="flex gap-3">
                  <span className="h-6 w-6 rounded-full bg-gold-soft text-gold-ink font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                    {item.step}
                  </span>
                  <div>
                    <p className="font-semibold text-ink">{item.title}</p>
                    <p className="mt-0.5 leading-relaxed">{item.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* FAQs */}
          <section className="rounded-[24px] border border-line bg-white p-6 sm:p-7 space-y-4">
            <h2 className="font-display text-xl sm:text-2xl font-semibold text-ink">
              Frequently Asked Questions
            </h2>
            <FaqAccordion
              items={[
                {
                  q: "Which IPOs are open today?",
                  a: calendar,
                },
                {
                  q: "How do I check confirmed IPO open and close dates?",
                  a: "Confirmed dates and price bands are published in a company's Red Herring Prospectus (RHP) and BSE/NSE public issue circulars 3 to 5 working days before opening.",
                },
                {
                  q: "What is IPO GMP (Grey Market Premium)?",
                  a: "GMP is an informal, unregulated off-market premium quoted ahead of listing. It reflects speculative sentiment rather than guaranteed listing-day performance.",
                },
                {
                  q: "What is the minimum investment for a mainboard IPO?",
                  a: "SEBI sizes mainboard retail lots around ₹14,000–₹15,000 at the upper price band based on the lot quantity declared in the RHP.",
                },
                {
                  q: "How is retail IPO allotment decided?",
                  a: "When retail demand exceeds the reserved quota, allotment proceeds by a computerised random lottery ensuring equal odds per valid PAN application for one minimum lot.",
                },
              ]}
            />
          </section>
        </div>
      </section>
    </div>
  );
}
