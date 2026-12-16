import type { Metadata } from "next";
import { site } from "@/lib/site";
import { graph, article, breadcrumb, faqPage } from "@/lib/ld";
import Link from "next/link";
import FaqAccordion from "@/components/FaqAccordion";
import RateChart from "../_parts/RateChart";
import { Crumb, JumpNav, ChipLinks, Stats } from "../_parts/Parts";
import s from "../research.module.css";

export const metadata: Metadata = {
  title: { absolute: "Income Tax Slabs FY 2026-27 & History (2014–2026): Old vs New" },
  description: "Current FY 2026-27 New Tax Regime slabs (₹0 tax up to ₹12 lakh) plus complete Indian income tax slab history since FY 2014-15.",
  keywords: ["income tax slabs fy 2026-27", "new tax regime slabs 2026", "income tax slab history india", "old vs new tax slabs"],
  alternates: { canonical: `${site.url}/research/income-tax-slabs-history` },
  openGraph: {
    locale: "en_IN",
    title: "Income Tax Slab History India - New & Old Regime Since 2014",
    description: "Complete income tax slab history for India: new regime slabs for every year since FY 2020-21, and old regime history since FY 2014-15. Official data.",
    url: `${site.url}/research/income-tax-slabs-history`,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Income Tax Slab History India - New & Old Regime Since 2014",
    description: "Complete income tax slab history for India: new regime slabs for every year since FY 2020-21, and old regime history since FY 2014-15. Official data.",
    images: ["/opengraph-image"],
  },
};

const TAX_HISTORY_FAQS = [
  {
    q: "What are the current New Tax Regime slabs for FY 2026-27?",
    a: "For FY 2026-27: Up to ₹4L is Nil, ₹4–8L is 5%, ₹8–12L is 10%, ₹12–16L is 15%, ₹16–20L is 20%, ₹20–24L is 25%, and above ₹24L is 30%. With Section 87A rebate (up to ₹60,000) and ₹75,000 standard deduction, salaried income up to ₹12.75 lakh pays zero tax.",
  },
  {
    q: "Did Old Tax Regime slabs change in FY 2026-27?",
    a: "No. Old Tax Regime slabs (Nil up to ₹2.5L, 5% for ₹2.5–5L, 20% for ₹5–10L, 30% above ₹10L) have remained unchanged since FY 2014-15.",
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
const SLABS_MID: Slab[] = [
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
  { range: "Up to ₹2.5 lakh (₹3L for 60+, ₹5L for 80+)", rate: "Nil" },
  { range: "₹2.5 lakh to ₹5 lakh", rate: "5%" },
  { range: "₹5 lakh to ₹10 lakh", rate: "20%" },
  { range: "Above ₹10 lakh", rate: "30%" },
];

const toSeries = (name: string, color: string, rows: Slab[]) => ({
  name,
  color,
  points: rows.map((r, i) => ({ label: "Slab " + (i + 1), value: r.rate === "Nil" ? 0 : parseFloat(r.rate) })),
});

function SlabTable({ rows }: { rows: Slab[] }) {
  return (
    <div className={s.table}>
      <table>
        <thead>
          <tr>
            <th>Income Range</th>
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
    article(
      "Income Tax Slabs FY 2026-27 & History (2014–2026)",
      "New and old tax regime slabs in India from FY 2014-15 through FY 2026-27.",
      "2026-11-25"
    ),
    breadcrumb([
      { name: "Home", path: "/" },
      { name: "Research Hub", path: "/research" },
      { name: "Income Tax Slabs History", path: "/research/income-tax-slabs-history" },
    ]),
    faqPage(TAX_HISTORY_FAQS),
  ]);

  const series = [
    toSeries("FY 2020-21 to 2022-23", "#b9b7ae", SLABS_FIRST),
    toSeries("FY 2023-24 & 2024-25", "#0e0e10", SLABS_MID),
    toSeries("FY 2025-26 & 2026-27", "#f4b21b", SLABS_CURRENT),
  ];

  return (
    <main className={s.wrap}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Crumb />

      <h1 className={s.title}>Income Tax Slab History (2014-2026)</h1>
      <p className={s.lede}>New and old regime tax slabs for every financial year, sourced from Finance Acts and Income Tax Department notifications.</p>
      <p className={s.source}>Source: Income Tax Department, Finance Acts 2014-2025 · Last updated: September 2026</p>

      <section className={s.hero} id="chart">
        <RateChart series={series} label="New regime tax rate for each slab, compared across three eras" />
        <div className={s.legend}>
          {series.map((x) => (
            <span key={x.name}><i style={{ background: x.color }} />{x.name}</span>
                ))}
        </div>
      </section>

      <JumpNav items={[{ id: "chart", label: "Chart" }, { id: "new", label: "New regime" }, { id: "old", label: "Old regime" }, { id: "faq", label: "FAQs" }]} />

      <section className={s.section} id="new">
        <h2>New Regime - Slab History</h2>
        <p>The new tax regime was introduced in Budget 2020 (FY 2020-21). It became the default regime from FY 2023-24, and was significantly revised in Budget 2025 (FY 2025-26).</p>

        <div className={s.era}>
          <div className={s.eraHead}>
            <span className={[s.eraTag, s.eraNow].join(" ")}>FY 2025-26 &amp; 2026-27 (Current)</span>
        </div>
          <SlabTable rows={SLABS_CURRENT} />
          <p className={s.note}>Standard deduction: ₹75,000. Section 87A rebate: up to ₹60,000 (effective zero tax up to ₹12 lakh income).</p>
        </div>

        <div className={s.era}>
          <div className={s.eraHead}>
            <span className={[s.eraTag, s.eraMid].join(" ")}>FY 2023-24 &amp; 2024-25</span>
          </div>
          <SlabTable rows={SLABS_MID} />
          <p className={s.note}>Standard deduction: ₹50,000 (from FY 2023-24). 87A rebate: up to ₹25,000 (zero tax up to ₹7 lakh).</p>
        </div>

        <div className={s.era}>
          <div className={s.eraHead}>
            <span className={s.eraTag}>FY 2020-21 to 2022-23</span>
          </div>
          <SlabTable rows={SLABS_FIRST} />
          <p className={s.note}>Original new regime: no standard deduction, no exemptions, no most deductions. Optional (old regime was default).</p>
        </div>
      </section>

      <section className={s.section} id="old">
        <h2>Old Regime - Current Slabs</h2>
        <p>The old regime slabs have not changed since FY 2014-15. Only the basic exemption limit has stayed at ₹2.5 lakh (₹3L for 60+, ₹5L for 80+).</p>
        <SlabTable rows={SLABS_OLD} />
        <p className={s.note}>Standard deduction: ₹50,000 (from FY 2018-19). 87A rebate: up to ₹12,500 (zero tax up to ₹5 lakh). Plus 4% health and education cess on all tax.</p>
      </section>

      <section className={s.section} id="faq">
        <h2>Income Tax Slab FAQs</h2>
        <FaqAccordion items={TAX_HISTORY_FAQS} />
      </section>

      <ChipLinks items={[
          { label: "Income Tax Calculator", href: "/calculators/income-tax" },
          { label: "Old vs New Regime Comparison", href: "/comparisons/old-vs-new-tax-regime" },
          { label: "Research Hub", href: "/research" },
      ]} />
    </main>
  );
}
