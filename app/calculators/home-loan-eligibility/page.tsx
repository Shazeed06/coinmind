import { calcMeta } from "@/lib/seo";
import Link from "next/link";
import HomeLoanEligibilityCalculator from "@/components/calc/HomeLoanEligibilityCalculator";
import CalcPage from "@/components/calc/CalcPage";
import { Formula, Eq, Frac, Pow } from "@/components/calc/Formula";

export const metadata = calcMeta(
  "home-loan-eligibility",
  "Home Loan Eligibility Calculator by Salary and EMI",
  "See how much home loan your salary can support. ₹50,000 a month with no EMIs supports about ₹28.8 lakh at 8.5% for 20 years. Try your own income."
);

export default function Page() {
  return (
    <CalcPage
      slug="home-loan-eligibility"
      title="Home Loan Eligibility Calculator"
      subtitle="Find the home loan your income can support, after the EMIs you already pay."
      calculator={<HomeLoanEligibilityCalculator />}
      quickAnswer={{
        title: "How much home loan can I get on my salary?",
        text: "On a take-home pay of ₹50,000 with no other EMIs, about ₹28.8 lakh at 8.5% for 20 years, if the lender allows half your income for EMIs. On ₹1 lakh it is about ₹57.6 lakh. At a 40% limit, the figures fall to ₹23 lakh and ₹46.1 lakh.",
        formula: "Loan = (income × FOIR − existing EMIs) × [1 − (1 + r)⁻ⁿ] ÷ r",
      }}
      intro="Lenders limit the share of your income that can go to EMIs. This limit is called FOIR, or fixed obligations to income ratio. Enter your take-home pay, current EMIs, rate and years to see the largest loan that fits."
      how={{
        heading: "How eligibility is worked out",
        body: (
          <>
            <p>
              First the calculator finds the largest EMI you can afford: it takes
              the share of your income lenders permit for repayments (your FOIR)
              and subtracts the EMIs you already pay.
            </p>
            <Formula>
              <Eq name="Max EMI">income × FOIR − existing EMIs</Eq>
            </Formula>
            <p>
              It then reverses the standard EMI formula to find the loan principal
              that EMI can service over your chosen tenure:
            </p>
            <Formula>
              <Eq name="Loan">EMI × <Frac top={<>1 − (1 + r)<Pow>−n</Pow></>} bottom="r" /></Eq>
            </Formula>
            <p>
              Where <strong>r</strong> is the monthly interest rate (annual rate ÷
              12 ÷ 100) and <strong>n</strong> is the number of monthly
              instalments. A longer tenure or lower interest rate lets the same
              EMI support a bigger loan. Once you know your EMI, the{" "}
              <Link href="/calculators/emi" className="text-forest font-medium hover:underline">
                EMI calculator
              </Link>{" "}
              shows the yearly schedule for any amount you settle on.
            </p>
            <h3 className="text-lg font-bold text-ink mt-6 mb-2">Home loan by monthly take-home pay</h3>
            <div className="overflow-x-auto my-4">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="border-y border-line bg-paper-2 text-left text-ink">
                    <th className="px-3 py-2.5 font-semibold">Take-home pay</th>
                    <th className="px-3 py-2.5 font-semibold">At 40% of income</th>
                    <th className="px-3 py-2.5 font-semibold">At 50% of income</th>
                  </tr>
                </thead>
                <tbody className="text-ink-soft">
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">₹30,000</td><td className="px-3 py-2.5">₹13.83 lakh</td><td className="px-3 py-2.5">₹17.28 lakh</td></tr>
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">₹50,000</td><td className="px-3 py-2.5">₹23.05 lakh</td><td className="px-3 py-2.5">₹28.81 lakh</td></tr>
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">₹75,000</td><td className="px-3 py-2.5">₹34.57 lakh</td><td className="px-3 py-2.5">₹43.21 lakh</td></tr>
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">₹1,00,000</td><td className="px-3 py-2.5">₹46.09 lakh</td><td className="px-3 py-2.5">₹57.62 lakh</td></tr>
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">₹1,50,000</td><td className="px-3 py-2.5">₹69.14 lakh</td><td className="px-3 py-2.5">₹86.42 lakh</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              At 8.5% for 20 years with no existing EMIs. The property price also sets a limit, because a lender funds only part of it. Plan the rest with the <Link href="/calculators/goal-house-down-payment" className="font-semibold text-forest hover:underline">home down payment calculator</Link>, or check whether buying makes sense in the <Link href="/calculators/rent-vs-buy" className="font-semibold text-forest hover:underline">rent vs buy calculator</Link>.
            </p>
          </>
        ),
      }}
      faqs={[
        {
          q: "How is home loan eligibility decided?",
          a: "The lender takes a share of your income, subtracts the EMIs you already pay and works out the loan that the rest can repay. It then checks your credit report, age, job and the value and papers of the property. The lowest of these limits decides the loan.",
        },
        {
          q: "What is FOIR and what percentage of salary can go toward EMIs?",
          a: "FOIR is the share of your monthly income used for all fixed payments such as EMIs. Lenders often keep it between 40% and 50%, and some go higher for larger incomes. If you take home ₹1,00,000 and the limit is 50%, all your EMIs together can be up to ₹50,000.",
        },
        {
          q: "Does my existing EMI reduce how much I can borrow?",
          a: "Yes. At 8.5% for 20 years, every ₹10,000 of existing EMI cuts the home loan by about ₹11.52 lakh. Closing a car or personal loan before you apply can raise your limit.",
        },
        {
          q: "How can I increase my home loan eligibility?",
          a: "Clear smaller loans, add an earning co-applicant, or choose a longer period. On ₹50,000 take-home pay at a 50% limit and 8.5%, 25 years instead of 20 raises the loan from ₹28.8 lakh to about ₹31.05 lakh, but you pay more interest in total.",
        },
        {
          q: "Is this eligibility figure guaranteed by lenders?",
          a: "No. It is an estimate from your income and the rate you enter. The lender makes the final decision after checking your credit report and the property.",
        },
        {
          q: "How much down payment do I need, and what is LTV?",
          a: "LTV, or loan to value, is the share of the property value a lender can fund. RBI allows up to 90% for home loans up to ₹30 lakh, 80% above ₹30 lakh and up to ₹75 lakh, and 75% above ₹75 lakh. You pay the rest, plus stamp duty and registration.",
        },
        {
          q: "Do my credit score and age affect eligibility?",
          a: "Yes. A score of about 750 or more usually gets a better rate. Age limits the loan period, because lenders want the loan repaid by about retirement. On an EMI of ₹25,000 at 8.5%, a 15-year loan is about ₹25.39 lakh, against ₹28.8 lakh for 20 years.",
        },
      ]}
    />
  );
}
