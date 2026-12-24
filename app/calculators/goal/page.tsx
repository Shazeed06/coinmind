import { calcMeta } from "@/lib/seo";
import CalcPage from "@/components/calc/CalcPage";
import Link from "next/link";
import GoalCalculator from "@/components/calc/GoalCalculator";
import { Formula, Eq, Frac, Pow } from "@/components/calc/Formula";

export const metadata = calcMeta(
  "goal",
  "Financial Goal Calculator: Monthly SIP With Inflation",
  "Find the monthly SIP for a house, education or any goal after inflation and money already saved. ₹20 lakh today is about ₹48 lakh in 15 years at 6%."
);

export default function Page() {
  return (
    <CalcPage
      slug="goal"
      title="Financial Goal Calculator"
      subtitle="Work out the monthly SIP for any goal, after inflation and the money you already have."
      calculator={<GoalCalculator />}
      sources={[
        { label: "RBI - Monetary policy and inflation target", href: "https://www.rbi.org.in" },
        { label: "AMFI - Mutual fund investor information", href: "https://www.amfiindia.com" },
        { label: "SEBI - Investor education", href: "https://investor.sebi.gov.in" },
      ]}
      quickAnswer={{
        title: "How much should I save each month for a goal?",
        text: "Take today's cost, add inflation up to the year you need it, subtract what your current savings will grow to, then divide the rest into monthly SIPs. A ₹20 lakh goal 15 years away costs about ₹47.9 lakh at 6% inflation and needs about ₹9,500 a month at 12%.",
        formula: "Future cost = today's cost × (1 + inflation)^years",
      }}
      intro="Use this calculator when prices will change before you need the money, or when you have already saved part of it. Enter the cost in today's rupees and leave the inflation switch on. Turn it off only when the amount is fixed."
      how={{
        heading: "How the goal SIP is calculated",
        body: (
          <>
            <p>
              First, if inflation adjustment is on, the goal amount is grown to its future equivalent:
            </p>
            <Formula>
              <Eq name="Adjusted Goal">Goal × (1 + inflation)<Pow>years</Pow></Eq>
            </Formula>
            <p>
              Any existing savings towards this goal are compounded at the expected return to get their future value, which is subtracted from the adjusted goal:
            </p>
            <Formula>
              <Eq name="Remaining Target">Adjusted Goal − FV(current savings)</Eq>
            </Formula>
            <p>
              Finally, the monthly SIP that accumulates to the remaining target is found using the future value of an annuity formula:
            </p>
            <Formula>
              <Eq name="Monthly SIP"><Frac top="Remaining Target × r" bottom={<>(1+r)<Pow>n</Pow> − 1</>} /> ÷ (1+r)</Eq>
            </Formula>
            <p>
              Here r is the monthly return (yearly return ÷ 12) and n is the number of months.
            </p>
            <p>
              Some goals have their own page with the right defaults: a <Link href="/calculators/goal-child-education" className="font-semibold text-forest hover:underline">child&apos;s education</Link>, a <Link href="/calculators/goal-house-down-payment" className="font-semibold text-forest hover:underline">house down payment</Link>, a <Link href="/calculators/goal-car" className="font-semibold text-forest hover:underline">car</Link>, a <Link href="/calculators/goal-marriage" className="font-semibold text-forest hover:underline">wedding</Link> and an <Link href="/calculators/goal-emergency-fund" className="font-semibold text-forest hover:underline">emergency fund</Link>. If you have the full amount today, the <Link href="/calculators/lumpsum" className="font-semibold text-forest hover:underline">lumpsum calculator</Link> shows what it could grow to.
            </p>
          </>
        ),
      }}
      faqs={[
        {
          q: "Should I turn on inflation adjustment?",
          a: "Yes, for most goals more than 2 or 3 years away. At 6% inflation, something that costs ₹20 lakh today costs about ₹48 lakh in 15 years. Turn it off only when the amount is fixed, such as a loan you plan to repay.",
        },
        {
          q: "What return should I expect?",
          a: "It depends on where the money is kept. For a goal within 3 years, use the rate on a fixed deposit, because shares can fall just before you need the money. For goals more than 7 years away, people often test 10% to 12% for equity funds. No market return is guaranteed.",
        },
        {
          q: "Can I use a step-up SIP instead of a fixed SIP?",
          a: "This calculator uses the same SIP every month. If you plan to raise it every year, the first-year amount is lower. The step-up SIP calculator shows how a rising SIP grows.",
        },
      ]}
      extra={
        <div className="max-w-3xl">
          <h2 className="font-display text-2xl text-ink">Monthly SIP needed for common goal amounts</h2>
          <p className="mt-4 text-ink-soft leading-relaxed">
            Monthly SIP needed at an assumed 12% a year, before inflation. The calculator above adds inflation and your existing savings.
          </p>
          <div className="mt-5 overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="border-y border-line bg-paper-2 text-left text-ink">
                  <th className="px-3 py-2.5 font-semibold">Target corpus</th>
                  <th className="px-3 py-2.5 font-semibold">In 10 years</th>
                  <th className="px-3 py-2.5 font-semibold">In 15 years</th>
                  <th className="px-3 py-2.5 font-semibold">In 20 years</th>
                </tr>
              </thead>
              <tbody className="text-ink-soft">
                <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">₹25 lakh</td><td className="px-3 py-2.5">₹10,760</td><td className="px-3 py-2.5">₹4,954</td><td className="px-3 py-2.5">₹2,502</td></tr>
                <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">₹50 lakh</td><td className="px-3 py-2.5">₹21,520</td><td className="px-3 py-2.5">₹9,909</td><td className="px-3 py-2.5">₹5,004</td></tr>
                <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">₹1 crore</td><td className="px-3 py-2.5">₹43,041</td><td className="px-3 py-2.5">₹19,819</td><td className="px-3 py-2.5">₹10,009</td></tr>
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-sm text-ink-faint">
            ₹1 crore needs about ₹43,000 a month over 10 years and about ₹10,000 a month over 20 years. The SIP is paid at the start of each month. Equity returns are not guaranteed.
          </p>
        </div>
      }
    />
  );
}
