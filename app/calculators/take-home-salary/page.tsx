import { calcMeta } from "@/lib/seo";
import Link from "next/link";
import TakeHomeSalaryCalculator from "@/components/calc/TakeHomeSalaryCalculator";
import CalcPage from "@/components/calc/CalcPage";
import { INHAND_LPA, computeInHand, lpaSlug, lpaLabel } from "@/lib/pseo-inhand";
import { formatCurrency } from "@/lib/format";

export const metadata = calcMeta(
  "take-home-salary",
  "In-Hand Salary Calculator 2026-27: CTC to Monthly Pay",
  "Free in-hand salary calculator for India. Enter your CTC to see monthly take-home pay after PF, gratuity, professional tax and income tax for FY 2026-27."
);

const inr = formatCurrency;
const ten = computeInHand(10);
const tenCapped = computeInHand(10, 50, true);
const eighteen = computeInHand(18);
const TABLE_LPA = [3, 4, 5, 6, 8, 10, 12, 15, 18, 20, 25, 30, 40, 50];

export default function Page() {
  return (
    <CalcPage
      slug="take-home-salary"
      title="In-Hand Salary Calculator"
      subtitle="Enter your CTC to see what reaches your bank account each month in FY 2026-27."
      quickAnswer={{
        title: "How to work out in-hand salary",
        text: `Take employer PF and gratuity out of your CTC to get gross salary. Then subtract your own PF, professional tax and income tax, and divide by 12. A 10 LPA CTC gives about ${inr(ten.monthly)} a month, with no income tax, because salary up to ₹12.75 lakh is tax-free under the new regime.`,
        formula: "Monthly in-hand = (Gross salary − Your PF − Professional tax − Income tax) ÷ 12",
      }}
      calculator={<TakeHomeSalaryCalculator />}
      intro="CTC is what the company spends on you, so it is always more than your salary. This calculator takes out each part that does not reach your bank. Use it before you accept an offer, to compare two offers, or to check a payslip."
      how={{
        heading: "How in-hand salary is calculated from CTC",
        body: (
          <>
            <p>
              The calculator starts with basic salary at 50% of CTC, which you can change. Employer PF
              (12% of basic) and gratuity (4.81% of basic) are part of CTC but are not paid to you each
              month. CTC minus these two is your gross salary.
            </p>
            <p>
              Three deductions come out of gross salary. Your own PF is 12% of basic. Professional tax is
              taken as ₹2,400 a year. Income tax follows the new regime for FY 2026-27 unless you tick the old
              regime box. The new regime has a ₹75,000
              standard deduction, a Section 87A rebate and 4% cess.
            </p>
            <p>
              PF makes the biggest difference between two offers with the same CTC. The EPF wage ceiling
              rose from ₹15,000 to ₹25,000 a month on 17 September 2026 (
              <Link href="/calculators/epf-wage-ceiling" className="text-forest underline underline-offset-2">
                see what that changes for you
              </Link>
              ). An employer who stops PF at the
              ceiling deducts ₹3,000 a month. On 10 LPA that gives about {inr(tenCapped.monthly)} in hand
              each month, against {inr(ten.monthly)} when PF is paid on the full basic.
            </p>
          </>
        ),
      }}
      faqs={[
        {
          q: "What is the difference between CTC, gross and in-hand salary?",
          a: `CTC is the full cost to the company, including employer PF and gratuity. Gross salary is CTC without those two. In-hand salary is gross minus your PF, professional tax and income tax. On an 18 LPA CTC, gross is about ${inr(eighteen.gross / 12)} a month and in-hand is about ${inr(eighteen.monthly)}.`,
        },
        {
          q: "How much PF is deducted from my salary?",
          a: "Your share is 12% of basic pay plus dearness allowance. Your employer may stop at the wage ceiling of ₹25,000 a month, which makes the deduction ₹3,000. The PF line on your payslip shows which method is used. The money goes to your EPF account and earns interest.",
        },
        {
          q: "Is bonus included in in-hand salary?",
          a: "Not in the monthly figure, unless it is paid every month. Joining bonus, performance pay and stock are often counted in CTC. Take them out before you use the calculator, so the result matches a normal month.",
        },
        {
          q: "Should I choose the old or new tax regime?",
          a: "The new regime usually gives more in hand if you have few deductions. The old regime can win if you claim large amounts for HRA, Section 80C, 80D and home loan interest. Tick the old regime box in the calculator, enter your deductions and compare the two results.",
        },
        {
          q: "Which states do not charge professional tax?",
          a: "Delhi, Haryana, Uttar Pradesh and Rajasthan are among the states that do not charge professional tax. Where it applies, it cannot be more than ₹2,500 a year. If your state does not charge it, tick the box in the calculator. Your in-hand pay will be ₹200 a month higher.",
        },
        {
          q: "Can I increase my in-hand salary without a raise?",
          a: "Ask HR whether PF can be paid on the wage ceiling, which gives more cash now but less for retirement. Ask about employer NPS under Section 80CCD(2), which lowers taxable income in the new regime. If you are in the old regime, submit your rent and investment proofs on time.",
        },
      ]}
      sources={[
        { label: "Income Tax Department", href: "https://www.incometax.gov.in" },
        { label: "EPFO", href: "https://www.epfindia.gov.in" },
        { label: "Ministry of Labour: FAQs on the labour codes", href: "https://labour.gov.in/en/faqs-labour-codes" },
      ]}
      extra={
        <div className="max-w-3xl">
          <h2 className="font-display text-2xl text-ink">In-hand salary chart by CTC, FY 2026-27</h2>
          <p className="mt-3 text-ink-soft leading-relaxed">
            Basic is 50% of CTC, PF is on full basic and tax is under the new regime.
          </p>
          <div className="mt-5 overflow-x-auto rounded-2xl border border-line bg-card">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-line text-left">
                  <th className="px-4 sm:px-5 py-3 font-semibold text-ink">CTC</th>
                  <th className="px-4 sm:px-5 py-3 text-right font-semibold text-ink">In hand a month</th>
                  <th className="px-4 sm:px-5 py-3 text-right font-semibold text-ink">Tax a year</th>
                </tr>
              </thead>
              <tbody>
                {TABLE_LPA.map((v) => {
                  const r = computeInHand(v);
                  return (
                    <tr key={v} className="border-b border-line last:border-0">
                      <td className="px-4 sm:px-5 py-3">
                        <Link href={`/in-hand-salary/${lpaSlug(v)}`} className="text-forest underline underline-offset-2">
                          {lpaLabel(v)}
                        </Link>
                      </td>
                      <td className="px-4 sm:px-5 py-3 text-right font-semibold text-ink">{inr(r.monthly)}</td>
                      <td className="px-4 sm:px-5 py-3 text-right text-ink-soft">{inr(r.tax)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <h3 className="mt-10 text-xl text-ink">Find your exact CTC</h3>
          <div className="mt-5 flex flex-wrap gap-2.5">
            {INHAND_LPA.map((v) => (
              <Link
                key={v}
                href={`/in-hand-salary/${lpaSlug(v)}`}
                className="inline-flex items-center rounded-full border border-line bg-card px-4 py-2 text-sm text-ink-soft hover:border-forest hover:text-forest transition-colors"
              >
                {lpaLabel(v)}
              </Link>
            ))}
          </div>

          <h2 className="mt-12 text-2xl text-ink">
            Related salary &amp; tax tools
          </h2>
          <p className="mt-3 text-ink-soft leading-relaxed">
            Check each part that shapes your in-hand pay:
          </p>
          <ul className="mt-4 space-y-2 text-ink-soft leading-relaxed">
            <li>
              <Link href="/calculators/income-tax" className="text-forest hover:underline">
                Income Tax Calculator
              </Link>
              : compare the new and old regimes for FY 2026-27.
            </li>
            <li>
              <Link href="/calculators/hra" className="text-forest hover:underline">
                HRA Calculator
              </Link>
              : see how much of your House Rent Allowance is tax-free.
            </li>
            <li>
              <Link href="/calculators/gratuity" className="text-forest hover:underline">
                Gratuity Calculator
              </Link>
              : estimate the lump sum that sits inside your CTC.
            </li>
            <li>
              <Link href="/blog/ctc-vs-in-hand-salary" className="text-forest hover:underline">
                CTC vs In-Hand Salary in India
              </Link>
              : a full walkthrough of every deduction with a worked example.
            </li>
          </ul>
        </div>
      }
    />
  );
}
