import { BarChart3, Wallet, Landmark } from "lucide-react";
import type { Metadata } from "next";
import { site } from "@/lib/site";
import { graph, breadcrumb, collectionPage } from "@/lib/ld";
import Link from "next/link";

const TITLE = "India Interest Rate and Tax Slab History (Official Data)";
const DESC =
  "Year-by-year tables of India's PPF rate, EPF rate, RBI repo rate and income tax slabs, checked against official sources in December 2026. Free to use.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: `${site.url}/research` },
  openGraph: {
    locale: "en_IN",
    title: TITLE,
    description: DESC,
    url: `${site.url}/research`,
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: site.name }],
  },
};

const RESEARCH_SECTIONS = [
  {
    title: "Savings scheme rates",
    icon: Wallet,
    desc: "PPF and EPF interest rates from the first year of each scheme.",
    items: [
      { label: "PPF interest rate history (1968–2026)", fact: "Now 7.1%, unchanged since April 2020", href: "/research/ppf-rate-history" },
      { label: "EPF interest rate history (1952–2026)", fact: "8.25% for FY 2025-26", href: "/research/epf-rate-history" },
    ],
  },
  {
    title: "RBI policy rates",
    icon: Landmark,
    desc: "Every repo rate change, with its date and size.",
    items: [
      { label: "RBI repo rate history (2008–2026)", fact: "Now 6.00%, raised on 4 December 2026", href: "/research/rbi-repo-rate-history" },
    ],
  },
  {
    title: "Income tax",
    icon: BarChart3,
    desc: "How slabs, the standard deduction and the rebate have changed.",
    items: [
      { label: "Income tax slab history (FY 2014-15 to FY 2026-27)", fact: "Salary up to ₹12.75 lakh is tax-free in the new regime", href: "/research/income-tax-slabs-history" },
    ],
  },
];

const SOURCES = [
  { name: "National Savings Institute (PPF rates)", href: "https://www.nsiindia.gov.in/" },
  { name: "Reserve Bank of India (repo rate)", href: "https://www.rbi.org.in/" },
  { name: "EPFO (EPF rates)", href: "https://www.epfo.gov.in/" },
  { name: "Income Tax Department (tax slabs)", href: "https://www.incometax.gov.in/" },
];

export default function ResearchPage() {
  const schema = graph([
    breadcrumb([{ name: "Home", path: "/" }, { name: "Research Hub", path: "/research" }]),
    collectionPage(
      TITLE,
      DESC,
      RESEARCH_SECTIONS.flatMap((sec) => sec.items.map((i) => ({ name: i.label, url: i.href }))),
    ),
  ]);

  return (
    <main className="container-main py-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      {/* Header */}
      <div className="mb-10">
        <p className="text-xs font-semibold uppercase tracking-wider text-brass mb-2">CoinMind Research</p>
        <h1 className="font-display text-3xl sm:text-4xl text-ink">India interest rate and tax slab history</h1>
        <p className="mt-3 text-ink-soft max-w-2xl">
          This page links to four year-by-year tables: PPF rates since 1968, EPF rates since 1952, RBI repo rate changes since 2008 and income tax slabs since FY 2014-15. Each table names its source and the date it was last checked.
        </p>
      </div>

      {/* Sections */}
      <div className="space-y-10">
        {RESEARCH_SECTIONS.map((section) => (
          <section key={section.title}>
            <div className="flex items-center gap-3 mb-4">
              <section.icon className="h-8 w-8 shrink-0 text-ink" aria-hidden="true" />
              <div>
                <h2 className="font-display text-xl text-ink">{section.title}</h2>
                <p className="text-sm text-ink-faint">{section.desc}</p>
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-3">
              {section.items.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-xl border border-line bg-card px-4 py-3 text-sm font-medium text-ink hover:border-forest hover:text-forest transition-colors"
                >
                  {item.label}
                  <span className="ml-2 text-ink-faint">→</span>
                  <span className="mt-1 block text-xs font-normal text-ink-faint">{item.fact}</span>
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>

      <p className="mt-10 text-sm text-ink-soft">
        Need only today&apos;s numbers? See <Link href="/finance-today" className="text-forest underline">current rates in India</Link>. For daily prices, see <Link href="/gold-rate" className="text-forest underline">today&apos;s gold rate</Link>.
      </p>

      {/* Data sources note */}
      <div className="mt-8 rounded-2xl border border-line bg-paper-2 p-6">
        <h2 className="font-display text-lg text-ink mb-3">Where the data comes from</h2>
        <p className="text-sm text-ink-soft mb-4">
          The rates come from the government bodies below. Where an official file could not be opened directly, we used published copies of it and say so on the page. Found an error? <Link href="/corrections" className="text-forest underline">Tell us and we will correct it</Link>.
        </p>
        <ul className="grid sm:grid-cols-2 gap-2 text-sm">
          {SOURCES.map((src) => (
            <li key={src.href}>
              <a href={src.href} rel="noopener" target="_blank" className="text-forest hover:underline">{src.name}</a>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
