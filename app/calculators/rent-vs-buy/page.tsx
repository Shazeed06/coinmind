import { calcMeta } from "@/lib/seo";
import Link from "next/link";
import RentVsBuyCalculator from "@/components/calc/RentVsBuyCalculator";
import CalcPage from "@/components/calc/CalcPage";
import { Formula, Eq } from "@/components/calc/Formula";

export const metadata = calcMeta(
  "rent-vs-buy",
  "Rent vs Buy Calculator India: Which Leaves You Richer?",
  "Compare buying a home with renting and investing the difference. Add price, rent, loan rate and years to see which leaves you with more money."
);

export default function Page() {
  return (
    <CalcPage
      slug="rent-vs-buy"
      title="Rent vs Buy Calculator"
      subtitle="Compare what you would own after some years if you buy, or if you rent and invest."
      calculator={<RentVsBuyCalculator />}
      quickAnswer={{
        title: "Is it better to rent or buy a home?",
        text: "It depends on the years you stay, the rent and how fast prices rise. For an ₹80 lakh home against ₹25,000 rent, over 10 years, buying comes out ahead (₹98.5 lakh against ₹88.9 lakh) if prices rise 6% a year. If they rise 4%, renting wins by about ₹15 lakh.",
      }}
      intro="The calculator assumes both people spend the same amount every month. The one with the lower monthly cost invests the difference. The result compares what each owns at the end. Stamp duty, registration and tax savings are not included."
      how={{
        heading: "How the comparison works",
        body: (
          <>
            <p>
              <strong>If you buy:</strong> you pay the down payment, the EMI until
              the loan ends, and about 1% of the price a year for upkeep. In
              months when rent would cost more than owning, you invest the
              difference. At the end you own the home&apos;s value minus the loan
              left, plus those savings.
            </p>
            <p>
              <strong>If you rent:</strong> you invest the down payment. In months
              when owning would cost more than rent, you also invest the
              difference. Rent rises every year.
            </p>
            <Formula>
              <Eq name="Difference">what the buyer owns − what the renter owns</Eq>
            </Formula>
            <p>
              Decided to buy? Check the monthly payment in the{" "}
              <Link
                href="/calculators/emi"
                className="text-forest font-medium hover:underline"
              >
                EMI calculator
              </Link>{" "}
              and your loan limit in the{" "}
              <Link
                href="/calculators/home-loan-eligibility"
                className="text-forest font-medium hover:underline"
              >
                home loan eligibility calculator
              </Link>
              .
            </p>
            <h3 className="text-lg font-bold text-ink mt-6 mb-2">How the answer changes: ₹80 lakh home, ₹25,000 rent</h3>
            <div className="overflow-x-auto my-4">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="border-y border-line bg-paper-2 text-left text-ink">
                    <th className="px-3 py-2.5 font-semibold">What changes</th>
                    <th className="px-3 py-2.5 font-semibold">Buyer owns</th>
                    <th className="px-3 py-2.5 font-semibold">Renter owns</th>
                  </tr>
                </thead>
                <tbody className="text-ink-soft">
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">10 years, prices rise 6%</td><td className="px-3 py-2.5">₹98.5 lakh</td><td className="px-3 py-2.5">₹88.9 lakh</td></tr>
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">10 years, prices rise 4%</td><td className="px-3 py-2.5">₹73.6 lakh</td><td className="px-3 py-2.5">₹88.9 lakh</td></tr>
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">10 years, prices rise 8%</td><td className="px-3 py-2.5">₹1.28 crore</td><td className="px-3 py-2.5">₹88.9 lakh</td></tr>
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">20 years, prices rise 6%</td><td className="px-3 py-2.5">₹2.69 crore</td><td className="px-3 py-2.5">₹2.05 crore</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              Assumes 20% down, 8.5% loan rate, 20-year loan, rent rising 7% a year and 8% return on investments. On an ₹80 lakh home, stamp duty and registration of 5% to 8% would cost the buyer another ₹4 to ₹6.4 lakh, which can change a close result.
            </p>
            <p>
              Read more in <Link href="/blog/home-loan-vs-rent" className="font-semibold text-forest hover:underline">home loan vs rent</Link>, or plan the upfront cash in the <Link href="/calculators/goal-house-down-payment" className="font-semibold text-forest hover:underline">home down payment calculator</Link>.
            </p>
          </>
        ),
      }}
      faqs={[
        {
          q: "What is the 5% rule for renting or buying?",
          a: "It is a quick test from Canada and the US. Take 5% of the home price and divide by 12. If rent for a similar home is lower, renting may cost less. For ₹80 lakh, that is about ₹33,300 a month. Loan rates in India are higher, so 5% can understate the cost of owning here.",
        },
        {
          q: "When does renting make more sense?",
          a: "Renting often works out better if you may move within a few years, if rent is low compared with the price, or if prices stay flat. It also keeps the down payment free for other needs.",
        },
        {
          q: "Which buying costs does this calculator leave out?",
          a: "It leaves out stamp duty, registration, brokerage, property tax, home insurance, society charges and selling costs. To include stamp duty and registration roughly, compare the buyer's lead with 5% to 8% of the price.",
        },
        {
          q: "What is the price to rent ratio and what is a good number?",
          a: "It is the home price divided by one year's rent. ₹1 crore ÷ ₹3.6 lakh is about 28. A higher number means rent is cheap compared with the price. A common rule of thumb is that above 20 tends to favour renting, but loan rates and price growth matter too.",
        },
        {
          q: "Do home loan tax benefits change the rent vs buy answer?",
          a: "They can help the buyer in the old tax regime, where up to ₹2 lakh a year of interest on a home you live in is deductible. The new regime does not allow it. Tenants in the old regime may claim HRA. The calculator leaves out both.",
        },
        {
          q: "How much rent should I pay relative to my income?",
          a: "A common guide is up to about 30% of take-home pay. On ₹1,00,000 a month, that is ₹30,000. Use the same check for an EMI, and remember that an owner also pays for upkeep.",
        },
      ]}
    />
  );
}
