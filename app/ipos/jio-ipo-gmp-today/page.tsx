import type { Metadata } from "next";
import Link from "next/link";
import IpoDematCta from "@/components/IpoDematCta";
import { site } from "@/lib/site";
import FaqAccordion from "@/components/FaqAccordion";

export const metadata: Metadata = {
  title: { absolute: "Jio IPO GMP vs Actual Listing: ₹1,119 Issue to ₹1,358 Debut (+21.4%) | CoinMind" },
  description:
    "Reliance Jio Platforms (JPL) listed on 28 Oct 2026 at ₹1,358 (+21.36% vs ₹1,119 issue price). Compare post-listing share price (~₹1,360–₹1,380) and how IPO GMP works.",
  keywords: [
    "Jio IPO GMP today",
    "Jio Platforms IPO listing gain",
    "Jio IPO listing price",
    "Jio Platforms GMP vs listing",
  ],
  alternates: { canonical: `${site.url}/ipos/jio-ipo-gmp-today` },
  openGraph: {
    locale: "en_IN",
    title: "Jio Platforms IPO GMP Recap: ₹1,119 Issue to ₹1,358 Listing Gain",
    description:
      "Jio Platforms delivered +21.36% on its Oct 28 debut and trades around ₹1,360–₹1,380 in Dec 2026. Learn how GMP math works across active IPOs.",
    url: `${site.url}/ipos/jio-ipo-gmp-today`,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Jio IPO GMP vs Actual Listing Recap",
    description: "Issue ₹1,119, debut ₹1,358 (+21.4%), Dec 2026 price ~₹1,360–₹1,380.",
    images: ["/opengraph-image"],
  },
};

export const revalidate = 3600;

const LAST_UPDATED = "18 December 2026";

const FAQS = [
  {
    q: "Is Jio Platforms IPO still tracking a GMP today?",
    a: "No—Jio Platforms listed publicly on 28 October 2026 under NSE: JPL and BSE: 545004 at ₹1,358 (+21.36% over ₹1,119). Once a stock lists on NSE/BSE, grey market premium ceases and live exchange trading replaces GMP.",
  },
  {
    q: "How did implied GMP formula apply to Jio's ₹1,119 issue price?",
    a: "Before listing, traders calculate Implied Listing Price = Upper Price Band (₹1,119) + GMP. Jio ultimately debuted at ₹1,358—a ₹239 per share (+21.36%) listing gain.",
  },
  {
    q: "Where can I check active December 2026 IPO GMPs now?",
    a: "See CoinMind's main IPO tracker for active issues including Anjali Labtech (GMP ~₹303), Carlsberg India (GMP ~₹90), and Sagar Defence Engineering (~₹27).",
  },
];

export default function JioIpoGmpTodayPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Jio IPO GMP vs Actual Listing Recap & GMP Pricing Guide",
    description:
      "Actual listing performance of Reliance Jio Platforms (₹1,119 issue to ₹1,358 debut) plus how GMP estimation works for active Indian IPOs.",
    url: `${site.url}/ipos/jio-ipo-gmp-today`,
    author: { "@type": "Person", name: site.author.fullName },
    publisher: { "@type": "Organization", name: site.name, url: site.url },
    datePublished: "2026-10-18",
    dateModified: "2026-12-18",
    mainEntityOfPage: `${site.url}/ipos/jio-ipo-gmp-today`,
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
            <span className="text-ink-soft font-medium">GMP Recap</span>
          </nav>

          <h1 className="font-display text-3xl sm:text-[2.5rem] font-semibold text-ink tracking-tight leading-[1.08]">
            Jio IPO GMP vs Actual Listing: ₹1,119 Issue to ₹1,358 Debut
          </h1>
          <p className="mt-3 text-base text-ink-soft leading-relaxed">
            Updated {LAST_UPDATED} · Jio Platforms (NSE: JPL / BSE: 545004) moved from grey market speculation into live trading on 28 October 2026.
          </p>
        </div>
      </section>

      <section className="py-10 bg-paper-2/40">
        <div className="container-main max-w-[900px] space-y-6">
          <div className="rounded-[24px] bg-ink text-white p-6 sm:p-7">
            <p className="text-xs font-bold uppercase tracking-wider text-gold mb-1">Verified Listing Outcome</p>
            <p className="font-display text-2xl sm:text-3xl font-semibold text-white">
              Listed at ₹1,358 (+21.36% over ₹1,119 Issue)
            </p>
            <p className="text-sm text-white/75 mt-2 leading-relaxed">
              GMP applies only prior to listing. In mid-December 2026, JPL shares trade actively around <strong>~₹1,360–₹1,380</strong> on NSE and BSE.
            </p>
            <div className="mt-4 flex flex-wrap gap-2 text-xs">
              <Link href="/ipos/reliance-jio-ipo" className="rounded-full bg-gold text-ink px-4 py-1.5 font-bold">
                Full Jio Share Recap
              </Link>
              <Link href="/ipos/ipo-gmp-today" className="rounded-full bg-white/15 text-white px-4 py-1.5 font-semibold">
                Live Dec 2026 GMP Desk
              </Link>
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
