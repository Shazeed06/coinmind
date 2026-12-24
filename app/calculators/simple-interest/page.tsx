import { calcMeta } from "@/lib/seo";
import SimpleInterestCalculator from "@/components/calc/SimpleInterestCalculator";
import CalcPage from "@/components/calc/CalcPage";
import Link from "next/link";
import { Formula, Eq, Frac } from "@/components/calc/Formula";

export const metadata = calcMeta(
  "simple-interest",
  "Simple Interest Calculator: Formula, Months and Days",
  "Find simple interest on any amount for years, months or days. ₹1,00,000 at 10% for 3 years earns ₹30,000. See the formula and compound interest too."
);

export default function Page() {
  return (
    <CalcPage
      slug="simple-interest"
      title="Simple Interest Calculator"
      subtitle="Find the interest and total amount, and compare it with compound interest."
      calculator={<SimpleInterestCalculator />}
      quickAnswer={{
        title: "How do you calculate simple interest?",
        text: "Multiply the amount by the yearly rate and the years, then divide by 100. ₹1,00,000 at 10% for 3 years earns ₹30,000, so the total is ₹1,30,000. Compounded yearly, the same money would become ₹1,33,100. For months, divide them by 12 to get years.",
        formula: "Simple interest = P × R × T ÷ 100",
      }}
      intro="Simple interest is charged only on the original amount. It is used for some gold loans, short loans between people, late-payment charges and many exam questions. Enter time in years, so 6 months is 0.5."
      how={{
        heading: "How simple interest is calculated",
        body: (
          <>
            <p>The formula is:</p>
            <Formula>
              <Eq name="SI"><Frac top="P × R × T" bottom="100" /></Eq>
            </Formula>
            <p>
              Where <strong>P</strong> is the principal, <strong>R</strong> is
              the annual interest rate, and <strong>T</strong> is the time in
              years. The total amount is simply <strong>P + SI</strong>. Because
              the interest never earns interest of its own, it grows in a
              straight line rather than a curve.
            </p>
            <h3 className="text-lg font-bold text-ink mt-6 mb-2">Simple interest for months and days</h3>
            <div className="overflow-x-auto my-4">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="border-y border-line bg-paper-2 text-left text-ink">
                    <th className="px-3 py-2.5 font-semibold">Time</th>
                    <th className="px-3 py-2.5 font-semibold">Value of T</th>
                    <th className="px-3 py-2.5 font-semibold">Interest on ₹1,00,000 at 10%</th>
                  </tr>
                </thead>
                <tbody className="text-ink-soft">
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">30 days</td><td className="px-3 py-2.5">30 ÷ 365</td><td className="px-3 py-2.5">₹822</td></tr>
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">90 days</td><td className="px-3 py-2.5">90 ÷ 365</td><td className="px-3 py-2.5">₹2,466</td></tr>
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">6 months</td><td className="px-3 py-2.5">6 ÷ 12</td><td className="px-3 py-2.5">₹5,000</td></tr>
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">9 months</td><td className="px-3 py-2.5">9 ÷ 12</td><td className="px-3 py-2.5">₹7,500</td></tr>
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">2 years</td><td className="px-3 py-2.5">2</td><td className="px-3 py-2.5">₹20,000</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              To see interest added to the balance every month or quarter, use the <Link href="/calculators/compound-interest" className="font-semibold text-forest hover:underline">compound interest calculator</Link>. For a loan with monthly payments, use the <Link href="/calculators/emi" className="font-semibold text-forest hover:underline">EMI calculator</Link>. To count the days between two dates, use the <Link href="/calculators/date-difference-calculator" className="font-semibold text-forest hover:underline">date difference calculator</Link>.
            </p>
          </>
        ),
      }}
      faqs={[
        {
          q: "How is simple interest different from compound interest?",
          a: "Simple interest stays the same every year. Compound interest grows, because it is also charged on interest already added. On ₹1,00,000 at 10% for 10 years, simple interest is ₹1,00,000 and compound interest is ₹1,59,374.",
        },
        {
          q: "Where is simple interest used in India?",
          a: "Some gold loans and short loans, interest on delayed tax payments, and deposits that pay out interest every month or quarter instead of adding it. Home, car and personal loans use the reducing-balance method, which is different.",
        },
        {
          q: "Does paying more often change simple interest?",
          a: "For a deposit or a loan repaid in one go, no. The result depends only on the amount, rate and time. If you repay part of the loan early, interest is charged on the smaller balance from that day.",
        },
        {
          q: "Is simple or compound interest better?",
          a: "If you borrow, simple interest costs less at the same rate. If you save, compound interest earns more. The gap is small over 1 or 2 years and grows with time.",
        },
        {
          q: "How do I find the rate or the time from simple interest?",
          a: "Rate = (interest × 100) ÷ (amount × years). Time = (interest × 100) ÷ (amount × rate). If ₹50,000 earned ₹12,000 in 4 years, the rate is 6% a year.",
        },
        {
          q: "Do Indian banks use simple or compound interest?",
          a: "Mostly compound. Fixed and recurring deposits usually compound every quarter. A deposit that pays you interest every month or quarter does not compound, because the interest leaves the account. Ask which method applies before you compare two quotes.",
        },
      ]}
    />
  );
}
