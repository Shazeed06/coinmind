import type { Metadata } from "next";
import { site } from "@/lib/site";
import { graph, article, breadcrumb, faqPage } from "@/lib/ld";
import Link from "next/link";
import FaqAccordion from "@/components/FaqAccordion";
import RateChart from "../_parts/RateChart";
import { Crumb, JumpNav, ChipLinks, Stats } from "../_parts/Parts";
import { datasetLd } from "../_parts/dataset";
import s from "../research.module.css";

export const revalidate = 86400; // daily revalidation

const PATH = "/research/ppf-rate-history";
const TITLE = "PPF Interest Rate Today: 7.1% and History Since 1968";
const DESC =
  "PPF pays 7.1% for October to December 2026, unchanged since April 2020. See every official PPF rate since 1968 and what ₹1.5 lakh a year becomes.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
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

const NSI_URL = "https://www.nsiindia.gov.in/InternalPage.aspx?Id_Pk=178";

// Periods and rates as listed by the National Savings Institute.
const PPF_RATES: { period: string; rate: number; notes?: string }[] = [
  { period: "1 Apr 2020 – 31 Dec 2026", rate: 7.1, notes: "Current rate. Lowest since 1976-77" },
  { period: "1 Jul 2019 – 31 Mar 2020", rate: 7.9 },
  { period: "1 Oct 2018 – 30 Jun 2019", rate: 8.0 },
  { period: "1 Jan 2018 – 30 Sep 2018", rate: 7.6 },
  { period: "1 Jul 2017 – 31 Dec 2017", rate: 7.8 },
  { period: "1 Apr 2017 – 30 Jun 2017", rate: 7.9 },
  { period: "1 Oct 2016 – 31 Mar 2017", rate: 8.0 },
  { period: "1 Apr 2016 – 30 Sep 2016", rate: 8.1, notes: "Quarterly reviews began" },
  { period: "1 Apr 2013 – 31 Mar 2016", rate: 8.7 },
  { period: "1 Apr 2012 – 31 Mar 2013", rate: 8.8, notes: "Highest since 2003" },
  { period: "1 Dec 2011 – 31 Mar 2012", rate: 8.6 },
  { period: "1 Mar 2003 – 30 Nov 2011", rate: 8.0, notes: "Same rate for almost nine years" },
  { period: "1 Mar 2002 – 28 Feb 2003", rate: 9.0 },
  { period: "1 Mar 2001 – 28 Feb 2002", rate: 9.5 },
  { period: "15 Jan 2000 – 28 Feb 2001", rate: 11.0 },
  { period: "1 Apr 1986 – 14 Jan 2000", rate: 12.0, notes: "Highest PPF rate ever" },
  { period: "1985-86", rate: 10.0 },
  { period: "1984-85", rate: 9.5 },
  { period: "1983-84", rate: 9.0 },
  { period: "1981-82 to 1982-83", rate: 8.5 },
  { period: "1980-81", rate: 8.0 },
  { period: "1977-78 to 1979-80", rate: 7.5 },
  { period: "1 Aug 1974 – 31 Mar 1977", rate: 7.0 },
  { period: "1 Apr 1974 – 31 Jul 1974", rate: 5.8 },
  { period: "1973-74", rate: 5.3 },
  { period: "1970-71 to 1972-73", rate: 5.0 },
  { period: "1968-69 to 1969-70", rate: 4.8, notes: "Rate when PPF started" },
];

const MATURITY = [
  { yearly: "₹12,000", paid: "₹1,80,000", value: "₹3,25,457" },
  { yearly: "₹60,000", paid: "₹9,00,000", value: "₹16,27,284" },
  { yearly: "₹1,00,000", paid: "₹15,00,000", value: "₹27,12,139" },
  { yearly: "₹1,50,000", paid: "₹22,50,000", value: "₹40,68,209" },
];

const FAQS = [
  {
    q: "Will the PPF rate change in January 2027?",
    a: "The government reviews small savings rates before each quarter. The rate for January to March 2027 had not appeared on the National Savings Institute list when this page was checked on 24 December 2026. Until a new rate is notified, 7.1% applies to 31 December 2026.",
  },
  {
    q: "Is the PPF rate fixed for 15 years when I open an account?",
    a: "No. PPF pays whatever rate the government sets for each quarter, on your whole balance. An account opened today will earn more if the rate rises and less if it falls.",
  },
  {
    q: "What is the best date to deposit in PPF?",
    a: "Deposit by the 5th of the month. PPF interest for a month is worked out on the lowest balance between the 5th and the last day. For a single yearly deposit, paying by 5 April earns interest for the full year.",
  },
  {
    q: "Is PPF interest taxed in the new tax regime?",
    a: "No. PPF interest and maturity money are tax-free in both regimes. The deduction for money you put in, up to ₹1.5 lakh a year, is available only in the old regime.",
  },
];

const CHART_RATES = PPF_RATES.map((r) => ({ label: r.period.split(" – ")[0].split(" to ")[0], value: r.rate })).reverse();

export default function PpfRateHistoryPage() {
  const schema = graph([
    { ...article(TITLE, DESC, "2026-11-25"), dateModified: "2026-12-24" },
    breadcrumb([
      { name: "Home", path: "/" },
      { name: "Research Hub", path: "/research" },
      { name: "PPF Rate History", path: PATH },
    ]),
    datasetLd({
      name: "PPF interest rates in India, 1968 to 2026",
      description:
        "Public Provident Fund interest rate for each period from 1968-69 to 31 December 2026, in per cent a year, as listed by the National Savings Institute, Ministry of Finance.",
      path: PATH,
      temporalCoverage: "1968-04-01/2026-12-31",
      variables: ["Period", "PPF interest rate (% per year)", "Notes"],
      published: "2026-11-25",
      modified: "2026-12-24",
      sources: [NSI_URL],
      keywords: ["PPF interest rate", "small savings schemes", "India"],
    }),
    faqPage(FAQS),
  ]);

  return (
    <main className={s.wrap}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Crumb />

      <h1 className={s.title}>PPF interest rate today and history (1968–2026)</h1>
      <p className={s.lede}>The PPF interest rate is 7.1% a year for October to December 2026. It has not changed since April 2020. Interest is added once a year and is tax-free. PPF paid its highest rate, 12%, from April 1986 to mid-January 2000, and started at 4.8% in 1968.</p>
      <p className={s.source}>
        Source: <a href={NSI_URL} rel="noopener" target="_blank">National Savings Institute, Ministry of Finance</a> · Checked: 24 December 2026
      </p>

      <section className={s.hero} id="chart">
        <div className={s.heroTop}>
          <div>
            <p className={s.kicker}>PPF rate, October to December 2026</p>
            <p className={s.big}>7.1% a year</p>
            <p className={s.heroNote}>Added once a year, tax-free. Unchanged since 1 April 2020.</p>
          </div>
          <Link href="/calculators/ppf" className={s.cta}>Calculate PPF maturity →</Link>
        </div>
        <RateChart series={[{ name: "PPF rate", points: CHART_RATES }]} label="PPF interest rate after each change, 1968 to 2026" />
      </section>

      <Stats
        items={[
          { label: "Current rate", value: "7.1%", sub: "Since April 2020" },
          { label: "Highest rate", value: "12%", sub: "Apr 1986 – Jan 2000" },
          { label: "First rate", value: "4.8%", sub: "1968-69" },
        ]}
      />

      <JumpNav items={[{ id: "chart", label: "Chart" }, { id: "maturity", label: "₹1.5 lakh example" }, { id: "how", label: "How it is set" }, { id: "history", label: "Rate table" }, { id: "faq", label: "FAQs" }]} />

      <section className={s.section} id="maturity">
        <h2>What PPF at 7.1% becomes after 15 years</h2>
        <p>A PPF account that gets ₹1.5 lakh at the start of every year grows to ₹40,68,209 after 15 years, if the rate stays at 7.1% throughout. You put in ₹22.5 lakh and the remaining ₹18.18 lakh is tax-free interest.</p>
        <div className={s.table}>
          <table>
            <thead>
              <tr><th>Yearly deposit</th><th>You put in</th><th>Value after 15 years</th></tr>
            </thead>
            <tbody>
              {MATURITY.map((m) => (
                <tr key={m.yearly}><td>{m.yearly}</td><td>{m.paid}</td><td className={s.em}>{m.value}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className={s.section} id="how">
        <h2>How the PPF rate is set</h2>
        <p>
          The Ministry of Finance sets the PPF rate and has reviewed it every quarter since April 2016. The rate is meant to track what the government pays on its own bonds, with 0.25% added for PPF. In practice the government can leave it unchanged, and it has done so in every review since April 2020.
        </p>
      </section>

      <section className={s.section} id="history">
        <h2>Every PPF interest rate since 1968</h2>
        <p>The PPF rate has changed 26 times since the scheme began in 1968. Each row below shows one rate and the dates it applied.</p>
        <div className={s.table}>
          <table>
            <thead>
              <tr>
                <th>Period</th>
                <th>Interest rate</th>
                <th className={s.hideSm}>Notes</th>
              </tr>
            </thead>
            <tbody>
              {PPF_RATES.map((r) => (
                <tr key={r.period}>
                  <td>{r.period}</td>
                  <td className={s.em}>{r.rate.toFixed(1)}%</td>
                  <td className={[s.small, s.hideSm].join(" ")}>{r.notes ?? ""}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className={s.section} id="faq">
        <h2>PPF interest rate FAQs</h2>
        <FaqAccordion items={FAQS} />
      </section>

      <ChipLinks items={[
          { label: "PPF calculator", href: "/calculators/ppf" },
          { label: "EPF rate history", href: "/research/epf-rate-history" },
          { label: "PPF vs FD", href: "/comparisons/ppf-vs-fd" },
          { label: "PPF vs NPS", href: "/comparisons/ppf-vs-nps" },
          { label: "ELSS vs PPF", href: "/comparisons/elss-vs-ppf" },
      ]} />
    </main>
  );
}
