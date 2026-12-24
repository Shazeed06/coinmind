import { calcMeta } from "@/lib/seo";
import Link from "next/link";
import EmiCalculator from "@/components/calc/EmiCalculator";
import CalcPage from "@/components/calc/CalcPage";
import { Formula, Eq, Frac, Pow } from "@/components/calc/Formula";

export const metadata = calcMeta(
  "car-loan-emi",
  "Car Loan EMI Calculator: Monthly EMI and Interest",
  "Find your car loan EMI and total interest. ₹8 lakh at 9.5% for 5 years is ₹16,801 a month with about ₹2.08 lakh interest. Compare 5 and 7 years."
);

export default function Page() {
  return (
    <CalcPage
      slug="car-loan-emi"
      title="Car Loan EMI Calculator"
      subtitle="See the monthly EMI on a new or used car loan and how much interest it adds to the price."
      calculator={<EmiCalculator initialPrincipal={800000} initialRate={9.5} initialYears={5} />}
      quickAnswer={{
        title: "What is the EMI on an ₹8 lakh car loan?",
        text: "At 9.5% a year for 5 years, the EMI on ₹8 lakh is ₹16,801 a month and the interest comes to about ₹2.08 lakh. Over 7 years the EMI falls to ₹13,075, but the interest rises to about ₹2.98 lakh. Rates differ by lender, so enter the one you are quoted.",
      }}
      intro="Enter the amount you will borrow, not the price of the car. That is usually the on-road price minus your down payment. The yearly schedule under the result shows how the balance falls."
      how={{
        heading: "How your car loan EMI is calculated",
        body: (
          <>
            <p>
              The calculator uses the standard reducing-balance EMI formula that
              banks and NBFCs apply to auto loans:
            </p>
            <Formula>
              <Eq name="M"><Frac top={<>P × r × (1 + r)<Pow>n</Pow></>} bottom={<>(1 + r)<Pow>n</Pow> − 1</>} /></Eq>
            </Formula>
            <p>
              Where <strong>M</strong> is the monthly EMI, <strong>P</strong> is
              the loan amount (car price minus your down payment),{" "}
              <strong>r</strong> is the monthly interest rate (annual rate ÷ 12 ÷
              100) and <strong>n</strong> is the number of monthly instalments.
              A bigger down payment lowers <strong>P</strong>, the EMI and the
              interest. A longer period lowers the EMI but raises the interest.
            </p>
            <h3 className="text-lg font-bold text-ink mt-6 mb-2">Car loan EMI at 9.5% by amount and period</h3>
            <div className="overflow-x-auto my-4">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="border-y border-line bg-paper-2 text-left text-ink">
                    <th className="px-3 py-2.5 font-semibold">Loan amount</th>
                    <th className="px-3 py-2.5 font-semibold">3 years</th>
                    <th className="px-3 py-2.5 font-semibold">5 years</th>
                    <th className="px-3 py-2.5 font-semibold">7 years</th>
                  </tr>
                </thead>
                <tbody className="text-ink-soft">
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">₹5 lakh</td><td className="px-3 py-2.5">₹16,016</td><td className="px-3 py-2.5">₹10,501</td><td className="px-3 py-2.5">₹8,172</td></tr>
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">₹8 lakh</td><td className="px-3 py-2.5">₹25,626</td><td className="px-3 py-2.5">₹16,801</td><td className="px-3 py-2.5">₹13,075</td></tr>
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">₹10 lakh</td><td className="px-3 py-2.5">₹32,033</td><td className="px-3 py-2.5">₹21,002</td><td className="px-3 py-2.5">₹16,344</td></tr>
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">₹15 lakh</td><td className="px-3 py-2.5">₹48,049</td><td className="px-3 py-2.5">₹31,503</td><td className="px-3 py-2.5">₹24,516</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              If you can wait before buying, the <Link href="/calculators/goal-car" className="font-semibold text-forest hover:underline">car savings calculator</Link> shows what to save each month instead.
            </p>
          </>
        ),
      }}
      faqs={[
        {
          q: "What interest rate will I get on a car loan?",
          a: "It depends on the lender, your credit score and whether the car is new or used. Used-car loans usually cost more. The RBI repo rate went up to 6.00% on 4 December 2026, so ask for a fresh quote and compare the annual percentage rate (APR), which includes fees.",
        },
        {
          q: "Is a 5-year or 7-year car loan better?",
          a: "Pick the shortest period whose EMI you can pay comfortably. On ₹8 lakh at 9.5%, 7 years instead of 5 lowers the EMI by about ₹3,700 but adds about ₹90,000 in interest. A long loan can also leave you owing more than the car is worth.",
        },
        {
          q: "Does a bigger down payment lower my car loan EMI?",
          a: "Yes. At 9.5% for 5 years, every extra ₹1 lakh you pay upfront cuts the EMI by about ₹2,100 and saves about ₹26,000 in interest.",
        },
        {
          q: "Can I prepay or foreclose a car loan to save interest?",
          a: "Usually yes. Many car loans have a fixed rate, and the lender may charge a fee for closing them early. For floating-rate loans to individuals that are not for business, lenders cannot charge a prepayment fee if the loan was sanctioned or renewed on or after 1 January 2026, under RBI directions. Compare any fee with the interest you would save, which the prepayment field above shows.",
        },
        {
          q: "How much car loan can I get on my salary?",
          a: "Lenders often keep all your EMIs within 40% to 50% of take-home pay. On ₹60,000 a month with no other loans, a 50% limit leaves ₹30,000. At 9.5% that supports about ₹14.3 lakh over 5 years or ₹18.4 lakh over 7 years. That is the most a lender may allow, not a comfortable target.",
        },
        {
          q: "Is the loan on the ex-showroom price or the on-road price?",
          a: "It varies. Some lenders fund part of the showroom price and leave registration, road tax and insurance to you. Others fund most of the on-road price. Ask for the loan amount in writing, then enter that figure.",
        },
        {
          q: "Is car loan interest tax deductible in India?",
          a: "Not for a salaried person's own car. If the car is used for business or a profession, the interest for that use can be claimed as an expense. The separate deduction for electric vehicle loans covers only loans sanctioned from 1 April 2019 to 31 March 2023, so a new loan does not qualify.",
        },
        {
          q: "What credit score and documents do I need for a car loan?",
          a: "A score of about 750 or more usually gets better offers. Lenders ask for PAN, address proof, recent bank statements, salary slips or income tax returns, and the dealer's quotation. Each lender sets its own list.",
        },
      ]}
      sources={[{ label: "Reserve Bank of India", href: "https://www.rbi.org.in" }]}
      extra={
        <div className="max-w-3xl">
          <h2 className="font-display text-2xl text-ink">
            Compare your other loans
          </h2>
          <p className="mt-4 text-ink-soft leading-relaxed">
            Weighing a car loan against other borrowing? The general{" "}
            <Link href="/calculators/emi" className="text-forest font-medium hover:underline">
              EMI calculator
            </Link>{" "}
            works for home, car and personal loans side by side, and the{" "}
            <Link href="/calculators/home-loan-eligibility" className="text-forest font-medium hover:underline">
              home loan eligibility calculator
            </Link>{" "}
            shows how an existing car EMI affects the home loan you can qualify
            for.
          </p>
        </div>
      }
    />
  );
}
