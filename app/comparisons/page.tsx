import type { Metadata } from "next";
import { site } from "@/lib/site";
import { graph, breadcrumb, collectionPage } from "@/lib/ld";
import Link from "next/link";

const TITLE = "Compare Investments, Tax and Loans in India (2026)";
const DESC =
  "Plain comparisons for Indian savers: SIP vs FD, PPF vs NPS, old vs new tax regime, prepay or invest and more, each with a worked example after tax.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: `${site.url}/comparisons` },
  openGraph: {
    locale: "en_IN",
    title: TITLE,
    description: DESC,
    url: `${site.url}/comparisons`,
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: site.name }],
  },
};

const COMPARISONS = [
  {
    category: "Investments",
    items: [
      {
        title: "SIP vs FD",
        desc: "₹10,000 a month for 10 years: about ₹19.69 lakh in a fund earning 10%, ₹15.08 lakh in a 6.5% FD, after 30% tax.",
        href: "/comparisons/sip-vs-fd",
      },
      {
        title: "PPF vs FD",
        desc: "PPF pays 7.1% tax-free. An FD must pay 10.32% to match it in the 30% slab.",
        href: "/comparisons/ppf-vs-fd",
      },
      {
        title: "PPF vs NPS",
        desc: "A set tax-free return, or market growth with part of the money going to a pension.",
        href: "/comparisons/ppf-vs-nps",
      },
      {
        title: "NPS vs EPF",
        desc: "What each pays, how employer money is taxed, and the new ₹25,000 PF wage limit.",
        href: "/comparisons/nps-vs-epf",
      },
      {
        title: "SIP vs lumpsum",
        desc: "₹12 lakh invested at once or over 12 months, in a rising and a falling market.",
        href: "/comparisons/sip-vs-lumpsum",
      },
      {
        title: "Mutual fund vs stocks",
        desc: "Time, cost and risk of picking shares yourself against buying a fund.",
        href: "/comparisons/mutual-fund-vs-stocks",
      },
    ],
  },
  {
    category: "Tax",
    items: [
      {
        title: "Old vs new tax regime",
        desc: "Tax in both regimes from ₹8 lakh to ₹50 lakh, and the deductions the old regime needs to win.",
        href: "/comparisons/old-vs-new-tax-regime",
      },
      {
        title: "ELSS vs PPF for 80C",
        desc: "3-year or 15-year lock-in for Section 80C. ELSS needs about 8% a year to match PPF after tax.",
        href: "/comparisons/elss-vs-ppf",
      },
      {
        title: "NPS Tier 1 vs Tier 2",
        desc: "Tier 1 is locked and saves tax. Tier 2 is open and mostly does not.",
        href: "/comparisons/nps-tier-1-vs-tier-2",
      },
    ],
  },
  {
    category: "Loans and big decisions",
    items: [
      {
        title: "Rent vs buy",
        desc: "Compare the long-term cost of renting and buying the same home with your own numbers.",
        href: "/calculators/rent-vs-buy",
        badge: "Calculator",
      },
      {
        title: "Prepay home loan or invest",
        desc: "With an 8.5% loan, ₹5 lakh must earn about 9.6% a year to beat prepayment.",
        href: "/comparisons/loan-prepayment-vs-investing",
      },
      {
        title: "FD vs debt mutual fund",
        desc: "Both are taxed at your slab rate. The difference is safety, timing of tax and access.",
        href: "/comparisons/fd-vs-debt-mutual-fund",
      },
    ],
  },
  {
    category: "Insurance",
    items: [
      {
        title: "Term vs ULIP vs endowment",
        desc: "₹1 lakh a year for 20 years: life cover and value after tax for each.",
        href: "/comparisons/term-vs-ulip-vs-endowment",
      },
      {
        title: "Health insurance: floater vs individual",
        desc: "How a shared family cover and separate covers pay the same hospital bills.",
        href: "/comparisons/floater-vs-individual-health-insurance",
      },
    ],
  },
];

export default function ComparisonsPage() {
  const schema = graph([
    breadcrumb([{ name: "Home", path: "/" }, { name: "Comparisons", path: "/comparisons" }]),
    collectionPage(TITLE, DESC, COMPARISONS.flatMap((c) => c.items.map((i) => ({ name: i.title, url: i.href })))),
  ]);

  return (
    <main className="container-main py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <header className="grid items-center gap-x-14 gap-y-6 pb-10 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div>
          <p className="text-sm font-bold text-gold-ink">Comparisons</p>
          <h1 className="font-display mt-3 text-4xl text-ink leading-[1.05] sm:text-6xl">Compare your money options</h1>
          <p className="mt-5 text-lg text-ink-soft max-w-2xl">
          SIP or FD? Old or new tax regime? Each page here answers one question. It puts the same amount in both options, takes off tax and shows when the other choice wins.
        </p>
      </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/art/compare.svg" alt="" width={320} height={240} className="hidden h-auto w-full lg:block" />
      </header>

        {COMPARISONS.map((section) => (
        <section key={section.category} className="grid gap-x-12 gap-y-2 border-t border-line py-10 lg:grid-cols-[240px_minmax(0,1fr)]">
          <h2 className="font-display text-2xl text-ink">{section.category}</h2>
          <ul className="grid content-start gap-x-9 sm:grid-cols-2">
              {section.items.map((item) => (
              <li key={item.href} className="border-b border-line">
                <Link href={item.href} className="group flex items-center gap-4 py-4">
                  <span className="flex shrink-0 -space-x-2" aria-hidden="true">
                    <span className="h-9 w-9 rounded-full bg-ink transition-transform group-hover:-translate-x-1" />
                    <span className="h-9 w-9 rounded-full bg-gold transition-transform group-hover:translate-x-1" />
                      </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-baseline gap-x-2">
                      <h3 className="text-base font-semibold leading-snug text-ink">{item.title}</h3>
                      {item.badge && <small className="text-xs font-semibold text-gold-ink">{item.badge}</small>}
                    </span>
                    <p className="mt-0.5 text-sm leading-snug text-ink-soft">{item.desc}</p>
                  </span>
                  <span aria-hidden="true" className="font-extrabold transition-transform group-hover:translate-x-1 group-hover:text-gold-ink">&rarr;</span>
                </Link>
              </li>
              ))}
          </ul>
          </section>
        ))}

      <div className="grid gap-x-12 gap-y-2 border-t border-line pt-10 lg:grid-cols-[240px_minmax(0,1fr)]">
        <h2 className="font-display text-2xl text-ink">How our comparisons work</h2>
        <p className="max-w-2xl text-ink-soft">
          Every comparison lists its sources and the date it was checked, and shows values after tax. Where a return is not guaranteed, we show several rates instead of one. We do not accept payment to favour any product. For today&apos;s rates in one place, see <Link href="/finance-today" className="underline decoration-gold decoration-2 underline-offset-4">current interest rates in India</Link>.
          See our <Link href="/editorial-policy" className="underline decoration-gold decoration-2 underline-offset-4">editorial policy</Link> and{" "}
          <Link href="/affiliate-disclosure" className="underline decoration-gold decoration-2 underline-offset-4">affiliate disclosure</Link>.
        </p>
      </div>
    </main>
  );
}
