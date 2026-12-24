import { calcMeta } from "@/lib/seo";
import CalcPage from "@/components/calc/CalcPage";
import Link from "next/link";
import FinancialHealthCalculator from "@/components/calc/FinancialHealthCalculator";

export const metadata = calcMeta(
  "financial-health",
  "Financial Health Score Calculator: Free Money Checkup",
  "Score your money from 0 to 100 on savings, emergency fund, EMIs, investing and insurance. See your grade and which part to fix first."
);

export default function Page() {
  return (
    <CalcPage
      slug="financial-health"
      title="Financial Health Score Calculator"
      subtitle="Enter 10 details and get a score out of 100 with a grade from A to D."
      calculator={<FinancialHealthCalculator />}
      sources={[
        { label: "SEBI - Investor education", href: "https://investor.sebi.gov.in" },
      ]}
      quickAnswer={{
        title: "How is a financial health score worked out?",
        text: "This calculator gives points for five things: savings rate (25), emergency fund (20), EMI burden (20), investing (20) and insurance (15). The total is out of 100. A score of 80 or more is grade A, 60 to 79 is B, 40 to 59 is C and below 40 is D.",
      }}
      intro="This is our own scoring method for a quick yearly check. It is not a credit score, and no bank uses it. Enter monthly figures, and use take-home pay for income."
      how={{
        heading: "How the score is calculated",
        body: (
          <>
            <p>You get full marks in each part when you reach these levels:</p>
            <ul className="list-disc pl-5 space-y-1 text-sm">
              <li><strong>Savings rate (25 points):</strong> you save 30% or more of your income</li>
              <li><strong>Emergency fund (20 points):</strong> it covers 6 months or more of expenses</li>
              <li><strong>EMI burden (20 points):</strong> EMIs take less than 20% of your income</li>
              <li><strong>Investing (20 points):</strong> you invest 20% or more of your income</li>
              <li><strong>Insurance (15 points):</strong> 8 for health cover and 7 for term life cover</li>
            </ul>
            <p>
              To raise a low part of the score, start with the <Link href="/calculators/goal-emergency-fund" className="font-semibold text-forest hover:underline">emergency fund calculator</Link>, check your loans in the <Link href="/calculators/emi" className="font-semibold text-forest hover:underline">EMI calculator</Link>, and add up what you own and owe in the <Link href="/calculators/net-worth" className="font-semibold text-forest hover:underline">net worth calculator</Link>.
            </p>
          </>
        ),
      }}
      faqs={[
        {
          q: "What is a good financial health score?",
          a: "On this scale, 80 or more is excellent and 60 to 79 is good. The parts matter more than the total. A score of 70 with no health insurance still leaves a serious gap.",
        },
        {
          q: "What savings rate should I aim for?",
          a: "A common guide is 20% to 30% of take-home pay. If that is not possible yet, start with 10% and raise it when your pay goes up. A transfer on salary day makes it easier to keep.",
        },
        {
          q: "How much emergency fund do I need?",
          a: "Three to six months of expenses, including EMIs. Aim for more if you are self-employed or the only earner. Keep it in a savings account, a deposit you can break or a liquid fund.",
        },
        {
          q: "How much of my income should go to EMIs?",
          a: "Under 20% of income gets full marks here. Lenders often accept EMIs of up to 40% to 50% of take-home pay, but at that level a job loss or a rate rise is hard to handle.",
        },
        {
          q: "Why is insurance a part of financial health?",
          a: "One hospital bill can use up years of savings. Health cover protects against that. Term life cover matters if someone depends on your income. If nobody does, losing the 7 points for it is not a problem.",
        },
      ]}
    />
  );
}
