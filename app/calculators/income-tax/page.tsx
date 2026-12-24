import Link from "next/link";
import { calcMeta } from "@/lib/seo";
import IncomeTaxCalculator from "@/components/calc/IncomeTaxCalculator";
import CalcPage from "@/components/calc/CalcPage";
import { DataTable } from "@/components/ui/DataTable";

export const metadata = calcMeta(
  "income-tax",
  "Income Tax Calculator FY 2026-27: New vs Old Regime",
  "Enter your salary and deductions to compare income tax in the new and old regimes for FY 2026-27, with slabs, surcharge and worked examples."
);

export default function Page() {
  return (
    <CalcPage
      slug="income-tax"
      title="Income tax calculator"
      subtitle="Compare your tax in the new and old regimes for FY 2026-27."
      quickAnswer={{
        title: "Quick answer",
        text: "In the new tax regime for FY 2026-27, a salaried person pays no income tax up to a salary of ₹12,75,000. A salary of ₹15 lakh has tax of ₹97,500 and ₹20 lakh has ₹1,92,400, including 4% cess. The old regime costs less only if your deductions are large.",
        formula: "Tax = slab tax − 87A rebate + surcharge + 4% cess",
      }}
      calculator={<IncomeTaxCalculator />}
      intro="The income tax calculator is for salaried people below 60. It takes off the standard deduction for you, applies the slabs, the Section 87A rebate, surcharge above ₹50 lakh and 4% cess, and shows which regime has the lower tax."
      how={{
        heading: "Income tax slabs for FY 2026-27",
        body: (
          <>
            <DataTable>
              <table>
                <thead>
                  <tr>
                    <th>Taxable income</th>
                    <th>New regime rate</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Up to ₹4 lakh</td>
                    <td>Nil</td>
                  </tr>
                  <tr>
                    <td>₹4 lakh to ₹8 lakh</td>
                    <td>5%</td>
                  </tr>
                  <tr>
                    <td>₹8 lakh to ₹12 lakh</td>
                    <td>10%</td>
                  </tr>
                  <tr>
                    <td>₹12 lakh to ₹16 lakh</td>
                    <td>15%</td>
                  </tr>
                  <tr>
                    <td>₹16 lakh to ₹20 lakh</td>
                    <td>20%</td>
                  </tr>
                  <tr>
                    <td>₹20 lakh to ₹24 lakh</td>
                    <td>25%</td>
                  </tr>
                  <tr>
                    <td>Above ₹24 lakh</td>
                    <td>30%</td>
                  </tr>
                </tbody>
              </table>
            </DataTable>
            <DataTable>
              <table>
                <thead>
                  <tr>
                    <th>Taxable income</th>
                    <th>Old regime rate (below 60)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Up to ₹2.5 lakh</td>
                    <td>Nil</td>
                  </tr>
                  <tr>
                    <td>₹2.5 lakh to ₹5 lakh</td>
                    <td>5%</td>
                  </tr>
                  <tr>
                    <td>₹5 lakh to ₹10 lakh</td>
                    <td>20%</td>
                  </tr>
                  <tr>
                    <td>Above ₹10 lakh</td>
                    <td>30%</td>
                  </tr>
                </tbody>
              </table>
            </DataTable>
            <p>
              In the old regime the nil slab is ₹3 lakh from age 60 and ₹5 lakh from age 80. The new regime slabs are the same at every age.
            </p>
            <h3 className="pt-3 font-display text-xl text-ink">How income tax is worked out</h3>
            <ul className="list-disc space-y-1.5 pl-5">
              <li>Take off the standard deduction: ₹75,000 in the new regime, ₹50,000 in the old.</li>
              <li>In the old regime, also take off deductions such as 80C, 80D, exempt HRA and home loan interest.</li>
              <li>Apply the slab rates.</li>
              <li>Apply the Section 87A rebate. It cancels the tax on taxable income up to ₹12 lakh in the new regime and ₹5 lakh in the old.</li>
              <li>Add surcharge if taxable income is above ₹50 lakh.</li>
              <li>Add 4% health and education cess.</li>
            </ul>
            <p>
              For a salary of ₹15 lakh in the new regime, taxable income is ₹14,25,000. The slab tax is ₹20,000 + ₹40,000 + ₹33,750 = ₹93,750. With 4% cess the tax is ₹97,500.
            </p>
            <h3 className="pt-3 font-display text-xl text-ink">Income tax by salary: new and old regimes</h3>
            <DataTable>
              <table>
                <thead>
                  <tr>
                    <th>Salary</th>
                    <th>New regime tax</th>
                    <th>Old regime tax, ₹2 lakh deductions</th>
                    <th>Deductions needed for the old regime to match</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>₹10 lakh</td>
                    <td>₹0</td>
                    <td>₹65,000</td>
                    <td>₹4,50,000</td>
                  </tr>
                  <tr>
                    <td>₹12.75 lakh</td>
                    <td>₹0</td>
                    <td>₹1,24,800</td>
                    <td>₹7,25,000</td>
                  </tr>
                  <tr>
                    <td>₹13 lakh</td>
                    <td>₹26,000</td>
                    <td>₹1,32,600</td>
                    <td>₹6,87,500</td>
                  </tr>
                  <tr>
                    <td>₹15 lakh</td>
                    <td>₹97,500</td>
                    <td>₹1,95,000</td>
                    <td>₹5,44,000</td>
                  </tr>
                  <tr>
                    <td>₹20 lakh</td>
                    <td>₹1,92,400</td>
                    <td>₹3,51,000</td>
                    <td>₹7,08,500</td>
                  </tr>
                  <tr>
                    <td>₹25 lakh</td>
                    <td>₹3,19,800</td>
                    <td>₹5,07,000</td>
                    <td>₹8,00,000</td>
                  </tr>
                </tbody>
              </table>
            </DataTable>
            <p>
              The last column does not count the old regime&apos;s own ₹50,000 standard deduction. See the <Link href="/tax-regime-break-even" className="text-forest font-medium hover:underline">regime break-even table</Link> for more salaries.
            </p>
            <h3 className="pt-3 font-display text-xl text-ink">Salary just above ₹12.75 lakh</h3>
            <p>
              A salary slightly above ₹12.75 lakh does not lead to a sudden tax bill of ₹60,000 or more. Marginal relief limits the tax, before cess, to the amount by which taxable income exceeds ₹12 lakh. At a salary of ₹13 lakh the tax is ₹25,000 plus cess, or ₹26,000.
            </p>
            <p>
              Related pages: <Link href="/calculators/zero-tax-salary" className="text-forest font-medium hover:underline">zero tax salary calculator</Link>, <Link href="/calculators/hra" className="text-forest font-medium hover:underline">HRA calculator</Link>, <Link href="/calculators/take-home-salary" className="text-forest font-medium hover:underline">take-home salary calculator</Link>, <Link href="/income-tax/15-lakh" className="text-forest font-medium hover:underline">tax on a ₹15 lakh salary</Link> and <Link href="/research/income-tax-slabs-history" className="text-forest font-medium hover:underline">tax slab history</Link>.
            </p>
          </>
        ),
      }}
      faqs={[
        {
          q: "Which deductions are allowed in the new tax regime?",
          a: "The new regime allows the ₹75,000 standard deduction and your employer's NPS contribution up to 14% of basic pay plus DA. It does not allow 80C, 80D, HRA or interest on a home loan for a house you live in.",
        },
        {
          q: "Can I switch between the old and new regimes every year?",
          a: "Yes, if you have no business income. Choose the old regime in a return filed by the due date, which is 31 July for most salaried people. If you file late, you are taxed under the new regime.",
        },
        {
          q: "Is the ₹12 lakh tax-free limit for all income?",
          a: "No. The rebate covers only income taxed at slab rates. Capital gains on shares and crypto gains are taxed at their own rates even when your total income is below ₹12 lakh.",
        },
        {
          q: "What is the surcharge on high incomes?",
          a: "Surcharge is an extra charge on the tax. It is 10% when taxable income is above ₹50 lakh, 15% above ₹1 crore and 25% above ₹2 crore. The old regime has a further 37% rate above ₹5 crore.",
        },
        {
          q: "Is income tax different from TDS?",
          a: "TDS is income tax collected in advance by your employer or bank. When you file your return, TDS is taken off your total tax, and any extra is refunded.",
        },
      ]}
      sources={[
        { label: "Income Tax Department", href: "https://www.incometax.gov.in" },
        { label: "Income-tax Act, 2025 and Rules, 2026", href: "https://www.incometaxindia.gov.in" },
        { label: "Union Budget and Finance Act", href: "https://www.indiabudget.gov.in" },
      ]}
    />
  );
}
