import type { Metadata } from "next";
import Link from "next/link";
import IpoDematCta from "@/components/IpoDematCta";
import { site } from "@/lib/site";
import { OFFICIAL_REGISTRARS } from "@/lib/ipo-data";
import FaqAccordion from "@/components/FaqAccordion";

export const metadata: Metadata = {
  title: { absolute: "Jio IPO Allotment Status & KFintech Portal Guide | CoinMind" },
  description:
    "Jio Platforms (NSE: JPL / BSE: 545004) completed allotment on 26 Oct 2026 via KFintech ahead of its ₹1,358 Oct 28 listing. Official BSE, NSE & KFintech check steps.",
  keywords: [
    "Jio IPO allotment status",
    "Jio Platforms IPO allotment status",
    "Jio IPO KFintech allotment",
    "JPL share listing status",
  ],
  alternates: { canonical: `${site.url}/ipos/jio-ipo-allotment-status` },
  openGraph: {
    locale: "en_IN",
    title: "Jio Platforms IPO Allotment Check — KFintech, BSE & NSE Portal Guide",
    description:
      "Jio Platforms (JPL) finalized allotment 26 Oct 2026 on KFintech before listing at ₹1,358 (+21.36%). Check archive lookup steps & live share details.",
    url: `${site.url}/ipos/jio-ipo-allotment-status`,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Jio Platforms IPO Allotment Status — Official Portals",
    description: "Verify Jio IPO allotment records via KFintech (ris.kfintech.com) or BSE India.",
    images: ["/opengraph-image"],
  },
};

export const revalidate = 3600;

const LAST_UPDATED = "18 December 2026";

const REGISTRAR_STEPS = [
  "Open KFin Technologies' official IPO allotment portal: ris.kfintech.com/ipostatus/.",
  "Select 'Jio Platforms Limited' from the company issue dropdown.",
  "Choose PAN, Application Number, or DP/Client ID to view share allocation records.",
  "Enter captcha and submit to verify shares applied vs allotted.",
];

const BSE_STEPS = [
  "Visit BSE Status of Issue Application: bseindia.com/investors/appli_check.aspx.",
  "Select 'Equity' under Issue Type and choose Jio Platforms Limited.",
  "Enter your PAN or IPO Application Number, solve captcha, and click Search.",
];

const FAQS = [
  {
    q: "Was Reliance Jio Platforms IPO allotment declared via KFintech or Link Intime?",
    a: "Jio Platforms finalized basis of allotment on 26 October 2026 via KFin Technologies (KFintech) ahead of its 28 October 2026 debut at ₹1,358 (NSE: JPL / BSE: 545004).",
  },
  {
    q: "What is Reliance Jio Platforms' current share price in December 2026?",
    a: "Shares listed at ₹1,358 (+21.36% over ₹1,119 issue price) and trade near ₹1,360–₹1,380 on NSE (JPL) and BSE (545004) in mid-December 2026.",
  },
  {
    q: "Which portals are safe for checking any new IPO allotment status?",
    a: "Use only the official registrar named in the RHP (MUFG Intime or KFintech), BSE India's Issue Application Status page, or NSE's bid-verification portal using your PAN.",
  },
];

export default function JioIpoAllotmentStatusPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Jio Platforms IPO Allotment Status — KFintech, BSE & NSE Check Guide",
    description:
      "Official steps for Jio Platforms (JPL) IPO allotment verification via KFintech & BSE, updated with Oct 28 listing results.",
    url: `${site.url}/ipos/jio-ipo-allotment-status`,
    author: { "@type": "Person", name: site.author.fullName },
    publisher: { "@type": "Organization", name: site.name, url: site.url },
    datePublished: "2026-10-18",
    dateModified: "2026-12-18",
    mainEntityOfPage: `${site.url}/ipos/jio-ipo-allotment-status`,
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  };

  return (
    <div className="bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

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
            <span className="text-xs text-ink-faint sm:ml-auto">Verified {LAST_UPDATED}</span>
          </div>

          <h1 className="font-display text-3xl sm:text-[2.5rem] font-semibold text-ink tracking-tight leading-[1.08]">
            Jio IPO Allotment Status: KFintech, BSE &amp; NSE Check Guide
          </h1>
          <p className="mt-3 text-base sm:text-lg text-ink-soft leading-relaxed">
            Jio Platforms Limited (NSE: JPL / BSE: 545004) finalized allotment on 26 October 2026 via KFintech and debuted at ₹1,358 (+21.36% vs ₹1,119 issue price). Follow these official steps for allotment lookup or checking active December 2026 IPOs.
          </p>
        </div>
      </section>

      <section className="py-10 bg-paper-2/40">
        <div className="container-main max-w-[900px] space-y-6">
          <div className="rounded-[24px] bg-white border border-line border-l-4 border-l-gold p-5 sm:p-6">
            <p className="text-sm text-ink leading-relaxed">
              <strong>Current Status (Dec 2026):</strong> Jio Platforms is already listed and trading around <strong>~₹1,360–₹1,380</strong>. Looking for active December IPOs? Check{" "}
              <Link href="/ipos/carlsberg-india-ipo" className="text-gold-ink font-semibold underline">Carlsberg India</Link>,{" "}
              <Link href="/ipos/anjali-labtech-ipo" className="text-gold-ink font-semibold underline">Anjali Labtech</Link>, or{" "}
              <Link href="/ipos/oyo-ipo" className="text-gold-ink font-semibold underline">OYO (PRISMOYO)</Link>.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="rounded-[24px] bg-white border border-line p-6">
              <h2 className="font-display text-lg font-semibold text-ink mb-3">1. Check via KFintech Portal</h2>
              <ol className="space-y-2.5 text-sm text-ink-soft mb-4">
                {REGISTRAR_STEPS.map((s, i) => (
                  <li key={i} className="flex gap-2.5">
                    <span className="h-5 w-5 rounded-full bg-gold-soft text-gold-ink font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">{i + 1}</span>
                    <span>{s}</span>
                  </li>
                ))}
              </ol>
              <a href={OFFICIAL_REGISTRARS.kfintech.url} target="_blank" rel="noopener noreferrer" className="inline-flex rounded-full bg-ink text-white px-4 py-2 text-xs font-semibold hover:opacity-90">
                Open KFintech Portal ↗
              </a>
            </div>

            <div className="rounded-[24px] bg-white border border-line p-6">
              <h2 className="font-display text-lg font-semibold text-ink mb-3">2. Check via BSE India</h2>
              <ol className="space-y-2.5 text-sm text-ink-soft mb-4">
                {BSE_STEPS.map((s, i) => (
                  <li key={i} className="flex gap-2.5">
                    <span className="h-5 w-5 rounded-full bg-gold-soft text-gold-ink font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">{i + 1}</span>
                    <span>{s}</span>
                  </li>
                ))}
              </ol>
              <a href={OFFICIAL_REGISTRARS.bse.url} target="_blank" rel="noopener noreferrer" className="inline-flex rounded-full bg-paper-2 border border-line text-ink px-4 py-2 text-xs font-semibold hover:border-line-strong">
                Open BSE Status Page ↗
              </a>
            </div>
          </div>

          <IpoDematCta />

          <div className="rounded-[24px] bg-white border border-line p-6 sm:p-7">
            <h2 className="font-display text-xl font-semibold text-ink mb-4">Frequently Asked Questions</h2>
            <FaqAccordion items={FAQS} />
          </div>
        </div>
      </section>
    </div>
  );
}
