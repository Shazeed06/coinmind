import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { FUEL_CITIES, FUEL_CHECKED_ON, PPAC_PRICE_URL, formatFuelDate } from "@/lib/fuel-data";
import { graph, breadcrumb, collectionPage } from "@/lib/ld";

const CHECKED = formatFuelDate(FUEL_CHECKED_ON);
const TITLE = "Petrol Price in India by City (December 2026)";
const DESCRIPTION = `petrol price per litre in ${FUEL_CITIES.length} Indian cities, including Delhi, Mumbai, Bangalore and Chennai. Checked on ${CHECKED}, with the source and state tax.`;

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  robots: { index: false, follow: true },
  alternates: { canonical: `${site.url}/petrol-price` },
  openGraph: {
    type: "website",
    url: `${site.url}/petrol-price`,
    siteName: site.name,
    locale: "en_IN",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "Petrol price India" }],
  },
};

export default function Page() {
  const byPrice = [...FUEL_CITIES].sort((a, b) => a.petrol - b.petrol);
  const low = byPrice[0];
  const high = byPrice[byPrice.length - 1];

  const jsonLd = graph([
    breadcrumb([
      { name: "Home", path: "/" },
      { name: "Petrol Price" },
    ]),
    collectionPage(
      "Petrol price in India by city",
      `Petrol price per litre in ${FUEL_CITIES.length} Indian cities, checked on ${CHECKED}.`,
      FUEL_CITIES.map((c) => ({ name: `Petrol price in ${c.name}`, url: `/petrol-price/${c.slug}` }))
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
        <span>Petrol Price</span>
      </nav>

      <header className="mt-6">
        <div className="inline-flex items-center gap-2 rounded-full bg-forest-soft px-3 py-1 text-xs font-medium text-forest mb-3">
          Checked on <time dateTime={FUEL_CHECKED_ON}>{CHECKED}</time>
        </div>
        <h1 className="font-display text-3xl sm:text-4xl text-ink leading-tight">
          Petrol price in India by city
        </h1>
        <p className="mt-3 text-lg text-ink-soft leading-relaxed">
          On {CHECKED}, petrol cost between ₹{low.petrol.toFixed(2)} a litre in {low.name} and
          ₹{high.petrol.toFixed(2)} in {high.name}, among the {FUEL_CITIES.length} cities below. We check these
          prices by hand. They are not a live feed, so confirm today&apos;s rate at the pump or in your oil
          company&apos;s app.
        </p>
      </header>

      {/* City grid */}
      <section className="mt-10">
        <h2 className="font-display text-xl text-ink mb-5">Petrol price per litre in {FUEL_CITIES.length} cities</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {FUEL_CITIES.map((c) => (
            <Link
              key={c.slug}
              href={`/petrol-price/${c.slug}`}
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
                    ₹{c.petrol.toFixed(2)}
                  </div>
                  <div className="text-xs text-ink-faint mt-0.5">per litre</div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-12 rounded-2xl border border-line bg-paper-2 p-6">
        <h2 className="font-display text-lg text-ink">Why petrol prices differ between cities</h2>
        <p className="mt-3 text-sm text-ink-soft leading-relaxed">
          State tax is the main reason. Central excise on petrol is the same everywhere, ₹11.90 a litre since the
          cut in March 2026. Each state then adds its own VAT: 19.40% in Delhi, 25% plus ₹5.12 a litre in
          Maharashtra and 35.20% in Telangana. Freight from the depot adds a small amount.
        </p>
        <p className="mt-3 text-sm text-ink-soft leading-relaxed">
          For a car that runs 15 km on a litre, petrol costs ₹{(high.petrol / 15).toFixed(2)} a km in {high.name} and
          ₹{(low.petrol / 15).toFixed(2)} a km in {low.name}.
        </p>
      </section>

      <section className="mt-8 rounded-2xl border border-line bg-paper-2 p-6">
        <h2 className="font-display text-lg text-ink">When petrol prices last changed</h2>
        <p className="mt-3 text-sm text-ink-soft leading-relaxed">
          Pump prices rose in steps during May 2026. Petrol in Delhi went from ₹94.77 to ₹102.12 a litre, and the
          PPAC table shows no change in the four metro cities from the end of May to 24 December 2026.
        </p>
      </section>

      {/* Quick nav */}
      <section className="mt-10 flex flex-wrap gap-3">
        <Link
          href="/diesel-price"
          className="inline-flex items-center gap-2 rounded-xl border border-line bg-card px-5 py-3 text-sm font-medium text-ink hover:border-forest transition-colors"
        >
          Diesel price by city →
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
