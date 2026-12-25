import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { FUEL_CITIES, FUEL_CHECKED_ON, PPAC_PRICE_URL, formatFuelDate } from "@/lib/fuel-data";
import { graph, breadcrumb, collectionPage } from "@/lib/ld";

const CHECKED = formatFuelDate(FUEL_CHECKED_ON);
const TITLE = "Diesel Price in India by City (December 2026)";
const DESCRIPTION = `diesel price per litre in ${FUEL_CITIES.length} Indian cities, including Delhi, Mumbai, Bangalore and Chennai. Checked on ${CHECKED}, with the source and state tax.`;

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  robots: { index: false, follow: true },
  alternates: { canonical: `${site.url}/diesel-price` },
  openGraph: {
    type: "website",
    url: `${site.url}/diesel-price`,
    siteName: site.name,
    locale: "en_IN",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "Diesel price India" }],
  },
};

export default function Page() {
  const byPrice = [...FUEL_CITIES].sort((a, b) => a.diesel - b.diesel);
  const low = byPrice[0];
  const high = byPrice[byPrice.length - 1];
  const byGap = [...FUEL_CITIES].sort((a, b) => a.petrol - a.diesel - (b.petrol - b.diesel));
  const narrow = byGap[0];
  const wide = byGap[byGap.length - 1];

  const jsonLd = graph([
    breadcrumb([
      { name: "Home", path: "/" },
      { name: "Diesel Price" },
    ]),
    collectionPage(
      "Diesel price in India by city",
      `Diesel price per litre in ${FUEL_CITIES.length} Indian cities, checked on ${CHECKED}.`,
      FUEL_CITIES.map((c) => ({ name: `Diesel price in ${c.name}`, url: `/diesel-price/${c.slug}` }))
    ),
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
        <span>Diesel Price</span>
      </nav>

      <header className="mt-6">
        <div className="inline-flex items-center gap-2 rounded-full bg-forest-soft px-3 py-1 text-xs font-medium text-forest mb-3">
          Checked on <time dateTime={FUEL_CHECKED_ON}>{CHECKED}</time>
        </div>
        <h1 className="font-display text-3xl sm:text-4xl text-ink leading-tight">
          Diesel price in India by city
        </h1>
        <p className="mt-3 text-lg text-ink-soft leading-relaxed">
          On {CHECKED}, diesel cost between ₹{low.diesel.toFixed(2)} a litre in {low.name} and
          ₹{high.diesel.toFixed(2)} in {high.name}, among the {FUEL_CITIES.length} cities below. We check these
          prices by hand. They are not a live feed, so confirm today&apos;s rate at the pump or in your oil
          company&apos;s app.
        </p>
      </header>

      {/* City grid */}
      <section className="mt-10">
        <h2 className="font-display text-xl text-ink mb-5">Diesel price per litre in {FUEL_CITIES.length} cities</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {FUEL_CITIES.map((c) => (
            <Link
              key={c.slug}
              href={`/diesel-price/${c.slug}`}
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
                    ₹{c.diesel.toFixed(2)}
                  </div>
                  <div className="text-xs text-ink-faint mt-0.5">per litre</div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-12 rounded-2xl border border-line bg-paper-2 p-6">
        <h2 className="font-display text-lg text-ink">How much cheaper diesel is than petrol</h2>
        <p className="mt-3 text-sm text-ink-soft leading-relaxed">
          Diesel costs less than petrol in all {FUEL_CITIES.length} cities here, but the gap is not the same. It is
          ₹{(narrow.petrol - narrow.diesel).toFixed(2)} a litre in {narrow.name} and ₹{(wide.petrol - wide.diesel).toFixed(2)} a
          litre in {wide.name}. Central excise is lower on diesel (₹7.80 a litre against ₹11.90 on petrol), and most
          states charge a lower VAT on it.
        </p>
        <p className="mt-3 text-sm text-ink-soft leading-relaxed">
          A diesel car usually costs more to buy. Divide the extra price by what you save on fuel each month to see
          how long it takes to get that money back.
        </p>
      </section>

      <section className="mt-8 rounded-2xl border border-line bg-paper-2 p-6">
        <h2 className="font-display text-lg text-ink">When diesel prices last changed</h2>
        <p className="mt-3 text-sm text-ink-soft leading-relaxed">
          Diesel rose along with petrol in May 2026. The PPAC table shows ₹95.20 a litre in Delhi from the end of
          May to 24 December 2026, with no change in between.
        </p>
      </section>

      {/* Quick nav */}
      <section className="mt-10 flex flex-wrap gap-3">
        <Link
          href="/petrol-price"
          className="inline-flex items-center gap-2 rounded-xl border border-line bg-card px-5 py-3 text-sm font-medium text-ink hover:border-forest transition-colors"
        >
          Petrol price by city →
        </Link>
        <Link
          href="/calculators/car-loan-emi"
          className="inline-flex items-center gap-2 rounded-xl border border-line bg-card px-5 py-3 text-sm font-medium text-ink hover:border-forest transition-colors"
        >
          Car loan EMI calculator →
        </Link>
        <Link
          href="/tools/budget-planner"
          className="inline-flex items-center gap-2 rounded-xl border border-line bg-card px-5 py-3 text-sm font-medium text-ink hover:border-forest transition-colors"
        >
          Monthly budget planner →
        </Link>
      </section>

      <p className="mt-8 text-xs text-ink-faint">
        Sources, read on {CHECKED}: the{" "}
        <a href={PPAC_PRICE_URL} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
          PPAC metro price table
        </a>{" "}
        for Delhi, Mumbai, Chennai and Kolkata, and oil company pump prices as listed by Goodreturns for the other
        cities. Excise and VAT are from PPAC tables posted in March and August 2026.
      </p>
    </div>
  );
}
