import { calcMeta } from "@/lib/seo";
import CalcPage from "@/components/calc/CalcPage";
import Link from "next/link";
import WhatIfSimulator from "@/components/calc/WhatIfSimulator";
import { Formula, Eq, Frac } from "@/components/calc/Formula";

export const metadata = calcMeta(
  "what-if-simulator",
  "What-If Money Calculator: Save More, Spend Less, Earn More",
  "Test what an extra ₹5,000 a month, lower spending or a better return does to your savings and the age you can stop working. Compare two plans."
);

export default function Page() {
  return (
    <CalcPage
      slug="what-if-simulator"
      title="What-If Financial Simulator"
      subtitle="Change your saving, spending or return and compare the result with your present plan."
      calculator={<WhatIfSimulator />}
      sources={[
        { label: "SEBI - Investor Education", href: "https://investor.sebi.gov.in" },
        { label: "Reserve Bank of India", href: "https://www.rbi.org.in" },
        { label: "AMFI", href: "https://www.amfiindia.com" },
      ]}
      quickAnswer={{
        title: "What does saving ₹5,000 more a month do?",
        text: "At 12% a year, an extra ₹5,000 a month for 20 years adds about ₹49.96 lakh, of which ₹12 lakh is your own money. In the sample plan below, it brings financial independence forward by about 1.5 years. Returns are assumed to be steady, which real markets are not.",
      }}
      intro="Enter your income, expenses and savings for the first plan. Then add extra saving, a cut in spending or a higher return for the second plan. The target grows with inflation, and the monthly income is shown in today's money."
      how={{
        heading: "How the What-If Simulator works",
        body: (
          <>
            <p>
              The first plan uses your numbers as they are. The second adds your changes. For each one, the calculator finds what your savings grow to and when they reach the amount needed to live without a salary:
            </p>
            <Formula>
              <Eq name="Amount needed"><Frac top="yearly expenses" bottom="withdrawal rate (4%)" /></Eq>
            </Formula>
            <Formula>
              <Eq name="Final value">growth of monthly savings + growth of present savings</Eq>
            </Formula>
            <h3 className="text-lg font-bold text-ink mt-6 mb-2">Three changes compared</h3>
            <p>
              Sample plan: income ₹1,00,000, expenses ₹60,000, ₹5 lakh saved, 12% return and 6% inflation.
            </p>
            <div className="overflow-x-auto my-4">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="border-y border-line bg-paper-2 text-left text-ink">
                    <th className="px-3 py-2.5 font-semibold">Change</th>
                    <th className="px-3 py-2.5 font-semibold">Years to reach the target</th>
                    <th className="px-3 py-2.5 font-semibold">Years saved</th>
                  </tr>
                </thead>
                <tbody className="text-ink-soft">
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">No change</td><td className="px-3 py-2.5">23.5</td><td className="px-3 py-2.5">-</td></tr>
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">Save ₹5,000 more a month</td><td className="px-3 py-2.5">22</td><td className="px-3 py-2.5">1.5</td></tr>
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">Earn 1% more a year</td><td className="px-3 py-2.5">21.3</td><td className="px-3 py-2.5">2.3</td></tr>
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">Spend ₹5,000 less a month</td><td className="px-3 py-2.5">20.8</td><td className="px-3 py-2.5">2.8</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              Spending less helps twice: you invest more, and you need a smaller amount to live on. To plan early retirement in detail, use the <Link href="/calculators/fire" className="font-semibold text-forest hover:underline">FIRE calculator</Link>. To see a single SIP grow, use the <Link href="/calculators/sip" className="font-semibold text-forest hover:underline">SIP calculator</Link>.
            </p>
          </>
        ),
      }}
      faqs={[
        {
          q: "What is the 4% safe withdrawal rate?",
          a: "It means taking out 4% of your savings in the first year of retirement, then raising the amount with inflation. William Bengen's 1994 study and the 1998 Trinity study tested it on US returns over 30 years. For a longer retirement in India, try 3% to 3.5%.",
        },
        {
          q: "Why does spending less help twice?",
          a: "Cutting ₹5,000 a month lets you invest ₹5,000 more. It also lowers the amount you need by ₹15 lakh in today's money, because ₹60,000 a year ÷ 4% is ₹15 lakh.",
        },
        {
          q: "What does a higher return setting mean?",
          a: "It shows what a higher yearly return would do. A higher return usually means more risk, so treat this as a test and not a plan. On a 20-year SIP, 13% a year instead of 12% makes the final value about 14% higher.",
        },
        {
          q: "How accurate is the timeline?",
          a: "It is a rough guide. It assumes the same return and inflation every year. The comparison between the two plans is more useful than the exact year.",
        },
        {
          q: "Should I enter gross or take-home income?",
          a: "Use take-home pay, after tax and EPF, and your real monthly spending, including EMIs. Do not count your EPF contribution as a monthly saving here, but you can add the balance to your present savings.",
        },
      ]}
    />
  );
}
