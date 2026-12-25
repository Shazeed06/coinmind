import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { site } from "@/lib/site";
import FaqAccordion from "@/components/FaqAccordion";
import {
  GOLD_CITIES,
  GOLD_CITY_SLUGS,
  getGoldCity,
  fetchGoldRate,
  computeCityRates,
  formatRateDate,
} from "@/lib/gold-data";
import { graph, breadcrumb, faqPage } from "@/lib/ld";
import GoldBillCalculator from "@/components/GoldBillCalculator";

export const dynamicParams = false;

export function generateStaticParams() {
  return GOLD_CITY_SLUGS.map((city) => ({ city }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ city: string }>;
}): Promise<Metadata> {
  const { city } = await params;
  const cityData = getGoldCity(city);
  if (!cityData) return {};
  const { name, state } = cityData;
  return {
    title: { absolute: `Gold Rate Today in ${name}: 22K & 24K Price` },
    description: `Estimated 22K, 24K and 18K gold rate in ${name} per gram and per 10 g, with and without 3% GST, and how the city figure is worked out.`,
    // The city premium in gold-data.ts has no published source and is the only
    // thing that differs between these pages, so only the /gold-rate hub is indexed.
    robots: { index: false, follow: true },
    alternates: { canonical: `/gold-rate/${city}` },
    openGraph: {
      type: "article",
      url: `${site.url}/gold-rate/${city}`,
      siteName: site.name,
      locale: "en_IN",
      title: `Gold Rate Today in ${name}: 22K & 24K Price`,
      description: `Estimated 22K and 24K gold rate in ${name}, ${state}, per gram and per 10 g, with and without GST.`,
      images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: `Gold rate ${name}` }],
    },
  };
}

function fmt(n: number) {
  return "₹" + n.toLocaleString("en-IN");
}

export default async function Page({
  params,
}: {
  params: Promise<{ city: string }>;
}) {
  const { city } = await params;
  const cityData = getGoldCity(city);
  if (!cityData) notFound();

  const { name, adj24K } = cityData;
  const rateResult = await fetchGoldRate();
  const rates = computeCityRates(rateResult.price24K_10g, adj24K);

  // The date the price was fetched, not the date the page was rendered.
  const todayFull = formatRateDate(rateResult.fetchedAt, true);
  const todayShort = formatRateDate(rateResult.fetchedAt);

  const WEIGHTS = ["1g", "5g", "8g", "10g", "100g"] as const;
  const KARATS = ["24K", "22K", "18K"] as const;

  // The city amount is an assumption held in lib/gold-data.ts. It has no published
  // source, so the page has to say so wherever the city figure is explained.
  const cityNote =
    adj24K > 0
      ? `The ${name} figure is the India estimate plus ₹${adj24K} per 10 g of 24K. That ₹${adj24K} is a fixed amount CoinMind assumes for ${name}. It does not come from a published local rate.`
      : `The ${name} figure is the India estimate with nothing added. CoinMind uses ${name} as its base city.`;

  const faqs = [
    {
      q: `Is this the official gold rate in ${name}?`,
      a: `No. It is an estimate. India has no single official retail gold rate. Jewellers in ${name} usually follow a rate from a trade body such as IBJA or a local association and add their own margin. ${cityNote}`,
    },
    {
      q: "How is the gold rate calculated?",
      a: "Take the international price in dollars per troy ounce, divide by 31.1035 to get a price per gram, multiply by the rupee-dollar rate, then add 15% import duty (10% basic customs duty and 5% AIDC, in force since 13 May 2026). The 22K rate is 22/24 of the result. GST is added when you buy.",
    },
    {
      q: "What is the difference between 22K, 24K and 18K gold?",
      a: "The number is the share of gold out of 24 parts. 24K is 99.9% gold and is used for coins and bars. 22K is 91.6% gold and is the usual grade for jewellery. 18K is 75% gold and is common in stone-set pieces because it is harder.",
    },
    {
      q: "Is GST charged on making charges too?",
      a: "Yes. When you buy finished jewellery, GST is 3% of the full value, gold and making charge together. The 5% rate is for job work, when you supply your own gold and pay only for the work.",
    },
    {
      q: `What should I check before buying gold in ${name}?`,
      a: "Check the BIS hallmark and its six-character HUID in the BIS Care app. Ask for the rate per gram, the net weight without stones, and the making charge as separate lines on a GST bill. Ask what the shop deducts if you sell the piece back.",
    },
  ];

  const jsonLd = graph([
    breadcrumb([
      { name: "Home", path: "/" },
      { name: "Gold Rate", path: "/gold-rate" },
      { name: `Gold Rate in ${name}` },
    ]),
    faqPage(faqs),
    {
      "@type": "WebPage",
      "@id": `${site.url}/gold-rate/${city}`,
      name: `Gold rate today in ${name}`,
      description: `Estimated gold rate in ${name}: 22K and 24K prices per gram and per 10 grams.`,
      dateModified: rateResult.fetchedAt,
      inLanguage: "en-IN",
    },
  ]);

  return (
    <div className="container-main">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Breadcrumb */}
      <nav className="pt-8 text-sm text-ink-faint flex items-center gap-2 flex-wrap">
        <Link href="/" className="hover:text-forest">Home</Link>
        <span>/</span>
        <Link href="/gold-rate" className="hover:text-forest">Gold Rate</Link>
        <span>/</span>
        <span>{name}</span>
      </nav>

      {/* Header */}
      <header className="mt-6">
        <div className="inline-flex items-center gap-2 rounded-full bg-forest-soft px-3 py-1 text-xs font-medium text-forest mb-3">
          Updated {todayShort}
          {rateResult.source === "live" ? " · Indicative rate" : " · Last saved rate"}
        </div>
        <h1 className="font-display text-3xl sm:text-4xl text-ink leading-tight">
          Gold rate today in {name}
        </h1>
        <p className="mt-3 text-lg text-ink-soft leading-relaxed">
          On {todayFull}, 22K gold in {name} works out to about {fmt(rates["22K"]["10g"].base)} for 10 grams and 24K to
          about {fmt(rates["24K"]["10g"].base)}, before 3% GST and making charges. This is an estimate, not a rate
          published in {name}. Ask your jeweller for the rate they will bill you.
        </p>
      </header>

      {/* Quick rate cards */}
      <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 gap-4">
        {(["24K", "22K", "18K"] as const).map((k) => (
          <div key={k} className="rounded-2xl border border-line bg-card p-5">
            <div className="text-xs font-semibold text-ink-faint uppercase tracking-wider">{k} Gold / 10g</div>
            <div className="mt-2 text-2xl font-display font-semibold text-ink tabular-nums">
              {fmt(rates[k]["10g"].base)}
            </div>
            <div className="mt-1 text-xs text-ink-faint">incl. GST: {fmt(rates[k]["10g"].gst)}</div>
          </div>
        ))}
      </div>

      {/* Interactive Jewellery Bill & Making Charges Calculator */}
      <section className="mt-10">
        <GoldBillCalculator
          initialGoldRate24K={rates["24K"]["10g"].base}
          initialSilverRateKg={rateResult.silverPerKg}
          cityName={name}
        />
      </section>

      {/* Rate tables */}
      {KARATS.map((karat) => (
        <section key={karat} className="mt-10">
          <h2 className="font-display text-xl text-ink mb-4">
            {karat} gold rate in {name} by weight
          </h2>
          <div className="rounded-2xl border border-line bg-card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-paper-2">
                  <tr className="text-xs uppercase tracking-wide text-ink-faint">
                    <th className="px-4 py-3 text-left font-semibold">Weight</th>
                    <th className="px-4 py-3 text-right font-semibold">Without GST</th>
                    <th className="px-4 py-3 text-right font-semibold">With 3% GST</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {WEIGHTS.map((w) => (
                    <tr key={w} className={w === "10g" ? "bg-forest-soft/40" : ""}>
                      <td className="px-4 py-3 font-medium text-ink">{w}</td>
                      <td className="px-4 py-3 text-right tabular-nums text-ink">
                        {fmt(rates[karat][w].base)}
                      </td>
                      <td className="px-4 py-3 text-right tabular-nums text-ink font-semibold">
                        {fmt(rates[karat][w].gst)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      ))}

      {/* Explainer */}
      <section className="mt-10 rounded-2xl border border-line bg-paper-2 p-6">
        <h2 className="font-display text-lg text-ink">How the {name} gold rate is estimated</h2>
        <p className="mt-3 text-sm text-ink-soft leading-relaxed">
          We start with the international gold price, convert it to rupees and add 15% import duty. {cityNote} The page
          recalculates at most once an hour. Expect your jeweller&apos;s rate to differ by 1% to 2%.
        </p>
        <p className="mt-3 text-sm text-ink-soft leading-relaxed">
          The tables show the price of the metal only. A jeweller adds a making charge and then 3% GST on the gold and
          the making charge together. Use the bill calculator above to see the full amount.
        </p>
      </section>

      {/* FAQ */}
      <section className="mt-12">
        <h2 className="font-display text-2xl text-ink">Questions about the gold rate in {name}</h2>
        <FaqAccordion items={faqs} className="mt-5" />
      </section>

      {/* Other cities */}
      <section className="mt-14">
        <h2 className="font-display text-xl text-ink">Gold rate in other cities</h2>
        <div className="mt-4 flex flex-wrap gap-2.5">
          {GOLD_CITIES.filter((c) => c.slug !== city).map((c) => (
            <Link
              key={c.slug}
              href={`/gold-rate/${c.slug}`}
              className="inline-flex items-center rounded-full border border-line bg-card px-4 py-2 text-sm text-ink-soft hover:border-forest hover:text-forest transition-colors"
            >
              {c.name}
            </Link>
          ))}
        </div>
      </section>

      {/* Related links */}
      <section className="mt-10 flex flex-wrap gap-3">
        <Link
          href="/gold"
          className="inline-flex items-center gap-2 rounded-xl border border-line bg-card px-5 py-3 text-sm font-medium text-ink hover:border-forest transition-colors"
        >
          Ways to buy gold →
        </Link>
        <Link
          href="/calculators/sip"
          className="inline-flex items-center gap-2 rounded-xl border border-line bg-card px-5 py-3 text-sm font-medium text-ink hover:border-forest transition-colors"
        >
          SIP calculator →
        </Link>
        <Link
          href="/silver-rate"
          className="inline-flex items-center gap-2 rounded-xl border border-line bg-card px-5 py-3 text-sm font-medium text-ink hover:border-forest transition-colors"
        >
          Silver rate today →
        </Link>
      </section>

      <p className="mt-8 text-xs text-ink-faint">
        Estimated from international gold market data. Your jeweller&apos;s rate may differ. This is general information, not financial advice.
        {rateResult.source === "fallback" ? " (Showing the last saved rate because the price feed is unavailable.)" : ""}
      </p>
    </div>
  );
}
