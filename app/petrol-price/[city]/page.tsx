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
  const title = `Petrol Price in ${name}: ${fmt(cityData.petrol)} per Litre`;
  const description = `Petrol in ${name} cost ${fmt(cityData.petrol)} a litre when checked on ${formatFuelDate(cityData.lastUpdated)}. See the state tax, cost per km and prices in other cities.`;
  return {
    title: { absolute: title },
    description,
    robots: { index: false, follow: true },
    alternates: { canonical: `/petrol-price/${city}` },
    openGraph: {
      type: "article",
      url: `${site.url}/petrol-price/${city}`,
      siteName: site.name,
      locale: "en_IN",
      title,
      description,
      images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: `Petrol price ${name}` }],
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
  const gap = cityData.petrol - ref.petrol;
  const compare =
    Math.abs(gap) < 0.005
      ? `the same as in ${ref.name}`
      : `${fmt(Math.abs(gap))} ${gap > 0 ? "more" : "less"} than in ${ref.name} (${fmt(ref.petrol)})`;
  const refVat = STATE_VAT[ref.state];

  const faqs = [
    {
      q: `Why is petrol ${gap > 0 ? "more expensive" : "cheaper"} in ${name} than in ${ref.name}?`,
      a: `Mostly because of state tax. Central excise on petrol is the same across India, ${fmt(CENTRAL_EXCISE.petrol)} a litre. In ${name} the state tax is ${vat.petrol}. In ${ref.name} it is ${refVat.petrol}. Freight from the depot also differs a little.`,
    },
    {
      q: "How often does the petrol price change?",
      a: "Oil companies can revise pump prices every day at 6 am. In practice they often stay the same for months. The PPAC table for the four metro cities shows four increases in May 2026 and no change from then until 24 December 2026.",
    },
    {
      q: "What is the difference between regular and premium petrol?",
      a: "Premium petrol, sold under names such as XP95 and Power95, has a higher octane rating, which resists engine knock. It costs more per litre. It is only needed if your vehicle manual asks for that octane rating.",
    },
  ];

  const jsonLd = graph([
    breadcrumb([
      { name: "Home", path: "/" },
      { name: "Petrol Price", path: "/petrol-price" },
      { name: `Petrol Price in ${name}` },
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
        <Link href="/petrol-price" className="hover:text-forest">Petrol Price</Link>
        <span>/</span>
        <span>{name}</span>
      </nav>

      <header className="mt-6">
        <div className="inline-flex items-center gap-2 rounded-full bg-forest-soft px-3 py-1 text-xs font-medium text-forest mb-3">
          Checked on <time dateTime={lastUpdated}>{checked}</time>
        </div>
        <h1 className="font-display text-3xl sm:text-4xl text-ink leading-tight">
          Petrol price in {name}
        </h1>
        <p className="mt-3 text-lg text-ink-soft leading-relaxed">
          Petrol in {name} cost {fmt(petrol)} a litre on {checked}, based on {source}. That is {compare}. This is not
          a live rate. Oil companies can change prices any day at 6 am, so check the pump display or your oil
          company&apos;s app before you fill up.
        </p>
      </header>

      {/* Rate cards */}
      <div className="mt-8 grid grid-cols-2 gap-4">
        <div className="rounded-2xl border border-line bg-card p-6">
          <div className="text-xs font-semibold text-ink-faint uppercase tracking-wider">Petrol</div>
          <div className="mt-2 text-3xl font-display font-semibold text-ink tabular-nums">
            {fmt(petrol)}
          </div>
          <div className="mt-1 text-sm text-ink-faint">per litre, {name}</div>
        </div>
        <div className="rounded-2xl border border-line bg-card p-6">
          <div className="text-xs font-semibold text-ink-faint uppercase tracking-wider">Diesel</div>
          <div className="mt-2 text-3xl font-display font-semibold text-ink tabular-nums">
            {fmt(diesel)}
          </div>
          <div className="mt-1 text-sm text-ink-faint">per litre, {name}</div>
        </div>
      </div>

      {/* Cost table */}
      <section className="mt-10">
        <h2 className="font-display text-xl text-ink mb-4">What a full tank of petrol costs in {name}</h2>
        <div className="rounded-2xl border border-line bg-card overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-paper-2">
              <tr className="text-xs uppercase tracking-wide text-ink-faint">
                <th className="px-4 py-3 text-left font-semibold">Litres</th>
                <th className="px-4 py-3 text-right font-semibold">Petrol</th>
                <th className="px-4 py-3 text-right font-semibold">Diesel</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {[5, 10, 20, 35, 50].map((litres) => (
                <tr key={litres}>
                  <td className="px-4 py-3 font-medium text-ink">{litres} litres</td>
                  <td className="px-4 py-3 text-right tabular-nums text-ink">
                    ₹{Math.round(petrol * litres).toLocaleString("en-IN")}
                  </td>
                  <td className="px-4 py-3 text-right tabular-nums text-ink-soft">
                    ₹{Math.round(diesel * litres).toLocaleString("en-IN")}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Taxes */}
      <section className="mt-10 rounded-2xl border border-line bg-paper-2 p-6">
        <h2 className="font-display text-lg text-ink">Tax on petrol in {name}</h2>
        <div className="mt-4 space-y-2 text-sm">
          {[
            ["Central excise (same across India)", `${fmt(CENTRAL_EXCISE.petrol)} a litre`],
            [`State tax, ${state}`, vat.petrol],
            [`Pump price in ${name}`, `${fmt(petrol)} a litre`],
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
        <h2 className="font-display text-lg text-ink">Petrol cost per km in {name}</h2>
        <p className="mt-3 text-sm text-ink-soft leading-relaxed">
          Divide the price by your mileage. At {fmt(petrol)} a litre, a car that runs 15 km on a litre costs{" "}
          {fmt(petrol / 15)} a km, or about ₹{Math.round((petrol / 15) * 1000).toLocaleString("en-IN")} for 1,000 km. A
          two-wheeler that runs 45 km on a litre costs {fmt(petrol / 45)} a km.
        </p>
      </section>

      {/* FAQ */}
      <section className="mt-12">
        <h2 className="font-display text-2xl text-ink">Questions about the petrol price in {name}</h2>
        <FaqAccordion items={faqs} className="mt-5" />
      </section>

      {/* Other cities */}
      <section className="mt-14">
        <h2 className="font-display text-xl text-ink">Petrol price in other cities</h2>
        <div className="mt-4 flex flex-wrap gap-2.5">
          {FUEL_CITIES.filter((c) => c.slug !== city).map((c) => (
            <Link
              key={c.slug}
              href={`/petrol-price/${c.slug}`}
              className="inline-flex items-center rounded-full border border-line bg-card px-4 py-2 text-sm text-ink-soft hover:border-forest hover:text-forest transition-colors"
            >
              {c.name}: {fmt(c.petrol)}
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-10 flex flex-wrap gap-3">
        <Link href={`/diesel-price/${city}`} className="inline-flex items-center gap-2 rounded-xl border border-line bg-card px-5 py-3 text-sm font-medium text-ink hover:border-forest transition-colors">
          Diesel price in {name} →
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
