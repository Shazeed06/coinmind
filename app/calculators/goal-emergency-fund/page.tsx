import { calcMeta } from "@/lib/seo";
import CalcPage from "@/components/calc/CalcPage";
import Link from "next/link";
import GoalCalculator from "@/components/calc/GoalCalculator";
import { Formula, Eq } from "@/components/calc/Formula";

export const metadata = calcMeta(
  "goal-emergency-fund",
  "Emergency Fund Calculator: How Much Should You Keep?",
  "Work out your emergency fund from monthly expenses. ₹50,000 a month means ₹1.5 lakh for 3 months or ₹3 lakh for 6 months. See how fast to build it."
);

export default function Page() {
  return (
    <CalcPage
      slug="goal-emergency-fund"
      title="Emergency Fund Calculator"
      subtitle="Find the size of your emergency fund and what to save each month to build it."
      calculator={
        <GoalCalculator
          initialGoal={300000}
          initialYears={1}
          initialReturn={6}
          initialInflation={0}
          initialInflationAdjust={false}
        />
      }
      sources={[
        { label: "RBI - Financial education", href: "https://www.rbi.org.in" },
        { label: "SEBI - Investor education", href: "https://investor.sebi.gov.in" },
      ]}
      quickAnswer={{
        title: "How much emergency fund should I have?",
        text: "Keep 3 to 6 months of expenses, including rent, EMIs and insurance. If you spend ₹50,000 a month, that is ₹1.5 lakh to ₹3 lakh. To build ₹3 lakh in one year at 6%, save about ₹24,200 a month. Over two years, it is about ₹11,700 a month.",
        formula: "Emergency fund = monthly expenses × months of cover",
      }}
      intro="An emergency fund pays the bills after a job loss, a hospital stay or an urgent repair, so you do not have to borrow or sell investments at a bad time. Work out the target first, then enter it above with the years you want to take."
      how={{
        heading: "How to calculate your emergency fund target",
        body: (
          <>
            <p>Your emergency fund target = Monthly expenses (including all EMIs) × 3 to 6 months:</p>
            <Formula>
              <Eq name="Target">Monthly expenses × months of cover (3-6)</Eq>
            </Formula>
            <p>The calculator uses a 6% return and no inflation. Raise the target yourself when your expenses go up.</p>
            <h3 className="text-lg font-bold text-ink mt-6 mb-2">Where to keep an emergency fund</h3>
            <ul className="list-disc pl-5 space-y-2 text-ink-soft">
              <li><strong>Savings account:</strong> money at once, at any hour, but a low rate.</li>
              <li><strong>Fixed deposit:</strong> a higher rate. You can break it early, usually at a slightly lower rate. A sweep-in deposit does this by itself when your balance runs low.</li>
              <li><strong>Liquid fund:</strong> money normally reaches your bank the next working day. The value can move a little and is not guaranteed.</li>
            </ul>
            <p>
              One simple split is about a month of expenses in a savings account and the rest in a deposit or liquid fund. Read more in our <Link href="/blog/emergency-fund-guide" className="font-semibold text-forest hover:underline">emergency fund guide</Link>. To see how your savings, debt and insurance look together, use the <Link href="/calculators/financial-health" className="font-semibold text-forest hover:underline">financial health calculator</Link>. For larger goals, use the <Link href="/calculators/goal" className="font-semibold text-forest hover:underline">financial goal calculator</Link>.
            </p>
          </>
        ),
      }}
      faqs={[
        {
          q: "How many months of expenses should my emergency fund cover?",
          a: "Three months can be enough with a steady job, a second income at home and no dependants. Aim for six if you are the only earner or have dependants. Consider 9 to 12 months if you are self-employed or your income changes from month to month.",
        },
        {
          q: "Should my emergency fund include EMIs?",
          a: "Yes. EMIs, rent and insurance premiums are still due when your income stops. Missing an EMI adds charges and can lower your credit score, so count every fixed payment in your monthly expenses.",
        },
        {
          q: "Can I invest my emergency fund in equity for better returns?",
          a: "It is risky. Markets can fall sharply, and that can happen at the same time as job losses. If the fund drops by 30% when you need it, six months of cover becomes about four. Easy access matters more here than a higher return.",
        },
        {
          q: "Should I build an emergency fund before investing?",
          a: "A common order is to build at least one month of expenses, pay off high-interest debt such as credit cards, then finish the fund while starting a small SIP. Health insurance matters too, because one hospital bill can use up the whole fund.",
        },
      ]}
      extra={
        <div className="max-w-3xl">
          <h2 className="font-display text-2xl text-ink">Emergency fund size and how fast to build it</h2>
          <p className="mt-4 text-ink-soft leading-relaxed">
            The target is your monthly expenses, including EMIs, multiplied by the months of cover. The last two columns show the monthly saving for a 6-month fund at 6% a year.
          </p>
            <div className="overflow-x-auto my-4">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="border-y border-line bg-paper-2 text-left text-ink">
                    <th className="px-3 py-2.5 font-semibold">Monthly expenses</th>
                    <th className="px-3 py-2.5 font-semibold">3-month fund</th>
                    <th className="px-3 py-2.5 font-semibold">6-month fund</th>
                    <th className="px-3 py-2.5 font-semibold">Save per month: 1 year</th>
                    <th className="px-3 py-2.5 font-semibold">Save per month: 2 years</th>
                  </tr>
                </thead>
                <tbody className="text-ink-soft">
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">₹30,000</td><td className="px-3 py-2.5">₹90,000</td><td className="px-3 py-2.5">₹1,80,000</td><td className="px-3 py-2.5">₹14,519</td><td className="px-3 py-2.5">₹7,042</td></tr>
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">₹50,000</td><td className="px-3 py-2.5">₹1,50,000</td><td className="px-3 py-2.5">₹3,00,000</td><td className="px-3 py-2.5">₹24,199</td><td className="px-3 py-2.5">₹11,737</td></tr>
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">₹80,000</td><td className="px-3 py-2.5">₹2,40,000</td><td className="px-3 py-2.5">₹4,80,000</td><td className="px-3 py-2.5">₹38,718</td><td className="px-3 py-2.5">₹18,780</td></tr>
                </tbody>
              </table>
            </div>
          <p className="mt-4 text-sm text-ink-faint">
            If saving this much is not possible now, begin with one month of expenses and add to it whenever you get a bonus or a raise.
          </p>
        </div>
      }
    />
  );
}
