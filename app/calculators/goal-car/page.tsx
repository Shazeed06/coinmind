import { calcMeta } from "@/lib/seo";
import CalcPage from "@/components/calc/CalcPage";
import Link from "next/link";
import GoalCalculator from "@/components/calc/GoalCalculator";
import { Formula, Eq, Frac, Pow } from "@/components/calc/Formula";

export const metadata = calcMeta(
  "goal-car",
  "Car Savings Calculator: Save Monthly, Skip the Loan",
  "See how much to save each month to buy a car without a loan. A ₹10 lakh car in 3 years needs about ₹24,900 a month at 7%, before price rises."
);

export default function Page() {
  return (
    <CalcPage
      slug="goal-car"
      title="Car Savings Calculator"
      subtitle="Work out the monthly saving for a car, and compare it with the cost of a car loan."
      calculator={
        <GoalCalculator
          initialGoal={1000000}
          initialYears={3}
          initialReturn={7}
          initialInflation={5}
          initialInflationAdjust={true}
        />
      }
      sources={[
        { label: "RBI - Reserve Bank of India", href: "https://www.rbi.org.in" },
        { label: "Parivahan - Vehicle registration and road tax", href: "https://parivahan.gov.in" },
      ]}
      quickAnswer={{
        title: "How much should I save each month to buy a car?",
        text: "For a ₹10 lakh car in 3 years, save about ₹24,900 a month at a 7% return. If car prices rise 5% a year, the same car costs about ₹11.58 lakh by then and you need about ₹28,820 a month. A 5-year plan at 7% needs about ₹13,890.",
      }}
      intro="Enter the on-road price of the car, not the showroom price. The calculator assumes 7% a year on your savings and a 5% yearly rise in car prices. Both are assumptions, so change them to match your bank's rate and the model you want."
      how={{
        heading: "How the car savings plan is calculated",
        body: (
          <>
            <p>The calculator first raises today&apos;s price by the inflation rate. It then finds the monthly amount that grows to that figure at the return you enter.</p>
            <Formula>
              <Eq name="Monthly SIP"><Frac top="Target × r" bottom={<>(1+r)<Pow>n</Pow> − 1</>} /> ÷ (1+r)</Eq>
            </Formula>
            <p>
              Here r is the monthly return and n is the number of months. For a goal under 3 years, use the rate your bank pays on a deposit. Shares can fall just before you need the money.
            </p>
            <h3 className="text-lg font-bold text-ink mt-6 mb-2">Saving first or taking a loan: ₹10 lakh car</h3>
            <div className="overflow-x-auto my-4">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="border-y border-line bg-paper-2 text-left text-ink">
                    <th className="px-3 py-2.5 font-semibold">What to compare</th>
                    <th className="px-3 py-2.5 font-semibold">Save for 5 years, then buy</th>
                    <th className="px-3 py-2.5 font-semibold">Loan at 9.5% for 5 years</th>
                  </tr>
                </thead>
                <tbody className="text-ink-soft">
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">Monthly amount</td><td className="px-3 py-2.5">₹13,887</td><td className="px-3 py-2.5">₹21,002</td></tr>
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">Total you pay</td><td className="px-3 py-2.5">₹8.33 lakh</td><td className="px-3 py-2.5">₹12.60 lakh</td></tr>
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">When you get the car</td><td className="px-3 py-2.5">After 5 years</td><td className="px-3 py-2.5">Now</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              The loan costs about ₹2.60 lakh in interest. Saving earns interest instead, but the car may cost more by the time you buy. Check your own loan in the <Link href="/calculators/car-loan-emi" className="font-semibold text-forest hover:underline">car loan EMI calculator</Link>, or plan another goal with the <Link href="/calculators/goal" className="font-semibold text-forest hover:underline">financial goal calculator</Link>.
            </p>
          </>
        ),
      }}
      faqs={[
        {
          q: "Is it better to save for a car or take a car loan?",
          a: "Saving costs less if you can wait. A ₹10 lakh loan at 9.5% for 5 years costs about ₹2.60 lakh in interest. A middle path is to save a larger down payment first, which cuts both the EMI and the interest. If you need the car now for work, a shorter loan keeps the interest down.",
        },
        {
          q: "What if I want a car in 1-2 years?",
          a: "Keep the money somewhere its value does not swing, such as a fixed or recurring deposit. Enter the rate your bank offers. ₹10 lakh in 2 years at 7% needs about ₹38,710 a month.",
        },
        {
          q: "Should I save for the full on-road price?",
          a: "Yes. The on-road price adds registration, road tax and insurance to the showroom price. Road tax differs by state, fuel type and price, so ask the dealer for a written on-road quote and enter that figure.",
        },
        {
          q: "Can I use a recurring deposit (RD) instead of a mutual fund?",
          a: "Yes. An RD pays a fixed rate and suits a goal of 1 to 5 years. The interest is added to your income and taxed at your slab rate. Gains on debt and liquid funds bought since 1 April 2023 are also taxed at slab rate, so they have no tax-rate advantage over an RD, though fund tax is due only when you sell.",
        },
      ]}
      extra={
        <div className="max-w-3xl">
          <h2 className="font-display text-2xl text-ink">Monthly savings to buy a car without a loan</h2>
          <p className="mt-4 text-ink-soft leading-relaxed">
            Monthly saving needed at an assumed 7% a year, before any rise in car prices. Use the on-road price as your budget.
          </p>
            <div className="overflow-x-auto my-4">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="border-y border-line bg-paper-2 text-left text-ink">
                    <th className="px-3 py-2.5 font-semibold">Car budget</th>
                    <th className="px-3 py-2.5 font-semibold">In 2 years</th>
                    <th className="px-3 py-2.5 font-semibold">In 3 years</th>
                    <th className="px-3 py-2.5 font-semibold">In 5 years</th>
                  </tr>
                </thead>
                <tbody className="text-ink-soft">
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">₹8 lakh</td><td className="px-3 py-2.5">₹30,971</td><td className="px-3 py-2.5">₹19,919</td><td className="px-3 py-2.5">₹11,109</td></tr>
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">₹12 lakh</td><td className="px-3 py-2.5">₹46,456</td><td className="px-3 py-2.5">₹29,878</td><td className="px-3 py-2.5">₹16,664</td></tr>
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">₹20 lakh</td><td className="px-3 py-2.5">₹77,427</td><td className="px-3 py-2.5">₹49,797</td><td className="px-3 py-2.5">₹27,774</td></tr>
                </tbody>
              </table>
            </div>
          <p className="mt-4 text-sm text-ink-faint">
            For comparison, a ₹12 lakh loan at 10% for 5 years costs about ₹3.30 lakh in interest. Each saving is assumed to be paid at the start of the month.
          </p>
        </div>
      }
    />
  );
}
