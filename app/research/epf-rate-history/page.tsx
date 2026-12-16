import type { Metadata } from "next";
import { site } from "@/lib/site";
import { graph, article, breadcrumb, faqPage } from "@/lib/ld";
import Link from "next/link";
import FaqAccordion from "@/components/FaqAccordion";
import RateChart from "../_parts/RateChart";
import { Crumb, JumpNav, ChipLinks, Stats } from "../_parts/Parts";
import s from "../research.module.css";

export const metadata: Metadata = {
  title: { absolute: "EPF Interest Rate Today (2026): 8.25% + History (2000–2026)" },
  description: "Current EPFO Provident Fund interest rate is 8.25% p.a. View complete EPF interest rate history from 1999-2000 to 2026, tax rules above ₹2.5L & EPF calculator.",
  keywords: ["epf interest rate 2026", "epfo interest rate history", "pf interest rate today", "current epf rate 8.25"],
  alternates: { canonical: `${site.url}/research/epf-rate-history` },
  openGraph: {
    locale: "en_IN",
    title: "EPF Interest Rate History 2000-2026 - All EPFO Declared Rates",
    description: "Complete EPF interest rate history from 2000 to 2026. All EPFO-declared Employee Provident Fund rates, year by year, with official sources.",
    url: `${site.url}/research/epf-rate-history`,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: "EPF Interest Rate History 2000-2026 - All EPFO Declared Rates",
    description: "Complete EPF interest rate history from 2000 to 2026. All EPFO-declared Employee Provident Fund rates, year by year, with official sources.",
    images: ["/opengraph-image"],
  },
};

const EPF_RATES = [
  { year: "2024-25", rate: "8.25%", notes: "Same as previous year" },
  { year: "2023-24", rate: "8.25%", notes: "Raised from 8.15%" },
  { year: "2022-23", rate: "8.15%", notes: "Recovery from 5-decade low" },
  { year: "2021-22", rate: "8.10%", notes: "Lowest rate in over 40 years - significant cut" },
  { year: "2020-21", rate: "8.50%", notes: "" },
  { year: "2019-20", rate: "8.50%", notes: "" },
  { year: "2018-19", rate: "8.65%", notes: "" },
  { year: "2017-18", rate: "8.55%", notes: "" },
  { year: "2016-17", rate: "8.65%", notes: "" },
  { year: "2015-16", rate: "8.80%", notes: "Highest rate in recent decade" },
  { year: "2014-15", rate: "8.75%", notes: "" },
  { year: "2013-14", rate: "8.75%", notes: "" },
  { year: "2012-13", rate: "8.50%", notes: "" },
  { year: "2011-12", rate: "8.25%", notes: "" },
  { year: "2010-11", rate: "9.50%", notes: "Temporarily raised" },
  { year: "2009-10", rate: "8.50%", notes: "" },
  { year: "2008-09", rate: "8.50%", notes: "" },
  { year: "2007-08", rate: "8.50%", notes: "" },
  { year: "2006-07", rate: "8.50%", notes: "" },
  { year: "2005-06", rate: "8.50%", notes: "" },
  { year: "2004-05", rate: "9.50%", notes: "" },
  { year: "2003-04", rate: "9.50%", notes: "" },
  { year: "2002-03", rate: "9.50%", notes: "" },
  { year: "2001-02", rate: "9.50%", notes: "" },
  { year: "2000-01", rate: "10.25%", notes: "" },
  { year: "1999-2000", rate: "12.00%", notes: "Historical high in modern era" },
];

const EPF_FAQS = [
  {
    q: "What is the current EPF interest rate declared by EPFO?",
    a: "The latest EPFO-declared Employee Provident Fund (EPF) interest rate is 8.25% per annum (for FY 2024-25, declared in March 2025). Interest is calculated on monthly running balances and credited annually.",
  },
  {
    q: "Is EPF interest taxable in India?",
    a: "EPF interest is completely tax-free up to ₹2.5 lakh of employee contribution per financial year (₹5 lakh if there is no employer contribution). Interest earned on employee contributions above ₹2.5 lakh/year is taxable at your slab rate.",
  },
  {
    q: "Which is better for salaried retirement savings: EPF (8.25%) or PPF (7.10%)?",
    a: "EPF offers a higher interest rate (8.25% vs 7.10%) plus mandatory employer matching contribution, making it stronger for salaried employees. PPF is useful for self-employed individuals or extra tax-free savings beyond EPF.",
  },
];

const CHART_RATES = EPF_RATES.map((r) => ({ label: r.year, value: parseFloat(r.rate) })).reverse();

export default function EpfRateHistoryPage() {
  const schema = graph([
    article(
      "EPF Interest Rate Today (2026): 8.25% + History (2000–2026)",
      "Year-by-year EPF interest rates declared by EPFO from official notifications.",
      "2026-11-25"
    ),
    breadcrumb([
      { name: "Home", path: "/" },
      { name: "Research Hub", path: "/research" },
      { name: "EPF Rate History", path: "/research/epf-rate-history" },
    ]),
    faqPage(EPF_FAQS),
  ]);

  return (
    <main className={s.wrap}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Crumb />

      <h1 className={s.title}>EPF Interest Rate History (2000-2026)</h1>
      <p className={s.lede}>Year-by-year EPF interest rates declared by EPFO (Employee Provident Fund Organisation), sourced from official notifications.</p>
      <p className={s.source}>Source: EPFO, Ministry of Labour and Employment · Last updated: September 2026</p>

      <section className={s.hero} id="chart">
        <p className={s.kicker}>EPF rate for FY 2024-25</p>
        <p className={s.big}>8.25% p.a.</p>
        <p className={s.heroNote}>Declared by EPFO in March 2025. Interest credited annually to members&apos; accounts.</p>
        <RateChart series={[{ name: "EPF rate", points: CHART_RATES }]} label="EPF interest rate, 1999-2000 to 2024-25" />
      </section>

      <Stats
        items={[
          { label: "FY 2024-25 rate", value: "8.25%", sub: "Declared March 2025" },
          { label: "Recent low (2021-22)", value: "8.10%", sub: "Lowest in 40+ years" },
          { label: "Recent high (2015-16)", value: "8.80%", sub: "Last decade peak" },
        ]}
      />

      <JumpNav items={[{ id: "chart", label: "Chart" }, { id: "history", label: "Rate table" }, { id: "how", label: "How it is calculated" }, { id: "faq", label: "FAQs" }]} />

      <section className={s.section} id="history">
        <h2>Year-by-year EPF rates</h2>
        <div className={s.table}>
          <table>
            <thead>
              <tr>
                <th>Financial Year</th>
                <th>Interest Rate</th>
                <th className={s.hideSm}>Notes</th>
              </tr>
            </thead>
            <tbody>
              {EPF_RATES.map((r) => (
                <tr key={r.year}>
                  <td>{r.year}</td>
                  <td className={s.em}>{r.rate}</td>
                  <td className={[s.small, s.hideSm].join(" ")}>{r.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className={s.section} id="how">
        <h2>How EPF interest is calculated</h2>
        <p>
          EPF interest is calculated on the monthly running balance. The rate is declared at the end of each financial year by the EPFO Central Board of Trustees (CBT) and ratified by the Ministry of Finance. Interest is credited to the member&apos;s account at the end of the financial year.
        </p>
        <p>
          Note: Contributions made after March 2021 above ₹2.5 lakh/year (employee contribution) attract tax on the interest earned - this changed with Finance Act 2021.
        </p>
      </section>

      <section className={s.section} id="faq">
        <h2>EPF Interest Rate FAQs</h2>
        <FaqAccordion items={EPF_FAQS} />
      </section>

      <ChipLinks items={[
          { label: "EPF Calculator", href: "/calculators/epf" },
          { label: "PPF Rate History", href: "/research/ppf-rate-history" },
          { label: "NPS vs EPF", href: "/comparisons/nps-vs-epf" },
      ]} />
    </main>
  );
}
