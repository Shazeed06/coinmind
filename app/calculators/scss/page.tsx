import Link from "next/link";
import { calcMeta } from "@/lib/seo";
import ScssCalculator from "@/components/calc/ScssCalculator";
import CalcPage from "@/components/calc/CalcPage";
import { Formula, Eq } from "@/components/calc/Formula";
import { DataTable } from "@/components/ui/DataTable";

export const metadata = calcMeta(
  "scss",
  "SCSS Calculator 2026-27: Quarterly Interest at 8.2%",
  "Calculate your quarterly income from the Senior Citizen Savings Scheme at 8.2%. ₹30 lakh pays ₹61,500 a quarter. See tax and early exit rules."
);

export default function Page() {
  return (
    <CalcPage
      slug="scss"
      title="SCSS calculator"
      subtitle="Work out your quarterly income from the Senior Citizen Savings Scheme."
      quickAnswer={{
        title: "Quick answer",
        text: "The Senior Citizen Savings Scheme (SCSS) pays 8.2% a year for accounts opened in October to December 2026. A deposit of ₹15 lakh pays ₹30,750 every quarter. The maximum of ₹30 lakh pays ₹61,500 a quarter, or ₹2,46,000 a year. The deposit is returned after 5 years.",
      }}
      calculator={<ScssCalculator />}
      intro="The SCSS calculator shows the interest paid every quarter, the yearly income and the total over 5 years. SCSS interest is paid out and does not compound. The rate on the day you open the account stays the same for all 5 years."
      how={{
        heading: "SCSS interest by deposit amount",
        body: (
          <>
            <DataTable>
              <table>
                <thead>
                  <tr>
                    <th>Deposit</th>
                    <th>Every quarter</th>
                    <th>Every year</th>
                    <th>In 5 years</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>₹1,00,000</td>
                    <td>₹2,050</td>
                    <td>₹8,200</td>
                    <td>₹41,000</td>
                  </tr>
                  <tr>
                    <td>₹5,00,000</td>
                    <td>₹10,250</td>
                    <td>₹41,000</td>
                    <td>₹2,05,000</td>
                  </tr>
                  <tr>
                    <td>₹10,00,000</td>
                    <td>₹20,500</td>
                    <td>₹82,000</td>
                    <td>₹4,10,000</td>
                  </tr>
                  <tr>
                    <td>₹15,00,000</td>
                    <td>₹30,750</td>
                    <td>₹1,23,000</td>
                    <td>₹6,15,000</td>
                  </tr>
                  <tr>
                    <td>₹30,00,000</td>
                    <td>₹61,500</td>
                    <td>₹2,46,000</td>
                    <td>₹12,30,000</td>
                  </tr>
                </tbody>
              </table>
            </DataTable>
            <Formula>
              <Eq name="Quarterly interest">Deposit × rate ÷ 4</Eq>
            </Formula>
            <h3 className="pt-3 font-display text-xl text-ink">Who can open an SCSS account</h3>
            <ul className="list-disc space-y-1.5 pl-5">
              <li>Anyone aged 60 or above.</li>
              <li>People aged 55 to 60 who have retired, if they invest their retirement benefits within the time the scheme allows.</li>
              <li>Retired defence staff from the age of 50, under the same condition.</li>
            </ul>
            <p>
              You can deposit ₹1,000 to ₹30 lakh in total across all your SCSS accounts. A husband and wife can each deposit up to ₹30 lakh if both are eligible.
            </p>
            <h3 className="pt-3 font-display text-xl text-ink">Tax on SCSS interest</h3>
            <p>
              SCSS interest is added to your income and taxed at your slab rate. The bank or post office deducts 10% TDS once your interest crosses ₹1,00,000 in a year. That happens with a deposit of more than about ₹12.2 lakh at 8.2%. If your tax for the year is nil, submit Form 121 to avoid TDS. The deposit counts under Section 80C, up to ₹1.5 lakh, only in the old regime.
            </p>
            <h3 className="pt-3 font-display text-xl text-ink">Closing SCSS early</h3>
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
                    <td>Interest already paid is taken back</td>
                  </tr>
                  <tr>
                    <td>After 1 year, before 2 years</td>
                    <td>1.5% of the deposit</td>
                  </tr>
                  <tr>
                    <td>After 2 years, before 5 years</td>
                    <td>1% of the deposit</td>
                  </tr>
                </tbody>
              </table>
            </DataTable>
            <p>
              After 5 years you can extend the account in blocks of 3 years. An extended account can be closed after one year without a charge.
            </p>
            <p>
              Related pages: <Link href="/blog/senior-citizen-savings-scheme-2026" className="text-forest font-medium hover:underline">SCSS rules in detail</Link>, <Link href="/calculators/post-office-mis" className="text-forest font-medium hover:underline">Post Office MIS calculator</Link>, <Link href="/calculators/fd" className="text-forest font-medium hover:underline">FD calculator</Link> and <Link href="/calculators/tds" className="text-forest font-medium hover:underline">TDS calculator</Link>.
            </p>
          </>
        ),
      }}
      faqs={[
        {
          q: "Will my SCSS rate change if the government cuts rates?",
          a: "No. The rate is fixed on the day you open the account and stays the same for 5 years. If you extend the account, the rate on the date of extension applies.",
        },
        {
          q: "Is SCSS better than a senior citizen FD?",
          a: "SCSS is backed by the central government and pays a fixed 8.2% now. A bank FD can have a term of your choice, but deposit insurance covers only ₹5 lakh per person per bank. Compare the rate, the lock-in and when the interest is paid.",
        },
        {
          q: "Can I get SCSS interest every month?",
          a: "No. SCSS pays every quarter. The Post Office Monthly Income Scheme pays monthly, at a lower rate of 7.4%.",
        },
        {
          q: "Can I open a joint SCSS account?",
          a: "Yes, only with your husband or wife. The whole deposit is treated as the first holder's, so the ₹30 lakh limit is not doubled in one joint account.",
        },
      ]}
      sources={[
        { label: "National Savings Institute: SCSS interest rates", href: "https://www.nsiindia.gov.in/InternalPage.aspx?Id_Pk=181" },
        { label: "Indian Overseas Bank: small savings scheme rules", href: "https://www.iob.bank.in/en/small-savings-schemes" },
      ]}
    />
  );
}
