import type { Metadata } from "next";
import Link from "next/link";
import SipCalculator from "@/components/calc/SipCalculator";
import AuthorReviewBox, { type Source } from "@/components/AuthorReviewBox";
import { FinancialDisclaimer } from "@/components/FinancialDisclaimer";
import CalcActions from "@/components/calc/CalcActions";
import FaqAccordion from "@/components/FaqAccordion";
import { site } from "@/lib/site";
import { calculators, indexablePosts as posts } from "@/lib/data";
import { breadcrumb, faqPage, graph, toolPage } from "@/lib/ld";
import { Calculator, ArrowRight } from "lucide-react";
import { Breadcrumb, Prose, DataTable, CardBody, CardFooter, Grid } from "@/components/ui";
import { Formula, Eq, Frac, Pow, Where } from "@/components/calc/Formula";

const CALC = calculators.find((c) => c.slug === "sip")!;
const CAT = CALC.category;

export const metadata: Metadata = {
  title: { absolute: "SIP Calculator India 2026 - Returns & Maturity" },
  description:
    "Free SIP calculator for India. See what a monthly SIP grows to, with yearly step-up, tax and inflation. ₹10,000 a month for 15 years at 12% is ₹50.46 lakh.",
  keywords: ["SIP calculator", "SIP calculator India", "mutual fund SIP calculator", "SIP return calculator", "step-up SIP calculator", "SIP calculator for 1 crore", "SIP vs lumpsum calculator", "systematic investment plan calculator", "SIP calculator with inflation"],
  alternates: { canonical: "/calculators/sip" },
  openGraph: {
    locale: "en_IN",
    url: "/calculators/sip",
    title: "SIP Calculator India: Monthly Returns, Maturity and Tax",
    description: "Calculate SIP returns with step-up, LTCG tax, and inflation-adjusted real value. Free interactive calculator with year-wise growth table.",
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "SIP Calculator India 2026 - Returns & Maturity",
    description: "Free SIP calculator for India. Calculate monthly SIP returns, maturity corpus, LTCG tax impact, and inflation-adjusted value.",
    images: ["/opengraph-image.png"],
  },
};

const SOURCES: Source[] = [
  { label: "SEBI - Mutual Funds", href: "https://www.sebi.gov.in/sebiweb/investor/home/investorHome" },
  { label: "AMFI", href: "https://www.amfiindia.com/" },
  { label: "Income Tax Department - Capital Gains", href: "https://incometaxindia.gov.in/Pages/tax-rates.aspx" },
  { label: "RBI - Inflation Data", href: "https://www.rbi.org.in/scripts/Statistics.aspx" },
];

const FAQS = [
  { q: "What return rate should I use for SIP calculations?", a: "Test more than one. Many people plan equity fund SIPs at 10% to 12% a year and debt funds at 6% to 7%. These are assumptions, not promises. If your goal works at 10%, you have some room if returns disappoint." },
  { q: "How accurate is the SIP calculator?", a: "The arithmetic is exact for the return you enter, with each instalment paid at the start of the month. Real fund returns change every year, so the actual result will differ. Some other tools assume the instalment is paid at the end of the month, which gives a slightly lower figure." },
  { q: "How does tax affect my SIP returns?", a: "For equity funds, gains on units held more than 12 months are taxed at 12.5% above ₹1.25 lakh a year, and units sold within 12 months at 20%, plus 4% cess. Each instalment has its own 12-month clock, and the oldest units are sold first. The calculator assumes you sell everything in one year, treats all units as long term and leaves out cess." },
  { q: "How much do I need to invest monthly to reach ₹1 crore?", a: "At 12% a year you need about ₹2,833 a month for 30 years, ₹10,009 for 20 years or ₹43,041 for 10 years. The crorepati calculator shows other years and a yearly step-up." },
  { q: "What is the minimum amount to start a SIP in India?", a: "Many mutual funds accept a SIP from ₹500 a month, and some from ₹100. The minimum is set by each fund and is listed in its scheme document." },
  { q: "Is SIP better than a fixed deposit?", a: "They do different jobs. A fixed deposit pays a known rate. An equity SIP can grow more over 10 years or longer, but it can also fall, and the final amount is not known in advance. For money you need within about 3 years, a sudden fall in the market matters more than a higher possible return." },
  { q: "Can I lose money in a SIP?", a: "Yes. If you sell when the market is down, you can get back less than you put in, even after several years. A longer period lowers that risk but does not remove it." },
  { q: "How does inflation affect my SIP corpus?", a: "₹1 crore received after 20 years buys what about ₹31.2 lakh buys today if inflation averages 6%. The calculator shows this as the value in today's money." },
  { q: "Can I use this for an SBI, HDFC or ICICI mutual fund SIP?", a: "Yes. The formula is the same for every fund house. Enter your SIP amount, the years and the return you want to test. The calculator is not linked to any fund house and does not pull in past returns." },
];

const TOC_ITEMS = [
  { id: "calculator", label: "Calculator" },
  { id: "what-is-sip", label: "What it shows" },
  { id: "formula", label: "Formula" },
  { id: "growth-milestones", label: "₹10,000 SIP by year" },
  { id: "comparison", label: "SIP amounts compared" },
  { id: "mistakes", label: "Common mistakes" },
  { id: "faq", label: "FAQ" },
  { id: "glossary", label: "Terms" },
  { id: "related-calculators", label: "Related calculators" },
];

// Future value of a level monthly SIP with monthly compounding:
//   FV = P * [((1 + i)^n - 1) / i] * (1 + i),  i = annual/12, n = years * 12
// This mirrors computeSip() in components/calc/SipCalculator.tsx exactly, so the
// milestone table below and the live tool cannot disagree. The previous version
// of this table compounded a ₹10 lakh lumpsum annually, which overstated the
// 5-year corpus by 120 percent and understated the 30-year corpus by 15 percent.
function sipFutureValue(monthly: number, annualRatePct: number, years: number): number {
  const n = years * 12;
  const i = annualRatePct / 100 / 12;
  if (i === 0) return monthly * n;
  return monthly * ((Math.pow(1 + i, n) - 1) / i) * (1 + i);
}

const MILESTONE_SIP = 10000;
const MILESTONE_RATE = 12;
const LAKH = 100000;

const CRORE = 10000000;

/** ₹1,23,45,678 becomes "₹1.23 Crore"; smaller sums render in lakh. */
function corpusLabel(value: number): string {
  return value >= CRORE
    ? `₹${(value / CRORE).toFixed(2)} Crore`
    : `₹${(value / LAKH).toFixed(1)} Lakh`;
}

const GROWTH_ROWS = [5, 10, 15, 20, 25, 30].map((year) => {
  const invested = MILESTONE_SIP * 12 * year;
  const corpus = sipFutureValue(MILESTONE_SIP, MILESTONE_RATE, year);
  return {
    year,
    invested: invested / LAKH,
    corpus: corpus / LAKH,
    returns: (corpus - invested) / LAKH,
  };
});

// This page predates the shared CalcPage shell and so emitted no structured data
// at all. Same helpers, same node set and same order as components/calc/CalcPage.tsx
// so the SIP page stays consistent with the other 43 calculator routes.
const SCHEMA_GRAPH = graph([
  faqPage(FAQS),
  breadcrumb([
    { name: "Home", path: "/" },
    { name: "Calculators", path: "/calculators" },
    { name: CALC.title, path: "/calculators/sip" },
  ]),
  toolPage(CALC.title, "calculators/sip", CALC.blurb),
]);

export default function Page() {
  const relatedCalcs = calculators.filter((c) => c.live && c.slug !== "sip" && c.category === CAT).slice(0, 6);
  const relatedPosts = posts.slice(0, 6);

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA_GRAPH) }}
      />

      <section className="section-pad pt-8 pb-0 bg-white">
        <div className="container-main">
          <Breadcrumb items={[{ label: "Calculators", href: "/calculators" }, { label: "SIP Calculator" }]} />
          <h1 className="h1-article text-text">SIP Calculator India: monthly returns, maturity and tax</h1>
          <p className="body text-text-muted mt-3">
            See what a monthly SIP could grow to, with a yearly step-up, tax and inflation.
          </p>
          <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm font-semibold text-gold-ink">
            <span>SIP Calculator</span>
            <span className="text-ink-faint font-medium">Tax rules for FY 2026–27</span>
          </p>
          <div className="mt-5 border-l-[3px] border-gold pl-4 text-sm text-text max-w-4xl">
            <p className="font-semibold text-text mb-1">How much will my SIP grow to?</p>
            <p className="text-text-muted leading-relaxed">
              A SIP of <strong>₹10,000 a month for 15 years at an assumed 12% a year</strong> grows to about <strong>₹50.46 lakh</strong>. You put in ₹18 lakh and the other ₹32.46 lakh is growth. At 10% the same SIP gives about ₹41.79 lakh. Mutual fund returns are not guaranteed.
            </p>
            <p className="mt-2 text-sm font-medium text-text">
              Formula: FV = P × [((1 + i)ⁿ − 1) / i] × (1 + i)
            </p>
          </div>
          <div className="mt-4">
            <CalcActions title="SIP Calculator" url={`${site.url}/calculators/sip`} />
          </div>
        </div>
      </section>

      <section className="section-pad pt-12 bg-white" id="calculator">
        <div className="container-main">
          {/* SipCalculator renders its own inputs and its own live results panel
              (projected value, invested/returns donut, LTCG and inflation stats).
              A second, hard-coded "₹50.4 Lakh" panel used to sit beside it with
              a placeholder chart box; nothing bound it to the calculator's state,
              so the headline number never moved when a visitor changed the inputs. */}
          <SipCalculator />
          <div className="mt-6">
            <FinancialDisclaimer type="investment" />
          </div>
        </div>
      </section>

      <div className="grid container-main section-pad gap-10 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-14">
        <aside className="hidden lg:block">
          <nav className="article-sidebar space-y-1" aria-label="Table of contents">
            <p className="eyebrow text-text-muted mb-3">On this page</p>
            {TOC_ITEMS.map(({ id, label }) => (
              <a key={id} href={`#${id}`} className="block text-sm py-1.5 border-l-2 border-border pl-3 text-text-muted hover:text-text hover:border-text-muted transition-colors">
                {label}
              </a>
            ))}
          </nav>
        </aside>

        <div className="min-w-0">
          <Prose>
            <section id="what-is-sip" style={{ scrollMarginTop: "6rem" }}>
              <h2 className="h3 text-text mb-4">What this SIP calculator shows</h2>
              <p>SIP stands for Systematic Investment Plan: a fixed amount goes into a mutual fund every month. Enter the amount, the return you want to test and the number of years. The calculator shows what you put in, the growth, the final value, an estimate of tax and what the amount is worth in today&apos;s money at 6% inflation.</p>
              <p>If you raise your SIP every year, set the step-up. If you have one large amount instead, use the <Link href="/calculators/lumpsum" className="font-semibold text-forest hover:underline">lumpsum calculator</Link>.</p>

            </section>

            <section id="formula" style={{ scrollMarginTop: "6rem" }}>
              <h2>SIP formula</h2>
              <p>Each instalment is invested at the start of the month and grows until the end. Earlier instalments grow for longer. The formula adds them all up.</p>
              <Formula>
                <Eq name="FV">P × <Frac top={<>(1 + r)<Pow>n</Pow> − 1</>} bottom="r" /> × (1 + r)</Eq>
                <Where
                  items={[
                    ["P", "Monthly SIP amount"],
                    ["r", "Monthly return rate (annual/12)"],
                    ["n", "Total months"],
                  ]}
                />
              </Formula>
            </section>

            <section id="growth-milestones" style={{ scrollMarginTop: "6rem" }}>
              <h2>What a ₹10,000 monthly SIP becomes</h2>
              <p>₹10,000 a month at an assumed 12% a year, before tax. L means lakh.</p>
              <DataTable>
                <table>
                  <thead>
                    <tr>
                      <th>Year</th>
                      <th>Invested</th>
                      <th>Corpus</th>
                      <th>Returns</th>
                    </tr>
                  </thead>
                  <tbody>
                    {GROWTH_ROWS.map((row) => (
                      <tr key={row.year}>
                        <td className="font-semibold text-text">{row.year}</td>
                        <td>₹{row.invested.toFixed(1)}L</td>
                        <td className="font-semibold text-text">₹{row.corpus.toFixed(1)}L</td>
                        <td className="text-accent">₹{row.returns.toFixed(1)}L</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </DataTable>
            </section>

            <section id="mistakes" style={{ scrollMarginTop: "6rem" }}>
              <h2>Common SIP mistakes</h2>
              <ul>
                <li><strong>Planning on a high return.</strong> At 15% a year, ₹15,000 a month for 15 years becomes about ₹1.02 crore. At 12% it is about ₹75.7 lakh.</li>
                <li><strong>Leaving out inflation.</strong> A goal that costs ₹20 lakh today costs about ₹47.9 lakh in 15 years at 6% inflation. The <Link href="/calculators/goal" className="text-brand hover:underline underline-offset-2">financial goal calculator</Link> adds it for you.</li>
                <li><strong>Stopping when prices fall.</strong> Instalments paid in a falling market buy more units. Stopping gives up those units.</li>
                <li><strong>Keeping goal money in equity until the last month.</strong> A fall just before you need the money leaves no time to recover.</li>
                <li><strong>Ignoring fund costs.</strong> A direct plan has a lower expense ratio than the regular plan of the same fund, because no distributor commission is paid.</li>
              </ul>
            </section>

            <section id="comparison" style={{ scrollMarginTop: "6rem" }}>
              <h2>SIP amounts compared: 10, 15 and 20 years</h2>
              <p>
                Final value of five monthly amounts at an assumed 12% a year, compounded monthly and before tax.
              </p>
              <DataTable>
                <table>
                  <thead>
                    <tr>
                      <th>Monthly SIP</th>
                      <th>10 Years</th>
                      <th>15 Years</th>
                      <th>20 Years</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[5000, 10000, 15000, 25000, 50000].map((amt) => (
                      <tr key={amt}>
                        <td className="font-semibold text-text">₹{amt.toLocaleString("en-IN")}/mo</td>
                        <td>{corpusLabel(sipFutureValue(amt, 12, 10))}</td>
                        <td>{corpusLabel(sipFutureValue(amt, 12, 15))}</td>
                        <td className="font-semibold text-accent">{corpusLabel(sipFutureValue(amt, 12, 20))}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </DataTable>
              <div className="not-prose flex flex-wrap gap-2 mt-4">
                <Link href="/comparisons/sip-vs-lumpsum" className="text-xs font-medium rounded-full border border-border px-3 py-1.5 text-text hover:border-brand hover:text-brand transition-colors">
                  SIP vs Lumpsum →
                </Link>
                <Link href="/comparisons/sip-vs-fd" className="text-xs font-medium rounded-full border border-border px-3 py-1.5 text-text hover:border-brand hover:text-brand transition-colors">
                  SIP vs FD →
                </Link>
                <Link href="/blog/sip-to-become-crorepati" className="text-xs font-medium rounded-full border border-border px-3 py-1.5 text-text hover:border-brand hover:text-brand transition-colors">
                  How much SIP for ₹1 crore? →
                </Link>
                <Link href="/calculators/step-up-sip" className="text-xs font-medium rounded-full border border-border px-3 py-1.5 text-text hover:border-brand hover:text-brand transition-colors">
                  Step-up SIP calculator →
                </Link>
              </div>
            </section>

            <section id="faq" data-no-reveal style={{ scrollMarginTop: "6rem" }}>
              <h2>Frequently asked questions</h2>
              <FaqAccordion items={FAQS} openCount={1} className="mt-5" />
            </section>

            <section id="glossary" style={{ scrollMarginTop: "6rem" }}>
              <h2>SIP terms</h2>
              <div className="not-prose grid sm:grid-cols-2 gap-4 my-6">
                {[
                  { term: "SIP", def: "Systematic Investment Plan: investing a fixed amount regularly in mutual funds." },
                  { term: "NAV", def: "Net Asset Value: the per-unit market price of a mutual fund scheme." },
                  { term: "CAGR", def: "Compound Annual Growth Rate: the steady yearly rate that gives the same end value." },
                  { term: "LTCG", def: "Long-Term Capital Gains: profit on equity fund units held for more than 12 months." },
                ].map(({ term, def }) => (
                  <div key={term} className="p-3 rounded-card bg-bg-alt border border-border">
                    <p className="text-sm font-semibold text-text">{term}</p>
                    <p className="text-xs text-text-muted mt-1">{def}</p>
                  </div>
                ))}
              </div>
              <p className="text-sm text-text-muted mt-3">
                Want the full definition?{" "}
                <Link href="/glossary/sip-full-form" className="text-brand hover:underline underline-offset-2">
                  SIP full form and meaning →
                </Link>
              </p>
            </section>

            <AuthorReviewBox sources={SOURCES} />
          </Prose>
        </div>

      </div>

      <aside className="container-main pb-16">
        <div className="grid gap-10 border-t-2 border-ink pt-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
          <div className="space-y-6">
            <div className="p-5 rounded-card bg-bg-alt">
              <Calculator className="h-8 w-8 text-ink" />
              <p className="text-sm font-semibold text-text mt-3">Try the SIP Calculator</p>
              <p className="text-xs text-text-muted mt-1">Calculate your returns instantly</p>
              <Link href="#calculator" className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-brand hover:underline">
                Open <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <Link href="/sip" className="text-sm font-medium text-brand hover:underline flex items-center gap-1">
              SIP Hub: guides &amp; strategies <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
            <div>
              <p className="eyebrow text-text-muted mb-3">Related guides</p>
            <div className="grid gap-5 sm:grid-cols-3">
                {relatedPosts.slice(0, 3).map((p) => (
                  <Link key={p.slug} href={`/blog/${p.slug}`} className="block">
                  <p className="text-sm font-medium text-text hover:text-brand transition-colors line-clamp-3">{p.title}</p>
                  <p className="text-xs text-text-muted mt-1">{p.readMinutes} min read</p>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </aside>

      <section className="section-pad bg-bg-alt" id="related-calculators">
        <div className="container-main">
          <h2 className="h3 text-text mb-6">Related calculators</h2>
          <Grid cols={3}>
            {relatedCalcs.map((c) => (
              <Link key={c.slug} href={`/calculators/${c.slug}`} className="card card-h-full p-5">
                <Calculator className="h-8 w-8 text-ink" />
                <CardBody>
                  <h3 className="text-sm font-semibold text-text mt-2">{c.title}</h3>
                  <p className="text-xs text-text-muted mt-1 line-clamp-2">{c.blurb}</p>
                </CardBody>
                <CardFooter>
                  <span className="inline-flex items-center gap-1 text-sm font-medium text-brand">
                    Open <ArrowRight className="h-4 w-4" />
                  </span>
                </CardFooter>
              </Link>
            ))}
          </Grid>
        </div>
      </section>

      <section className="section-pad bg-white" id="references">
        <div className="container-main">
          <Prose>
            <p className="text-xs text-text-muted">
              Sources: SEBI, AMFI, Income Tax Department and RBI.
              This page is for information and is not investment advice.
            </p>
          </Prose>
        </div>
      </section>
    </div>
  );
}
