import { calcMeta } from "@/lib/seo";
import CalcPage from "@/components/calc/CalcPage";
import Link from "next/link";
import FireCalculator from "@/components/calc/FireCalculator";
import { Formula, Eq } from "@/components/calc/Formula";

export const metadata = calcMeta(
  "fire",
  "FIRE Calculator India: Corpus Needed to Retire Early",
  "Find the corpus to retire early in India. ₹60,000 a month today needs about ₹4.85 crore in 17 years at 6% inflation, using 25 times expenses."
);

export default function Page() {
  return (
    <CalcPage
      slug="fire"
      title="FIRE Calculator"
      subtitle="Find the corpus you need to stop working early and the monthly investment to reach it."
      calculator={<FireCalculator />}
      sources={[
        { label: "William Bengen (1994), Determining Withdrawal Rates Using Historical Data", href: "https://www.financialplanningassociation.org" },
        { label: "Reserve Bank of India", href: "https://www.rbi.org.in" },
        { label: "SEBI - Investor education", href: "https://investor.sebi.gov.in" },
      ]}
      quickAnswer={{
        title: "How much money do I need to retire early in India?",
        text: "A common starting point is 25 times your yearly expenses. If you spend ₹60,000 a month, that is ₹1.8 crore today. If you retire in 17 years and prices rise 6% a year, it becomes about ₹4.85 crore. For a retirement longer than 30 years, plan for 30 to 33 times.",
        formula: "FIRE corpus = yearly expenses at retirement × 25",
      }}
      intro="FIRE stands for financial independence, retire early. Enter your age, the age you want to stop, monthly expenses, savings and expected return. The result shows the corpus you need, what your current plan reaches and any extra monthly amount to close the gap."
      how={{
        heading: "How the FIRE number is calculated",
        body: (
          <>
            <p>
              In 1994, William Bengen studied past US returns and found that a
              retiree who took out 4% in the first year, then raised the amount
              with inflation, did not run out of money over 30 years. Taking out
              4% a year means having 25 times your yearly expenses:
            </p>
            <Formula>
              <Eq name="FIRE corpus">yearly expenses at retirement × 25</Eq>
            </Formula>
            <p>
              Your expenses are raised by inflation up to the year you retire. The calculator then works out what your present savings and monthly investment will grow to by that year.
            </p>
            <Formula>
              <Eq name="Projected corpus">future value of savings + future value of monthly SIP</Eq>
            </Formula>
            <p>
              If the plan falls short, you see the extra monthly investment needed.
            </p>
            <h3 className="text-lg font-bold text-ink mt-6 mb-2">Corpus needed for ₹50,000 a month in today&apos;s money</h3>
            <div className="overflow-x-auto my-4">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="border-y border-line bg-paper-2 text-left text-ink">
                    <th className="px-3 py-2.5 font-semibold">Years until you retire</th>
                    <th className="px-3 py-2.5 font-semibold">Monthly expenses by then</th>
                    <th className="px-3 py-2.5 font-semibold">Corpus at 25 times</th>
                    <th className="px-3 py-2.5 font-semibold">Corpus at 33 times</th>
                  </tr>
                </thead>
                <tbody className="text-ink-soft">
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">10 years</td><td className="px-3 py-2.5">₹89,500</td><td className="px-3 py-2.5">₹2.69 crore</td><td className="px-3 py-2.5">₹3.55 crore</td></tr>
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">15 years</td><td className="px-3 py-2.5">₹1,19,800</td><td className="px-3 py-2.5">₹3.59 crore</td><td className="px-3 py-2.5">₹4.75 crore</td></tr>
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">20 years</td><td className="px-3 py-2.5">₹1,60,400</td><td className="px-3 py-2.5">₹4.81 crore</td><td className="px-3 py-2.5">₹6.35 crore</td></tr>
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">25 years</td><td className="px-3 py-2.5">₹2,14,600</td><td className="px-3 py-2.5">₹6.44 crore</td><td className="px-3 py-2.5">₹8.50 crore</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              Prices are assumed to rise 6% a year. To plan for retiring at the usual age, use the <Link href="/calculators/retirement" className="font-semibold text-forest hover:underline">retirement calculator</Link>. To test how long the money lasts, use the <Link href="/calculators/swp" className="font-semibold text-forest hover:underline">SWP calculator</Link>. Our guide on <Link href="/blog/fire-retire-early-india" className="font-semibold text-forest hover:underline">retiring early in India</Link> covers health cover and other costs.
            </p>
          </>
        ),
      }}
      faqs={[
        {
          q: "Is the 4% rule valid for India?",
          a: "It is only a rough guide. It comes from US returns and a 30-year retirement. India has had higher inflation, and someone who retires at 45 may need the money for 40 to 45 years. Taking out 3% to 3.3% in the first year, which means 30 to 33 times your expenses, leaves more room.",
        },
        {
          q: "What are Lean, Regular, Fat and Coast FIRE?",
          a: "Lean FIRE covers only basic expenses. Regular FIRE covers your present lifestyle. Fat FIRE covers a higher one. Coast FIRE means you have saved enough that growth alone can reach the target by retirement, so you only need to earn your current expenses.",
        },
        {
          q: "Should I include EPF and NPS in my current savings?",
          a: "Include them, but check when you can use the money. EPF is paid in full on retirement, and there are rules for taking it out earlier. NPS usually requires part of the money to buy a pension. If you stop work at 45, you need other savings for the years before these pay out.",
        },
        {
          q: "What happens to my FIRE corpus if markets fall?",
          a: "A fall in the first few years does the most harm, because you sell units at low prices to pay your bills. Keeping 2 to 3 years of expenses in deposits, spending less in bad years or earning a small income can all help.",
        },
        {
          q: "How does inflation affect FIRE planning?",
          a: "It raises the target. ₹60,000 of monthly expenses today becomes about ₹1.62 lakh in 17 years at 6% inflation. Try 7% as well. If your plan works only at 5%, save more or retire later.",
        },
      ]}
    />
  );
}
