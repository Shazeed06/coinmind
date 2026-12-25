import type { Metadata } from "next";
import Link from "next/link";
import IpoDematCta from "@/components/IpoDematCta";
import { site } from "@/lib/site";
import { authorRef, publisherRef } from "@/lib/ld";
import { OFFICIAL_REGISTRARS } from "@/lib/ipo-data";
import FaqAccordion from "@/components/FaqAccordion";

const TITLE = "Jio IPO Allotment Status: Check by PAN";
const DESCRIPTION =
  "Jio IPO allotment was finalised on 26 October 2026 by KFintech. See how to check it by PAN, how many applicants got shares, and where to look now.";

export const metadata: Metadata = {
  title: { absolute: `${TITLE} | CoinMind` },
  description: DESCRIPTION,
  keywords: [
    "Jio IPO allotment status",
    "Jio Platforms IPO allotment status",
    "Jio IPO allotment KFintech",
    "Jio IPO allotment check by PAN",
  ],
  alternates: { canonical: `${site.url}/ipos/jio-ipo-allotment-status` },
  openGraph: {
    locale: "en_IN",
    title: TITLE,
    description: DESCRIPTION,
    url: `${site.url}/ipos/jio-ipo-allotment-status`,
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
const KFINTECH_STATUS_URL = "https://ipostatus.kfintech.com/";

const KFINTECH_STEPS = [
  "Open ipostatus.kfintech.com, KFintech's official page.",
  "Choose Jio Platforms under Select IPO, if it is still in the list.",
  "Choose PAN, Application No or Demat Account, and type the number.",
  "Enter the captcha and submit. The Allotted number is the shares you got.",
];

const DEMAT_STEPS = [
  "Open your broker app or your CDSL or NSDL account.",
  "Open the demat statement or holdings for October 2026.",
  "Look for Jio Platforms, ISIN INE0BJO01010, credited around 27 October 2026.",
  "If it is not there, you were not allotted shares, or you have sold them since.",
];

const FAQS = [
  {
    q: "Who is the registrar of the Jio IPO?",
    a: "KFin Technologies, known as KFintech. MUFG Intime and Bigshare do not hold Jio IPO results.",
  },
  {
    q: "I did not get Jio shares and my money is still blocked. What should I do?",
    a: "The deadline to release the money was 27 October 2026. Complain to the bank that holds it, then to KFintech, and then on SEBI's SCORES website. A bank that releases the money late owes you ₹100 a day or 15% a year on the amount, whichever is higher.",
  },
  {
    q: "Can I still buy Jio shares?",
    a: "Yes. Jio Platforms trades on NSE as JPL and on BSE under code 545004. You can buy one share or more through any broker.",
  },
];

function Steps({ items }: { items: string[] }) {
  return (
    <ol className="space-y-2.5 text-sm text-ink-soft mb-4">
      {items.map((step, i) => (
        <li key={step} className="flex gap-2.5">
          <span className="h-5 w-5 rounded-full bg-gold-soft text-gold-ink font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">{i + 1}</span>
          <span>{step}</span>
        </li>
      ))}
    </ol>
  );
}

export default function JioIpoAllotmentStatusPage() {
  const pageUrl = `${site.url}/ipos/jio-ipo-allotment-status`;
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
        { "@type": "ListItem", position: 4, name: "Allotment Status", item: pageUrl },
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
            <span className="text-ink-soft font-medium">Allotment Status</span>
          </nav>

          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="rounded-full bg-ink text-white px-3 py-1 text-[11px] font-bold uppercase tracking-wider">
              Allotted 26 Oct 2026 · Listed 28 Oct
            </span>
            <span className="text-xs text-ink-faint sm:ml-auto">Last updated: {LAST_UPDATED}</span>
          </div>

          <h1 className="font-display text-3xl sm:text-[2.5rem] font-semibold text-ink tracking-tight leading-[1.08]">
            Jio IPO allotment status: how to check it
          </h1>
          <p className="mt-3 text-base sm:text-lg text-ink-soft leading-relaxed">
            Jio IPO allotment was finalised on 26 October 2026 by the registrar KFintech. Shares reached demat accounts on 27 October and listed at ₹1,358 on 28 October. To check your result, enter your PAN on KFintech&apos;s site. If Jio is no longer in its list, your October demat statement shows the shares.
          </p>
        </div>
      </section>

      <section className="py-10 bg-paper-2/40">
        <div className="container-main max-w-[900px] space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="rounded-[24px] bg-white border border-line p-6">
              <h2 className="font-display text-lg font-semibold text-ink mb-3">Check Jio IPO allotment on KFintech</h2>
              <Steps items={KFINTECH_STEPS} />
              <div className="flex flex-wrap gap-2">
                <a href={KFINTECH_STATUS_URL} target="_blank" rel="noopener noreferrer" className="inline-flex rounded-full bg-ink text-white px-4 py-2 text-xs font-semibold hover:opacity-90">
                  Open the KFintech page
                </a>
                <a href={OFFICIAL_REGISTRARS.bse.url} target="_blank" rel="noopener noreferrer" className="inline-flex rounded-full bg-paper-2 border border-line text-ink px-4 py-2 text-xs font-semibold hover:border-line-strong">
                  Open the BSE page
                </a>
              </div>
            </div>

            <div className="rounded-[24px] bg-white border border-line p-6">
              <h2 className="font-display text-lg font-semibold text-ink mb-3">Find Jio shares in your demat account</h2>
              <Steps items={DEMAT_STEPS} />
            </div>
          </div>

          <div className="rounded-[24px] bg-white border border-line p-6 sm:p-7">
            <h2 className="font-display text-xl font-semibold text-ink mb-2">How many people got Jio IPO shares?</h2>
            <p className="text-sm text-ink-soft leading-relaxed">
              The Jio IPO had about 1.29 crore applications, and 13,96,809 applicants got shares. That is roughly 1 in 9. The retail part was subscribed 2.72 times on the last day. The smallest allotment was one lot of 12 shares, worth ₹13,428 at the ₹1,119 issue price.
            </p>
            <p className="mt-3 text-sm text-ink-soft leading-relaxed">
              Source:{" "}
              <a href="https://www.chittorgarh.com/ipo/jio-platforms-ipo/3152/" target="_blank" rel="noopener noreferrer" className="text-gold-ink underline underline-offset-2">Chittorgarh, Jio Platforms IPO</a>.
              {" "}Checking a different IPO? Use the{" "}
              <Link href="/ipos/ipo-allotment-status" className="text-gold-ink underline underline-offset-2">IPO allotment status guide</Link>, which lists current IPOs and their registrars.
            </p>
          </div>

          <div className="rounded-[24px] bg-white border border-line p-6 sm:p-7">
            <h2 className="font-display text-xl font-semibold text-ink mb-4">Jio IPO allotment: common questions</h2>
            <FaqAccordion items={FAQS} />
          </div>

          <div className="rounded-[24px] bg-white border border-line p-6">
            <h2 className="font-display text-base font-semibold text-ink mb-3">Related pages</h2>
            <div className="flex flex-wrap gap-2 text-xs">
              <Link href="/ipos/reliance-jio-ipo" className="rounded-full bg-paper-2 border border-line px-3.5 py-1.5 font-semibold text-ink hover:border-line-strong">Jio share price and results</Link>
              <Link href="/ipos/jio-ipo-gmp-today" className="rounded-full bg-paper-2 border border-line px-3.5 py-1.5 font-semibold text-ink hover:border-line-strong">Jio IPO GMP before listing</Link>
              <Link href="/ipos/ipo-allotment-status#money-blocked" className="rounded-full bg-paper-2 border border-line px-3.5 py-1.5 font-semibold text-ink hover:border-line-strong">IPO money still blocked?</Link>
              <Link href="/ipos/upcoming-ipo" className="rounded-full bg-paper-2 border border-line px-3.5 py-1.5 font-semibold text-ink hover:border-line-strong">Upcoming IPOs and dates</Link>
            </div>
          </div>

          <IpoDematCta />
        </div>
      </section>
    </div>
  );
}
