import { AlertTriangle } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { authorRef, publisherRef } from "@/lib/ld";
import IpoGmpTracker from "@/components/IpoGmpTracker";
import { formatPct, getLiveIpos, groupIpos } from "@/lib/ipo-live";
import IpoDematCta from "@/components/IpoDematCta";
import FaqAccordion from "@/components/FaqAccordion";

export const metadata: Metadata = {
  title: { absolute: "IPO GMP Today: Meaning & What to Check | CoinMind" },
  description:
    "What IPO GMP means, why many sites stopped showing it after SEBI’s December 2026 advisory, and the official figures to check for each current IPO.",
  keywords: ["IPO GMP", "GMP of IPO", "IPO GMP today", "upcoming IPO GMP", "grey market premium", "GMP meaning in IPO"],
  alternates: { canonical: `${site.url}/ipos/ipo-gmp-today` },
  openGraph: {
    locale: "en_IN",
    title: "IPO GMP Today: Meaning & What to Check",
    description:
      "What IPO GMP means, why many sites stopped showing it after SEBI’s December 2026 advisory, and the official figures to check for each current IPO.",
    url: `${site.url}/ipos/ipo-gmp-today`,
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: "IPO GMP Today: Meaning & What to Check",
    description:
      "What IPO GMP means, why many sites stopped showing it after SEBI’s December 2026 advisory, and the official figures to check for each current IPO.",
    images: ["/opengraph-image.png"],
  },
};

const FAQS = [
  {
    q: "Is IPO GMP official or regulated?",
    a: "No. No GMP figure is official at any stage. It is quoted by private dealers, and SEBI, BSE and NSE do not record or regulate it.",
  },
  {
    q: "How is the expected listing price calculated using GMP?",
    a: "Add the GMP to the upper price of the band. A GMP of ₹100 on an upper price of ₹500 points to ₹600, or 20% more. It is only what dealers expect.",
  },
  {
    q: "Is a high GMP a guarantee of listing gains?",
    a: "No. The figure cannot be verified, it can change within hours, and nothing obliges the shares to open at that price.",
  },
  {
    q: "Did SEBI ban every site from showing GMP?",
    a: "No. The December 2026 advisory is addressed to regulated entities and their agents and distributors, not to ordinary websites. That does not make the figures reliable. Grey market deals happen outside the exchanges, so you have no exchange protection if the other side does not pay or deliver.",
  },
  {
    q: "Where can I check official IPO allotment status?",
    a: "On the website of the registrar named in the prospectus, such as MUFG Intime, KFintech or Bigshare, or on BSE or NSE. You need your PAN or application number.",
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
    headline: "IPO GMP Today: Meaning & What to Check",
    description:
      "What IPO GMP means, why many sites stopped showing it after SEBI’s December 2026 advisory, and the official figures to check for each current IPO.",
    url: `${site.url}/ipos/ipo-gmp-today`,
    author: authorRef(),
    publisher: publisherRef(),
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
      { "@type": "ListItem", position: 2, name: "IPOs", item: `${site.url}/ipos` },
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
            <Link href="/ipos" className="hover:text-brand">IPOs</Link>
            <span>›</span>
            <span>IPO GMP today</span>
          </nav>

          <h1 className="font-display text-3xl sm:text-4xl text-ink tracking-tight leading-tight">
            IPO GMP today: what it means and what to check instead
          </h1>
          <p className="mt-3 text-ink-soft max-w-[720px] leading-relaxed">
            IPO GMP (grey market premium) is the extra amount unofficial dealers quote for a share before it lists. Add it to the top of the price band to get the listing price those dealers expect. A GMP of ₹20 on a ₹100 share points to ₹120.
          </p>
          <p className="mt-3 text-sm text-ink-soft max-w-[720px] leading-relaxed">
            We do not publish GMP figures. No exchange or regulator records them, and SEBI has told regulated entities to stop publishing them. The table below uses facts you can check: price band, subscription, allotment and listing price.
          </p>
        </div>
      </section>

      <div className="bg-paper-2/40">
        <div className="container-main max-w-[960px] py-8 sm:py-12 space-y-8">

          {/* IPO tracker */}
          <IpoGmpTracker ipos={ipos} />

          {/* Why GMP figures disappeared */}
          <div className="rounded-[24px] border border-line bg-white p-6 space-y-3 text-sm text-ink-soft leading-relaxed">
            <h2 className="font-display text-lg text-ink">Why many sites stopped showing GMP</h2>
            <p>
              On 23 November 2026 SEBI cautioned market intermediaries about grey market premium in{" "}
              <a href="https://www.sebi.gov.in/media-and-notifications/press-releases/nov-2026/advisory-regarding-unregulated-pre-listing-premium-often-called-as-grey-market-premium-gmp-for-upcoming-initial-public-offers-ipos-_105942.html" target="_blank" rel="noopener noreferrer" className="text-gold-ink underline underline-offset-2">a press release</a>. On 16 December 2026 it followed with{" "}
              <a href="https://www.sebi.gov.in/sebi_data/attachdocs/dec-2026/1797420314167.pdf" target="_blank" rel="noopener noreferrer" className="text-gold-ink underline underline-offset-2">a written advisory (PDF)</a>.
            </p>
            <p>
              The advisory tells stock exchanges, brokers and other regulated entities, along with their agents and distributors, not to publish GMP. They must also avoid links, feeds or widgets from sites that do. SEBI’s reason is that the figures are unverified and can create misleading expectations.
            </p>
            <p>
              It is not addressed to ordinary websites, so some still show GMP. Those numbers have no official source.
            </p>
          </div>

          {/* Demat CTA Hook */}
          <IpoDematCta />

          {/* How the sum works */}
          <div className="rounded-[24px] border border-line bg-white p-6 space-y-4">
            <h2 className="font-display text-lg text-ink">How to calculate listing gain from GMP</h2>
            <p className="text-sm text-ink-soft leading-relaxed">
              If you see a GMP quoted elsewhere, these three sums show what it implies. For an upper price of <strong className="text-ink">₹500</strong> and a GMP of <strong className="text-gold-ink font-bold">₹100</strong>, dealers expect a listing price near <strong className="text-ink">₹600, or 20% more</strong>.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div className="p-4 rounded-2xl bg-paper-2 border border-line">
                <span className="text-xs text-ink-faint uppercase font-bold tracking-wider">Formula 1</span>
                <p className="font-bold text-ink text-sm mt-1">Implied listing price</p>
                <p className="text-xs text-gold-ink font-mono mt-1 font-semibold">Upper price + GMP</p>
              </div>
              <div className="p-4 rounded-2xl bg-paper-2 border border-line">
                <span className="text-xs text-ink-faint uppercase font-bold tracking-wider">Formula 2</span>
                <p className="font-bold text-ink text-sm mt-1">Implied gain (%)</p>
                <p className="text-xs text-gold-ink font-mono mt-1 font-semibold">(GMP ÷ upper price) × 100</p>
              </div>
              <div className="p-4 rounded-2xl bg-paper-2 border border-line">
                <span className="text-xs text-ink-faint uppercase font-bold tracking-wider">Formula 3</span>
                <p className="font-bold text-ink text-sm mt-1">Implied gain per lot</p>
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
              <AlertTriangle className="h-4 w-4 text-gold-ink shrink-0" aria-hidden="true" />A caution on the grey market
            </h3>
            <p>
              Grey market deals take place outside BSE and NSE and are not regulated by SEBI. The red herring prospectus has the company’s audited accounts, risks and use of money. This page is information, not a recommendation to apply for any IPO.
            </p>
          </div>

          {/* FAQ Section */}
          <section className="space-y-4">
            <h2 className="font-display text-xl sm:text-2xl text-ink">Common questions about IPO GMP</h2>
            <FaqAccordion items={FAQS} />
          </section>

        </div>
      </div>
    </div>
  );
}
