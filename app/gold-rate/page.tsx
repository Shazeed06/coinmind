import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { GOLD_CITIES, fetchGoldRate, computeCityRates, formatRateDate } from "@/lib/gold-data";
import { graph, breadcrumb, collectionPage, faqPage } from "@/lib/ld";
import GoldBillCalculator from "@/components/GoldBillCalculator";
import FaqAccordion from "@/components/FaqAccordion";

const TITLE = "Gold Rate Today in India: 22K and 24K Price per Gram";
const DESCRIPTION =
  "Estimated 22K and 24K gold rate in India today, per gram and per 10 g, worked out from the world price, the rupee and 15% import duty. Add GST and making charges.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: `${site.url}/gold-rate` },
  openGraph: {
    type: "website",
    url: `${site.url}/gold-rate`,
    siteName: site.name,
    locale: "en_IN",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "Gold rate India" }],
  },
};

export default async function Page() {
  const rateResult = await fetchGoldRate();

  const todayShort = formatRateDate(rateResult.fetchedAt);
  const indiaRates = computeCityRates(rateResult.price24K_10g, 0);

  const gold24 = indiaRates["24K"]["10g"].base;
  const gold22 = indiaRates["22K"]["10g"].base;

  const faqs = [
    {
      q: "Why is my jeweller's gold rate different from this page?",
      a: "This page estimates the rate from the world price. Your jeweller usually follows a rate set by a trade body such as IBJA or a local association, and adds a margin. A difference of 1% to 2% is normal. The jeweller's rate on the day is the one you pay.",
    },
    {
      q: "How much GST do I pay on gold jewellery?",
      a: "GST is 3% of the full value of the jewellery, which means the gold and the making charge together. The 5% rate applies only to job work, for example when you hand over your own gold and pay someone to make it into jewellery.",
    },
    {
      q: "Which gold is used in jewellery, 22K or 24K?",
      a: "Most gold jewellery in India is 22K, which is 91.6% gold, or 18K, which is 75% gold. 24K is 99.9% gold and is too soft for most jewellery, so it is used for coins and bars.",
    },
    {
      q: "How do I check that gold jewellery is hallmarked?",
      a: "Look for three marks: the BIS logo, the purity (such as 22K916) and a six-character HUID code. Type the HUID into the BIS Care app to see whether it matches the piece you are buying.",
    },
  ];

  const jsonLd = graph([
    breadcrumb([
      { name: "Home", path: "/" },
      { name: "Gold Rate" },
    ]),
    collectionPage(
      "Gold rate today in India",
      "Estimated 22K and 24K gold rate in India, with a page for each city.",
      GOLD_CITIES.map((c) => ({ name: `Gold Rate in ${c.name}`, url: `/gold-rate/${c.slug}` }))
    ),
    faqPage(faqs),
  ]);

  return (
    <div className="container-main">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <nav className="pt-8 text-sm text-ink-faint flex items-center gap-2">
        <Link href="/" className="hover:text-forest">Home</Link>
        <span>/</span>
        <span>Gold Rate</span>
      </nav>

      <header className="mt-6">
        <div className="inline-flex items-center gap-2 rounded-full bg-forest-soft px-3 py-1 text-xs font-medium text-forest mb-3">
          Updated {todayShort}
          {rateResult.source === "live" ? " · Indicative rate" : " · Last saved rate"}
        </div>
        <h1 className="font-display text-3xl sm:text-4xl text-ink leading-tight">
          Gold Rate Today in India
        </h1>
        <p className="mt-3 text-lg text-ink-soft leading-relaxed">
          On {todayShort}, 24K gold in India works out to about ₹{gold24.toLocaleString("en-IN")} for 10 grams and 22K
          to about ₹{gold22.toLocaleString("en-IN")}, before 3% GST and making charges. This is an estimate from the
          international price, the rupee-dollar rate and 15% import duty. It is not a rate published by a jeweller
          or a trade body.
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          <Link
            href="/silver-rate"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-300 bg-slate-50 text-slate-800 text-xs font-semibold hover:bg-slate-100 transition-colors"
          >
            Silver rate today (chandi ka bhav) →
          </Link>
        </div>
      </header>

      {/* Interactive Jewellery Bill & Making Charges Calculator */}
      <section className="mt-8">
        <GoldBillCalculator
          initialGoldRate24K={rateResult.price24K_10g}
          initialSilverRateKg={rateResult.silverPerKg}
          cityName="India"
        />
      </section>

      {/* City grid */}
      <section className="mt-10">
        <h2 className="font-display text-xl text-ink mb-2">Estimated 22K gold rate by city, per 10 g</h2>
        <p className="mb-5 text-sm text-ink-soft leading-relaxed">
          City figures are the India estimate plus a small fixed amount that CoinMind assumes for each city, from ₹0 to
          ₹{Math.max(...GOLD_CITIES.map((c) => c.adj24K))} per 10 g of 24K. The amount is our assumption, not a
          published local rate, so do not use it to compare one city with another.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {GOLD_CITIES.map((c) => {
            const r = computeCityRates(rateResult.price24K_10g, c.adj24K);
            return (
              <Link
                key={c.slug}
                href={`/gold-rate/${c.slug}`}
                className="group rounded-2xl border border-line bg-card p-5 hover:border-forest hover:shadow-card-lift transition-all"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-semibold text-ink group-hover:text-forest transition-colors">
                      {c.name}
                    </div>
                    <div className="text-xs text-ink-faint mt-0.5">{c.state}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-display font-semibold text-ink tabular-nums">
                      ₹{r["22K"]["10g"].base.toLocaleString("en-IN")}
                    </div>
                    <div className="text-xs text-ink-faint mt-0.5">22K, per 10 g</div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Info section */}
      <section className="mt-12 rounded-2xl border border-line bg-paper-2 p-6">
        <h2 className="font-display text-lg text-ink">How this gold rate is worked out</h2>
        <p className="mt-3 text-sm text-ink-soft leading-relaxed">
          Gold rate per gram = international gold price in dollars per ounce ÷ 31.1035 × rupees per dollar × 1.15. The
          1.15 is import duty: 10% basic customs duty and 5% AIDC, in force since 13 May 2026. The page recalculates at
          most once an hour. The 22K rate is 22/24 of the 24K rate.
        </p>
        <h2 className="mt-6 font-display text-lg text-ink">What you pay on top of the gold rate</h2>
        <p className="mt-3 text-sm text-ink-soft leading-relaxed">
          Jewellery costs more than the gold in it. The jeweller adds a making charge, either a percentage of the gold
          value or an amount per gram, and then 3% GST on the total. Making charges differ from shop to shop, so ask
          for the figure before you compare prices. Gold ETFs have no making charge. No new Sovereign Gold Bonds have
          been issued since February 2024, though older bonds still trade on the stock exchanges. Our{" "}
          <Link href="/gold" className="text-forest underline underline-offset-2">guide to ways of buying gold</Link>{" "}
          compares them.
        </p>
      </section>

      {/* Quick nav to related pages */}
      <section className="mt-10 flex flex-wrap gap-3">
        <Link
          href="/gold"
          className="inline-flex items-center gap-2 rounded-xl border border-line bg-card px-5 py-3 text-sm font-medium text-ink hover:border-forest transition-colors"
        >
          Ways to buy gold →
        </Link>
        <Link
          href="/silver-rate"
          className="inline-flex items-center gap-2 rounded-xl border border-line bg-card px-5 py-3 text-sm font-medium text-ink hover:border-forest transition-colors"
        >
          Silver rate today →
        </Link>
        <Link
          href="/calculators/inflation"
          className="inline-flex items-center gap-2 rounded-xl border border-line bg-card px-5 py-3 text-sm font-medium text-ink hover:border-forest transition-colors"
        >
          Inflation calculator →
        </Link>
      </section>

      {/* FAQs */}
      <section className="mt-12 space-y-4">
        <h2 className="font-display text-xl text-ink">Questions about the gold rate</h2>
        <FaqAccordion items={faqs} />
      </section>

      <p className="mt-8 text-xs text-ink-faint">
        Prices are estimates. Confirm the rate with your jeweller before you buy.
        {rateResult.source === "fallback" ? " (Showing the last saved rate because the price feed is unavailable.)" : ""}
      </p>
    </div>
  );
}
