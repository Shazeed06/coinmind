import { calcMeta } from "@/lib/seo";
import CompoundInterestCalculator from "@/components/calc/CompoundInterestCalculator";
import CalcPage from "@/components/calc/CalcPage";
import Link from "next/link";
import { Formula, Eq, Pow } from "@/components/calc/Formula";

export const metadata = calcMeta(
  "compound-interest",
  "Compound Interest Calculator: Monthly, Quarterly, Yearly",
  "Find compound interest on any amount. ₹1 lakh at 8% for 10 years becomes ₹2,15,892 compounded yearly or ₹2,21,964 compounded monthly."
);

export default function Page() {
  return (
    <CalcPage
      slug="compound-interest"
      title="Compound Interest Calculator"
      subtitle="See the final amount and interest with yearly, half-yearly, quarterly, monthly or daily compounding."
      calculator={<CompoundInterestCalculator />}
      quickAnswer={{
        title: "How do you calculate compound interest?",
        text: "Multiply the amount by (1 + r ÷ n) raised to n × t, then subtract the amount you started with. ₹1,00,000 at 8% for 10 years, compounded yearly, becomes ₹2,15,892. The interest is ₹1,15,892. Compounded quarterly, as many bank deposits are, it becomes ₹2,20,804.",
        formula: "A = P × (1 + r/n)^(n × t)",
      }}
      intro="Compound interest is interest on both your money and the interest already added. Enter the amount, yearly rate, years and how often interest is added. The result is before tax."
      how={{
        heading: "How compound interest works",
        body: (
          <>
            <p>The formula is:</p>
            <Formula>
              <Eq name="A">P × (1 + r/n)<Pow>n × t</Pow></Eq>
            </Formula>
            <p>
              Where <strong>P</strong> is the principal, <strong>r</strong> the annual rate, <strong>n</strong> the number of times interest compounds per year, and <strong>t</strong> the number of years.
            </p>
            <h3 className="text-lg font-bold text-ink mt-6 mb-2">How much compounding frequency matters</h3>
            <p>
              ₹1,00,000 at 8% a year for 10 years:
            </p>
            <div className="overflow-x-auto my-4">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="border-y border-line bg-paper-2 text-left text-ink">
                    <th className="px-3 py-2.5 font-semibold">Interest added</th>
                    <th className="px-3 py-2.5 font-semibold">Final amount</th>
                    <th className="px-3 py-2.5 font-semibold">Interest earned</th>
                  </tr>
                </thead>
                <tbody className="text-ink-soft">
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">Yearly</td><td className="px-3 py-2.5">₹2,15,892</td><td className="px-3 py-2.5">₹1,15,892</td></tr>
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">Half-yearly</td><td className="px-3 py-2.5">₹2,19,112</td><td className="px-3 py-2.5">₹1,19,112</td></tr>
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">Quarterly</td><td className="px-3 py-2.5">₹2,20,804</td><td className="px-3 py-2.5">₹1,20,804</td></tr>
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">Monthly</td><td className="px-3 py-2.5">₹2,21,964</td><td className="px-3 py-2.5">₹1,21,964</td></tr>
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">Daily</td><td className="px-3 py-2.5">₹2,22,535</td><td className="px-3 py-2.5">₹1,22,535</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              Time matters more than frequency. The same ₹1,00,000 compounded yearly at 8% becomes ₹4,66,096 in 20 years and ₹10,06,266 in 30 years.
            </p>
            <p>
              For a bank deposit, use the <Link href="/calculators/fd" className="font-semibold text-forest hover:underline">FD calculator</Link>. For a one-time market investment, use the <Link href="/calculators/lumpsum" className="font-semibold text-forest hover:underline">lumpsum calculator</Link>. To compare with interest on the original amount only, use the <Link href="/calculators/simple-interest" className="font-semibold text-forest hover:underline">simple interest calculator</Link>.
            </p>
          </>
        ),
      }}
      faqs={[
        {
          q: "What's the difference from simple interest?",
          a: "Simple interest is paid only on the original amount. Compound interest is also paid on interest already added. On ₹1,00,000 at 8% for 10 years, simple interest is ₹80,000 and yearly compound interest is ₹1,15,892.",
        },
        {
          q: "Does this work for loans too?",
          a: "It works for a balance you leave unpaid, such as a credit card bill where interest is added every month. For a loan with fixed monthly payments, use the EMI calculator, because each payment lowers the balance.",
        },
        {
          q: "What is the Rule of 72?",
          a: "It is a quick way to find how long money takes to double: divide 72 by the yearly rate. At 8%, that is 72 ÷ 8 = 9 years. At 12%, it is 6 years. It works best for rates between about 5% and 15%.",
        },
        {
          q: "Which Indian savings products actually compound?",
          a: "Bank fixed deposits usually compound every quarter if you do not take the interest out. PPF and EPF add interest once a year. NSC also compounds yearly and pays at maturity. Mutual funds have no interest rate. Their growth shows in the unit price.",
        },
        {
          q: "Is compound interest taxable in India?",
          a: "FD and RD interest is added to your income and taxed at your slab rate every year, even if it is paid only at maturity. PPF interest is tax-free. Tax lowers the amount that stays invested, so real growth on a deposit is less than the result shown here.",
        },
      ]}
    />
  );
}
