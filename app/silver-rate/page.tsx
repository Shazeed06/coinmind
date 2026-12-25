import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { fetchGoldRate, computeSilverRates, formatRateDate } from "@/lib/gold-data";
import { graph, article, breadcrumb, faqPage } from "@/lib/ld";
import GoldBillCalculator from "@/components/GoldBillCalculator";
import FaqAccordion from "@/components/FaqAccordion";
import { HelpCircle } from "lucide-react";

const TITLE = "Silver Rate Today in India: 1 kg, 100 g and 10 g Price";
const DESCRIPTION =
  "Estimated silver rate in India today for 1 kg, 100 g, 10 g and 1 g, for 999 and 925 silver, with 3% GST. Worked out from the world price and import duty.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: `${site.url}/silver-rate` },
  openGraph: {
    locale: "en_IN",
    title: TITLE,
    description: DESCRIPTION,
    url: `${site.url}/silver-rate`,
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "Silver rate India" }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/opengraph-image.png"],
  },
};

function fmt(n: number) {
  return "₹" + n.toLocaleString("en-IN");
}

export default async function SilverRatePage() {
  const rateData = await fetchGoldRate();
  const baseSilverKg = rateData.silverPerKg ?? 147650;
  const rates = computeSilverRates(baseSilverKg);

  const todayStr = formatRateDate(rateData.fetchedAt);

  const faqs = [
    {
      q: "What is the difference between 999 and 925 silver?",
      a: "999 silver is 99.9% pure and is used for bars and coins. 925 silver, also called sterling silver, is 92.5% silver mixed with another metal, usually copper, to make it harder. It is used for jewellery and utensils.",
    },
    {
      q: "How much GST do I pay on silver?",
      a: "3% of the full value. For silver jewellery that means the metal and the making charge together. The 5% rate applies only to job work, when you supply your own silver and pay for the work.",
    },
    {
      q: "Why is my jeweller's silver rate different?",
      a: "This page estimates the rate from the world price. Jewellers follow local trade rates, add a margin and may update prices only once or twice a day. The rate on your bill is the one that counts.",
    },
    {
      q: "Does the silver rate change from city to city?",
      a: "Local dealers quote slightly different rates, but there is no official rate for each city. This page shows one estimate for India and does not guess city prices.",
    },
  ];

  const schema = graph([
    article(
      TITLE,
      DESCRIPTION,
      rateData.fetchedAt.split("T")[0]
    ),
    breadcrumb([
      { name: "Home", path: "/" },
      { name: "Gold Rate", path: "/gold-rate" },
      { name: "Silver Rate Today", path: "/silver-rate" },
    ]),
    faqPage(faqs),
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <main className="container-main py-10 lg:py-14 space-y-10">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="text-xs text-text-muted flex items-center gap-1.5">
          <Link href="/" className="hover:text-text transition-colors">Home</Link>
          <span>/</span>
          <Link href="/gold-rate" className="hover:text-text transition-colors">Gold Rate</Link>
          <span>/</span>
          <span className="text-text font-medium">Silver Rate Today</span>
        </nav>

        {/* Header */}
        <header className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-gold-soft px-3.5 py-1 text-xs font-semibold text-gold-ink border border-gold/40">
              {rateData.source === "live" ? "Estimated rate" : "Last saved rate"}, {todayStr}
            </span>
            <span className="text-xs text-ink-faint">1 US dollar = ₹{rateData.usdInr}</span>
          </div>

          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl tracking-tight text-ink">
            Silver rate today in India (chandi ka bhav)
          </h1>

          <p className="text-base sm:text-lg text-ink-soft max-w-3xl leading-relaxed">
            On {todayStr}, 1 kg of 999 silver in India works out to about {fmt(rates["1kg"].base)}, or{" "}
            {fmt(rates["1kg"].gst)} with 3% GST. 10 grams is about {fmt(rates["10g"].base)} before GST. This is an
            estimate from the international price, the rupee-dollar rate and 15% import duty, not a rate published by
            a jeweller.
          </p>
        </header>

        {/* Quick Highlights Summary Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
          <div className="rounded-[20px] border border-line bg-white p-4">
            <p className="text-xs font-medium text-ink-faint">1 kg silver</p>
            <p className="mt-1 text-xl font-bold text-ink tabular-nums">{fmt(rates["1kg"].base)}</p>
            <p className="text-[11px] text-ink-faint">Without GST</p>
          </div>
          <div className="rounded-[20px] border border-line bg-paper-2 p-4">
            <p className="text-xs font-medium text-ink-faint">1 kg with 3% GST</p>
            <p className="mt-1 text-xl font-bold text-ink tabular-nums">{fmt(rates["1kg"].gst)}</p>
            <p className="text-[11px] text-ink-faint">Metal only, no making charge</p>
          </div>
          <div className="rounded-[20px] border border-line bg-white p-4">
            <p className="text-xs font-medium text-ink-faint">100 g silver</p>
            <p className="mt-1 text-xl font-bold text-ink tabular-nums">{fmt(rates["100g"].base)}</p>
            <p className="text-[11px] text-ink-faint">{fmt(rates["100g"].gst)} with GST</p>
          </div>
          <div className="rounded-[20px] border border-line bg-ink p-4 text-white">
            <p className="text-xs font-medium text-white/70">10 g silver</p>
            <p className="mt-1 text-xl font-bold text-gold tabular-nums">{fmt(rates["10g"].base)}</p>
            <p className="text-[11px] text-white/70">{fmt(rates["10g"].gst)} with GST</p>
          </div>
        </div>

        {/* Interactive Jewellery Bill & Making Charges Calculator */}
        <section className="space-y-4">
          <GoldBillCalculator
            initialGoldRate24K={rateData.price24K_10g}
            initialSilverRateKg={baseSilverKg}
            cityName="India"
          />
        </section>

        {/* Weight table */}
        <section className="space-y-4">
          <h2 className="text-xl sm:text-2xl font-bold text-text">Silver rate by weight</h2>
          <p className="text-sm text-text-muted">
            Metal value only. Coins and jewellery cost more because of making charges.
          </p>

          <div className="overflow-x-auto rounded-2xl border border-border bg-white shadow-sm">
            <table className="w-full text-left text-sm">
              <thead className="bg-bg-alt/50 text-text-muted text-xs font-semibold uppercase tracking-wider">
                <tr>
                  <th className="px-5 py-3.5">Weight</th>
                  <th className="px-5 py-3.5">999 silver, before GST</th>
                  <th className="px-5 py-3.5">999 silver, with 3% GST</th>
                  <th className="px-5 py-3.5">925 silver, before GST</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {[
                  { w: "1 g", b999: rates["1g"].base, g999: rates["1g"].gst, b925: Math.round(rates["1g"].base * 0.925) },
                  { w: "10 g", b999: rates["10g"].base, g999: rates["10g"].gst, b925: Math.round(rates["10g"].base * 0.925) },
                  { w: "50 g", b999: rates["10g"].base * 5, g999: rates["10g"].gst * 5, b925: Math.round(rates["10g"].base * 5 * 0.925) },
                  { w: "100 g", b999: rates["100g"].base, g999: rates["100g"].gst, b925: Math.round(rates["100g"].base * 0.925) },
                  { w: "500 g", b999: rates["100g"].base * 5, g999: rates["100g"].gst * 5, b925: Math.round(rates["100g"].base * 5 * 0.925) },
                  { w: "1 kg", b999: rates["1kg"].base, g999: rates["1kg"].gst, b925: Math.round(rates["1kg"].base * 0.925) },
                ].map((row) => (
                  <tr key={row.w} className="hover:bg-bg-alt/30 transition-colors">
                    <td className="px-5 py-3.5 font-bold text-text">{row.w}</td>
                    <td className="px-5 py-3.5 font-semibold text-text">{fmt(row.b999)}</td>
                    <td className="px-5 py-3.5 font-bold text-emerald-600">{fmt(row.g999)}</td>
                    <td className="px-5 py-3.5 font-medium text-text-muted">{fmt(row.b925)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Method */}
        <section className="space-y-4">
          <h2 className="text-xl sm:text-2xl font-bold text-text">How the silver rate is calculated</h2>
          <div className="prose prose-slate max-w-none text-text-muted space-y-4 text-sm sm:text-base leading-relaxed">
            <p>
              Silver trades worldwide in US dollars per troy ounce. One troy ounce is 31.1035 grams. We convert that
              price to rupees per kilogram and add import duty.
            </p>
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 font-mono text-xs sm:text-sm text-slate-800">
              Silver per kg (₹) = silver price in dollars per ounce ÷ 31.1035 × 1000 × rupees per dollar × 1.15
            </div>
            <p>
              The 1.15 is import duty: 10% basic customs duty and 5% AIDC, in force since 13 May 2026. The page
              recalculates at most once an hour. Local dealers add their own margin, so their rate will not match this
              one exactly.
            </p>
          </div>
        </section>

        {/* Related pages */}
        <section className="flex flex-wrap gap-3">
          {[
            { href: "/gold-rate", label: "Gold rate today" },
            { href: "/gold", label: "Ways to buy gold" },
            { href: "/calculators/capital-gains", label: "Capital gains tax calculator" },
          ].map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="rounded-xl border border-border bg-white px-4 py-3 text-sm font-semibold text-text transition-all hover:border-brand hover:text-brand"
            >
              {l.label} →
            </Link>
          ))}
        </section>

        {/* FAQ Section */}
        <section className="space-y-4 border-t border-border pt-8">
          <h2 className="text-xl sm:text-2xl font-bold text-text flex items-center gap-2">
            <HelpCircle className="h-5 w-5 text-ink" />
            Questions about the silver rate
          </h2>
          <FaqAccordion items={faqs} />
        </section>
      </main>
    </>
  );
}
