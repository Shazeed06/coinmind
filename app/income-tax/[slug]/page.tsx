import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { site } from "@/lib/site";
import FaqAccordion from "@/components/FaqAccordion";
import { formatCurrency } from "@/lib/format";
import { authorRef, publisherRef } from "@/lib/ld";
import {
  TAX_SALARIES,
  TAX_SLUGS,
  salarySlug,
  salaryLabel,
  parseSalarySlug,
  computeNewRegimeTax,
  computeOldRegimeTax,
  newRegimeSlabBreakdown,
  surchargeBandLabel,
  formatReviewDate,
  TAX_RULES_REVIEWED,
} from "@/lib/pseo-tax";
import IncomeTaxCalculator from "@/components/calc/IncomeTaxCalculator";
import AuthorReviewBox from "@/components/AuthorReviewBox";
import { IconArrow, IconCalculator, IconCheck } from "@/components/icons";

// Only the salaries listed in TAX_SALARIES are generated; anything else 404s.
export const dynamicParams = false;

export function generateStaticParams() {
  return TAX_SLUGS.map((slug) => ({ slug }));
}

// Resolve a slug to a known salary (guards against slugs that parse but aren't
// in our curated list, e.g. "13-lakh").
function salaryForSlug(slug: string): number | null {
  const parsed = parseSalarySlug(slug);
  if (parsed === null) return null;
  return TAX_SALARIES.includes(parsed) ? parsed : null;
}

const LPA = 100000;

// Date the wording of this template last changed. Edit by hand.
const CONTENT_UPDATED = "2026-12-24";

/**
 * Deductions, on top of the standard deduction, at which old-regime tax falls to
 * the new-regime figure. Searched in ₹1,000 steps with the same functions that
 * fill the tables, so the prose cannot drift from them.
 */
function deductionsToMatchNewRegime(gross: number): number {
  const target = computeNewRegimeTax(gross).totalTax;
  let low = 0;
  let high = Math.ceil(gross / 1000);
  while (low < high) {
    const mid = Math.floor((low + high) / 2);
    if (computeOldRegimeTax(gross, mid * 1000).totalTax <= target + 0.5) high = mid;
    else low = mid + 1;
  }
  return low * 1000;
}

// Compact rate: 6.5 → "6.5", 0 → "0", 9.62 → "9.6".
function fmtRate(r: number): string {
  return String(Number(r.toFixed(r % 1 === 0 ? 0 : 1)));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const salary = salaryForSlug(slug);
  if (salary === null) return {};

  const label = salaryLabel(salary);
  const { totalTax, effectiveRate, surcharge, surchargeRate } =
    computeNewRegimeTax(salary);
  const taxStr = formatCurrency(totalTax);
  const rateStr = fmtRate(effectiveRate);
  const surchargeNote =
    surcharge > 0
      ? ` Includes ${Math.round(surchargeRate * 100)}% surcharge.`
      : "";

  return {
    title: { absolute: `Income Tax on ₹${label} Salary (FY 2026-27)` },
    description: `Income tax on a ₹${label} salary in FY 2026-27 is ${taxStr} in the new regime, or ${rateStr}% of salary.${surchargeNote} See the slab working and old regime tax.`,
    robots: { index: false, follow: true },
    alternates: { canonical: `/income-tax/${slug}` },
    openGraph: {
      type: "article",
      url: `${site.url}/income-tax/${slug}`,
      siteName: site.name,
      locale: "en_IN",
      title: `Income Tax on ₹${label} Salary (FY 2026-27)`,
      description: `New regime tax on ₹${label}: ${taxStr}, or ${rateStr}% of salary, with the slab working and the old regime figure.`,
      images: [
        {
          url: "/opengraph-image.png",
          width: 1200,
          height: 630,
          alt: `Income tax on ₹${label} salary`,
        },
      ],
    },
  };
}

// A single label/value row for the breakdown card (Stat-style).
function Row({
  label,
  value,
  accent,
  strong,
}: {
  label: string;
  value: string;
  accent?: "forest" | "brass" | "ink";
  strong?: boolean;
}) {
  const color =
    accent === "forest"
      ? "text-forest"
      : accent === "brass"
        ? "text-brass"
        : "text-ink";
  return (
    <div
      className={`flex items-center justify-between gap-4 py-3 ${
        strong ? "" : "border-b border-line last:border-0"
      }`}
    >
      <span className={`text-sm ${strong ? "font-semibold text-ink" : "text-ink-soft"}`}>
        {label}
      </span>
      <span
        className={`font-display font-600 ${strong ? "text-2xl" : "text-lg"} ${color}`}
      >
        {value}
      </span>
    </div>
  );
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const salary = salaryForSlug(slug);
  if (salary === null) notFound();

  const label = salaryLabel(salary);
  const res = computeNewRegimeTax(salary);
  const old = computeOldRegimeTax(salary); // no deductions beyond standard
  const slabs = newRegimeSlabBreakdown(res.taxableIncome);

  const zeroTax = res.totalTax === 0;
  const taxStr = formatCurrency(res.totalTax);
  const rateStr = fmtRate(res.effectiveRate);
  const taxableStr = formatCurrency(res.taxableIncome);
  const monthlyInHandStr = formatCurrency(res.inHandMonthly);
  const oldStr = formatCurrency(old.totalTax);
  const savings = old.totalTax - res.totalTax; // > 0 means new regime is cheaper
  const matchDeductions = deductionsToMatchNewRegime(salary);
  const matchStr = formatCurrency(matchDeductions);

  // What a ₹1 lakh raise leaves after tax at this salary.
  const raiseTax = computeNewRegimeTax(salary + LPA).totalTax - res.totalTax;
  const raiseKeepStr = formatCurrency(LPA - raiseTax);

  // Surcharge context: only pages above the ₹50 lakh taxable-income threshold
  // show a surcharge row, so nothing below it sprouts an empty line.
  const hasSurcharge = res.surcharge > 0;
  const surchargePct = Math.round(res.surchargeRate * 100);
  const surchargeStr = formatCurrency(res.surcharge);
  const surchargeBand = surchargeBandLabel(res.surchargeRate, res.surchargeThreshold);
  const thresholdLabel = res.surchargeThreshold
    ? `₹${salaryLabel(res.surchargeThreshold)}`
    : "₹50 Lakh";
  const showSurchargeRow = hasSurcharge || old.surcharge > 0;
  const reviewedLabel = formatReviewDate(TAX_RULES_REVIEWED);

  const quickAnswer = `Income tax on a ₹${label} salary in FY 2026-27 is ${
    zeroTax ? "zero" : taxStr
  } under the new regime${zeroTax ? "" : `, which is ${rateStr}% of the salary`}.${
    hasSurcharge
      ? ` That includes a ${surchargePct}% surcharge of ${surchargeStr}, because taxable income is above ${thresholdLabel}, and 4% cess.`
      : ""
  } After tax, ${monthlyInHandStr} a month is left before EPF and professional tax. In the old regime, with only the ₹50,000 standard deduction, the tax is ${oldStr}.`;

  const faqs: { q: string; a: string }[] = [
    {
      q: `How much tax is cut from a ₹${label} salary each month?`,
      a: zeroTax
        ? `Nothing, if this salary is your only income and you are in the new regime. Your employer should not deduct TDS because the tax for the year is zero. If TDS does appear on your payslip, check which regime your employer has on record for you.`
        : `About ${formatCurrency(res.totalTax / 12)} a month in the new regime, which is ${taxStr} spread over 12 months. The deduction can be uneven, because employers recalculate it when your pay changes or when you join or leave mid-year.`,
    },
    {
      q: `How much of a ₹1 lakh raise do I keep at a ₹${label} salary?`,
      a: `About ${raiseKeepStr} in the new regime. A raise from ₹${label} to ₹${salaryLabel(salary + LPA)} adds ${formatCurrency(raiseTax)} of tax for the year, cess included. This assumes the whole raise is taxable salary.`,
    },
    {
      q: `Do I need to file a tax return on a ₹${label} salary?`,
      a: zeroTax
        ? `Yes, in most cases. The filing rule looks at income before the rebate, so a return is due even when the rebate brings your tax to zero. Filing is also how you claim back any TDS that was deducted. Check the current limit on the Income Tax Department website.`
        : `Yes. Your income is above the basic exemption limit, so a return is due even if your employer has deducted all the tax. The return is also where you report other income, such as bank interest or capital gains.`,
    },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: `Income Tax on ₹${label} Salary (FY 2026-27)`,
        description: quickAnswer,
        image: [`${site.url}/opengraph-image.png`],
        author: authorRef(),
        publisher: publisherRef(),
        datePublished: "2026-04-01",
        // Maintained by hand, never a build-time date: a rebuild is not an edit.
        dateModified: CONTENT_UPDATED,
        mainEntityOfPage: `${site.url}/income-tax/${slug}`,
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: site.url },
          {
            "@type": "ListItem",
            position: 2,
            name: "Income Tax Calculator",
            item: `${site.url}/calculators/income-tax`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: `₹${label} Salary`,
            item: `${site.url}/income-tax/${slug}`,
          },
        ],
      },
    ],
  };

  return (
    <div className="container-main pb-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Breadcrumb */}
      <nav className="pt-8 text-sm text-ink-faint flex items-center gap-2 flex-wrap">
        <Link href="/" className="hover:text-forest">
          Home
        </Link>
        <span>/</span>
        <Link href="/calculators/income-tax" className="hover:text-forest">
          Income Tax Calculator
        </Link>
        <span>/</span>
        <span className="text-ink">₹{label} Salary</span>
      </nav>

      {/* Header */}
      <header className="mt-6">
        <span className="inline-flex items-center gap-2 rounded-full bg-forest-soft px-3 py-1.5 text-xs font-semibold text-forest">
          <IconCalculator className="h-3.5 w-3.5" /> FY 2026-27 · New regime
        </span>
        <h1 className="mt-4 text-4xl sm:text-5xl text-ink leading-[1.05]">
          Income tax on a ₹{label} salary
        </h1>
        <p className="mt-3 text-lg text-ink-soft leading-relaxed">
          {quickAnswer}
        </p>
        <p className="mt-3 text-sm text-ink-faint">
          For a salaried person below 60, FY 2026-27 (tax year 2026-27). Slabs
          and surcharge bands last checked {reviewedLabel}.
        </p>
      </header>

      {/* Breakdown */}
      <section className="mt-10">
        <h2 className="font-display text-2xl text-ink">
          Tax working for a ₹{label} salary
        </h2>
        <div className="mt-4 rounded-2xl border border-line bg-paper-2 p-6">
          <Row label="Gross annual salary" value={formatCurrency(salary)} />
          <Row label="Standard deduction" value={`− ${formatCurrency(75000)}`} />
          <Row label="Taxable income" value={taxableStr} />
          <Row
            label="Tax before rebate"
            value={formatCurrency(res.taxBeforeRebate)}
          />
          <Row
            label="Section 87A rebate (now section 156)"
            value={res.rebate > 0 ? `− ${formatCurrency(res.rebate)}` : formatCurrency(0)}
            accent={res.rebate > 0 ? "brass" : "ink"}
          />
          {hasSurcharge && (
            <Row
              label={`Surcharge (${surchargePct}% of tax, income above ${thresholdLabel})`}
              value={formatCurrency(res.surcharge)}
              accent="brass"
            />
          )}
          {res.marginalRelief > 0 && (
            <Row
              label="Marginal relief on surcharge"
              value={`− ${formatCurrency(res.marginalRelief)}`}
              accent="brass"
            />
          )}
          <Row
            label={
              hasSurcharge
                ? "Health & education cess (4% of tax + surcharge)"
                : "Health & education cess (4%)"
            }
            value={formatCurrency(res.cess)}
          />
          <Row label="Effective tax rate" value={`${rateStr}%`} />
          <Row
            label="Monthly in-hand (approx.)"
            value={monthlyInHandStr}
          />
          <div className="mt-2 border-t-2 border-forest/20 pt-2">
            <Row
              label="Total income tax payable"
              value={taxStr}
              accent="forest"
              strong
            />
          </div>
        </div>
        <p className="mt-3 text-xs text-ink-faint">
          Figures use the new-regime slabs for FY 2026-27, a ₹75,000 standard
          deduction
          {hasSurcharge
            ? `, a ${surchargePct}% surcharge (${surchargeBand})`
            : ""}{" "}
          and the 4% cess. See the{" "}
          <Link
            href="/calculators/income-tax"
            className="text-forest underline underline-offset-2"
          >
            income tax calculator
          </Link>{" "}
          to vary the inputs. In-hand is before EPF and professional tax.
        </p>
      </section>

      {/* Slab-by-slab */}
      {slabs.length > 0 && (
        <section className="mt-10">
          <h2 className="font-display text-2xl text-ink">
            How the tax is calculated on ₹{label}
          </h2>
          <p className="mt-3 text-ink-soft leading-relaxed">
            Take ₹75,000 standard deduction off the ₹{label} salary and
            {" "}{taxableStr} is taxable. The new regime taxes each part of that
            at its own rate.
          </p>
          <div className="mt-4 overflow-x-auto rounded-2xl border border-line bg-card">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-line text-left text-ink-faint">
                  <th className="px-4 py-3 font-medium">Income slab</th>
                  <th className="px-4 py-3 font-medium">Rate</th>
                  <th className="px-4 py-3 font-medium text-right">Tax</th>
                </tr>
              </thead>
              <tbody>
                {slabs.map((s) => (
                  <tr
                    key={s.from}
                    className="border-b border-line last:border-0 text-ink-soft"
                  >
                    <td className="px-4 py-3">
                      {formatCurrency(s.from)} - {formatCurrency(s.to)}
                    </td>
                    <td className="px-4 py-3">{Math.round(s.rate * 100)}%</td>
                    <td className="px-4 py-3 text-right font-medium text-ink">
                      {formatCurrency(s.taxInSlab)}
                    </td>
                  </tr>
                ))}
                <tr className="text-ink">
                  <td className="px-4 py-3 font-semibold" colSpan={2}>
                    Tax before rebate
                  </td>
                  <td className="px-4 py-3 text-right font-display font-600">
                    {formatCurrency(res.taxBeforeRebate)}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="mt-4 text-ink-soft leading-relaxed space-y-3">
            {res.rebate > 0 ? (
              <p>
                Taxable income of {taxableStr} is within ₹12,00,000, so the{" "}
                <strong>Section 87A rebate</strong> cancels the full{" "}
                {formatCurrency(res.taxBeforeRebate)}. Under the Income-tax Act,
                2025 this rebate is section 156. There is no tax left to charge
                cess on, so the total is <strong>{taxStr}</strong>.
              </p>
            ) : hasSurcharge ? (
              <>
                <p>
                  Taxable income of {taxableStr} is too high for the Section 87A
                  rebate, so the slab tax of {formatCurrency(res.tax)} stands in
                  full.
                </p>
                <p>
                  It is also above {thresholdLabel}, so a{" "}
                  <strong>surcharge</strong> of {surchargePct}% is charged on the
                  tax itself, adding {surchargeStr}.
                  {res.marginalRelief > 0
                    ? ` Marginal relief cuts that by ${formatCurrency(res.marginalRelief)} so the extra tax from crossing the threshold does not exceed the income earned above it.`
                    : ""}{" "}
                  The 4% health and education cess of {formatCurrency(res.cess)}{" "}
                  is then charged on the tax and the surcharge together, giving a
                  total of <strong>{taxStr}</strong>, an effective rate of{" "}
                  {rateStr}% on your full ₹{label} salary.
                </p>
              </>
            ) : (
              <p>
                The Section 87A rebate is full up to ₹12,00,000 of taxable
                income and fades out by about ₹12.71 lakh. At {taxableStr} you
                get none of it. Add 4% cess of {formatCurrency(res.cess)} to the
                slab tax of {formatCurrency(res.tax)} and the total is{" "}
                <strong>{taxStr}</strong>. There is no surcharge, because that
                starts above ₹50 lakh of taxable income.
              </p>
            )}
          </div>
        </section>
      )}

      {/* Old vs new comparison */}
      <section className="mt-10">
        <h2 className="font-display text-2xl text-ink">
          Old or new regime on a ₹{label} salary
        </h2>
        <div className="mt-4 overflow-x-auto rounded-2xl border border-line bg-card">
          <table className="w-full text-sm">
            <caption className="sr-only">
              Income tax on a ₹{label} salary under the new regime and the old
              regime for FY 2026-27, with no deductions beyond each regime&rsquo;s
              standard deduction.
            </caption>
            <thead>
              <tr className="border-b border-line text-left">
                <th scope="col" className="px-4 py-3 font-semibold text-ink">
                  Item
                </th>
                <th scope="col" className="px-4 py-3 font-semibold text-ink text-right">
                  New regime
                </th>
                <th scope="col" className="px-4 py-3 font-semibold text-ink text-right">
                  Old regime
                </th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-line text-ink-soft">
                <th scope="row" className="px-4 py-3 font-medium text-left">
                  Standard deduction
                </th>
                <td className="px-4 py-3 text-right">{formatCurrency(75000)}</td>
                <td className="px-4 py-3 text-right">{formatCurrency(50000)}</td>
              </tr>
              <tr className="border-b border-line text-ink-soft">
                <th scope="row" className="px-4 py-3 font-medium text-left">
                  Taxable income
                </th>
                <td className="px-4 py-3 text-right">{taxableStr}</td>
                <td className="px-4 py-3 text-right">
                  {formatCurrency(old.taxableIncome)}
                </td>
              </tr>
              <tr className="border-b border-line text-ink-soft">
                <th scope="row" className="px-4 py-3 font-medium text-left">
                  Slab tax
                </th>
                <td className="px-4 py-3 text-right">
                  {formatCurrency(res.taxBeforeRebate)}
                </td>
                <td className="px-4 py-3 text-right">
                  {formatCurrency(old.taxBeforeRebate)}
                </td>
              </tr>
              <tr className="border-b border-line text-ink-soft">
                <th scope="row" className="px-4 py-3 font-medium text-left">
                  Section 87A rebate
                </th>
                <td className="px-4 py-3 text-right">
                  {res.rebate > 0
                    ? `− ${formatCurrency(res.rebate)}`
                    : formatCurrency(0)}
                </td>
                <td className="px-4 py-3 text-right">
                  {old.rebate > 0
                    ? `− ${formatCurrency(old.rebate)}`
                    : formatCurrency(0)}
                </td>
              </tr>
              {showSurchargeRow && (
                <tr className="border-b border-line text-ink-soft">
                  <th scope="row" className="px-4 py-3 font-medium text-left">
                    Surcharge
                  </th>
                  <td className="px-4 py-3 text-right">
                    {formatCurrency(res.surcharge)}
                    {res.surcharge > 0 ? ` (${surchargePct}%)` : ""}
                  </td>
                  <td className="px-4 py-3 text-right">
                    {formatCurrency(old.surcharge)}
                    {old.surcharge > 0
                      ? ` (${Math.round(old.surchargeRate * 100)}%)`
                      : ""}
                  </td>
                </tr>
              )}
              <tr className="border-b border-line text-ink-soft">
                <th scope="row" className="px-4 py-3 font-medium text-left">
                  Health &amp; education cess (4%)
                </th>
                <td className="px-4 py-3 text-right">
                  {formatCurrency(res.cess)}
                </td>
                <td className="px-4 py-3 text-right">
                  {formatCurrency(old.cess)}
                </td>
              </tr>
              <tr className="text-ink">
                <th scope="row" className="px-4 py-3 font-semibold text-left">
                  Total tax payable
                </th>
                <td className="px-4 py-3 text-right font-display font-600 text-forest">
                  {taxStr}
                </td>
                <td className="px-4 py-3 text-right font-display font-600 text-ink">
                  {oldStr}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-ink-faint">
          Both columns assume no deductions beyond each regime&rsquo;s own
          standard deduction, which is ₹75,000 under the new regime and ₹50,000
          under the old one.
        </p>
        <p className="mt-4 text-ink-soft leading-relaxed">
          With no other deductions, the new regime costs{" "}
          <strong>{formatCurrency(savings)}</strong> less on a ₹{label} salary.
          For the old regime to cost the same, you would need about{" "}
          <strong>{matchStr}</strong> of deductions beyond the ₹50,000 standard
          deduction, for example 80C, 80D, HRA and home-loan interest added
          together. With less than that, the new regime is cheaper.
        </p>
      </section>

      {/* Embedded interactive calculator */}
      <section className="mt-12">
        <h2 className="font-display text-2xl text-ink">
          Work out your own tax
        </h2>
        <p className="mt-2 text-ink-soft leading-relaxed">
          Change the salary or add your old-regime deductions.
        </p>
        <div className="mt-6">
          <IncomeTaxCalculator />
        </div>
      </section>

      {/* Prominent link to the full calculator */}
      <section className="mt-10 rounded-2xl border border-line bg-forest-soft p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="font-display text-xl text-ink">
            Tax on a different salary
          </h2>
          <p className="mt-1 text-sm text-ink-soft">
            Enter any salary and compare both regimes side by side.
          </p>
        </div>
        <Link
          href="/calculators/income-tax"
          className="inline-flex shrink-0 items-center gap-2 rounded-full bg-forest px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-forest-deep"
        >
          Open Income Tax Calculator <IconArrow className="h-4 w-4" />
        </Link>
      </section>

      {/* FAQ */}
      <section className="mt-12">
        <h2 className="font-display text-2xl text-ink">
          More questions about a ₹{label} salary
        </h2>
        <FaqAccordion items={faqs} className="mt-5" />
      </section>

      {/* Other salaries */}
      <section className="mt-14">
        <h2 className="font-display text-2xl text-ink">
          Income tax on other salaries
        </h2>
        <div className="mt-5 flex flex-wrap gap-2.5">
          {TAX_SALARIES.filter((s) => s !== salary).map((s) => (
            <Link
              key={s}
              href={`/income-tax/${salarySlug(s)}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-line bg-card px-4 py-2 text-sm text-ink-soft hover:border-forest hover:text-forest transition-colors"
            >
              <IconCheck className="h-3.5 w-3.5 text-ink" />₹{salaryLabel(s)}
            </Link>
          ))}
        </div>
      </section>

      <div className="mt-12">
        <AuthorReviewBox
          sources={[
            {
              label: "Income Tax Department",
              href: "https://www.incometax.gov.in",
            },
          ]}
        />
      </div>

      <div className="mt-8 rounded-2xl border border-line bg-paper-2 p-6 text-sm text-ink-soft leading-relaxed">
        <strong className="text-ink">A note on accuracy:</strong> these figures
        are estimates for a salaried person below 60 in FY 2026-27. They include the slab tax, the Section 87A rebate, surcharge
        with marginal relief above ₹50 lakh of taxable income, and the 4% health
        and education cess. They exclude income from other sources, capital
        gains, any employer perquisites and any relief under a double-taxation
        treaty, each of which can change the result. Rules last checked{" "}
        {reviewedLabel}. This is general educational information, not tax advice.
        Confirm your own position with a professional before filing.
      </div>
    </div>
  );
}
