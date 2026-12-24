import { calcMeta } from "@/lib/seo";
import GoalSipCalculator from "@/components/calc/GoalSipCalculator";
import CalcPage from "@/components/calc/CalcPage";
import Link from "next/link";
import { Formula, Eq, Frac, Pow } from "@/components/calc/Formula";

export const metadata = calcMeta(
  "goal-sip",
  "Goal SIP Calculator: Monthly SIP for a Target Amount",
  "Enter a target such as ₹50 lakh or ₹2 crore and see the monthly SIP it needs. ₹50 lakh in 10 years needs about ₹21,520 a month at 12%."
);

export default function Page() {
  return (
    <CalcPage
      slug="goal-sip"
      title="Goal SIP Calculator"
      subtitle="Start with the amount you want and work back to the monthly SIP."
      calculator={<GoalSipCalculator />}
      quickAnswer={{
        title: "How much SIP do I need for my target amount?",
        text: "At an assumed 12% a year, every ₹10 lakh of target needs about ₹4,304 a month for 10 years, ₹1,982 a month for 15 years or ₹1,001 a month for 20 years. So ₹50 lakh in 10 years needs about ₹21,520 a month. The amount scales with the target.",
      }}
      intro="This is a reverse SIP calculator. A normal SIP calculator starts with the monthly amount and shows the final value. This one starts with the final value and shows the monthly amount. It does not adjust for inflation or count money you have already saved."
      how={{
        heading: "How the goal SIP is calculated",
        body: (
          <>
            <p>
              A normal SIP calculator asks &ldquo;I invest ₹X monthly. What will
              I have?&rdquo; A goal (reverse) SIP calculator flips it: &ldquo;I
              want a target amount. How much must I invest monthly?&rdquo; It
              rearranges the same future-value formula to solve for the monthly
              amount.
            </p>
            <Formula>
              <Eq name="Monthly SIP"><Frac top="FV" bottom={<><Frac top={<>(1 + i)<Pow>n</Pow> − 1</>} bottom="i" /> × (1 + i)</>} /></Eq>
            </Formula>
            <p>
              <strong>FV</strong> is your target, <strong>i</strong> is the monthly return (yearly return ÷ 12) and <strong>n</strong> is the number of months. The SIP is paid at the start of each month.
            </p>
            <h3 className="text-lg font-bold text-ink mt-6 mb-2">Monthly SIP needed at 12% a year</h3>
            <div className="overflow-x-auto my-4">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="border-y border-line bg-paper-2 text-left text-ink">
                    <th className="px-3 py-2.5 font-semibold">Target</th>
                    <th className="px-3 py-2.5 font-semibold">10 years</th>
                    <th className="px-3 py-2.5 font-semibold">15 years</th>
                    <th className="px-3 py-2.5 font-semibold">20 years</th>
                    <th className="px-3 py-2.5 font-semibold">25 years</th>
                  </tr>
                </thead>
                <tbody className="text-ink-soft">
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">₹10 lakh</td><td className="px-3 py-2.5">₹4,304</td><td className="px-3 py-2.5">₹1,982</td><td className="px-3 py-2.5">₹1,001</td><td className="px-3 py-2.5">₹527</td></tr>
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">₹25 lakh</td><td className="px-3 py-2.5">₹10,760</td><td className="px-3 py-2.5">₹4,955</td><td className="px-3 py-2.5">₹2,502</td><td className="px-3 py-2.5">₹1,317</td></tr>
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">₹50 lakh</td><td className="px-3 py-2.5">₹21,520</td><td className="px-3 py-2.5">₹9,909</td><td className="px-3 py-2.5">₹5,004</td><td className="px-3 py-2.5">₹2,635</td></tr>
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">₹2 crore</td><td className="px-3 py-2.5">₹86,081</td><td className="px-3 py-2.5">₹39,637</td><td className="px-3 py-2.5">₹20,017</td><td className="px-3 py-2.5">₹10,539</td></tr>
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">₹5 crore</td><td className="px-3 py-2.5">₹2,15,203</td><td className="px-3 py-2.5">₹99,093</td><td className="px-3 py-2.5">₹50,043</td><td className="px-3 py-2.5">₹26,349</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              At 10% a year instead of 12%, the 10-year SIP for ₹50 lakh rises from ₹21,520 to ₹24,207. Check a lower return before you rely on a figure.
            </p>
            <h3 className="text-lg font-bold text-ink mt-6 mb-2">Which goal calculator should you use?</h3>
            <ul className="list-disc pl-5 space-y-2 text-ink-soft">
              <li>For exactly ₹1 crore, with or without a yearly increase: <Link href="/calculators/crorepati-calculator" className="font-semibold text-forest hover:underline">crorepati calculator</Link>.</li>
              <li>To add inflation and money already saved: <Link href="/calculators/goal" className="font-semibold text-forest hover:underline">financial goal calculator</Link>.</li>
              <li>To see what a SIP you already pay will grow to: <Link href="/calculators/sip" className="font-semibold text-forest hover:underline">SIP calculator</Link>.</li>
              <li>To invest the money in one go instead: <Link href="/calculators/lumpsum" className="font-semibold text-forest hover:underline">lumpsum calculator</Link>.</li>
            </ul>
          </>
        ),
      }}
      faqs={[
        {
          q: "Is ₹1 crore enough to retire on?",
          a: "It depends on your yearly spending and how long the money must last. At a 4% first-year withdrawal, ₹1 crore pays about ₹4 lakh a year, or ₹33,000 a month before tax. Inflation matters too: at 6%, ₹1 crore in 20 years buys what about ₹31 lakh buys today.",
        },
        {
          q: "What return should I assume for my SIP?",
          a: "Test at least two. Many people plan equity SIPs at 10% to 12%, but no return is guaranteed, and a real SIP can end well below the plan. If the monthly amount only fits your budget at 12%, choose a longer period or a smaller target.",
        },
        {
          q: "Should I increase my SIP every year?",
          a: "It lowers the amount you start with. At 12%, a ₹50 lakh target in 10 years needs about ₹21,520 a month as a flat SIP, or about ₹14,818 a month in year one if you raise it by 10% every year. The step-up SIP calculator shows the effect.",
        },
        {
          q: "How are SIP returns taxed in India?",
          a: "Each instalment is a separate purchase with its own holding period, and the oldest units are sold first. For equity funds, gains on units held more than 12 months are taxed at 12.5% above ₹1.25 lakh a year, and 20% applies within 12 months, plus 4% cess. Debt funds bought since 1 April 2023 are taxed at your slab rate.",
        },
        {
          q: "What happens if I miss a SIP instalment or want to pause?",
          a: "Fund houses usually do not charge for a missed instalment, but your bank may charge for the failed mandate, and repeated failures can cancel the SIP. Most platforms let you pause for a few months instead. After a pause, enter the shorter time left here to see the new monthly amount.",
        },
      ]}
    />
  );
}
