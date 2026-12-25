import type { Metadata } from "next";
import { site } from "@/lib/site";
import { graph, article, breadcrumb, faqPage } from "@/lib/ld";
import Link from "next/link";
import FaqAccordion from "@/components/FaqAccordion";
import RateChart from "../_parts/RateChart";
import { Crumb, JumpNav, ChipLinks, Stats } from "../_parts/Parts";
import { datasetLd } from "../_parts/dataset";
import s from "../research.module.css";

const PATH = "/research/rbi-repo-rate-history";
const TITLE = "RBI Repo Rate Today: 6.00% and Full History (2008–2026)";
const DESC =
  "The RBI repo rate is 6.00% since 4 December 2026. See every repo rate change since 2008 with dates, plus what a hike does to your home loan EMI and FD.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  keywords: ["rbi repo rate today", "current rbi repo rate 2026", "rbi repo rate history", "rbi mpc decisions"],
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

// Every change in the policy repo rate, newest first. Meetings that left the
// rate alone are not listed. Effective dates follow RBI's Handbook of
// Statistics (Table 40) and, after its last row, the MPC resolutions.
const REPO_CHANGES: [date: string, rate: number, change: number][] = [
  ["4 Dec 2026", 6.0, 0.5],
  ["7 Oct 2026", 5.5, 0.25],
  ["5 Dec 2025", 5.25, -0.25],
  ["6 Jun 2025", 5.5, -0.5],
  ["9 Apr 2025", 6.0, -0.25],
  ["7 Feb 2025", 6.25, -0.25],
  ["8 Feb 2023", 6.5, 0.25],
  ["7 Dec 2022", 6.25, 0.35],
  ["30 Sep 2022", 5.9, 0.5],
  ["5 Aug 2022", 5.4, 0.5],
  ["8 Jun 2022", 4.9, 0.5],
  ["4 May 2022", 4.4, 0.4],
  ["22 May 2020", 4.0, -0.4],
  ["27 Mar 2020", 4.4, -0.75],
  ["4 Oct 2019", 5.15, -0.25],
  ["7 Aug 2019", 5.4, -0.35],
  ["6 Jun 2019", 5.75, -0.25],
  ["4 Apr 2019", 6.0, -0.25],
  ["7 Feb 2019", 6.25, -0.25],
  ["1 Aug 2018", 6.5, 0.25],
  ["6 Jun 2018", 6.25, 0.25],
  ["2 Aug 2017", 6.0, -0.25],
  ["4 Oct 2016", 6.25, -0.25],
  ["5 Apr 2016", 6.5, -0.25],
  ["29 Sep 2015", 6.75, -0.5],
  ["2 Jun 2015", 7.25, -0.25],
  ["4 Mar 2015", 7.5, -0.25],
  ["15 Jan 2015", 7.75, -0.25],
  ["28 Jan 2014", 8.0, 0.25],
  ["29 Oct 2013", 7.75, 0.25],
  ["20 Sep 2013", 7.5, 0.25],
  ["3 May 2013", 7.25, -0.25],
  ["19 Mar 2013", 7.5, -0.25],
  ["29 Jan 2013", 7.75, -0.25],
  ["17 Apr 2012", 8.0, -0.5],
  ["25 Oct 2011", 8.5, 0.25],
  ["16 Sep 2011", 8.25, 0.25],
  ["26 Jul 2011", 8.0, 0.5],
  ["16 Jun 2011", 7.5, 0.25],
  ["3 May 2011", 7.25, 0.5],
  ["17 Mar 2011", 6.75, 0.25],
  ["25 Jan 2011", 6.5, 0.25],
  ["2 Nov 2010", 6.25, 0.25],
  ["16 Sep 2010", 6.0, 0.25],
  ["27 Jul 2010", 5.75, 0.25],
  ["2 Jul 2010", 5.5, 0.25],
  ["20 Apr 2010", 5.25, 0.25],
  ["19 Mar 2010", 5.0, 0.25],
  ["21 Apr 2009", 4.75, -0.25],
  ["5 Mar 2009", 5.0, -0.5],
  ["5 Jan 2009", 5.5, -1.0],
  ["8 Dec 2008", 6.5, -1.0],
  ["3 Nov 2008", 7.5, -0.5],
  ["20 Oct 2008", 8.0, -1.0],
  ["30 Jul 2008", 9.0, 0.5],
  ["25 Jun 2008", 8.5, 0.5],
];

const signed = (n: number) => `${n > 0 ? "+" : "−"}${Math.abs(n).toFixed(2)}%`;

const POLICY_RATES = [
  { name: "Repo rate", rate: "6.00%", meaning: "Banks borrow from RBI at this rate" },
  { name: "Standing deposit facility (SDF)", rate: "5.75%", meaning: "RBI pays banks this on spare cash" },
  { name: "Marginal standing facility (MSF)", rate: "6.25%", meaning: "Emergency overnight borrowing by banks" },
  { name: "Bank rate", rate: "6.25%", meaning: "Moves with the MSF" },
  { name: "Fixed reverse repo rate", rate: "3.35%", meaning: "Unchanged since May 2020; the SDF does its job now" },
  { name: "Cash reserve ratio (CRR)", rate: "3.00%", meaning: "Share of deposits banks must keep with RBI" },
  { name: "Statutory liquidity ratio (SLR)", rate: "18.00%", meaning: "Share of deposits banks must hold in safe assets" },
];

const MEETINGS_2026 = [
  { when: "February", result: "Held at 5.25%" },
  { when: "April", result: "Held at 5.25%" },
  { when: "June", result: "Held at 5.25%" },
  { when: "August", result: "Held at 5.25%" },
  { when: "7 October", result: "Raised by 0.25% to 5.50%" },
  { when: "4 December", result: "Raised by 0.50% to 6.00%" },
];

const REPO_FAQS = [
  {
    q: "When is the next RBI MPC meeting?",
    a: "The next Monetary Policy Committee meeting is scheduled for 3 to 5 February 2027. The decision is announced on the last day of the meeting.",
  },
  {
    q: "Who decides the repo rate?",
    a: "The six-member Monetary Policy Committee decides the repo rate by majority vote. Three members are from RBI, including the Governor, and three are appointed by the central government. In December 2026 the 0.50% hike passed by five votes to one.",
  },
  {
    q: "Does a repo rate hike change a fixed-rate loan or an existing FD?",
    a: "No. A fixed-rate loan keeps its rate for the fixed period, and an FD you have already opened keeps the rate it was booked at until it matures. Only floating-rate loans and new deposits are affected.",
  },
];

const CHART_RATES = REPO_CHANGES.map(([label, value]) => ({ label, value })).reverse();

export default function RbiRepoRateHistoryPage() {
  const schema = graph([
    { ...article(TITLE, DESC, "2026-11-25"), dateModified: "2026-12-24" },
    breadcrumb([
      { name: "Home", path: "/" },
      { name: "Research Hub", path: "/research" },
      { name: "RBI Repo Rate History", path: PATH },
    ]),
    datasetLd({
      name: "RBI policy repo rate changes, June 2008 to December 2026",
      description: `Each of the ${REPO_CHANGES.length} changes in the Reserve Bank of India policy repo rate from 25 June 2008 to 4 December 2026, with the effective date, the new rate and the size of the change in percentage points.`,
      path: PATH,
      temporalCoverage: "2008-06-25/2026-12-04",
      variables: ["Effective date", "Repo rate (% per year)", "Change (percentage points)"],
      published: "2026-11-25",
      modified: "2026-12-24",
      sources: ["https://www.rbi.org.in/", "https://dbie.rbi.org.in/"],
      keywords: ["RBI repo rate", "monetary policy", "India interest rates"],
    }),
    faqPage(REPO_FAQS),
  ]);

  return (
    <main className={s.wrap}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Crumb />

      <h1 className={s.title}>RBI repo rate today and history (2008–2026)</h1>
      <p className={s.lede}>The RBI repo rate is 6.00%, effective 4 December 2026. RBI raised it by 0.25% in October and 0.50% in December 2026, after cutting it from 6.50% to 5.25% during 2025. The repo rate is what RBI charges banks for short-term loans, and most floating-rate home loans follow it.</p>
      <p className={s.source}>
        Source: current rates from the <a href="https://www.rbi.org.in/" rel="noopener" target="_blank">Reserve Bank of India</a> home page; past changes from published copies of RBI&apos;s Handbook of Statistics (Table 40) and policy statements · Checked: 24 December 2026
      </p>

      <section className={s.hero} id="chart">
        <p className={s.kicker}>Current RBI repo rate (since 4 December 2026)</p>
        <p className={s.big}>6.00%</p>
        <p className={s.heroNote}>Up 0.75% since October 2026. RBI&apos;s stated stance is calibrated tightening. Next decision: 5 February 2027.</p>
        <RateChart series={[{ name: "Repo rate", points: CHART_RATES }]} label="RBI repo rate after each change, June 2008 to December 2026" />
      </section>

      <Stats
        items={[
          { label: "Current rate", value: "6.00%", sub: "Since 4 Dec 2026" },
          { label: "Highest since 2008", value: "9.00%", sub: "Jul – Oct 2008" },
          { label: "Lowest since 2008", value: "4.00%", sub: "May 2020 – May 2022" },
        ]}
      />

      <JumpNav items={[{ id: "chart", label: "Chart" }, { id: "rates", label: "All RBI rates" }, { id: "why", label: "EMI and FD impact" }, { id: "y2026", label: "2026 decisions" }, { id: "history", label: "Full history" }, { id: "faq", label: "FAQs" }]} />

      <section className={s.section} id="rates">
        <h2>Current RBI policy rates (December 2026)</h2>
        <div className={s.table}>
          <table>
            <thead>
              <tr><th>Rate</th><th>Level</th><th className={s.hideSm}>What it is</th></tr>
            </thead>
            <tbody>
              {POLICY_RATES.map((r) => (
                <tr key={r.name}>
                  <td>{r.name}</td>
                  <td className={s.em}>{r.rate}</td>
                  <td className={[s.small, s.hideSm].join(" ")}>{r.meaning}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <div className={s.why} id="why">
        <p>What a repo rate change does to your EMI and FD</p>
        <ul>
          <li><strong>Floating home loans:</strong> bank home loans given since October 2019 are linked to an outside benchmark, usually the repo rate. Your rate moves at your next reset date, which must come at least once every three months.</li>
          <li><strong>EMI example:</strong> on a ₹50 lakh, 20-year loan, a rise from 7.25% to 8.00% lifts the EMI from ₹39,519 to ₹41,822. That is ₹2,303 more a month.</li>
          <li><strong>Older loans:</strong> loans on MCLR or base rate change more slowly, because they follow the bank&apos;s own cost of funds.</li>
          <li><strong>FD rates:</strong> banks usually raise rates on new deposits after a hike, but not by the same amount or on the same day. SBI&apos;s 1-year FD rate became 6.50% from 15 December 2026.</li>
        </ul>
      </div>

      <section className={s.section} id="y2026">
        <h2>RBI repo rate decisions in 2026</h2>
        <p>RBI&apos;s Monetary Policy Committee met six times in 2026. It held the repo rate at 5.25% four times and then raised it twice. Retail inflation had climbed to 6.17% by November 2026, above the 6% upper limit of RBI&apos;s target range.</p>
        <div className={s.table}>
          <table>
            <thead><tr><th>Meeting</th><th>Decision</th></tr></thead>
            <tbody>
              {MEETINGS_2026.map((m) => (
                <tr key={m.when}><td>{m.when}</td><td className={s.em}>{m.result}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className={s.section} id="history">
        <h2>Every RBI repo rate change since 2008</h2>
        <p>The RBI repo rate has changed {REPO_CHANGES.length} times since June 2008. The table lists each change with its effective date. Meetings where the rate stayed the same are left out.</p>
        <div className={s.table}>
          <table>
            <thead>
              <tr><th>Effective date</th><th>Repo rate</th><th>Change</th></tr>
            </thead>
            <tbody>
              {REPO_CHANGES.map(([date, rate, change]) => (
                <tr key={date}>
                  <td>{date}</td>
                  <td className={s.em}>{rate.toFixed(2)}%</td>
                  <td><span className={change < 0 ? s.cut : s.hike}>{signed(change)}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className={s.section} id="faq">
        <h2>RBI repo rate FAQs</h2>
        <FaqAccordion items={REPO_FAQS} />
      </section>

      <p className={s.note}>
        Planning around a rate change? See <Link href="/comparisons/loan-prepayment-vs-investing">whether to prepay a loan or invest</Link>.
      </p>

      <ChipLinks items={[
          { label: "Home loan EMI calculator", href: "/calculators/emi" },
          { label: "FD calculator", href: "/calculators/fd" },
          { label: "Today's rates", href: "/finance-today" },
          { label: "PPF rate history", href: "/research/ppf-rate-history" },
          { label: "EPF rate history", href: "/research/epf-rate-history" },
      ]} />
    </main>
  );
}
