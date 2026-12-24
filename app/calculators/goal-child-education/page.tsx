import { calcMeta } from "@/lib/seo";
import CalcPage from "@/components/calc/CalcPage";
import Link from "next/link";
import GoalCalculator from "@/components/calc/GoalCalculator";
import { Formula, Eq, Pow } from "@/components/calc/Formula";

export const metadata = calcMeta(
  "goal-child-education",
  "Child Education Calculator: Monthly SIP for College",
  "Find the monthly SIP for your child's college fees. A ₹20 lakh course may cost ₹63.4 lakh in 15 years if fees rise 8%. See the SIP you need."
);

export default function Page() {
  return (
    <CalcPage
      slug="goal-child-education"
      title="Child Education Planning Calculator"
      subtitle="Find the monthly SIP for college fees, after allowing for rising costs."
      calculator={
        <GoalCalculator
          initialGoal={2000000}
          initialYears={15}
          initialReturn={12}
          initialInflation={8}
          initialInflationAdjust={true}
        />
      }
      sources={[
        { label: "National Savings Institute - Sukanya Samriddhi account", href: "https://www.nsiindia.gov.in" },
        { label: "AMFI - Mutual fund investor information", href: "https://www.amfiindia.com" },
        { label: "Ministry of Education", href: "https://www.education.gov.in" },
      ]}
      quickAnswer={{
        title: "How much should I save for my child's education?",
        text: "If a course costs ₹20 lakh today and fees rise 8% a year, it will cost about ₹63.4 lakh in 15 years. That needs a SIP of about ₹12,570 a month at 12%, or ₹15,180 at 10%. Start with today's full cost, including hostel and living costs.",
        formula: "Future cost = today's cost × (1 + fee rise)^years",
      }}
      intro="The calculator uses 8% as a planning figure for fee rises. Actual fees move differently at each college, so check the fee history of the colleges you have in mind and change the rate. Add any money already saved for this goal."
      how={{
        heading: "How the child education SIP is calculated",
        body: (
          <>
            <p>The calculator first adjusts the education cost for future inflation:</p>
            <Formula>
              <Eq name="Future cost">Today&apos;s cost × (1 + fee rise)<Pow>years</Pow></Eq>
            </Formula>
            <p>Any savings you have already set aside for education are grown at the expected return and subtracted from this future cost. The remaining amount is then converted into a monthly SIP using the annuity formula.</p>
            <h3 className="text-lg font-bold text-ink mt-6 mb-2">How the fee rise changes the target</h3>
            <div className="overflow-x-auto my-4">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="border-y border-line bg-paper-2 text-left text-ink">
                    <th className="px-3 py-2.5 font-semibold">Fees rise each year</th>
                    <th className="px-3 py-2.5 font-semibold">₹20 lakh course after 10 years</th>
                    <th className="px-3 py-2.5 font-semibold">After 15 years</th>
                    <th className="px-3 py-2.5 font-semibold">After 18 years</th>
                  </tr>
                </thead>
                <tbody className="text-ink-soft">
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">6%</td><td className="px-3 py-2.5">₹35.8 lakh</td><td className="px-3 py-2.5">₹47.9 lakh</td><td className="px-3 py-2.5">₹57.1 lakh</td></tr>
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">8%</td><td className="px-3 py-2.5">₹43.2 lakh</td><td className="px-3 py-2.5">₹63.4 lakh</td><td className="px-3 py-2.5">₹79.9 lakh</td></tr>
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">10%</td><td className="px-3 py-2.5">₹51.9 lakh</td><td className="px-3 py-2.5">₹83.5 lakh</td><td className="px-3 py-2.5">₹111.2 lakh</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              If the savings fall short, part of the cost can come from a loan. The <Link href="/calculators/education-loan-emi" className="font-semibold text-forest hover:underline">education loan EMI calculator</Link> shows the repayment. For a daughter, see the <Link href="/calculators/sukanya-samriddhi" className="font-semibold text-forest hover:underline">Sukanya Samriddhi calculator</Link>. For any other target, use the <Link href="/calculators/goal" className="font-semibold text-forest hover:underline">financial goal calculator</Link>.
            </p>
          </>
        ),
      }}
      faqs={[
        {
          q: "Why does the calculator use 8% for education costs?",
          a: "It is a planning assumption, set above the 6% used for general prices so that you do not aim too low. There is no single official fee inflation figure for all colleges. Over 15 years, using 6% instead of 8% lowers the target on a ₹20 lakh course from ₹63.4 lakh to ₹47.9 lakh.",
        },
        {
          q: "What return should I assume for a 15-year child education goal?",
          a: "Test 10% and 12% for equity funds, and lower rates for deposits or debt funds. No return is guaranteed. Many parents move the money to safer options in steps over the last 2 to 3 years, so that a fall in the market does not hit just before fees are due.",
        },
        {
          q: "What if my child doesn't pursue college right at 18?",
          a: "Extend the years. Moving a goal from 15 to 18 years lowers the monthly SIP for the same amount by about a third, though fees may rise in the extra years. Re-check the plan once a year as the child's choices become clearer.",
        },
        {
          q: "Is the Sukanya Samriddhi Yojana useful for education?",
          a: "Yes, for a girl child. The account pays 8.2% a year for October to December 2026, the interest is tax-free, and you can put in up to ₹1.5 lakh a year. After she turns 18 or passes class 10, up to 50% of the balance can be withdrawn for education. The rate is reviewed every quarter.",
        },
      ]}
      extra={
        <div className="max-w-3xl">
          <h2 className="font-display text-2xl text-ink">Monthly SIP to fund your child&apos;s education</h2>
          <p className="mt-4 text-ink-soft leading-relaxed">
            Monthly SIP needed at an assumed 12% a year. These are final amounts, so use a target that already includes fee rises, or let the calculator above do it.
          </p>
          <div className="mt-5 overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="border-y border-line bg-paper-2 text-left text-ink">
                  <th className="px-3 py-2.5 font-semibold">Education corpus</th>
                  <th className="px-3 py-2.5 font-semibold">In 10 years</th>
                  <th className="px-3 py-2.5 font-semibold">In 15 years</th>
                  <th className="px-3 py-2.5 font-semibold">In 18 years</th>
                </tr>
              </thead>
              <tbody className="text-ink-soft">
                <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">₹30 lakh</td><td className="px-3 py-2.5">₹12,912</td><td className="px-3 py-2.5">₹5,946</td><td className="px-3 py-2.5">₹3,919</td></tr>
                <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">₹50 lakh</td><td className="px-3 py-2.5">₹21,520</td><td className="px-3 py-2.5">₹9,909</td><td className="px-3 py-2.5">₹6,532</td></tr>
                <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">₹80 lakh</td><td className="px-3 py-2.5">₹34,432</td><td className="px-3 py-2.5">₹15,855</td><td className="px-3 py-2.5">₹10,452</td></tr>
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-sm text-ink-faint">
            Time matters most here. A ₹30 lakh target needs about ₹12,900 a month over 10 years and about ₹3,900 a month over 18 years, which is less than a third. Equity returns are not guaranteed.
          </p>
        </div>
      }
    />
  );
}
