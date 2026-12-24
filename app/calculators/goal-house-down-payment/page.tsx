import { calcMeta } from "@/lib/seo";
import CalcPage from "@/components/calc/CalcPage";
import Link from "next/link";
import GoalCalculator from "@/components/calc/GoalCalculator";
import { Formula, Eq } from "@/components/calc/Formula";

export const metadata = calcMeta(
  "goal-house-down-payment",
  "Home Down Payment Calculator: Monthly Saving Needed",
  "Plan your home down payment. A ₹75 lakh flat needs ₹15 lakh plus about ₹4 to ₹6 lakh in stamp duty and registration. See the monthly saving."
);

export default function Page() {
  return (
    <CalcPage
      slug="goal-house-down-payment"
      title="House Down Payment Calculator"
      subtitle="Add up the down payment and buying costs, then see what to save each month."
      calculator={
        <GoalCalculator
          initialGoal={1500000}
          initialYears={5}
          initialReturn={7}
          initialInflation={6}
          initialInflationAdjust={true}
        />
      }
      sources={[
        { label: "PMAY-U 2.0 portal", href: "https://pmaymis.gov.in" },
        { label: "RBI - Reserve Bank of India", href: "https://www.rbi.org.in" },
        { label: "EPFO - Member services", href: "https://www.epfindia.gov.in" },
      ]}
      quickAnswer={{
        title: "How much down payment do I need for a house?",
        text: "A lender can fund at most 90% of the value for home loans up to ₹30 lakh, 80% up to ₹75 lakh and 75% above that. For a ₹75 lakh flat, that means at least ₹15 lakh from you, plus stamp duty and registration. Saving ₹15 lakh in 5 years at 7% takes about ₹20,800 a month.",
      }}
      intro="Enter the total cash you need, not only the down payment. Stamp duty and registration are often 5% to 8% of the price in total and depend on the state. On a ₹75 lakh flat that adds about ₹3.75 to ₹6 lakh."
      how={{
        heading: "How the down payment SIP is calculated",
        body: (
          <>
            <p>Start with the full amount you must pay from your own pocket:</p>
            <Formula>
              <Eq name="Target">down payment + stamp duty + registration + moving costs</Eq>
            </Formula>
            <p>
              The calculator raises that amount by 6% a year for higher property prices, then finds the monthly saving at a 7% return. Change both to suit your city and where you keep the money.
            </p>
            <h3 className="text-lg font-bold text-ink mt-6 mb-2">Cash needed for a ₹75 lakh flat</h3>
            <div className="overflow-x-auto my-4">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="border-y border-line bg-paper-2 text-left text-ink">
                    <th className="px-3 py-2.5 font-semibold">Item</th>
                    <th className="px-3 py-2.5 font-semibold">Amount</th>
                  </tr>
                </thead>
                <tbody className="text-ink-soft">
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">Down payment (20%)</td><td className="px-3 py-2.5">₹15 lakh</td></tr>
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">Stamp duty and registration at 5% to 8%</td><td className="px-3 py-2.5">₹3.75 to ₹6 lakh</td></tr>
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">Total before moving costs</td><td className="px-3 py-2.5">₹18.75 to ₹21 lakh</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              Check what loan your income supports in the <Link href="/calculators/home-loan-eligibility" className="font-semibold text-forest hover:underline">home loan eligibility calculator</Link>, and the monthly payment in the <Link href="/calculators/emi" className="font-semibold text-forest hover:underline">EMI calculator</Link>. Not sure about buying at all? Compare both sides in the <Link href="/calculators/rent-vs-buy" className="font-semibold text-forest hover:underline">rent vs buy calculator</Link>.
            </p>
          </>
        ),
      }}
      faqs={[
        {
          q: "How much of the house price will a bank lend?",
          a: "RBI caps the loan at 90% of the property value for home loans up to ₹30 lakh, 80% for loans above ₹30 lakh and up to ₹75 lakh, and 75% above ₹75 lakh. Stamp duty and registration are usually not counted in that value, so you pay them yourself. A lender may offer less than the cap.",
        },
        {
          q: "Should I put more than 20% down?",
          a: "A bigger down payment cuts the EMI and the interest. At 8.5% for 20 years, borrowing ₹50 lakh instead of ₹60 lakh lowers the EMI from ₹52,069 to ₹43,391 and saves about ₹10.8 lakh in interest. Keep your emergency fund separate, because a home brings new costs.",
        },
        {
          q: "Where should I keep down payment savings?",
          a: "Within 3 years, deposits avoid the risk of a sudden fall. Over 5 years or more, some people hold part of the money in equity funds, but a drop near the end can delay the purchase. Moving the money to a deposit 1 to 2 years before you buy lowers that risk.",
        },
        {
          q: "Can I get a PMAY subsidy on a home loan?",
          a: "PMAY-U 2.0 has an interest subsidy for families with income up to ₹9 lakh a year who own no pucca house in India. It covers homes up to ₹35 lakh and loans up to ₹25 lakh, and pays up to ₹1.80 lakh in five yearly instalments. It lowers the loan cost, not the down payment. Apply on the PMAY-U portal.",
        },
        {
          q: "Can I use my EPF for a home purchase?",
          a: "Yes. Housing is one of the reasons allowed for a part withdrawal from EPF. Under the 2026 rules you need 12 months of service, and part of the balance must stay in the account. Check the amount you can take on the EPFO member portal. The money you withdraw stops earning interest for retirement.",
        },
      ]}
      extra={
        <div className="max-w-3xl">
          <h2 className="font-display text-2xl text-ink">Monthly SIP to build a home down payment</h2>
          <p className="mt-4 text-ink-soft leading-relaxed">
            Monthly saving needed at an assumed 7% a year. Use the full cash amount, including stamp duty and registration.
          </p>
            <div className="overflow-x-auto my-4">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="border-y border-line bg-paper-2 text-left text-ink">
                    <th className="px-3 py-2.5 font-semibold">Total cash needed</th>
                    <th className="px-3 py-2.5 font-semibold">In 3 years</th>
                    <th className="px-3 py-2.5 font-semibold">In 5 years</th>
                    <th className="px-3 py-2.5 font-semibold">In 7 years</th>
                  </tr>
                </thead>
                <tbody className="text-ink-soft">
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">₹15 lakh</td><td className="px-3 py-2.5">₹37,348</td><td className="px-3 py-2.5">₹20,830</td><td className="px-3 py-2.5">₹13,808</td></tr>
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">₹20 lakh</td><td className="px-3 py-2.5">₹49,797</td><td className="px-3 py-2.5">₹27,774</td><td className="px-3 py-2.5">₹18,411</td></tr>
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">₹30 lakh</td><td className="px-3 py-2.5">₹74,696</td><td className="px-3 py-2.5">₹41,661</td><td className="px-3 py-2.5">₹27,617</td></tr>
                </tbody>
              </table>
            </div>
          <p className="mt-4 text-sm text-ink-faint">
            The amounts do not include a rise in property prices. The calculator above adds it. Savings are assumed to be paid at the start of each month.
          </p>
        </div>
      }
    />
  );
}
