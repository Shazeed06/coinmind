import Link from "next/link";
import { calcMeta } from "@/lib/seo";
import RetirementCalculator from "@/components/calc/RetirementCalculator";
import CalcPage from "@/components/calc/CalcPage";
import { Formula, Eq, Pow } from "@/components/calc/Formula";
import { DataTable } from "@/components/ui/DataTable";

export const metadata = calcMeta(
  "retirement",
  "Retirement Calculator India: How Much Do You Need?",
  "Find the retirement corpus you need in India after inflation, and the monthly investment to reach it. See results by starting age."
);

export default function Page() {
  return (
    <CalcPage
      slug="retirement"
      title="Retirement calculator"
      subtitle="Estimate the money you need to retire and how much to invest each month."
      quickAnswer={{
        title: "Quick answer",
        text: "If you are 30 and spend ₹50,000 a month, you need about ₹7.7 crore to retire at 60 and live until 85. That needs about ₹21,900 a month. This assumes 6% inflation, a 12% return before retirement and 7% after. Change any of these to fit you.",
      }}
      calculator={<RetirementCalculator />}
      intro="The retirement calculator first raises today's expenses by inflation. It then finds the corpus that can pay those expenses, rising every year, until the age you choose. Last, it finds the monthly investment needed, after counting the savings you already have."
      how={{
        heading: "How the retirement corpus is worked out",
        body: (
          <>
            <Formula>
              <Eq name="Expense at retirement">Expense today × (1 + inflation)<Pow>years to retirement</Pow></Eq>
            </Formula>
            <p>
              ₹50,000 a month today becomes ₹2,87,175 a month in 30 years at 6% inflation. The corpus has to cover 25 years of that, with the expense still rising by 6% each year and the remaining money earning 7%.
            </p>
            <p>
              The return after retirement is set lower than the return before it. Retired people usually keep more money in deposits and bonds, because they cannot wait for a fall in the share market to recover.
            </p>
            <h3 className="pt-3 font-display text-xl text-ink">Monthly investment by starting age</h3>
            <p>
              This table assumes ₹50,000 of monthly expenses today, retirement at 60 and life until 85, with no savings yet.
            </p>
            <DataTable>
              <table>
                <thead>
                  <tr>
                    <th>Start at</th>
                    <th>Corpus needed at 60</th>
                    <th>Monthly investment</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>25</td>
                    <td>₹10.32 crore</td>
                    <td>₹15,895</td>
                  </tr>
                  <tr>
                    <td>30</td>
                    <td>₹7.71 crore</td>
                    <td>₹21,856</td>
                  </tr>
                  <tr>
                    <td>35</td>
                    <td>₹5.76 crore</td>
                    <td>₹30,380</td>
                  </tr>
                  <tr>
                    <td>40</td>
                    <td>₹4.31 crore</td>
                    <td>₹43,116</td>
                  </tr>
                </tbody>
              </table>
            </DataTable>
            <p>
              The corpus is smaller for a later start only because there are fewer years of inflation before 60. The monthly amount still doubles if you start at 40 instead of 30.
            </p>
            <h3 className="pt-3 font-display text-xl text-ink">What to count as retirement savings</h3>
            <p>
              Add your EPF, PPF, NPS and long-term mutual funds in the &quot;savings you have now&quot; box. Leave out your home and your emergency fund. To project each of these, use the <Link href="/calculators/epf" className="text-forest font-medium hover:underline">EPF calculator</Link>, <Link href="/calculators/ppf" className="text-forest font-medium hover:underline">PPF calculator</Link> and <Link href="/calculators/nps" className="text-forest font-medium hover:underline">NPS calculator</Link>. To plan withdrawals after retirement, use the <Link href="/calculators/swp" className="text-forest font-medium hover:underline">SWP calculator</Link>. If you want to stop work early, see the <Link href="/calculators/fire" className="text-forest font-medium hover:underline">FIRE calculator</Link>.
            </p>
          </>
        ),
      }}
      faqs={[
        {
          q: "Is a 12% return before retirement realistic?",
          a: "It is an assumption for a mix with mostly shares, not a promise. Returns can be much lower over some periods. Run the calculator again at 9% or 10% to see how much more you would have to invest.",
        },
        {
          q: "What if I still have a home loan or children's fees?",
          a: "Leave out costs that will end before you retire, such as a home loan EMI or school fees. Add costs that may go up, such as health care and travel.",
        },
        {
          q: "Does the calculator count my pension?",
          a: "No. If you expect a pension or rent, take that amount off your monthly expenses before you enter them, in today's money.",
        },
        {
          q: "What inflation rate should I use?",
          a: "6% is a common planning figure. The Reserve Bank of India's target for inflation is 4%, with a range of 2% to 6%. Medical costs often rise faster than general prices.",
        },
      ]}
      sources={[
        { label: "Reserve Bank of India", href: "https://www.rbi.org.in" },
        { label: "EPFO", href: "https://www.epfindia.gov.in" },
        { label: "NPS Trust", href: "https://npstrust.org.in" },
      ]}
    />
  );
}
