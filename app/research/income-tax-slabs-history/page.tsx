import type { Metadata } from "next";
import { site } from "@/lib/site";
import { graph, article, breadcrumb, faqPage } from "@/lib/ld";
import Link from "next/link";
import FaqAccordion from "@/components/FaqAccordion";
import RateChart from "../_parts/RateChart";
import { Crumb, JumpNav, ChipLinks } from "../_parts/Parts";
import { datasetLd } from "../_parts/dataset";
import s from "../research.module.css";

const PATH = "/research/income-tax-slabs-history";
const TITLE = "Income Tax Slab History: FY 2014-15 to FY 2026-27";
const DESC =
  "Year-wise income tax slabs in India from FY 2014-15 to FY 2026-27, new and old regime, with standard deduction and rebate limits for every year.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  keywords: ["income tax slab history india", "income tax slabs year wise", "new tax regime slabs history", "old tax regime slabs"],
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

const TAX_HISTORY_FAQS = [
  {
    q: "What replaced the assessment year from April 2026?",
    a: "The Income-tax Act, 2025 came into force on 1 April 2026 and uses the term tax year. Income earned from 1 April 2026 to 31 March 2027 belongs to tax year 2026-27, which is the same period as FY 2026-27.",
  },
  {
    q: "Did women ever have a separate tax slab in India?",
    a: "Yes, but it ended before the years on this page. A higher tax-free limit for women was last available in FY 2011-12. Since FY 2012-13 slabs do not differ between men and women.",
  },
  {
    q: "Which regime applies if I do not choose one?",
    a: "The new regime. It has been the default since FY 2023-24. You must opt for the old regime if you want deductions such as section 80C or the house rent exemption.",
  },
];

type Slab = { range: string; rate: string };
const SLABS_CURRENT: Slab[] = [
  { range: "Up to ₹4 lakh", rate: "Nil" },
  { range: "₹4 lakh to ₹8 lakh", rate: "5%" },
  { range: "₹8 lakh to ₹12 lakh", rate: "10%" },
  { range: "₹12 lakh to ₹16 lakh", rate: "15%" },
  { range: "₹16 lakh to ₹20 lakh", rate: "20%" },
  { range: "₹20 lakh to ₹24 lakh", rate: "25%" },
  { range: "Above ₹24 lakh", rate: "30%" },
];
const SLABS_FY25: Slab[] = [
  { range: "Up to ₹3 lakh", rate: "Nil" },
  { range: "₹3 lakh to ₹7 lakh", rate: "5%" },
  { range: "₹7 lakh to ₹10 lakh", rate: "10%" },
  { range: "₹10 lakh to ₹12 lakh", rate: "15%" },
  { range: "₹12 lakh to ₹15 lakh", rate: "20%" },
  { range: "Above ₹15 lakh", rate: "30%" },
];
const SLABS_FY24: Slab[] = [
  { range: "Up to ₹3 lakh", rate: "Nil" },
  { range: "₹3 lakh to ₹6 lakh", rate: "5%" },
  { range: "₹6 lakh to ₹9 lakh", rate: "10%" },
  { range: "₹9 lakh to ₹12 lakh", rate: "15%" },
  { range: "₹12 lakh to ₹15 lakh", rate: "20%" },
  { range: "Above ₹15 lakh", rate: "30%" },
];
const SLABS_FIRST: Slab[] = [
  { range: "Up to ₹2.5 lakh", rate: "Nil" },
  { range: "₹2.5 lakh to ₹5 lakh", rate: "5%" },
  { range: "₹5 lakh to ₹7.5 lakh", rate: "10%" },
  { range: "₹7.5 lakh to ₹10 lakh", rate: "15%" },
  { range: "₹10 lakh to ₹12.5 lakh", rate: "20%" },
  { range: "₹12.5 lakh to ₹15 lakh", rate: "25%" },
  { range: "Above ₹15 lakh", rate: "30%" },
];
const SLABS_OLD: Slab[] = [
  { range: "Up to ₹2.5 lakh", rate: "Nil" },
  { range: "₹2.5 lakh to ₹5 lakh", rate: "5%" },
  { range: "₹5 lakh to ₹10 lakh", rate: "20%" },
  { range: "Above ₹10 lakh", rate: "30%" },
];

const OLD_CHANGES = [
  { year: "FY 2019-20 to 2026-27", band: "5%", std: "₹50,000", rebate: "₹12,500 up to ₹5 lakh", cess: "4%" },
  { year: "FY 2018-19", band: "5%", std: "₹40,000", rebate: "₹2,500 up to ₹3.5 lakh", cess: "4%" },
  { year: "FY 2017-18", band: "5%", std: "None", rebate: "₹2,500 up to ₹3.5 lakh", cess: "3%" },
  { year: "FY 2016-17", band: "10%", std: "None", rebate: "₹5,000 up to ₹5 lakh", cess: "3%" },
  { year: "FY 2014-15 to 2015-16", band: "10%", std: "None", rebate: "₹2,000 up to ₹5 lakh", cess: "3%" },
];

const NEW_CHANGES = [
  { year: "FY 2025-26 and 2026-27", std: "₹75,000", rebate: "₹60,000 up to ₹12 lakh", salary: "₹12.75 lakh" },
  { year: "FY 2024-25", std: "₹75,000", rebate: "₹25,000 up to ₹7 lakh", salary: "₹7.75 lakh" },
  { year: "FY 2023-24", std: "₹50,000", rebate: "₹25,000 up to ₹7 lakh", salary: "₹7.5 lakh" },
  { year: "FY 2020-21 to 2022-23", std: "None", rebate: "₹12,500 up to ₹5 lakh", salary: "₹5 lakh" },
];

// The tax rate on the last rupee earned at each income level (₹ lakh), so the three sets of
// slabs can be compared at the same income level.
const LEVELS = [2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24, 26];
const CURRENT_AT = [0, 0, 5, 5, 10, 10, 15, 15, 20, 20, 25, 25, 30];
const FY25_AT = [0, 5, 5, 10, 10, 15, 20, 30, 30, 30, 30, 30, 30];
const FIRST_AT = [0, 5, 10, 15, 15, 20, 25, 30, 30, 30, 30, 30, 30];
const toSeries = (name: string, color: string, rates: number[]) => ({
  name,
  color,
  points: LEVELS.map((l, i) => ({ label: `₹${l}L`, value: rates[i] })),
});

function SlabTable({ rows }: { rows: Slab[] }) {
  return (
    <div className={s.table}>
      <table>
        <thead>
          <tr>
            <th>Taxable income</th>
            <th className={s.r}>Rate</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.range}>
              <td>{r.range}</td>
              <td className={[s.r, s.em].join(" ")}>{r.rate}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function IncomeTaxSlabsHistoryPage() {
  const schema = graph([
    { ...article(TITLE, DESC, "2026-11-25"), dateModified: "2026-12-24" },
    breadcrumb([
      { name: "Home", path: "/" },
      { name: "Research Hub", path: "/research" },
      { name: "Income Tax Slabs History", path: PATH },
    ]),
    datasetLd({
      name: "Income tax slabs in India, FY 2014-15 to FY 2026-27",
      description:
        "Income tax slabs and rates for individuals in India under the new regime (from FY 2020-21) and the old regime (from FY 2014-15), with the standard deduction, section 87A rebate and cess that applied in each year.",
      path: PATH,
      temporalCoverage: "2014-04-01/2027-03-31",
      variables: ["Taxable income range", "Tax rate (%)", "Standard deduction", "Section 87A rebate", "Cess (%)"],
      published: "2026-11-25",
      modified: "2026-12-24",
      sources: ["https://www.incometax.gov.in/", "https://www.indiabudget.gov.in/"],
      keywords: ["income tax slabs", "new tax regime", "old tax regime", "India"],
    }),
    faqPage(TAX_HISTORY_FAQS),
  ]);

  const series = [
    toSeries("FY 2020-21 to 2022-23", "#b9b7ae", FIRST_AT),
    toSeries("FY 2024-25", "#0e0e10", FY25_AT),
    toSeries("FY 2025-26 and 2026-27", "#f4b21b", CURRENT_AT),
  ];

  return (
    <main className={s.wrap}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Crumb />

      <h1 className={s.title}>Income tax slab history (FY 2014-15 to FY 2026-27)</h1>
      <p className={s.lede}>India&apos;s new regime slabs have changed three times since FY 2020-21, and the FY 2026-27 slabs are the same as FY 2025-26. Salaried people now pay no tax up to ₹12.75 lakh, against ₹7.75 lakh in FY 2024-25. The old regime slabs last changed in FY 2017-18.</p>
      <p className={s.source}>
        Source: Finance Acts and the <a href="https://www.incometax.gov.in/" rel="noopener" target="_blank">Income Tax Department</a> · Reviewed: 24 December 2026
      </p>

      <section className={s.hero} id="chart">
        <RateChart series={series} label="New regime tax rate on the last rupee earned at each income level from ₹2 lakh to ₹26 lakh, three sets of slabs compared" />
        <div className={s.legend}>
          {series.map((x) => (
            <span key={x.name}><i style={{ background: x.color }} />{x.name}</span>
          ))}
        </div>
      </section>

      <JumpNav items={[{ id: "chart", label: "Chart" }, { id: "new", label: "New regime slabs" }, { id: "limits", label: "Tax-free limits" }, { id: "old", label: "Old regime" }, { id: "faq", label: "FAQs" }]} />

      <section className={s.section} id="new">
        <h2>New tax regime slabs, year by year</h2>
        <p>The new tax regime began in FY 2020-21 and became the default in FY 2023-24. Its slabs were changed for FY 2023-24, FY 2024-25 and FY 2025-26. Budget 2026 left them alone for FY 2026-27. A 4% cess is added to the tax in every year shown.</p>

        <div className={s.era}>
          <div className={s.eraHead}>
            <span className={[s.eraTag, s.eraNow].join(" ")}>FY 2025-26 &amp; 2026-27 (current)</span>
          </div>
          <SlabTable rows={SLABS_CURRENT} />
          <p className={s.note}>Standard deduction ₹75,000. Rebate up to ₹60,000 makes tax nil up to ₹12 lakh of taxable income.</p>
        </div>

        <div className={s.era}>
          <div className={s.eraHead}>
            <span className={[s.eraTag, s.eraMid].join(" ")}>FY 2024-25</span>
          </div>
          <SlabTable rows={SLABS_FY25} />
          <p className={s.note}>Standard deduction raised to ₹75,000. Rebate up to ₹25,000 made tax nil up to ₹7 lakh.</p>
        </div>

        <div className={s.era}>
          <div className={s.eraHead}>
            <span className={[s.eraTag, s.eraMid].join(" ")}>FY 2023-24</span>
          </div>
          <SlabTable rows={SLABS_FY24} />
          <p className={s.note}>First year with a standard deduction (₹50,000) in the new regime. Tax nil up to ₹7 lakh.</p>
        </div>

        <div className={s.era}>
          <div className={s.eraHead}>
            <span className={s.eraTag}>FY 2020-21 to 2022-23</span>
          </div>
          <SlabTable rows={SLABS_FIRST} />
          <p className={s.note}>The first version. It had seven rates and no standard deduction, and people had to opt in.</p>
        </div>
      </section>

      <section className={s.section} id="limits">
        <h2>How the tax-free salary limit has grown in the new regime</h2>
        <p>The new regime&apos;s tax-free salary has gone from ₹5 lakh in FY 2020-21 to ₹12.75 lakh in FY 2026-27. The limit is the rebate income plus the standard deduction. Just above the limit, marginal relief stops the tax from being more than the extra income.</p>
        <div className={s.table}>
          <table>
            <thead><tr><th>Year</th><th>Standard deduction</th><th>Rebate (87A)</th><th>Tax-free salary</th></tr></thead>
            <tbody>
              {NEW_CHANGES.map((r) => (
                <tr key={r.year}><td>{r.year}</td><td>{r.std}</td><td>{r.rebate}</td><td className={s.em}>{r.salary}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className={s.section} id="old">
        <h2>Old tax regime slabs since FY 2014-15</h2>
        <p>The old regime slabs for people under 60 have been the same since FY 2017-18. The nil limit is ₹3 lakh for ages 60 to 79 and ₹5 lakh from age 80.</p>
        <SlabTable rows={SLABS_OLD} />
        <p>Before FY 2017-18 the ₹2.5 lakh to ₹5 lakh band was taxed at 10%, not 5%. The standard deduction, rebate and cess also changed along the way.</p>
        <div className={s.table}>
          <table>
            <thead><tr><th>Year</th><th>Rate on ₹2.5–5 lakh</th><th>Standard deduction</th><th>Rebate (87A)</th><th>Cess</th></tr></thead>
            <tbody>
              {OLD_CHANGES.map((r) => (
                <tr key={r.year}><td>{r.year}</td><td className={s.em}>{r.band}</td><td>{r.std}</td><td>{r.rebate}</td><td>{r.cess}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className={s.section} id="faq">
        <h2>Income tax slab FAQs</h2>
        <FaqAccordion items={TAX_HISTORY_FAQS} />
      </section>

      <p className={s.note}>
        To see which regime costs you less this year, read <Link href="/comparisons/old-vs-new-tax-regime">old vs new tax regime</Link>.
      </p>

      <ChipLinks items={[
          { label: "Income tax calculator", href: "/calculators/income-tax" },
          { label: "Break-even deductions", href: "/tax-regime-break-even" },
          { label: "Take-home salary calculator", href: "/calculators/take-home-salary" },
          { label: "Research hub", href: "/research" },
      ]} />
    </main>
  );
}
