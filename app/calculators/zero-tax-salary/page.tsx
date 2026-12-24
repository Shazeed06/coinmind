import Link from "next/link";
import { calcMeta } from "@/lib/seo";
import ZeroTaxSalaryCalculator from "@/components/calc/ZeroTaxSalaryCalculator";
import CalcPage from "@/components/calc/CalcPage";
import { DataTable } from "@/components/ui/DataTable";

export const metadata = calcMeta(
  "zero-tax-salary",
  "Zero Tax Salary Calculator: How to Pay No Tax, 2026-27",
  "Check if your salary is tax-free in FY 2026-27. See the ₹12.75 lakh limit, the effect of employer NPS and the deductions the old regime needs."
);

export default function Page() {
  return (
    <CalcPage
      slug="zero-tax-salary"
      title="Zero tax salary calculator"
      subtitle="Find out if your salary has zero income tax, and what it would take."
      quickAnswer={{
        title: "Quick answer",
        text: "A salary of up to ₹12,75,000 has zero income tax in the new regime for FY 2026-27, with no investments needed. The ₹75,000 standard deduction brings it to ₹12 lakh, and the Section 87A rebate cancels the tax. In the old regime, taxable income must be ₹5 lakh or less.",
      }}
      calculator={<ZeroTaxSalaryCalculator />}
      intro="The zero tax salary calculator checks both regimes with your deductions. If your tax is not zero, it shows how much more in deductions the old regime would need, which is often more than most people can claim."
      how={{
        heading: "Highest salary with zero income tax",
        body: (
          <>
            <DataTable>
              <table>
                <thead>
                  <tr>
                    <th>Tax regime</th>
                    <th>Taxable income limit for zero tax</th>
                    <th>Salary with only the standard deduction</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>New regime</td>
                    <td>₹12,00,000</td>
                    <td>₹12,75,000</td>
                  </tr>
                  <tr>
                    <td>Old regime (below 60)</td>
                    <td>₹5,00,000</td>
                    <td>₹5,50,000</td>
                  </tr>
                </tbody>
              </table>
            </DataTable>
            <h3 className="pt-3 font-display text-xl text-ink">Deductions the old regime needs for zero tax</h3>
            <DataTable>
              <table>
                <thead>
                  <tr>
                    <th>Salary</th>
                    <th>New regime tax</th>
                    <th>Old regime deductions needed for zero tax</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>₹8 lakh</td>
                    <td>₹0</td>
                    <td>₹2,50,000</td>
                  </tr>
                  <tr>
                    <td>₹10 lakh</td>
                    <td>₹0</td>
                    <td>₹4,50,000</td>
                  </tr>
                  <tr>
                    <td>₹12.75 lakh</td>
                    <td>₹0</td>
                    <td>₹7,25,000</td>
                  </tr>
                  <tr>
                    <td>₹15 lakh</td>
                    <td>₹97,500</td>
                    <td>₹9,50,000</td>
                  </tr>
                </tbody>
              </table>
            </DataTable>
            <p>
              These amounts are over and above the ₹50,000 standard deduction. The usual limits are ₹1.5 lakh for 80C, ₹50,000 for your own NPS, ₹25,000 to ₹1 lakh for health insurance and ₹2 lakh for interest on a home you live in. Exempt HRA comes on top if you pay rent.
            </p>
            <p>
              Up to ₹12.75 lakh there is no reason to use the old regime only to reach zero tax, because the new regime already gives it.
            </p>
            <h3 className="pt-3 font-display text-xl text-ink">How employer NPS can raise the zero-tax limit</h3>
            <p>
              Your employer&apos;s NPS contribution is deducted in the new regime too, up to 14% of basic pay plus DA. Suppose your salary is ₹13,70,000, including an employer NPS contribution of ₹95,900, and your basic pay is ₹6,85,000. Take off ₹95,900 and ₹75,000. Taxable income is ₹11,99,100, so the tax is zero. The NPS money is locked in for retirement, and your employer must offer this option.
            </p>
            <h3 className="pt-3 font-display text-xl text-ink">If your salary is just above ₹12.75 lakh</h3>
            <p>
              Marginal relief keeps the tax small. At a salary of ₹12,76,000, taxable income is ₹1,000 above the limit, so the tax is ₹1,000 plus 4% cess, or ₹1,040. The relief ends at a salary of about ₹13.45 lakh, after which normal slab tax applies.
            </p>
            <p>
              Related pages: <Link href="/calculators/income-tax" className="text-forest font-medium hover:underline">income tax calculator</Link>, <Link href="/tax-regime-break-even" className="text-forest font-medium hover:underline">regime break-even table</Link>, <Link href="/calculators/nps" className="text-forest font-medium hover:underline">NPS calculator</Link> and <Link href="/calculators/hra" className="text-forest font-medium hover:underline">HRA calculator</Link>.
            </p>
          </>
        ),
      }}
      faqs={[
        {
          q: "Do I have to file a return if my tax is zero?",
          a: "Usually yes. A return is needed when your income before the rebate is above the basic limit, which is ₹4 lakh in the new regime. Zero tax after the rebate does not remove the duty to file.",
        },
        {
          q: "Does zero tax cover capital gains?",
          a: "No. The Section 87A rebate does not cancel tax on gains taxed at special rates, such as profit on shares or crypto. You may owe tax on those gains even if your salary is below ₹12.75 lakh.",
        },
        {
          q: "Is the limit ₹12 lakh or ₹12.75 lakh?",
          a: "The limit is ₹12 lakh of taxable income. Salaried people and pensioners get a ₹75,000 standard deduction, so for them it works out to ₹12.75 lakh. A freelancer does not get the standard deduction.",
        },
        {
          q: "Will my employer still deduct TDS?",
          a: "No TDS is due if your estimated tax for the year is zero. Tell your employer which regime you choose at the start of the year, and report other income such as bank interest.",
        },
      ]}
      sources={[
        { label: "Income Tax Department", href: "https://www.incometax.gov.in" },
        { label: "Income-tax Act, 2025 and Rules, 2026", href: "https://www.incometaxindia.gov.in" },
      ]}
    />
  );
}
