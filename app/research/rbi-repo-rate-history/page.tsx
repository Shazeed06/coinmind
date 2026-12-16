import type { Metadata } from "next";
import { site } from "@/lib/site";
import { graph, article, breadcrumb, faqPage } from "@/lib/ld";
import Link from "next/link";
import FaqAccordion from "@/components/FaqAccordion";
import RateChart from "../_parts/RateChart";
import { Crumb, JumpNav, ChipLinks, Stats } from "../_parts/Parts";
import s from "../research.module.css";

export const metadata: Metadata = {
  title: { absolute: "RBI Repo Rate Today (2026): 5.75% + History (2010–2026)" },
  description: "Current RBI repo rate is 5.75%. Check complete RBI Monetary Policy Committee (MPC) repo rate history from 2010 to 2026 & home loan EMI / FD impact.",
  keywords: ["rbi repo rate today", "current rbi repo rate 2026", "rbi repo rate history", "rbi mpc decisions"],
  alternates: { canonical: `${site.url}/research/rbi-repo-rate-history` },
  openGraph: {
    locale: "en_IN",
    title: "RBI Repo Rate History 2010-2026 - All MPC Decisions",
    description: "Complete RBI repo rate history from 2010 to 2026. All Monetary Policy Committee (MPC) rate decisions, dates and reasons. Official data from RBI.",
    url: `${site.url}/research/rbi-repo-rate-history`,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: "RBI Repo Rate History 2010-2026 - All MPC Decisions",
    description: "Complete RBI repo rate history from 2010 to 2026. All Monetary Policy Committee (MPC) rate decisions, dates and reasons. Official data from RBI.",
    images: ["/opengraph-image"],
  },
};

const REPO_RATES = [
  { date: "Jun 2025", rate: "5.75%", change: "−0.25%", action: "Cut" },
  { date: "Apr 2025", rate: "6.00%", change: "−0.25%", action: "Cut" },
  { date: "Feb 2025", rate: "6.25%", change: "−0.25%", action: "Cut" },
  { date: "Feb 2023 - Jan 2025", rate: "6.50%", change: "Held", action: "Hold" },
  { date: "Dec 2022", rate: "6.25%", change: "+0.35%", action: "Hike" },
  { date: "Sep 2022", rate: "5.90%", change: "+0.50%", action: "Hike" },
  { date: "Aug 2022", rate: "5.40%", change: "+0.50%", action: "Hike" },
  { date: "Jun 2022", rate: "4.90%", change: "+0.50%", action: "Hike" },
  { date: "May 2022", rate: "4.40%", change: "+0.40%", action: "Hike" },
  { date: "May 2020 - Apr 2022", rate: "4.00%", change: "Held", action: "Hold" },
  { date: "Mar 2020 (emergency)", rate: "4.40%", change: "−0.75%", action: "Cut" },
  { date: "Feb 2020", rate: "5.15%", change: "Held", action: "Hold" },
  { date: "Oct 2019", rate: "5.15%", change: "−0.25%", action: "Cut" },
  { date: "Aug 2019", rate: "5.40%", change: "−0.35%", action: "Cut" },
  { date: "Jun 2019", rate: "5.75%", change: "−0.25%", action: "Cut" },
  { date: "Apr 2019", rate: "6.00%", change: "−0.25%", action: "Cut" },
  { date: "Feb 2019", rate: "6.25%", change: "−0.25%", action: "Cut" },
  { date: "Jun 2018 - Jan 2019", rate: "6.50%", change: "Held/Hiked", action: "Hike" },
  { date: "Jun 2018", rate: "6.25%", change: "+0.25%", action: "Hike" },
  { date: "Aug 2017 - May 2018", rate: "6.00%", change: "Held", action: "Hold" },
  { date: "Aug 2017", rate: "6.00%", change: "−0.25%", action: "Cut" },
  { date: "Oct 2016 - Jun 2017", rate: "6.25%", change: "Held", action: "Hold" },
  { date: "Oct 2016", rate: "6.25%", change: "−0.25%", action: "Cut" },
  { date: "Apr 2016 - Sep 2016", rate: "6.50%", change: "Held", action: "Hold" },
  { date: "Apr 2016", rate: "6.50%", change: "−0.25%", action: "Cut" },
  { date: "Sep 2015 - Mar 2016", rate: "6.75%", change: "Held", action: "Hold" },
  { date: "Sep 2015", rate: "6.75%", change: "−0.50%", action: "Cut" },
  { date: "Jun 2015", rate: "7.25%", change: "−0.25%", action: "Cut" },
  { date: "Mar 2015", rate: "7.50%", change: "−0.25%", action: "Cut" },
  { date: "Jan 2015", rate: "7.75%", change: "−0.25%", action: "Cut" },
  { date: "Jan 2014 - Dec 2014", rate: "8.00%", change: "Held/Hiked", action: "Hold" },
  { date: "Jan 2014", rate: "8.00%", change: "+0.25%", action: "Hike" },
  { date: "Oct 2013", rate: "7.75%", change: "+0.25%", action: "Hike" },
  { date: "Mar 2012 - Sep 2013", rate: "7.25-8.00%", change: "Various", action: "Various" },
];

const REPO_FAQS = [
  {
    q: "What is the current RBI repo rate in November 2026?",
    a: "The RBI repo rate stands at 5.75%, following three consecutive 0.25% rate cuts in February, April, and June 2025 from the 2023–25 peak of 6.50%.",
  },
  {
    q: "How does an RBI repo rate cut affect my home loan EMI and FD rates?",
    a: "Floating-rate home loans linked to external benchmarks (RLLR/EBLR) pass repo cuts on to borrowers, reducing monthly EMIs or loan tenure. Conversely, banks tend to lower fixed deposit (FD) interest rates after repo cuts.",
  },
  {
    q: "What was the lowest and highest RBI repo rate between 2012 and 2026?",
    a: "During this period, the repo rate peaked at 8.00% (2012–2014) and hit a pandemic-era low of 4.00% between May 2020 and April 2022.",
  },
];

const CHART_RATES = REPO_RATES.filter((r) => !r.rate.includes("-"))
  .map((r) => ({ label: r.date, value: parseFloat(r.rate) }))
  .reverse();

export default function RbiRepoRateHistoryPage() {
  const schema = graph([
    article(
      "RBI Repo Rate Today (2026): 5.75% + Full History (2010–2026)",
      "Complete RBI Monetary Policy Committee (MPC) repo rate history from 2010 to 2026.",
      "2026-11-25"
    ),
    breadcrumb([
      { name: "Home", path: "/" },
      { name: "Research Hub", path: "/research" },
      { name: "RBI Repo Rate History", path: "/research/rbi-repo-rate-history" },
    ]),
    faqPage(REPO_FAQS),
  ]);

  return (
    <main className={s.wrap}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Crumb />

      <h1 className={s.title}>RBI Repo Rate History (2010-2026)</h1>
      <p className={s.lede}>All Reserve Bank of India Monetary Policy Committee (MPC) rate decisions. The repo rate is the rate at which RBI lends to commercial banks, it drives home loan, car loan and FD rates across India.</p>
      <p className={s.source}>Source: Reserve Bank of India (rbi.org.in) · Last updated: September 2026</p>

      <section className={s.hero} id="chart">
        <p className={s.kicker}>Current RBI Repo Rate (June 2025)</p>
        <p className={s.big}>5.75%</p>
        <p className={s.heroNote}>Cut by 0.25% in June 2025. The rate cycle has been in easing mode since February 2025, with three cuts totalling 0.75%.</p>
        <RateChart series={[{ name: "Repo rate", points: CHART_RATES }]} label="RBI repo rate by MPC decision, 2013 to 2025" />
      </section>

      <Stats
        items={[
          { label: "Current rate", value: "5.75%", sub: "As of June 2025" },
          { label: "Recent peak (2023-25)", value: "6.50%", sub: "Held for ~2 years" },
          { label: "COVID-era low", value: "4.00%", sub: "May 2020 - Apr 2022" },
        ]}
      />

      <JumpNav items={[{ id: "chart", label: "Chart" }, { id: "why", label: "Why it matters" }, { id: "history", label: "Decisions" }, { id: "faq", label: "FAQs" }]} />

      <div className={s.why} id="why">
        <p>Why the repo rate matters to you</p>
        <ul>
          <li><strong>Rate cut</strong> → banks lower home loan, car loan EMIs within weeks</li>
          <li><strong>Rate hike</strong> → floating rate EMIs increase; FD rates typically rise</li>
          <li><strong>FD rates</strong> are loosely linked: banks raise/lower FD rates in the same direction</li>
          <li><strong>Home loans</strong>: most modern home loans are EBLR (external benchmark linked), repo rate changes flow through directly, usually within one billing cycle</li>
        </ul>
      </div>

      <section className={s.section} id="history">
        <h2>MPC decision history</h2>
        <div className={s.table}>
          <table>
            <thead>
              <tr>
                <th>Period</th>
                <th>Repo Rate</th>
                <th>Change</th>
              </tr>
            </thead>
            <tbody>
              {REPO_RATES.map((r) => (
                <tr key={r.date + r.rate}>
                  <td>{r.date}</td>
                  <td className={s.em}>{r.rate}</td>
                  <td>
                    <span className={r.action === "Cut" ? s.cut : r.action === "Hike" ? s.hike : s.hold}>
                      {r.change}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className={s.section} id="faq">
        <h2>RBI Repo Rate FAQs</h2>
        <FaqAccordion items={REPO_FAQS} />
      </section>

      <ChipLinks items={[
          { label: "EMI Calculator", href: "/calculators/emi" },
          { label: "FD Calculator", href: "/calculators/fd" },
          { label: "Research Hub", href: "/research" },
      ]} />
    </main>
  );
}
