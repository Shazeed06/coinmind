import Link from "next/link";
import { calcMeta } from "@/lib/seo";
import PostOfficeMisCalculator from "@/components/calc/PostOfficeMisCalculator";
import CalcPage from "@/components/calc/CalcPage";
import { Formula, Eq } from "@/components/calc/Formula";
import { DataTable } from "@/components/ui/DataTable";

export const metadata = calcMeta(
  "post-office-mis",
  "Post Office MIS Calculator 2026-27: Monthly Income at 7.4%",
  "See your monthly income from the Post Office Monthly Income Scheme at 7.4%. ₹9 lakh pays ₹5,550 a month and a joint ₹15 lakh pays ₹9,250."
);

export default function Page() {
  return (
    <CalcPage
      slug="post-office-mis"
      title="Post Office MIS calculator"
      subtitle="Find the monthly income from a single or joint MIS account."
      quickAnswer={{
        title: "Quick answer",
        text: "The Post Office Monthly Income Scheme (MIS) pays 7.4% a year for accounts opened in October to December 2026. A single account can hold ₹9 lakh and pays ₹5,550 a month. A joint account can hold ₹15 lakh and pays ₹9,250 a month. Your deposit is returned after 5 years.",
      }}
      calculator={<PostOfficeMisCalculator />}
      intro="The Post Office MIS calculator shows your monthly income, yearly income and total interest over 5 years. The interest is paid out every month and does not compound. The rate on the day you open the account stays the same for the full 5 years."
      how={{
        heading: "Monthly income from Post Office MIS",
        body: (
          <>
            <DataTable>
              <table>
                <thead>
                  <tr>
                    <th>Deposit</th>
                    <th>Monthly income</th>
                    <th>Yearly income</th>
                    <th>In 5 years</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>₹1,00,000</td>
                    <td>₹617</td>
                    <td>₹7,400</td>
                    <td>₹37,000</td>
                  </tr>
                  <tr>
                    <td>₹3,00,000</td>
                    <td>₹1,850</td>
                    <td>₹22,200</td>
                    <td>₹1,11,000</td>
                  </tr>
                  <tr>
                    <td>₹5,00,000</td>
                    <td>₹3,083</td>
                    <td>₹37,000</td>
                    <td>₹1,85,000</td>
                  </tr>
                  <tr>
                    <td>₹9,00,000</td>
                    <td>₹5,550</td>
                    <td>₹66,600</td>
                    <td>₹3,33,000</td>
                  </tr>
                  <tr>
                    <td>₹15,00,000</td>
                    <td>₹9,250</td>
                    <td>₹1,11,000</td>
                    <td>₹5,55,000</td>
                  </tr>
                </tbody>
              </table>
            </DataTable>
            <p>
              The ₹15 lakh row is possible only in a joint account.
            </p>
            <Formula>
              <Eq name="Monthly income">Deposit × rate ÷ 12</Eq>
            </Formula>
            <h3 className="pt-3 font-display text-xl text-ink">Tax on MIS income</h3>
            <p>
              MIS interest is added to your income and taxed at your slab rate. The deposit does not count under Section 80C in any regime. The scheme suits people who need a monthly payment more than a tax benefit.
            </p>
            <h3 className="pt-3 font-display text-xl text-ink">Closing an MIS account early</h3>
            <DataTable>
              <table>
                <thead>
                  <tr>
                    <th>When you close</th>
                    <th>What you lose</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Within 1 year</td>
                    <td>Not allowed</td>
                  </tr>
                  <tr>
                    <td>After 1 year, before 3 years</td>
                    <td>2% of the deposit</td>
                  </tr>
                  <tr>
                    <td>After 3 years, before 5 years</td>
                    <td>1% of the deposit</td>
                  </tr>
                </tbody>
              </table>
            </DataTable>
            <p>
              After 5 years the account does not renew by itself at the old rate. You take the deposit back, and can open a new account at the rate of that day.
            </p>
            <h3 className="pt-3 font-display text-xl text-ink">MIS, SCSS or an FD for regular income</h3>
            <p>
              SCSS pays more, 8.2%, but only every quarter and mainly to people aged 60 or above. MIS has no age condition for adults. A bank FD with monthly payout has no ₹9 lakh limit, but the rate is set by the bank. Compare them with the <Link href="/calculators/scss" className="text-forest font-medium hover:underline">SCSS calculator</Link> and the <Link href="/calculators/fd" className="text-forest font-medium hover:underline">FD calculator</Link>.
            </p>
            <p>
              Related pages: <Link href="/calculators/rd" className="text-forest font-medium hover:underline">RD calculator</Link>, <Link href="/calculators/nsc" className="text-forest font-medium hover:underline">NSC calculator</Link> and <Link href="/calculators/swp" className="text-forest font-medium hover:underline">SWP calculator</Link>.
            </p>
          </>
        ),
      }}
      faqs={[
        {
          q: "Can I put MIS income into an RD?",
          a: "Yes. You can have the monthly interest credited to a savings account and set up an RD from it. The post office RD pays 6.7% now. ₹5,550 a month in an RD for 5 years grows to about ₹3.96 lakh.",
        },
        {
          q: "What happens if I do not collect the monthly interest?",
          a: "It stays in the account and earns no extra interest. Ask for automatic credit to your savings account.",
        },
        {
          q: "Can I open more than one MIS account?",
          a: "Yes, but your total share in all accounts cannot be more than ₹9 lakh. In a joint account each holder is counted as having an equal share.",
        },
        {
          q: "Is the MIS deposit safe?",
          a: "Yes. It is a central government scheme, so the deposit and the interest are backed by the government.",
        },
      ]}
      sources={[
        { label: "National Savings Institute: MIS interest rates", href: "https://www.nsiindia.gov.in/InternalPage.aspx?Id_Pk=183" },
        { label: "Indian Overseas Bank: small savings scheme rules", href: "https://www.iob.bank.in/en/small-savings-schemes" },
      ]}
    />
  );
}
