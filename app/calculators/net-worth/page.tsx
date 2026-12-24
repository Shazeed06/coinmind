import { calcMeta } from "@/lib/seo";
import CalcPage from "@/components/calc/CalcPage";
import Link from "next/link";
import NetWorthCalculator from "@/components/calc/NetWorthCalculator";
import { Formula, Eq } from "@/components/calc/Formula";

export const metadata = calcMeta(
  "net-worth",
  "Net Worth Calculator India: Assets Minus Liabilities",
  "Add up what you own and subtract what you owe to find your net worth. Covers savings, EPF, mutual funds, gold, home and loans. Free, no sign-up."
);

export default function Page() {
  return (
    <CalcPage
      slug="net-worth"
      title="Net Worth Calculator"
      subtitle="List what you own and what you owe to see where you stand."
      calculator={<NetWorthCalculator />}
      sources={[
        { label: "EPFO - Member services", href: "https://www.epfindia.gov.in" },
        { label: "SEBI - Investor education", href: "https://investor.sebi.gov.in" },
      ]}
      quickAnswer={{
        title: "How do I calculate my net worth?",
        text: "Add the current value of everything you own, then subtract everything you owe. If you have ₹12 lakh in savings and EPF, a home worth ₹60 lakh and a home loan of ₹40 lakh, your net worth is ₹32 lakh. Use today's value, not the price you paid.",
        formula: "Net worth = assets − liabilities",
      }}
      intro="Change the sample rows below or add your own. Nothing you enter is sent to us. Your net worth on one day matters less than whether it rises from year to year."
      how={{
        heading: "How net worth is calculated",
        body: (
          <>
            <p>The calculation has one step:</p>
            <Formula>
              <Eq name="Net worth">total assets − total liabilities</Eq>
            </Formula>
            <p>
              <strong>Assets:</strong> bank balances, deposits, mutual funds, shares,
              EPF, PPF, NPS, gold, property and vehicles.
            </p>
            <p>
              <strong>Liabilities:</strong> what is left to pay on home, car, personal
              and education loans, credit cards and pay-later accounts.
            </p>
            <p>
              For a home, use a price you could realistically sell it for today.
              For gold, use the current rate without making charges.
            </p>
            <p>
              See the <Link href="/glossary/net-worth" className="font-semibold text-forest hover:underline">meaning of net worth</Link> for more examples. To check savings, debt and insurance together, use the <Link href="/calculators/financial-health" className="font-semibold text-forest hover:underline">financial health calculator</Link>.
            </p>
          </>
        ),
      }}
      faqs={[
        {
          q: "What is a good net worth at my age?",
          a: "There is no official figure. One rule of thumb, from the US book The Millionaire Next Door, is age × yearly income ÷ 10. For a 30-year-old earning ₹10 lakh, it gives ₹30 lakh, which is too high for most people early in a career. Compare with your own figure last year instead.",
        },
        {
          q: "Should I include my house in net worth?",
          a: "Yes, at today's value, with the home loan left to pay listed as a liability. Since you cannot spend the home you live in, also look at your net worth without it.",
        },
        {
          q: "Should I include my EPF in net worth?",
          a: "Yes. It is your money, even if you cannot use it yet. You can see the balance in your passbook on the EPFO member portal.",
        },
        {
          q: "How often should I calculate my net worth?",
          a: "Once or twice a year is enough for most people. Pick a fixed date, such as 31 March, so that you compare like with like.",
        },
        {
          q: "What does a negative net worth mean?",
          a: "You owe more than you own. This is common soon after an education loan. Pay the costliest debt first, usually credit cards and personal loans, and keep a small emergency fund so you do not borrow again.",
        },
      ]}
    />
  );
}
