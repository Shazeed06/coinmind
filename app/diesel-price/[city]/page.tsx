import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { site } from "@/lib/site";
import FaqAccordion from "@/components/FaqAccordion";
import {
  CENTRAL_EXCISE,
  FUEL_CITIES,
  FUEL_CITY_SLUGS,
  PPAC_PRICE_URL,
  STATE_VAT,
  formatFuelDate,
  fuelSource,
  getFuelCity,
} from "@/lib/fuel-data";
import { graph, breadcrumb, faqPage } from "@/lib/ld";

export const dynamicParams = false;

export function generateStaticParams() {
  return FUEL_CITY_SLUGS.map((city) => ({ city }));
}

function fmt(n: number) {
  return "₹" + n.toFixed(2);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ city: string }>;
}): Promise<Metadata> {
  const { city } = await params;
  const cityData = getFuelCity(city);
  if (!cityData) return {};
  const { name } = cityData;
  const title = `Diesel Price in ${name}: ${fmt(cityData.diesel)} per Litre`;
  const description = `Diesel in ${name} cost ${fmt(cityData.diesel)} a litre when checked on ${formatFuelDate(cityData.lastUpdated)}. See the state tax, cost per km and prices in other cities.`;
  return {
    title: { absolute: title },
    description,
    robots: { index: false, follow: true },
    alternates: { canonical: `/diesel-price/${city}` },
    openGraph: {
      type: "article",
      url: `${site.url}/diesel-price/${city}`,
      siteName: site.name,
      locale: "en_IN",
      title,
      description,
      images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: `Diesel price ${name}` }],
    },
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ city: string }>;
}) {
  const { city } = await params;
  const cityData = getFuelCity(city);
  if (!cityData) notFound();

  const { name, state, petrol, diesel, lastUpdated } = cityData;
  const checked = formatFuelDate(lastUpdated);
  const source = fuelSource(city);
  const vat = STATE_VAT[state];

  // Compare with Delhi, or with Mumbai on the Delhi page itself.
  const ref = getFuelCity(city === "delhi" ? "mumbai" : "delhi")!;
  const gap = cityData.diesel - ref.diesel;
  const compare =
    Math.abs(gap) < 0.005
      ? `the same as in ${ref.name}`
      : `${fmt(Math.abs(gap))} ${gap > 0 ? "more" : "less"} than in ${ref.name} (${fmt(ref.diesel)})`;
  const refVat = STATE_VAT[ref.state];

  const faqs = [
    {
      q: `Why is diesel ${gap > 0 ? "more expensive" : "cheaper"} in ${name} than in ${ref.name}?`,
      a: `Mostly because of state tax. Central excise on diesel is the same across India, ${fmt(CENTRAL_EXCISE.diesel)} a litre. In ${name} the state tax is ${vat.diesel}. In ${ref.name} it is ${refVat.diesel}. Freight from the depot also differs a little.`,
    },
    {
      q: "How often does the diesel price change?",
      a: "Oil companies can revise pump prices every day at 6 am. In practice they often stay the same for months. The PPAC table for the four metro cities shows increases in May 2026 and no change from then until 24 December 2026.",
    },
    {
      q: "Is it worth buying a diesel car to save on fuel?",
      a: `It depends on how much you drive. Take the extra price of the diesel car and divide it by your monthly fuel saving. On the mileages used on this page (20 km a litre for diesel, 15 for petrol), the saving in ${name} is ${fmt(petrol / 15 - diesel / 20)} a km, or about ₹${Math.round((petrol / 15 - diesel / 20) * 1000).toLocaleString("en-IN")} for every 1,000 km.`,
    },
  ];

  const jsonLd = graph([
    breadcrumb([
      { name: "Home", path: "/" },
      { name: "Diesel Price", path: "/diesel-price" },
      { name: `Diesel Price in ${name}` },
    ]),
    faqPage(faqs),
  ]);

  return (
    <div className="container-main">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <nav className="pt-8 text-sm text-ink-faint flex items-center gap-2 flex-wrap">
        <Link href="/" className="hover:text-forest">Home</Link>
        <span>/</span>
        <Link href="/diesel-price" className="hover:text-forest">Diesel Price</Link>
        <span>/</span>
        <span>{name}</span>
      </nav>

      <header className="mt-6">
        <div className="inline-flex items-center gap-2 rounded-full bg-forest-soft px-3 py-1 text-xs font-medium text-forest mb-3">
          Checked on <time dateTime={lastUpdated}>{checked}</time>
        </div>
        <h1 className="font-display text-3xl sm:text-4xl text-ink leading-tight">
          Diesel price in {name}
        </h1>
        <p className="mt-3 text-lg text-ink-soft leading-relaxed">
          Diesel in {name} cost {fmt(diesel)} a litre on {checked}, based on {source}. That is {compare}. This is not
          a live rate. Oil companies can change prices any day at 6 am, so check the pump display or your oil
          company&apos;s app before you fill up.
        </p>
      </header>

      {/* Rate cards */}
      <div className="mt-8 grid grid-cols-2 gap-4">
        <div className="rounded-2xl border border-line bg-card p-6">
          <div className="text-xs font-semibold text-ink-faint uppercase tracking-wider">Diesel</div>
          <div className="mt-2 text-3xl font-display font-semibold text-ink tabular-nums">
            {fmt(diesel)}
          </div>
          <div className="mt-1 text-sm text-ink-faint">per litre, {name}</div>
        </div>
        <div className="rounded-2xl border border-line bg-card p-6">
          <div className="text-xs font-semibold text-ink-faint uppercase tracking-wider">Petrol</div>
          <div className="mt-2 text-3xl font-display font-semibold text-ink tabular-nums">
            {fmt(petrol)}
          </div>
          <div className="mt-1 text-sm text-ink-faint">per litre, {name}</div>
        </div>
      </div>

      {/* Cost table */}
      <section className="mt-10">
        <h2 className="font-display text-xl text-ink mb-4">What a full tank of diesel costs in {name}</h2>
        <div className="rounded-2xl border border-line bg-card overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-paper-2">
              <tr className="text-xs uppercase tracking-wide text-ink-faint">
                <th className="px-4 py-3 text-left font-semibold">Litres</th>
                <th className="px-4 py-3 text-right font-semibold">Diesel</th>
                <th className="px-4 py-3 text-right font-semibold">Petrol</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {[5, 10, 20, 35, 50].map((litres) => (
                <tr key={litres}>
                  <td className="px-4 py-3 font-medium text-ink">{litres} litres</td>
                  <td className="px-4 py-3 text-right tabular-nums text-ink">
                    ₹{Math.round(diesel * litres).toLocaleString("en-IN")}
                  </td>
                  <td className="px-4 py-3 text-right tabular-nums text-ink-soft">
                    ₹{Math.round(petrol * litres).toLocaleString("en-IN")}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Taxes */}
      <section className="mt-10 rounded-2xl border border-line bg-paper-2 p-6">
        <h2 className="font-display text-lg text-ink">Tax on diesel in {name}</h2>
        <div className="mt-4 space-y-2 text-sm">
          {[
            ["Central excise (same across India)", `${fmt(CENTRAL_EXCISE.diesel)} a litre`],
            [`State tax, ${state}`, vat.diesel],
            [`Pump price in ${name}`, `${fmt(diesel)} a litre`],
          ].map(([label, value]) => (
            <div key={label} className="flex items-start justify-between gap-6 border-b border-line py-2">
              <span className="text-ink-soft">{label}</span>
              <span className="text-right text-ink tabular-nums">{value}</span>
            </div>
          ))}
        </div>
        <p className="mt-3 text-xs text-ink-faint">
          Excise is from the PPAC tariff table of 27 March 2026 and state tax from the PPAC table of 12 August 2026.
          The rest of the pump price is the fuel itself, freight and the dealer&apos;s commission.
        </p>
      </section>

      <section className="mt-10 rounded-2xl border border-line bg-paper-2 p-6">
        <h2 className="font-display text-lg text-ink">Diesel and petrol cost per km in {name}</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-xs uppercase tracking-wide text-ink-faint border-b border-line">
                <th className="py-2 text-left font-semibold">Mileage</th>
                <th className="py-2 text-right font-semibold">Diesel (₹/km)</th>
                <th className="py-2 text-right font-semibold">Petrol (₹/km)</th>
                <th className="py-2 text-right font-semibold">Difference</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {[
                { petrolKmpl: 12, dieselKmpl: 15 },
                { petrolKmpl: 15, dieselKmpl: 20 },
                { petrolKmpl: 18, dieselKmpl: 25 },
              ].map((row) => {
                const dCost = diesel / row.dieselKmpl;
                const pCost = petrol / row.petrolKmpl;
                return (
                  <tr key={row.dieselKmpl}>
                    <td className="py-2.5 text-ink-soft">
                      {row.dieselKmpl} km/l diesel, {row.petrolKmpl} km/l petrol
                    </td>
                    <td className="py-2.5 text-right tabular-nums text-ink">{fmt(dCost)}</td>
                    <td className="py-2.5 text-right tabular-nums text-ink-soft">{fmt(pCost)}</td>
                    <td className="py-2.5 text-right tabular-nums text-forest font-medium">{fmt(pCost - dCost)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-ink-faint">
          The mileage pairs are examples, not test results. Use your own car&apos;s mileage for a real comparison.
        </p>
      </section>

      {/* FAQ */}
      <section className="mt-12">
        <h2 className="font-display text-2xl text-ink">Questions about the diesel price in {name}</h2>
        <FaqAccordion items={faqs} className="mt-5" />
      </section>

      {/* Other cities */}
      <section className="mt-14">
        <h2 className="font-display text-xl text-ink">Diesel price in other cities</h2>
        <div className="mt-4 flex flex-wrap gap-2.5">
          {FUEL_CITIES.filter((c) => c.slug !== city).map((c) => (
            <Link
              key={c.slug}
              href={`/diesel-price/${c.slug}`}
              className="inline-flex items-center rounded-full border border-line bg-card px-4 py-2 text-sm text-ink-soft hover:border-forest hover:text-forest transition-colors"
            >
              {c.name}: {fmt(c.diesel)}
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-10 flex flex-wrap gap-3">
        <Link href={`/petrol-price/${city}`} className="inline-flex items-center gap-2 rounded-xl border border-line bg-card px-5 py-3 text-sm font-medium text-ink hover:border-forest transition-colors">
          Petrol price in {name} →
        </Link>
        <Link href="/calculators/car-loan-emi" className="inline-flex items-center gap-2 rounded-xl border border-line bg-card px-5 py-3 text-sm font-medium text-ink hover:border-forest transition-colors">
          Car loan EMI calculator →
        </Link>
      </section>

      <p className="mt-8 text-xs text-ink-faint">
        Price source: {source}, read on {checked}. Official metro prices are on the{" "}
        <a href={PPAC_PRICE_URL} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
          PPAC website
        </a>
        .
      </p>
    </div>
  );
}
