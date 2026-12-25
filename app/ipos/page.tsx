import type { Metadata } from "next";
import Link from "next/link";
import IpoGmpTracker from "@/components/IpoGmpTracker";
import IpoCardGrid from "@/components/IpoCardGrid";
import { describeCalendar, getLiveIpos, groupIpos } from "@/lib/ipo-live";
import { site } from "@/lib/site";
import { authorRef, publisherRef } from "@/lib/ld";
import FaqAccordion from "@/components/FaqAccordion";

export const metadata: Metadata = {
  title: { absolute: "IPO Calendar 2026–27: Open & Upcoming IPOs | CoinMind" },
  description:
    "IPO calendar for India: which IPOs are open today, what opens next and how recent listings trade, with price bands, lot sizes and allotment dates.",
  keywords: ["IPO", "IPO calendar", "IPO open today", "upcoming IPO", "IPO list", "new IPO", "IPO listing today", "IPO subscription status"],
  alternates: { canonical: `${site.url}/ipos` },
  openGraph: {
    locale: "en_IN",
    title: "IPO Calendar 2026–27: Open & Upcoming IPOs",
    description:
      "IPO calendar for India: which IPOs are open today, what opens next and how recent listings trade, with price bands, lot sizes and allotment dates.",
    url: `${site.url}/ipos`,
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: "IPO Calendar 2026–27: Open & Upcoming IPOs",
    description:
      "IPO calendar for India: which IPOs are open today, what opens next and how recent listings trade, with price bands, lot sizes and allotment dates.",
    images: ["/opengraph-image.png"],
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
    name: "IPO calendar 2026–27: open, upcoming and listed IPOs in India",
    description: "Open and upcoming Indian IPOs with price bands, lot sizes, subscription, allotment and listing dates.",
    url: `${site.url}/ipos`,
    author: authorRef(),
    publisher: publisherRef(),
    dateModified: "2026-12-24",
  };

  return (
    <div className="bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Minimal Coin Header */}
      <section className="py-10 sm:py-12 border-b border-line bg-white">
        <div className="container-main">
          <h1 className="font-display text-3xl sm:text-[2.75rem] font-semibold text-ink tracking-tight leading-[1.08]">
            IPO calendar: open, upcoming and listed IPOs in India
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
              How to apply for an IPO in India
            </h2>
            <ol className="space-y-3.5 text-sm text-ink-soft">
              {[
                { step: "1", title: "Open a demat account", body: "You need a PAN and a demat account with a SEBI-registered broker or bank." },
                { step: "2", title: "Keep the money in your bank account", body: "The amount is blocked when you apply through UPI or your bank (ASBA). It leaves your account only if you are allotted shares." },
                { step: "3", title: "Apply while the issue is open", body: "Choose the IPO in your broker’s app, enter the number of lots and approve the UPI request before 5 PM on the closing day." },
                { step: "4", title: "Check allotment", body: "Use your PAN on the website of the registrar named in the prospectus, or on BSE or NSE. Allotment usually comes one working day after the issue closes." },
                { step: "5", title: "Wait for listing", body: "Shares list three working days after the issue closes. Allotted shares reach your demat account the day before, and blocked money for the rest is released." },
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
              Common questions
            </h2>
            <FaqAccordion
              items={[
                {
                  q: "Which IPOs are open today?",
                  a: calendar,
                },
                {
                  q: "How do I check confirmed IPO open and close dates?",
                  a: "Read the company's red herring prospectus on the SEBI, BSE or NSE website. It carries the opening and closing dates. The price band is advertised at least two working days before the issue opens.",
                },
                {
                  q: "Why does this calendar not show GMP?",
                  a: "Grey market premium comes from unregulated dealers and cannot be verified. SEBI told exchanges, brokers and other regulated entities on 16 December 2026 not to publish it. We show price band, subscription and listing price instead.",
                },
                {
                  q: "What is the minimum investment for a mainboard IPO?",
                  a: "Usually a little under ₹15,000, which is one lot at the upper price. The company sets the lot size. SME IPOs need more than ₹2 lakh, because individuals must apply for at least two lots.",
                },
                {
                  q: "How is retail IPO allotment decided?",
                  a: "If there are more retail applicants than lots available, a computer draw decides who gets one lot. Applying for more lots does not improve your chance in that draw.",
                },
              ]}
            />
          </section>
        </div>
      </section>
    </div>
  );
}
