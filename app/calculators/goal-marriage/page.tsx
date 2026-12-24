import { calcMeta } from "@/lib/seo";
import CalcPage from "@/components/calc/CalcPage";
import Link from "next/link";
import GoalCalculator from "@/components/calc/GoalCalculator";
import { Formula, Eq, Pow } from "@/components/calc/Formula";

export const metadata = calcMeta(
  "goal-marriage",
  "Marriage Planning Calculator: Monthly Wedding Savings",
  "See how much to save each month for a wedding. ₹15 lakh at today's prices, 5 years away, needs about ₹27,100 a month at 8% after 6% inflation."
);

export default function Page() {
  return (
    <CalcPage
      slug="goal-marriage"
      title="Marriage Planning Calculator"
      subtitle="Turn a wedding budget and a date into a monthly saving."
      calculator={
        <GoalCalculator
          initialGoal={2500000}
          initialYears={7}
          initialReturn={10}
          initialInflation={6}
          initialInflationAdjust={true}
        />
      }
      sources={[
        { label: "RBI - Reserve Bank of India", href: "https://www.rbi.org.in" },
        { label: "AMFI - Mutual fund investor information", href: "https://www.amfiindia.com" },
      ]}
      quickAnswer={{
        title: "How much should I save each month for a wedding?",
        text: "For a wedding that costs ₹15 lakh at today's prices and is 5 years away, plan for about ₹20.1 lakh at 6% inflation. That needs about ₹27,100 a month at an 8% return. For ₹20 lakh, 10 years away, it is about ₹17,300 a month at 10%.",
      }}
      intro="There is no standard wedding budget. Costs depend on the city, the number of guests, the venue and jewellery. Get rough quotes for your own plan, add them up and enter the total at today's prices."
      how={{
        heading: "How the wedding savings SIP is calculated",
        body: (
          <>
            <p>The calculator adjusts the target wedding budget for inflation over your time horizon:</p>
            <Formula>
              <Eq name="Future cost">Today&apos;s budget × (1 + inflation)<Pow>years</Pow></Eq>
            </Formula>
            <p>
              It then finds the monthly amount that grows to that figure. The nearer the date, the lower the return you should assume, because there is less time to recover from a fall in the market.
            </p>
            <h3 className="text-lg font-bold text-ink mt-6 mb-2">What to include in the budget</h3>
            <ul className="list-disc pl-5 space-y-2 text-ink-soft">
              <li>Venue, food and guest rooms, which grow with the number of guests</li>
              <li>Jewellery and clothes</li>
              <li>Decoration, photography, invitations and travel</li>
              <li>A buffer for late changes</li>
            </ul>
            <p>
              If the money is for something else, use the <Link href="/calculators/goal" className="font-semibold text-forest hover:underline">financial goal calculator</Link>. If you are thinking of borrowing, check the cost in the <Link href="/calculators/personal-loan-emi" className="font-semibold text-forest hover:underline">personal loan EMI calculator</Link> first.
            </p>
          </>
        ),
      }}
      faqs={[
        {
          q: "How do I estimate a wedding budget?",
          a: "Build it from the guest list. Multiply the per-plate cost by the number of guests, then add the venue, jewellery, clothes, photography and travel. Ask for quotes in your own city, because prices vary widely.",
        },
        {
          q: "Should I invest in equity or FD for a 5-7 year wedding goal?",
          a: "For money needed within 3 years, a deposit avoids the risk of a fall just before the date. For 5 to 7 years, some people mix equity and debt, but the value can still drop. Whatever you choose, plan to move the money to a deposit or savings account in the last 1 to 2 years.",
        },
        {
          q: "How can two families share wedding savings?",
          a: "If both families share the cost, agree who pays for what and let each side save for its own share. A SIP of ₹5,000 a month for 10 years at 10% grows to about ₹10.3 lakh.",
        },
        {
          q: "What about gold purchases for the wedding?",
          a: "Plan jewellery as a separate goal, since the gold price moves differently from other wedding costs. Making charges and 3% GST are added to the gold price. Gold ETFs and gold funds follow the price without making charges, but you still need to buy the jewellery later.",
        },
      ]}
      extra={
        <div className="max-w-3xl">
          <h2 className="font-display text-2xl text-ink">How much to invest every month for a wedding</h2>
          <p className="mt-4 text-ink-soft leading-relaxed">
            Monthly SIP needed at an assumed 10% a year, for the final budget. Use the calculator above to add inflation. At a lower return you need to save more.
          </p>
          <div className="mt-5 overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="border-y border-line bg-paper-2 text-left text-ink">
                  <th className="px-3 py-2.5 font-semibold">Wedding budget</th>
                  <th className="px-3 py-2.5 font-semibold">In 5 years</th>
                  <th className="px-3 py-2.5 font-semibold">In 7 years</th>
                  <th className="px-3 py-2.5 font-semibold">In 10 years</th>
                </tr>
              </thead>
              <tbody className="text-ink-soft">
                <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">₹15 lakh</td><td className="px-3 py-2.5">₹19,210</td><td className="px-3 py-2.5">₹12,299</td><td className="px-3 py-2.5">₹7,262</td></tr>
                <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">₹25 lakh</td><td className="px-3 py-2.5">₹32,017</td><td className="px-3 py-2.5">₹20,499</td><td className="px-3 py-2.5">₹12,103</td></tr>
                <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">₹50 lakh</td><td className="px-3 py-2.5">₹64,035</td><td className="px-3 py-2.5">₹40,998</td><td className="px-3 py-2.5">₹24,207</td></tr>
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-sm text-ink-faint">
            A ₹25 lakh budget needs about ₹32,000 a month over 5 years and about ₹12,100 a month over 10 years at 10%. Returns are not guaranteed.
          </p>
        </div>
      }
    />
  );
}
