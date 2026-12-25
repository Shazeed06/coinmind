import type { Metadata } from "next";
import { site } from "@/lib/site";
import { graph, article, breadcrumb, faqPage } from "@/lib/ld";
import Link from "next/link";
import FaqAccordion from "@/components/FaqAccordion";
import RateChart from "../_parts/RateChart";
import { Crumb, JumpNav, ChipLinks, Stats } from "../_parts/Parts";
import { datasetLd } from "../_parts/dataset";
import s from "../research.module.css";

const PATH = "/research/epf-rate-history";
const TITLE = "EPF Interest Rate 2025-26: 8.25% and History Since 1952";
const DESC =
  "The EPF interest rate for FY 2025-26 is 8.25%, notified on 1 July 2026. See every EPFO rate since 1952-53, how interest is worked out and when it is taxed.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  keywords: ["epf interest rate 2025-26", "epfo interest rate history", "pf interest rate", "current epf rate 8.25"],
  alternates: { canonical: `${site.url}${PATH}` },
  openGraph: {
    locale: "en_IN",
    title: TITLE,
    description: DESC,
    url: `${site.url}${PATH}`,
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESC,
    images: ["/opengraph-image.png"],
  },
};

const EPF_RATES: { year: string; rate: number; notes?: string }[] = [
  { year: "2025-26", rate: 8.25, notes: "Latest. EPFO credit order dated 1 July 2026" },
  { year: "2024-25", rate: 8.25 },
  { year: "2023-24", rate: 8.25 },
  { year: "2022-23", rate: 8.15 },
  { year: "2021-22", rate: 8.1, notes: "Lowest since 1977-78" },
  { year: "2020-21", rate: 8.5 },
  { year: "2019-20", rate: 8.5 },
  { year: "2018-19", rate: 8.65 },
  { year: "2017-18", rate: 8.55 },
  { year: "2016-17", rate: 8.65 },
  { year: "2015-16", rate: 8.8 },
  { year: "2014-15", rate: 8.75 },
  { year: "2013-14", rate: 8.75 },
  { year: "2012-13", rate: 8.5 },
  { year: "2011-12", rate: 8.25 },
  { year: "2010-11", rate: 9.5, notes: "One-year jump, reversed the next year" },
  { year: "2009-10", rate: 8.5 },
  { year: "2008-09", rate: 8.5 },
  { year: "2007-08", rate: 8.5 },
  { year: "2006-07", rate: 8.5 },
  { year: "2005-06", rate: 8.5 },
  { year: "2004-05", rate: 9.5, notes: "9% plus a 0.5% Golden Jubilee bonus" },
  { year: "2003-04", rate: 9.5 },
  { year: "2002-03", rate: 9.5 },
  { year: "2001-02", rate: 9.5 },
  { year: "2000-01", rate: 12, notes: "12% for April to June 2000, then 11% from July" },
  { year: "1999-2000", rate: 12 },
  { year: "1998-99", rate: 12 },
  { year: "1997-98", rate: 12 },
  { year: "1996-97", rate: 12 },
  { year: "1995-96", rate: 12 },
  { year: "1994-95", rate: 12 },
  { year: "1993-94", rate: 12 },
  { year: "1992-93", rate: 12 },
  { year: "1991-92", rate: 12 },
  { year: "1990-91", rate: 12 },
  { year: "1989-90", rate: 12, notes: "First year at the 12% peak" },
  { year: "1988-89", rate: 11.8 },
  { year: "1987-88", rate: 11.5 },
  { year: "1986-87", rate: 11 },
  { year: "1985-86", rate: 10.15 },
  { year: "1984-85", rate: 9.9 },
  { year: "1983-84", rate: 9.15 },
  { year: "1982-83", rate: 8.75 },
  { year: "1981-82", rate: 8.5 },
  { year: "1980-81", rate: 8.25 },
  { year: "1979-80", rate: 8.25 },
  { year: "1978-79", rate: 8.25, notes: "Plus a 0.5% bonus for some members" },
  { year: "1977-78", rate: 8 },
  { year: "1976-77", rate: 7.5 },
  { year: "1975-76", rate: 7 },
  { year: "1974-75", rate: 6.5 },
  { year: "1973-74", rate: 6 },
  { year: "1972-73", rate: 6 },
  { year: "1971-72", rate: 5.8 },
  { year: "1970-71", rate: 5.7 },
  { year: "1969-70", rate: 5.5 },
  { year: "1968-69", rate: 5.25 },
  { year: "1967-68", rate: 5 },
  { year: "1966-67", rate: 4.75 },
  { year: "1965-66", rate: 4.5 },
  { year: "1964-65", rate: 4.25 },
  { year: "1963-64", rate: 4 },
  { year: "1957-58 to 1962-63", rate: 3.75, notes: "Same rate for six years" },
  { year: "1955-56 to 1956-57", rate: 3.5 },
  { year: "1952-53 to 1954-55", rate: 3, notes: "First EPF rate" },
];

const EPF_FAQS = [
  {
    q: "What will the EPF interest rate for FY 2026-27 be?",
    a: "It is not known yet. The Central Board of Trustees usually recommends the rate near the end of the financial year, and it applies only after the government approves it. The 8.25% rate for FY 2025-26 was approved on 1 July 2026.",
  },
  {
    q: "Is the EPF interest rate higher than the PPF rate?",
    a: "Yes. EPF pays 8.25% for FY 2025-26, while PPF pays 7.1% for October to December 2026. EPF is open only to employees of covered employers. Anyone resident in India can open a PPF account.",
  },
  {
    q: "Does VPF earn the same interest as EPF?",
    a: "Yes. Voluntary Provident Fund money goes into the same EPF account and earns the same rate. It also counts towards the ₹2.5 lakh yearly limit above which interest becomes taxable.",
  },
];

const CHART_RATES = EPF_RATES.map((r) => ({ label: r.year, value: r.rate })).reverse();

export default function EpfRateHistoryPage() {
  const schema = graph([
    { ...article(TITLE, DESC, "2026-11-25"), dateModified: "2026-12-24" },
    breadcrumb([
      { name: "Home", path: "/" },
      { name: "Research Hub", path: "/research" },
      { name: "EPF Rate History", path: PATH },
    ]),
    datasetLd({
      name: "EPF interest rates in India, 1952-53 to 2025-26",
      description:
        "Annual interest rate declared on Employees' Provident Fund balances for each financial year from 1952-53 to 2025-26, in per cent a year, with notes on bonuses and mid-year changes.",
      path: PATH,
      temporalCoverage: "1952-04-01/2026-03-31",
      variables: ["Financial year", "EPF interest rate (% per year)", "Notes"],
      published: "2026-11-25",
      modified: "2026-12-24",
      sources: ["https://www.epfo.gov.in/"],
      keywords: ["EPF interest rate", "EPFO", "provident fund", "India"],
    }),
    faqPage(EPF_FAQS),
  ]);

  return (
    <main className={s.wrap}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Crumb />

      <h1 className={s.title}>EPF interest rate and history (1952–2026)</h1>
      <p className={s.lede}>The EPF interest rate is 8.25% for FY 2025-26, the same as the two years before. EPFO ordered the credit on 1 July 2026. The rate for FY 2026-27 has not been declared yet. EPF paid its highest rate, 12%, from 1989-90 to June 2000.</p>
      <p className={s.source}>
        Source: rate orders and past rate list of the <a href="https://www.epfo.gov.in/" rel="noopener" target="_blank">Employees&apos; Provident Fund Organisation</a>, read from published copies · Checked: 24 December 2026
      </p>

      <section className={s.hero} id="chart">
        <div className={s.heroTop}>
          <div>
            <p className={s.kicker}>EPF rate for FY 2025-26</p>
            <p className={s.big}>8.25% a year</p>
            <p className={s.heroNote}>Approved by the central government and ordered for credit on 1 July 2026.</p>
          </div>
          <Link href="/calculators/epf" className={s.cta}>Calculate EPF balance →</Link>
        </div>
        <RateChart series={[{ name: "EPF rate", points: CHART_RATES }]} label="EPF interest rate, 1952-53 to 2025-26" />
      </section>

      <Stats
        items={[
          { label: "FY 2025-26 rate", value: "8.25%", sub: "Same for three years" },
          { label: "Recent low (2021-22)", value: "8.10%", sub: "Lowest since 1977-78" },
          { label: "Highest rate", value: "12%", sub: "1989-90 to June 2000" },
        ]}
      />

      <JumpNav items={[{ id: "chart", label: "Chart" }, { id: "how", label: "How interest works" }, { id: "tax", label: "Tax" }, { id: "ceiling", label: "₹25,000 ceiling" }, { id: "history", label: "Rate table" }, { id: "faq", label: "FAQs" }]} />

      <section className={s.section} id="how">
        <h2>How EPF interest is calculated</h2>
        <p>
          EPF interest is worked out on the running balance of each month and added to the account once a year. A ₹5 lakh balance that sits untouched for a full year at 8.25% earns ₹41,250. EPFO&apos;s Central Board of Trustees recommends the rate, and the central government approves it before it is credited.
        </p>
      </section>

      <section className={s.section} id="tax">
        <h2>When EPF interest is taxed</h2>
        <p>
          EPF interest is tax-free on your own contributions up to ₹2.5 lakh a year. Interest on anything you put in above that limit is taxed at your slab rate every year. The limit is ₹5 lakh if your employer does not contribute. This rule has applied to contributions made since April 2021.
        </p>
      </section>

      <section className={s.section} id="ceiling">
        <h2>EPF wage ceiling: ₹25,000 from 17 September 2026</h2>
        <p>
          The EPF wage ceiling rose from ₹15,000 to ₹25,000 a month on 17 September 2026 (notification S.O. 5109(E)). If your employer pays PF only up to the ceiling, your own share is now ₹3,000 a month instead of ₹1,800. The interest rate did not change, but a larger monthly deposit means more interest.
        </p>
      </section>

      <section className={s.section} id="history">
        <h2>EPF interest rate for every year since 1952-53</h2>
        <p>The EPF rate started at 3% in 1952-53, reached 12% in 1989-90 and has stayed between 8.10% and 8.80% in every year since 2011-12.</p>
        <div className={s.table}>
          <table>
            <thead>
              <tr>
                <th>Financial year</th>
                <th>Interest rate</th>
                <th className={s.hideSm}>Notes</th>
              </tr>
            </thead>
            <tbody>
              {EPF_RATES.map((r) => (
                <tr key={r.year}>
                  <td>{r.year}</td>
                  <td className={s.em}>{r.year === "2000-01" ? "12.00% / 11.00%" : `${r.rate.toFixed(2)}%`}</td>
                  <td className={[s.small, s.hideSm].join(" ")}>{r.notes ?? ""}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className={s.section} id="faq">
        <h2>EPF interest rate FAQs</h2>
        <FaqAccordion items={EPF_FAQS} />
      </section>

      <ChipLinks items={[
          { label: "EPF calculator", href: "/calculators/epf" },
          { label: "PPF rate history", href: "/research/ppf-rate-history" },
          { label: "NPS vs EPF", href: "/comparisons/nps-vs-epf" },
          { label: "Retirement planning", href: "/retirement" },
      ]} />
    </main>
  );
}
