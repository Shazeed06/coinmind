import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { site } from "@/lib/site";
import FaqAccordion from "@/components/FaqAccordion";
import { formatCurrency } from "@/lib/format";
import {
  INHAND_LPA,
  INHAND_SLUGS,
  NOINDEX_INHAND_SLUGS,
  PF_CAP_MONTHLY,
  lpaSlug,
  lpaLabel,
  parseLpaSlug,
  computeInHand,
  nearestIndexed,
  payStructures,
  raiseSteps,
} from "@/lib/pseo-inhand";
import { TAX_SLUGS, salarySlug } from "@/lib/pseo-tax";
import { authorRef, breadcrumb, faqPage, graph, publisherRef } from "@/lib/ld";
import TakeHomeSalaryCalculator from "@/components/calc/TakeHomeSalaryCalculator";
import AuthorReviewBox from "@/components/AuthorReviewBox";
import AffiliateCta from "@/components/AffiliateCta";
import { AdSlot } from "@/components/AdSlot";
import { IconArrow } from "@/components/icons";

// Only the CTC values listed in INHAND_LPA are generated; anything else 404s.
export const dynamicParams = false;

export function generateStaticParams() {
  return INHAND_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const lpa = parseLpaSlug(slug);
  if (lpa === null) return {};

  const label = lpaLabel(lpa);
  const monthlyStr = formatCurrency(computeInHand(lpa).monthly);
  const title = `${label} In-Hand Salary: ${monthlyStr} Per Month (2026-27)`;
  const description = `${label} CTC gives about ${monthlyStr} a month in hand in FY 2026-27 under the new tax regime. See the PF, gratuity and tax cut, and use the calculator.`;

  return {
    title: { absolute: title },
    description,
    robots: { index: !NOINDEX_INHAND_SLUGS.has(slug), follow: true },
    alternates: { canonical: `/in-hand-salary/${slug}` },
    openGraph: {
      type: "article",
      url: `${site.url}/in-hand-salary/${slug}`,
      siteName: site.name,
      locale: "en_IN",
      title,
      description,
      images: [
        {
          url: "/opengraph-image.png",
          width: 1200,
          height: 630,
          alt: `${label} in-hand salary breakdown`,
        },
      ],
    },
  };
}

const H2 = "font-display text-2xl text-ink";
const LINK = "text-forest underline underline-offset-2";
const TH = "px-4 sm:px-5 py-3 font-semibold text-ink";
const TD = "px-4 sm:px-5 py-3 text-ink-soft";
const TABLE = "mt-5 overflow-x-auto rounded-2xl border border-line bg-card";
const ROW = "border-b border-line last:border-0";

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const lpa = parseLpaSlug(slug);
  if (lpa === null) notFound();

  const label = lpaLabel(lpa);
  const r = computeInHand(lpa);
  const capped = computeInHand(lpa, 50, true);
  const monthlyStr = formatCurrency(r.monthly);
  const cappedStr = formatCurrency(capped.monthly);
  // Below this pay the ₹25,000 PF wage ceiling is not reached, so both match.
  const capMatters = capped.monthly - r.monthly > 1;
  const structures = payStructures(lpa).filter((s) => capMatters || s.key !== "cap");
  const raises = raiseSteps(lpa);
  const month = (n: number) => formatCurrency(n / 12);
  const year = (n: number) => formatCurrency(n);
  const taxSlug = salarySlug(lpa * 100000);
  const taxHref = TAX_SLUGS.includes(taxSlug) ? `/income-tax/${taxSlug}` : "/income-tax";

  const quickAnswer =
    `${label} in-hand salary is about ${monthlyStr} a month, or ${formatCurrency(r.netAnnual)} a year, in FY 2026-27 under the new tax regime. ` +
    `That is ${r.takeHomePct.toFixed(1)}% of the CTC, with basic at 50% and PF paid on full basic. ` +
    (capMatters
      ? `If your employer caps PF at ${formatCurrency(PF_CAP_MONTHLY)} a month, you get about ${cappedStr}. `
      : "") +
    (r.tax > 0
      ? `Income tax takes ${month(r.tax)} a month.`
      : "Income tax is zero at this salary.");

  const payslip: { label: string; value: number; sign?: "minus"; total?: boolean }[] = [
    { label: "CTC", value: r.ctc },
    { label: "Employer PF (12% of basic)", value: r.employerPF, sign: "minus" },
    { label: "Gratuity (4.81% of basic)", value: r.gratuity, sign: "minus" },
    { label: "Gross salary", value: r.gross, total: true },
    { label: "Your PF (12% of basic)", value: r.employeePF, sign: "minus" },
    { label: "Professional tax", value: r.profTax, sign: "minus" },
    { label: "Income tax with 4% cess", value: r.tax, sign: "minus" },
    { label: "In-hand salary", value: r.netAnnual, total: true },
  ];

  const budget = [
    { name: "Needs, 50%", detail: "Rent, food, bills, EMIs", value: r.monthly * 0.5 },
    { name: "Wants, 30%", detail: "Travel, eating out, shopping", value: r.monthly * 0.3 },
    { name: "Savings, 20%", detail: "Emergency fund, investments", value: r.monthly * 0.2 },
  ];

  const faqs: { q: string; a: string }[] = [
    {
      q: `${label} means how much salary per month?`,
      a: `LPA means lakh per annum, so ${label} is ${formatCurrency(r.ctc)} a year. Divided by 12 that is ${month(r.ctc)} a month, but this is the cost to the company. Gross salary is about ${month(r.gross)} a month and the amount that reaches your bank is about ${monthlyStr}.`,
    },
    {
      q: `Is ${label} a good salary in India?`,
      a: `It depends on your city, rent and dependants more than on the CTC. A simple test is the 50/30/20 split: on ${monthlyStr} in hand, rent, food, bills and EMIs should fit within ${formatCurrency(r.monthly * 0.5)} a month. If they do, ${label} is comfortable for you. If they do not, compare offers on in-hand pay and not on CTC.`,
    },
    {
      q: `Does ${label} in-hand salary change if part of my CTC is variable pay?`,
      a: `Yes. The ${monthlyStr} figure treats the whole ${label} as fixed pay. Take out any performance bonus, joining bonus, retention pay or stock from the CTC first, then put the fixed part into the calculator. The bonus is taxed in the month it is paid.`,
    },
    {
      q: `Can the old tax regime give a higher in-hand salary on ${label}?`,
      a:
        r.tax > 0
          ? `Only if your deductions are large, such as HRA, Section 80C, 80D and home loan interest together. The new regime charges ${formatCurrency(r.tax)} on this salary without any proofs or investments. Tick the old regime box in the calculator above and enter your own deductions before you tell your employer which one to use.`
          : `No. Income tax on this salary is already zero under the new regime, so the old regime cannot reduce it further.`,
    },
    {
      q: "Is professional tax the same in every state?",
      a: `No. Professional tax is a state tax and cannot be more than ₹2,500 a year. Delhi, Haryana and Uttar Pradesh do not charge it. This page uses ₹200 a month, so your in-hand pay is ₹200 a month higher in a state without it.`,
    },
  ];

  const path = `/in-hand-salary/${slug}`;
  const jsonLd = graph([
    {
      "@type": "Article",
      headline: `${label} In-Hand Salary Per Month (FY 2026-27)`,
      description: quickAnswer,
      image: [`${site.url}/opengraph-image.png`],
      author: authorRef(),
      publisher: publisherRef(),
      datePublished: "2026-07-24",
      dateModified: "2026-12-24",
      mainEntityOfPage: `${site.url}${path}`,
      about: [
        { "@type": "Thing", name: "Take-home pay" },
        { "@type": "Thing", name: "Cost to company" },
        { "@type": "Thing", name: "Employees' Provident Fund" },
      ],
    },
    faqPage(faqs),
    breadcrumb([
      { name: "Home", path: "/" },
      { name: "In-Hand Salary Calculator", path: "/calculators/take-home-salary" },
      { name: `${label} in-hand salary`, path },
    ]),
  ]);

  return (
    <div className="container-main pb-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <nav aria-label="Breadcrumb" className="pt-8 text-sm text-ink-faint flex items-center gap-2 flex-wrap">
        <Link href="/" className="hover:text-forest">
          Home
        </Link>
        <span aria-hidden="true">/</span>
        <Link href="/calculators/take-home-salary" className="hover:text-forest">
          In-Hand Salary Calculator
        </Link>
        <span aria-hidden="true">/</span>
        <span className="text-ink">{label}</span>
      </nav>

      <header className="mt-4 sm:mt-6">
        <h1 className="text-3xl sm:text-5xl text-ink leading-[1.08]">
          {label} in-hand salary: {monthlyStr} per month
        </h1>
        <p className="mt-3 text-base sm:text-lg text-ink-soft leading-relaxed">{quickAnswer}</p>
      </header>

      <section className="mt-6 sm:mt-8 grid grid-cols-1 gap-5 md:grid-cols-2" aria-label={`${label} monthly in-hand pay`}>
        <div className="rounded-2xl border border-line bg-card p-6">
          <p className="text-sm font-semibold text-ink-soft">
            {capMatters ? "PF on full basic" : "Monthly in-hand"}
          </p>
          <p className="mt-1 font-display text-4xl sm:text-5xl font-600 text-forest break-words">
            {monthlyStr}
          </p>
          <p className="mt-1 text-sm text-ink-faint">
            {year(r.netAnnual)} a year. Your PF is {month(r.employeePF)} a month.
          </p>
        </div>
        {capMatters ? (
          <div className="rounded-2xl border border-line bg-card p-6">
            <p className="text-sm font-semibold text-ink-soft">
              PF capped at {formatCurrency(PF_CAP_MONTHLY)}
            </p>
            <p className="mt-1 font-display text-4xl sm:text-5xl font-600 text-forest break-words">
              {cappedStr}
            </p>
            <p className="mt-1 text-sm text-ink-faint">
              {year(capped.netAnnual)} a year. Check the PF line on your payslip or offer letter.
            </p>
          </div>
        ) : (
          <div className="rounded-2xl border border-line bg-card p-6">
            <p className="text-sm font-semibold text-ink-soft">Your PF savings</p>
            <p className="mt-1 font-display text-4xl sm:text-5xl font-600 text-forest break-words">
              {month(r.employeePF + r.employerPF)}
            </p>
            <p className="mt-1 text-sm text-ink-faint">
              A month, from you and your employer together. This is your money, saved for later.
            </p>
          </div>
        )}
      </section>

      <section className="mt-12">
        <h2 className={H2}>{label} salary breakup, monthly and yearly</h2>
        <p className="mt-3 text-ink-soft leading-relaxed">
          Employer PF and gratuity are inside the {label} CTC but are not paid to you each
          month. Take them out to get gross salary. Your own PF, professional tax and income
          tax then come out of gross.
        </p>
        <div className={TABLE}>
          <table className="w-full text-sm">
            <thead>
              <tr className={`${ROW} text-left`}>
                <th className={TH}>Part of salary</th>
                <th className={`${TH} text-right`}>Per month</th>
                <th className={`${TH} text-right`}>Per year</th>
              </tr>
            </thead>
            <tbody>
              {payslip.map((p) => (
                <tr key={p.label} className={`${ROW} ${p.total ? "bg-forest-soft/40" : ""}`}>
                  <td className={p.total ? TH : TD}>
                    {p.sign ? "− " : ""}
                    {p.label}
                  </td>
                  <td className={`${p.total ? TH : TD} text-right`}>{month(p.value)}</td>
                  <td className={`${p.total ? TH : TD} text-right`}>{year(p.value)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm text-ink-faint">
          Basic salary is taken as {month(r.basic)} a month, 50% of CTC.
        </p>
      </section>

      <section className="mt-12">
        <h2 className={H2}>Why your {label} payslip may show a different amount</h2>
        <p className="mt-3 text-ink-soft leading-relaxed">
          {capMatters
            ? "PF is the main reason. Some employers take 12% of your full basic. Others stop at the EPF wage ceiling, which rose from ₹15,000 to ₹25,000 a month on 17 September 2026. That limits your share to ₹3,000 a month."
            : `PF is the main reason. The EPF wage ceiling rose from ₹15,000 to ₹25,000 a month on 17 September 2026. Basic pay on ${label} is within that ceiling, so PF is 12% of the full basic.`}{" "}
          A higher basic means more PF and gratuity, and less cash each month.
        </p>
        <div className={TABLE}>
          <table className="w-full text-sm">
            <thead>
              <tr className={`${ROW} text-left`}>
                <th className={TH}>How your pay is set up</th>
                <th className={`${TH} text-right`}>Your PF a month</th>
                <th className={`${TH} text-right`}>In hand a month</th>
              </tr>
            </thead>
            <tbody>
              {structures.map((s) => (
                <tr key={s.key} className={ROW}>
                  <td className={TD}>{s.label}</td>
                  <td className={`${TD} text-right`}>{formatCurrency(s.pfMonthly)}</td>
                  <td className={`${TH} text-right`}>{formatCurrency(s.monthly)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm text-ink-faint leading-relaxed">
          Is your basic below 50% of pay? Since 21 November 2025 the labour codes count at least half
          of total pay as wages, so a low basic may no longer reduce PF paid on full wages.
        </p>
      </section>

      <section className="mt-12">
        <h2 className={H2}>In-hand salary calculator for your own CTC</h2>
        <p className="mt-3 text-ink-soft leading-relaxed">
          The calculator starts at {label}. Change the CTC, basic and PF to match your offer letter.
        </p>
        <div className="mt-6">
          <TakeHomeSalaryCalculator initialCtc={r.ctc} />
        </div>
      </section>

      <section className="mt-12">
        <h2 className={H2}>Income tax on {label}</h2>
        <div className="mt-3 space-y-4 text-ink-soft leading-relaxed">
          <p>
            Gross salary on {label} CTC is {year(r.gross)}. The ₹75,000 standard deduction brings
            taxable income to {year(r.taxableIncome)}.{" "}
            {r.tax > 0 ? (
              <>
                Income tax under the new regime is{" "}
                <strong className="text-ink">{year(r.tax)}</strong> for FY 2026-27 with cess, or
                about {month(r.tax)} a month as TDS.
                {r.taxableIncome < 1270588
                  ? " Marginal relief applies: tax before cess cannot be more than the income above ₹12 lakh."
                  : r.taxableIncome > 5000000
                    ? " This includes the surcharge on taxable income above ₹50 lakh."
                    : ""}
              </>
            ) : (
              <>
                Income tax under the new regime is <strong className="text-ink">zero</strong>,
                because the Section 87A rebate covers taxable income up to ₹12 lakh.
              </>
            )}
          </p>
          <p>
            See the slab-by-slab working in{" "}
            <Link href={taxHref} className={LINK}>
              income tax by salary
            </Link>
            , or compare the two regimes in the{" "}
            <Link href="/calculators/income-tax" className={LINK}>
              income tax calculator
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="mt-12">
        <h2 className={H2}>What a raise from {label} adds each month</h2>
        <p className="mt-3 text-ink-soft leading-relaxed">
          A raise in CTC does not reach you in full. PF, gratuity and tax take a share.
        </p>
        <div className={TABLE}>
          <table className="w-full text-sm">
            <thead>
              <tr className={`${ROW} text-left`}>
                <th className={TH}>New CTC</th>
                <th className={`${TH} text-right`}>In hand a month</th>
                <th className={`${TH} text-right`}>Extra a month</th>
              </tr>
            </thead>
            <tbody>
              {raises.map((s) => (
                <tr key={s.lpa} className={ROW}>
                  <td className={TD}>
                    {INHAND_LPA.includes(s.lpa) && !NOINDEX_INHAND_SLUGS.has(lpaSlug(s.lpa)) ? (
                      <Link href={`/in-hand-salary/${lpaSlug(s.lpa)}`} className={LINK}>
                        {lpaLabel(s.lpa)}
                      </Link>
                    ) : (
                      lpaLabel(s.lpa)
                    )}
                  </td>
                  <td className={`${TD} text-right`}>{formatCurrency(s.monthly)}</td>
                  <td className={`${TH} text-right`}>{formatCurrency(s.extra)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-12">
        <h2 className={H2}>How to split {monthlyStr} a month</h2>
        <p className="mt-3 text-ink-soft leading-relaxed">
          The 50/30/20 rule is a starting point. In a costly city, needs may take more.
        </p>
        <ul className="mt-5 grid gap-3 sm:grid-cols-3">
          {budget.map((b) => (
            <li key={b.name} className="rounded-xl border border-line bg-card p-4">
              <p className="text-sm font-semibold text-ink">{b.name}</p>
              <p className="mt-1 font-display text-2xl text-forest">{formatCurrency(b.value)}</p>
              <p className="mt-1 text-sm text-ink-soft">{b.detail}</p>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-ink-soft leading-relaxed">
          Plan it line by line in the{" "}
          <Link href="/tools/budget-planner" className={LINK}>
            budget planner
          </Link>
          , or see what the savings part could grow to in the{" "}
          <Link href="/calculators/sip" className={LINK}>
            SIP calculator
          </Link>
          .
        </p>
      </section>

      <section className="mt-12">
        <h2 className={H2}>Questions about {label}</h2>
        <FaqAccordion items={faqs} className="mt-5" />
      </section>

      <AdSlot adUnit="salary-below-tools" width={728} height={90} />
      <AffiliateCta offer="demat" className="mt-8" />

      <section className="mt-12">
        <h2 className={H2}>In-hand salary for nearby CTCs</h2>
        <div className="mt-5 flex flex-wrap gap-2.5">
          {nearestIndexed(lpa, 12).map((v) => (
            <Link
              key={v}
              href={`/in-hand-salary/${lpaSlug(v)}`}
              className="inline-flex items-center rounded-full border border-line bg-card px-4 py-2 text-sm text-ink-soft hover:border-forest hover:text-forest transition-colors"
            >
              {lpaLabel(v)} in hand
            </Link>
          ))}
        </div>
        <ul className="mt-6 space-y-2">
          <li>
            <Link href="/calculators/take-home-salary" className="inline-flex items-center gap-2 text-forest font-medium hover:underline">
              In-hand salary calculator with every CTC <IconArrow className="h-4 w-4" />
            </Link>
          </li>
          <li>
            <Link href="/blog/ctc-vs-in-hand-salary" className="inline-flex items-center gap-2 text-forest font-medium hover:underline">
              CTC vs in-hand salary explained <IconArrow className="h-4 w-4" />
            </Link>
          </li>
          <li>
            <Link href="/calculators/hra" className="inline-flex items-center gap-2 text-forest font-medium hover:underline">
              HRA exemption calculator for the old regime <IconArrow className="h-4 w-4" />
            </Link>
          </li>
        </ul>
      </section>

      <div className="mt-12">
        <AuthorReviewBox
          sources={[
            { label: "Income Tax Department", href: "https://www.incometax.gov.in" },
            { label: "EPFO", href: "https://www.epfindia.gov.in" },
            { label: "Ministry of Labour: FAQs on the labour codes", href: "https://labour.gov.in/en/faqs-labour-codes" },
          ]}
        />
      </div>

      <p className="mt-8 rounded-2xl border border-line bg-paper-2 p-6 text-sm text-ink-soft leading-relaxed">
        These figures are estimates for a standard salary structure, not a payslip. Your in-hand pay
        depends on your basic, PF, state, tax regime and variable pay. This is general information and
        not personal tax advice.
      </p>
    </div>
  );
}
