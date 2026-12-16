import type { Metadata } from "next";
import { site } from "@/lib/site";
import Link from "next/link";
import FaqAccordion from "@/components/FaqAccordion";
import RateChart from "../_parts/RateChart";
import { Crumb, JumpNav, ChipLinks, Stats } from "../_parts/Parts";
import s from "../research.module.css";

export const revalidate = 86400; // daily revalidation

export const metadata: Metadata = {
  title: { absolute: "PPF Interest Rate Today (FY 2026-27): 7.1% + History (2000–2026)" },
  description:
    "Current PPF interest rate for FY 2026-27 (Q1–Q3) is 7.1% p.a. View Government-declared Public Provident Fund rates from 2000 to 2026 & calculate 15-year maturity.",
  alternates: { canonical: `${site.url}/research/ppf-rate-history` },
  openGraph: {
    locale: "en_IN",
    title: "PPF Interest Rate Today (FY 2026-27): 7.1% + Full History",
    description:
      "Current PPF interest rate is 7.1% p.a. Complete Government-declared Public Provident Fund rates from 2000 to 2026.",
    url: `${site.url}/research/ppf-rate-history`,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: "PPF Interest Rate Today (FY 2026-27): 7.1% + Full History",
    description:
      "Current PPF interest rate is 7.1% p.a. Complete Public Provident Fund rate history from 2000 to 2026.",
    images: ["/opengraph-image"],
  },
};

const PPF_RATES = [
  { period: "FY 2026-27 (Q1-Q3)", rate: "7.1%", notes: "Current rate (Oct–Dec 2026 quarter unchanged)" },
  { period: "FY 2025-26 (Q1-Q4)", rate: "7.1%", notes: "Unchanged since April 2020" },
  { period: "FY 2024-25 (Q1-Q4)", rate: "7.1%", notes: "" },
  { period: "FY 2023-24 (Q1-Q4)", rate: "7.1%", notes: "" },
  { period: "FY 2022-23 (Q1-Q4)", rate: "7.1%", notes: "" },
  { period: "FY 2021-22 (Q1-Q4)", rate: "7.1%", notes: "" },
  { period: "FY 2020-21 (Q1)", rate: "7.1%", notes: "Cut from 7.9% in April 2020 due to COVID" },
  { period: "FY 2019-20 (Q2-Q4)", rate: "7.9%", notes: "" },
  { period: "FY 2019-20 (Q1)", rate: "8.0%", notes: "" },
  { period: "FY 2018-19 (Q3-Q4)", rate: "8.0%", notes: "" },
  { period: "FY 2018-19 (Q1-Q2)", rate: "7.6%", notes: "" },
  { period: "FY 2017-18 (Q3-Q4)", rate: "7.8%", notes: "" },
  { period: "FY 2017-18 (Q2)", rate: "7.8%", notes: "" },
  { period: "FY 2017-18 (Q1)", rate: "7.9%", notes: "" },
  { period: "FY 2016-17 (Q3-Q4)", rate: "8.0%", notes: "" },
  { period: "FY 2016-17 (Q2)", rate: "8.0%", notes: "" },
  { period: "FY 2016-17 (Q1)", rate: "8.1%", notes: "Moved to quarterly revision from this period" },
  { period: "FY 2015-16", rate: "8.7%", notes: "" },
  { period: "FY 2014-15", rate: "8.7%", notes: "" },
  { period: "FY 2013-14", rate: "8.7%", notes: "" },
  { period: "FY 2012-13", rate: "8.8%", notes: "" },
  { period: "FY 2011-12", rate: "8.6%", notes: "Raised after years at 8%" },
  { period: "FY 2010-11", rate: "8.0%", notes: "" },
  { period: "FY 2009-10", rate: "8.0%", notes: "" },
  { period: "FY 2008-09", rate: "8.0%", notes: "" },
  { period: "FY 2007-08", rate: "8.0%", notes: "" },
  { period: "FY 2006-07", rate: "8.0%", notes: "" },
  { period: "FY 2005-06", rate: "8.0%", notes: "" },
  { period: "FY 2004-05", rate: "8.0%", notes: "" },
  { period: "FY 2003-04", rate: "8.0%", notes: "" },
  { period: "FY 2002-03", rate: "9.0%", notes: "" },
  { period: "FY 2001-02", rate: "9.5%", notes: "" },
  { period: "FY 2000-01", rate: "11.0%", notes: "Highest rate in 2000–2026 period" },
];

const FAQS = [
  {
    q: "What is the current PPF interest rate in FY 2026-27?",
    a: "The current Public Provident Fund (PPF) interest rate for Q3 FY 2026-27 (October–December 2026) is 7.1% per annum, compounded annually. The Government of India has kept it unchanged at 7.1% since April 2020.",
  },
  {
    q: "How much will ₹1.5 lakh per year in PPF become after 15 years at 7.1%?",
    a: "If you invest the maximum ₹1.5 lakh every year for 15 years at 7.1% p.a., your total investment of ₹22.50 lakh grows to ₹40,68,209 (entirely tax-free under EEE status).",
  },
  {
    q: "What is the best date of the month to deposit into PPF?",
    a: "Deposit before the 5th of every month (or in a lump sum before April 5 each financial year). PPF interest is calculated on the lowest balance held between the 5th and the last day of each month.",
  },
];

const CHART_RATES = PPF_RATES.map((r) => ({ label: r.period, value: parseFloat(r.rate) })).reverse();

export default function PpfRateHistoryPage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <main className={s.wrap}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <Crumb />

      <h1 className={s.title}>PPF Interest Rate Today &amp; History (2000–2026)</h1>
      <p className={s.lede}>Complete year-by-year record of Public Provident Fund interest rates declared by the Government of India.</p>
      <p className={s.source}>Source: National Savings Institute (NSI), Ministry of Finance notifications · Verified: November 2026</p>

      <section className={s.hero} id="chart">
        <div className={s.heroTop}>
          <div>
            <p className={s.kicker}>Current PPF interest rate (Q3 FY 2026-27 · Oct–Dec 2026)</p>
            <p className={s.big}>7.1% p.a.</p>
            <p className={s.heroNote}>Compounded annually · 100% Tax-Free (EEE). Unchanged since April 2020.</p>
      </div>
          <Link href="/calculators/ppf" className={s.cta}>Calculate PPF Maturity →</Link>
        </div>
        <RateChart series={[{ name: "PPF rate", points: CHART_RATES }]} label="PPF interest rate, FY 2000-01 to FY 2026-27" />
      </section>

      <Stats
        items={[
          { label: "Highest ever rate", value: "12%", sub: "At PPF launch in 1968" },
          { label: "Recent high", value: "8.8%", sub: "FY 2012-13" },
          { label: "Current (since Apr 2020)", value: "7.1%", sub: "Unchanged for 6+ years" },
        ]}
      />

      <JumpNav items={[{ id: "chart", label: "Chart" }, { id: "history", label: "Rate table" }, { id: "how", label: "How it is set" }, { id: "faq", label: "FAQs" }]} />

      <section className={s.section} id="history">
        <h2>Year-by-year PPF rates (FY 2000-01 to FY 2026-27)</h2>
        <div className={s.table}>
          <table>
            <thead>
              <tr>
                <th>Period</th>
                <th>Interest Rate</th>
                <th className={s.hideSm}>Notes</th>
              </tr>
            </thead>
            <tbody>
              {PPF_RATES.map((r) => (
                <tr key={r.period}>
                  <td>{r.period}</td>
                  <td className={s.em}>{r.rate}</td>
                  <td className={[s.small, s.hideSm].join(" ")}>{r.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={s.note}>Rates are compounded annually and paid on the lowest balance held between the 5th and the last day of each month. PPF rates moved to quarterly revision from Q1 FY 2016-17.</p>
      </section>

      <section className={s.section} id="how">
        <h2>How the PPF rate is set</h2>
        <p>
          The PPF interest rate is set by the Ministry of Finance, Government of India. Since FY 2016-17, rates are reviewed and declared quarterly (though in practice, the PPF rate has been unchanged since April 2020). The rate is linked to government security (G-Sec) yields — specifically, PPF is meant to offer a spread of 0.25% above the average yield of comparable government bonds.
        </p>
      </section>

      <section className={s.section} id="faq">
        <h2>PPF Interest Rate FAQs</h2>
        <FaqAccordion items={FAQS} />
      </section>

      <ChipLinks items={[
          { label: "PPF Calculator", href: "/calculators/ppf" },
          { label: "EPF Rate History", href: "/research/epf-rate-history" },
          { label: "PPF vs FD", href: "/comparisons/ppf-vs-fd" },
          { label: "PPF vs NPS", href: "/comparisons/ppf-vs-nps" },
      ]} />
    </main>
  );
}
