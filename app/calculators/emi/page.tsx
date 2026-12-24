import { calcMeta } from "@/lib/seo";
import EmiCalculator from "@/components/calc/EmiCalculator";
import CalcPage from "@/components/calc/CalcPage";
import Link from "next/link";
import { Formula, Eq, Frac, Pow } from "@/components/calc/Formula";

export const metadata = calcMeta(
  "emi",
  "EMI Calculator: Monthly EMI, Schedule and Prepayment",
  "Find the EMI on a home, car or personal loan, with a yearly schedule and prepayment savings. ₹30 lakh at 8.5% for 20 years is ₹26,035 a month."
);

export default function Page() {
  return (
    <CalcPage
      slug="emi"
      title="EMI Calculator"
      subtitle="See your monthly loan payment, the total interest, a year-by-year schedule and what a prepayment saves."
      quickAnswer={{
        title: "How much EMI will I pay on my loan?",
        text: "A ₹30 lakh loan at 8.5% a year for 20 years has an EMI of ₹26,035 a month. You repay ₹62.48 lakh in total, of which ₹32.48 lakh is interest. At 9% the EMI is ₹26,992. EMI stands for equated monthly instalment and covers both interest and loan repayment.",
        formula: "EMI = P × r × (1 + r)ⁿ ÷ [(1 + r)ⁿ − 1]",
      }}
      calculator={<EmiCalculator />}
      intro="Enter the loan amount, yearly interest rate and years. Open the schedule under the result to see how much of each year's payments goes to interest. Add a one-time prepayment to see the interest and months it saves."
      how={{
        heading: "How EMI is calculated",
        body: (
          <>
            <p>The calculator uses the standard reducing-balance EMI formula:</p>
            <Formula>
              <Eq name="EMI"><Frac top={<>P × r × (1 + r)<Pow>n</Pow></>} bottom={<>(1 + r)<Pow>n</Pow> − 1</>} /></Eq>
            </Formula>
            <p>
              Where <strong>P</strong> is the loan amount, <strong>r</strong> is
              the monthly interest rate (annual rate ÷ 12 ÷ 100), and{" "}
              <strong>n</strong> is the number of monthly instalments. Interest is
              charged on the balance you still owe, so early EMIs are mostly
              interest and later ones mostly repay the loan.
            </p>
            <h3 className="text-lg font-bold text-ink mt-6 mb-2">EMI on a 20-year loan by amount and rate</h3>
            <div className="overflow-x-auto my-4">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="border-y border-line bg-paper-2 text-left text-ink">
                    <th className="px-3 py-2.5 font-semibold">Loan amount</th>
                    <th className="px-3 py-2.5 font-semibold">8%</th>
                    <th className="px-3 py-2.5 font-semibold">8.5%</th>
                    <th className="px-3 py-2.5 font-semibold">9%</th>
                    <th className="px-3 py-2.5 font-semibold">9.5%</th>
                  </tr>
                </thead>
                <tbody className="text-ink-soft">
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">₹20 lakh</td><td className="px-3 py-2.5">₹16,729</td><td className="px-3 py-2.5">₹17,356</td><td className="px-3 py-2.5">₹17,995</td><td className="px-3 py-2.5">₹18,643</td></tr>
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">₹30 lakh</td><td className="px-3 py-2.5">₹25,093</td><td className="px-3 py-2.5">₹26,035</td><td className="px-3 py-2.5">₹26,992</td><td className="px-3 py-2.5">₹27,964</td></tr>
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">₹50 lakh</td><td className="px-3 py-2.5">₹41,822</td><td className="px-3 py-2.5">₹43,391</td><td className="px-3 py-2.5">₹44,986</td><td className="px-3 py-2.5">₹46,607</td></tr>
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">₹75 lakh</td><td className="px-3 py-2.5">₹62,733</td><td className="px-3 py-2.5">₹65,087</td><td className="px-3 py-2.5">₹67,479</td><td className="px-3 py-2.5">₹69,910</td></tr>
                </tbody>
              </table>
            </div>
            <h3 className="text-lg font-bold text-ink mt-6 mb-2">How the loan period changes the cost</h3>
            <div className="overflow-x-auto my-4">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="border-y border-line bg-paper-2 text-left text-ink">
                    <th className="px-3 py-2.5 font-semibold">₹30 lakh at 8.5%</th>
                    <th className="px-3 py-2.5 font-semibold">EMI</th>
                    <th className="px-3 py-2.5 font-semibold">Total interest</th>
                  </tr>
                </thead>
                <tbody className="text-ink-soft">
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">10 years</td><td className="px-3 py-2.5">₹37,196</td><td className="px-3 py-2.5">₹14.63 lakh</td></tr>
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">15 years</td><td className="px-3 py-2.5">₹29,542</td><td className="px-3 py-2.5">₹23.18 lakh</td></tr>
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">20 years</td><td className="px-3 py-2.5">₹26,035</td><td className="px-3 py-2.5">₹32.48 lakh</td></tr>
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">25 years</td><td className="px-3 py-2.5">₹24,157</td><td className="px-3 py-2.5">₹42.47 lakh</td></tr>
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">30 years</td><td className="px-3 py-2.5">₹23,067</td><td className="px-3 py-2.5">₹53.04 lakh</td></tr>
                </tbody>
              </table>
            </div>
            <h3 className="text-lg font-bold text-ink mt-6 mb-2">What a prepayment saves</h3>
            <p>
              On a ₹30 lakh loan at 8.5% for 20 years, paying ₹2 lakh extra at the end of year 3 saves about ₹5.62 lakh in interest and ends the loan 29 months early, if the EMI stays the same. The same payment made later saves less.
            </p>
            <p>
              For a loan with its own rules, use the <Link href="/calculators/car-loan-emi" className="font-semibold text-forest hover:underline">car loan</Link>, <Link href="/calculators/personal-loan-emi" className="font-semibold text-forest hover:underline">personal loan</Link> or <Link href="/calculators/education-loan-emi" className="font-semibold text-forest hover:underline">education loan EMI calculator</Link>. To find how much you can borrow, use the <Link href="/calculators/home-loan-eligibility" className="font-semibold text-forest hover:underline">home loan eligibility calculator</Link>. Deciding between prepaying and a SIP? See <Link href="/comparisons/loan-prepayment-vs-investing" className="font-semibold text-forest hover:underline">loan prepayment vs investing</Link>.
            </p>
          </>
        ),
      }}
      faqs={[
        {
          q: "Does a longer loan period cost less?",
          a: "No. It lowers the EMI but raises the total cost. On ₹30 lakh at 8.5%, going from 20 to 25 years cuts the EMI from ₹26,035 to ₹24,157 but adds about ₹9.99 lakh in interest.",
        },
        {
          q: "Does this calculator work for floating-rate loans?",
          a: "The calculator keeps one rate for the whole loan. Most home loans have a floating rate, so your EMI or loan period can change. Run the numbers again when your lender changes the rate.",
        },
        {
          q: "Can I use this for a US or UK mortgage?",
          a: "Yes, the formula is the same. The mortgage calculator is a better fit, because it starts from the home price and deposit.",
        },
        {
          q: "Does prepaying a loan reduce the EMI or the tenure?",
          a: "You can usually choose. Keeping the EMI and ending the loan earlier saves more interest. Lowering the EMI helps your monthly budget. For floating-rate loans to individuals that are not for business, lenders cannot charge a prepayment fee if the loan was sanctioned or renewed on or after 1 January 2026, under RBI directions. Fixed-rate loans can still carry a fee.",
        },
        {
          q: "What happens to my EMI if the repo rate changes?",
          a: "Many floating-rate home loans are linked to the RBI repo rate, which rose to 6.00% on 4 December 2026. When it goes up, the lender may raise your EMI, extend the loan or both. Ask for the new schedule after each change, and check that the loan has not been stretched by years.",
        },
        {
          q: "Can I claim tax deductions on my home loan EMI?",
          a: "In the old tax regime, interest on a home you live in is deductible up to ₹2 lakh a year, and principal repayment counts within the ₹1.5 lakh limit shared with PPF, ELSS and similar savings. In the new regime, neither is allowed for a home you live in. Your lender's yearly certificate shows the split.",
        },
      ]}
    />
  );
}
