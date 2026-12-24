import { AlertTriangle } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import IpoGmpTracker from "@/components/IpoGmpTracker";
import { formatPct, getLiveIpos, groupIpos } from "@/lib/ipo-live";
import IpoDematCta from "@/components/IpoDematCta";
import FaqAccordion from "@/components/FaqAccordion";

export const metadata: Metadata = {
  title: { absolute: "IPO GMP Today: What It Means, How to Calculate It & Live IPO List | CoinMind" },
  description:
    "What IPO GMP means, how to turn it into an expected listing price and gain per lot, and how recent IPOs really listed. With a live table of open and upcoming IPOs.",
  keywords: ["IPO GMP", "GMP of IPO", "IPO GMP today", "upcoming IPO GMP", "grey market premium", "GMP meaning in IPO"],
  alternates: { canonical: `${site.url}/ipos/ipo-gmp-today` },
  openGraph: {
    locale: "en_IN",
    title: "IPO GMP Today: What It Means, How to Calculate It & Live IPO List",
    description:
      "What IPO GMP means, how to turn it into an expected listing price and gain per lot, and how recent IPOs really listed. With a live table of open and upcoming IPOs.",
    url: `${site.url}/ipos/ipo-gmp-today`,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: "IPO GMP Today: What It Means, How to Calculate It & Live IPO List",
    description:
      "What IPO GMP means, how to turn it into an expected listing price and gain per lot, and how recent IPOs really listed. With a live table of open and upcoming IPOs.",
    images: ["/opengraph-image"],
  },
};

const FAQS = [
  {
    q: "Is IPO Grey Market Premium (GMP) official or regulated?",
    a: "No. GMP reflects unofficial, over-the-counter sentiment and is neither tracked nor regulated by SEBI, BSE, or NSE. Genuine GMP benchmarks apply only after a company declares an official RHP price band.",
  },
  {
    q: "How is the expected listing price calculated using GMP?",
    a: "The formula is: Estimated Listing Price = Upper Price Band + Grey Market Premium (GMP). For example, if an IPO's upper price band is ₹500 and GMP is +₹100, the implied listing price is ₹600 (+20%).",
  },
  {
    q: "Is a high GMP a guarantee of listing gains?",
    a: "No. GMP indicates informal sentiment and can change sharply before listing day based on QIB subscription demand and overall equity market conditions.",
  },
  {
    q: "How to calculate expected profit per lot from GMP?",
    a: "Multiply GMP by the RHP lot size: Estimated Lot Gain = Lot Size × GMP (subject to SEBI allotment in oversubscribed issues).",
  },
  {
    q: "Where can I check official IPO allotment status?",
    a: "Use only the official registrar named in the RHP (MUFG Intime / Link Intime, KFintech, Bigshare) or BSE India and NSE websites using your PAN or Application Number.",
  },
];

export default async function IpoGmpTodayPage() {
  const ipos = await getLiveIpos();
  const { open, upcoming, awaiting, listed } = groupIpos(ipos);
  const current = [...open, ...upcoming, ...awaiting];
  const debuts = listed.filter((i) => i.listedAt && i.upperPrice > 0);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "IPO GMP Today: What It Means and How to Calculate It",
    description:
      "What IPO GMP means, how to calculate the expected listing price and gain per lot, and how recent IPOs actually listed.",
    url: `${site.url}/ipos/ipo-gmp-today`,
    author: { "@type": "Person", name: site.author.fullName },
    publisher: { "@type": "Organization", name: site.name, url: site.url },
    datePublished: "2026-10-18",
    dateModified: "2026-12-24",
    mainEntityOfPage: `${site.url}/ipos/ipo-gmp-today`,
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
      { "@type": "ListItem", position: 2, name: "IPO Tracker", item: `${site.url}/ipos` },
      { "@type": "ListItem", position: 3, name: "IPO GMP Today", item: `${site.url}/ipos/ipo-gmp-today` },
    ],
  };

  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />

      {/* Hero */}
      <section className="section-pad bg-white border-b border-border">
        <div className="container-main max-w-[960px]">
          <nav className="flex items-center gap-1.5 text-sm text-text-muted mb-5 flex-wrap">
            <Link href="/" className="hover:text-brand">Home</Link>
            <span>›</span>
            <Link href="/ipos" className="hover:text-brand">IPO Tracker</Link>
            <span>›</span>
            <span>IPO GMP Today</span>
          </nav>

          <h1 className="font-display text-3xl sm:text-4xl text-ink tracking-tight leading-tight">
            IPO GMP Today: Meaning, Calculation and Live IPO List
          </h1>
          <p className="mt-3 text-ink-soft max-w-[720px] leading-relaxed">
            IPO GMP (grey market premium) is the extra amount unofficial dealers quote for a share before it lists. Add it to the top of the price band to get the listing price those dealers expect. A GMP of ₹20 on a ₹100 share points to ₹120.
          </p>
          <p className="mt-3 text-sm text-ink-soft max-w-[720px] leading-relaxed">
            We do not publish daily GMP figures. No exchange or regulator records them, and websites often show different numbers for the same IPO. The table below uses facts you can check: price band, subscription, allotment and listing price.
          </p>
        </div>
      </section>

      <div className="bg-paper-2/40">
        <div className="container-main max-w-[960px] py-8 sm:py-12 space-y-8">

          {/* Interactive Live GMP Tracker Tool */}
          <IpoGmpTracker ipos={ipos} />

          {/* Demat CTA Hook */}
          <IpoDematCta />

          {/* Understanding GMP Guide */}
          <div className="rounded-[24px] border border-line bg-white p-6 space-y-4">
            <h2 className="font-display text-lg text-ink">How to calculate listing gain from GMP</h2>
            <p className="text-sm text-ink-soft leading-relaxed">
              Grey Market Premium (GMP) is the unofficial rate at which IPO applications and shares are traded prior to their formal stock exchange listing. If an issue has an upper price band of <strong className="text-ink">₹500</strong> and a GMP of <strong className="text-gold-ink font-bold">+₹100</strong>, market participants expect the share to list around <strong className="text-ink">₹600 (+20%)</strong>.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div className="p-4 rounded-2xl bg-paper-2 border border-line">
                <span className="text-xs text-ink-faint uppercase font-bold tracking-wider">Formula 1</span>
                <p className="font-bold text-ink text-sm mt-1">Estimated Listing Price</p>
                <p className="text-xs text-gold-ink font-mono mt-1 font-semibold">Upper band + GMP</p>
              </div>
              <div className="p-4 rounded-2xl bg-paper-2 border border-line">
                <span className="text-xs text-ink-faint uppercase font-bold tracking-wider">Formula 2</span>
                <p className="font-bold text-ink text-sm mt-1">Expected Listing Gain (%)</p>
                <p className="text-xs text-gold-ink font-mono mt-1 font-semibold">(GMP ÷ Upper Band) × 100</p>
              </div>
              <div className="p-4 rounded-2xl bg-paper-2 border border-line">
                <span className="text-xs text-ink-faint uppercase font-bold tracking-wider">Formula 3</span>
                <p className="font-bold text-ink text-sm mt-1">Estimated Profit Per Lot</p>
                <p className="text-xs text-gold-ink font-mono mt-1 font-semibold">Lot size × GMP</p>
              </div>
            </div>
          </div>

          {debuts.length > 0 && (
            <div className="rounded-[24px] border border-line bg-white p-6">
              <h2 className="font-display text-lg text-ink">How recent IPOs actually listed</h2>
              <p className="mt-2 text-sm text-ink-soft leading-relaxed">
                Compare the listing price with the issue price. Even strong issues can open close to the price investors paid.
              </p>
              <div className="mt-4 overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-left text-xs text-ink-faint border-b border-line">
                      <th className="py-2 pr-4 font-medium">IPO</th>
                      <th className="py-2 pr-4 font-medium text-right">Issue price</th>
                      <th className="py-2 pr-4 font-medium text-right">Listed at</th>
                      <th className="py-2 font-medium text-right">Listing gain</th>
                    </tr>
                  </thead>
                  <tbody>
                    {debuts.map((i) => (
                      <tr key={i.slug} className="border-b border-line last:border-0">
                        <td className="py-2.5 pr-4">
                          <Link href={`/ipos/${i.slug}`} className="font-medium text-ink hover:text-gold-ink">{i.name}</Link>
                        </td>
                        <td className="py-2.5 pr-4 text-right tabular-nums">₹{i.upperPrice.toLocaleString("en-IN")}</td>
                        <td className="py-2.5 pr-4 text-right tabular-nums">₹{i.listedAt!.toLocaleString("en-IN")}</td>
                        <td className="py-2.5 text-right tabular-nums font-semibold">{formatPct((i.listedAt! / i.upperPrice - 1) * 100)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {current.length > 0 && (
            <div className="rounded-[24px] border border-line bg-white p-6">
              <h2 className="font-display text-lg text-ink mb-3">Current IPO guides</h2>
              <div className="flex flex-wrap gap-2 text-xs font-semibold">
                {current.map((i) => (
                  <Link key={i.slug} href={`/ipos/${i.slug}`} className="rounded-full bg-paper-2 border border-line text-ink px-3.5 py-1.5 hover:border-line-strong">
                    {i.name}: {i.statusText}
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Important Caveat */}
          <div className="rounded-2xl bg-gold-soft/50 border border-gold/40 p-5 text-ink text-xs leading-relaxed space-y-1.5">
            <h3 className="font-bold text-sm text-ink flex items-center gap-1.5">
              <AlertTriangle className="h-4 w-4 text-gold-ink shrink-0" aria-hidden="true" />Essential Regulatory Disclaimer on Grey Market Trading
            </h3>
            <p>
              The grey market is informal and entirely unregulated by the Securities and Exchange Board of India (SEBI), BSE, or NSE. Quoted GMP values reflect dealer sentiment and do not guarantee actual listing returns. Always base investment decisions on company financials in the Red Herring Prospectus (RHP).
            </p>
          </div>

          {/* FAQ Section */}
          <section className="space-y-4">
            <h2 className="font-display text-xl sm:text-2xl text-ink">Frequently Asked Questions (IPO GMP)</h2>
            <FaqAccordion items={FAQS} />
          </section>

        </div>
      </div>
    </div>
  );
}
