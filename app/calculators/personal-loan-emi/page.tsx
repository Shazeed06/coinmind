import { calcMeta } from "@/lib/seo";
import Link from "next/link";
import EmiCalculator from "@/components/calc/EmiCalculator";
import CalcPage from "@/components/calc/CalcPage";
import { Formula, Eq, Frac, Pow } from "@/components/calc/Formula";

export const metadata = calcMeta(
  "personal-loan-emi",
  "Personal Loan EMI Calculator: EMI and Total Interest",
  "Find your personal loan EMI and total cost. ₹5 lakh at 14% for 3 years is ₹17,089 a month with about ₹1.15 lakh interest. Try your own rate."
);

export default function Page() {
  return (
    <CalcPage
      slug="personal-loan-emi"
      title="Personal Loan EMI Calculator"
      subtitle="See the monthly EMI on a personal loan and what the loan really costs."
      calculator={<EmiCalculator initialPrincipal={500000} initialRate={14} initialYears={3} />}
      quickAnswer={{
        title: "What is the EMI on a ₹5 lakh personal loan?",
        text: "At 14% a year for 3 years, the EMI on ₹5 lakh is ₹17,089 a month and the interest comes to about ₹1.15 lakh. Over 5 years the EMI falls to ₹11,634, but the interest rises to about ₹1.98 lakh. Fees and GST on fees are extra.",
      }}
      intro="A personal loan has no security, so the rate is usually higher than on a car or home loan and depends heavily on your credit score. Enter the rate you were quoted. If the lender quotes a flat rate, ask for the reducing-balance rate first."
      how={{
        heading: "How your personal loan EMI is calculated",
        body: (
          <>
            <p>
              The calculator uses the standard reducing-balance EMI formula that
              lenders apply to unsecured personal loans:
            </p>
            <Formula>
              <Eq name="M"><Frac top={<>P × r × (1 + r)<Pow>n</Pow></>} bottom={<>(1 + r)<Pow>n</Pow> − 1</>} /></Eq>
            </Formula>
            <p>
              Where <strong>M</strong> is the monthly EMI, <strong>P</strong> is
              the loan amount, <strong>r</strong> is the monthly interest rate
              (annual rate ÷ 12 ÷ 100) and <strong>n</strong> is the number of
              monthly instalments. Interest is charged on the balance you still
              owe, which falls every month.
            </p>
            <h3 className="text-lg font-bold text-ink mt-6 mb-2">Personal loan EMI on ₹5 lakh by rate and period</h3>
            <div className="overflow-x-auto my-4">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="border-y border-line bg-paper-2 text-left text-ink">
                    <th className="px-3 py-2.5 font-semibold">Rate</th>
                    <th className="px-3 py-2.5 font-semibold">2 years</th>
                    <th className="px-3 py-2.5 font-semibold">3 years</th>
                    <th className="px-3 py-2.5 font-semibold">5 years</th>
                  </tr>
                </thead>
                <tbody className="text-ink-soft">
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">11%</td><td className="px-3 py-2.5">₹23,304</td><td className="px-3 py-2.5">₹16,369</td><td className="px-3 py-2.5">₹10,871</td></tr>
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">14%</td><td className="px-3 py-2.5">₹24,006</td><td className="px-3 py-2.5">₹17,089</td><td className="px-3 py-2.5">₹11,634</td></tr>
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">18%</td><td className="px-3 py-2.5">₹24,962</td><td className="px-3 py-2.5">₹18,076</td><td className="px-3 py-2.5">₹12,697</td></tr>
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">22%</td><td className="px-3 py-2.5">₹25,939</td><td className="px-3 py-2.5">₹19,095</td><td className="px-3 py-2.5">₹13,809</td></tr>
                </tbody>
              </table>
            </div>
            <h3 className="text-lg font-bold text-ink mt-6 mb-2">Why a flat rate looks cheaper</h3>
            <p>
              A flat rate charges interest on the full loan for the whole period, even though you are paying it back. ₹5 lakh at a flat 10% for 3 years means ₹1.5 lakh of interest and an EMI of ₹18,056. That is the same as about 17.9% on a reducing balance. Compare loans by APR, which also includes fees.
            </p>
            <p>
              If the loan is for a car, a <Link href="/calculators/car-loan-emi" className="font-semibold text-forest hover:underline">car loan</Link> usually costs less. An <Link href="/calculators/goal-emergency-fund" className="font-semibold text-forest hover:underline">emergency fund</Link> can help you avoid a personal loan next time.
            </p>
          </>
        ),
      }}
      faqs={[
        {
          q: "Why are personal loan interest rates higher than other loans?",
          a: "The lender has no house or car to sell if you stop paying, so it charges more for the risk. Your credit score, income and employer affect the rate you are offered.",
        },
        {
          q: "How long should a personal loan run?",
          a: "Commonly 1 to 5 years. On ₹5 lakh at 14%, 5 years instead of 3 cuts the EMI by about ₹5,450 but adds about ₹83,000 in interest.",
        },
        {
          q: "How can I get a lower personal loan EMI or interest rate?",
          a: "Compare the APR from a few lenders, borrow only what you need, and fix errors in your credit report before you apply. A longer period also lowers the EMI, but you pay more interest in total.",
        },
        {
          q: "Are there prepayment or foreclosure charges on a personal loan?",
          a: "There can be, if the rate is fixed, and most personal loans have a fixed rate. For floating-rate loans to individuals that are not for business, lenders cannot charge a prepayment fee if the loan was sanctioned or renewed on or after 1 January 2026, under RBI directions. Read the charge in your loan agreement and compare it with the interest saved.",
        },
        {
          q: "How much personal loan can I get on my salary?",
          a: "Lenders often keep all EMIs within 40% to 50% of take-home pay. On ₹60,000 a month with ₹10,000 of existing EMIs, that leaves ₹14,000 to ₹20,000 for a new EMI. At 14% for 3 years, that supports about ₹4.10 lakh to ₹5.85 lakh.",
        },
        {
          q: "What credit score do I need for a personal loan?",
          a: "There is no fixed cut-off. A score of about 750 or more usually gets better offers. With a lower score you may be offered a smaller loan or a higher rate. Check your own credit report before you apply. Doing so does not lower your score.",
        },
        {
          q: "What charges apply on a personal loan besides interest?",
          a: "A processing fee, often taken out of the loan before you receive it, plus GST on that fee. There can also be charges for a missed EMI or early closure. The lender must give you a key facts statement that shows the APR and all charges.",
        },
        {
          q: "Is personal loan interest tax deductible in India?",
          a: "Not when the money is spent on personal needs. If you can prove it was used to buy or repair a house or to run a business, part of the interest may be deductible, depending on the tax regime. Keep the payment records and ask a tax professional.",
        },
      ]}
      sources={[{ label: "Reserve Bank of India", href: "https://www.rbi.org.in" }]}
      extra={
        <div className="max-w-3xl">
          <h2 className="font-display text-2xl text-ink">
            Compare your other loans
          </h2>
          <p className="mt-4 text-ink-soft leading-relaxed">
            Deciding between a personal loan and a secured one? The general{" "}
            <Link href="/calculators/emi" className="text-forest font-medium hover:underline">
              EMI calculator
            </Link>{" "}
            works for home, car and personal loans side by side, while the{" "}
            <Link href="/calculators/home-loan-eligibility" className="text-forest font-medium hover:underline">
              home loan eligibility calculator
            </Link>{" "}
            shows how an existing personal loan EMI reduces the home loan you can
            qualify for.
          </p>
        </div>
      }
    />
  );
}
