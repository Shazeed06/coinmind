import { calcMeta } from "@/lib/seo";
import ZeroTaxSalaryCalculator from "@/components/calc/ZeroTaxSalaryCalculator";
import CalcPage from "@/components/calc/CalcPage";
import Link from "next/link";

export const metadata = calcMeta(
  "zero-tax-salary",
  "Zero Tax Salary Calculator: ₹0 Tax up to ₹12.75 Lakh (FY 2026-27)",
  "Salaried income up to ₹12.75 lakh is tax-free in the new regime for FY 2026-27. Check your own salary, compare the old regime and see what happens just above the limit.",
  "Tax"
);

export default function Page() {
  return (
    <CalcPage
      slug="zero-tax-salary"
      title="Zero Tax Salary Calculator India"
      subtitle="Check whether your salary is tax-free in FY 2026-27, and which regime costs you less."
      calculator={<ZeroTaxSalaryCalculator />}
      intro="For FY 2026-27, a salaried person pays no income tax on a gross salary of up to ₹12.75 lakh in the new tax regime. No investments are needed: the ₹75,000 standard deduction brings taxable income to ₹12 lakh, and the Section 87A rebate cancels the tax on that. The old regime can also reach ₹0, but only if deductions bring taxable income down to ₹5 lakh. Enter your salary to see both."
      how={{
        heading: "How ₹0 tax works in each regime",
        body: (
          <>
            <p>
              Under the Indian Income Tax Act, you do not pay tax if your net taxable income is reduced to or below the <strong>Section 87A rebate threshold</strong>:
            </p>
            <ul className="list-disc pl-5 my-2 space-y-1 text-ink-soft">
              <li><strong>New regime:</strong> taxable income up to ₹12,00,000 gets a full rebate. Add the ₹75,000 standard deduction and a salary of up to <strong>₹12,75,000 pays ₹0</strong>.</li>
              <li><strong>Old regime:</strong> taxable income up to ₹5,00,000 gets a full rebate. To pay nothing on ₹10,00,000 or ₹12,00,000 you have to claim enough deductions to get down to ₹5,00,000.</li>
            </ul>

            <h3 className="text-lg font-bold text-ink mt-6 mb-2">
              What if you earn slightly more than ₹12.75 lakh?
            </h3>
            <p>
              You do not fall off a cliff. Marginal relief limits the tax to the amount you earn above the limit, plus 4% cess. On a ₹13,00,000 salary, taxable income is ₹12,25,000. Slab tax would be ₹63,750, but relief caps it at ₹25,000, so you pay <strong>₹26,000</strong> with cess. The relief runs out at a salary of about ₹13.46 lakh.
            </p>

            <h3 className="text-lg font-bold text-ink mt-6 mb-2">
              ₹0 tax on a ₹10 lakh salary in the old regime
            </h3>
            <p>
              A ₹10 lakh salary is already tax-free in the new regime. If your employer has you on the old one, you need total deductions and exemptions of <strong>₹5,00,000</strong>:
            </p>

            <div className="overflow-x-auto my-4">
              <table className="w-full text-left text-xs border border-line rounded-xl overflow-hidden">
                <thead className="bg-paper-2 text-ink uppercase tracking-wider font-semibold">
                  <tr>
                    <th className="p-3">Deduction / Section</th>
                    <th className="p-3">Eligible Components</th>
                    <th className="p-3 text-right">Amount Deducted</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line text-ink-soft">
                  <tr>
                    <td className="p-3 font-medium text-ink">Gross Salary (CTC)</td>
                    <td className="p-3">Annual compensation</td>
                    <td className="p-3 text-right font-semibold text-ink">₹10,00,000</td>
                  </tr>
                  <tr>
                    <td className="p-3">Standard Deduction (Sec 16(ia))</td>
                    <td className="p-3">Automatic for all salaried employees</td>
                    <td className="p-3 text-right text-forest">- ₹50,000</td>
                  </tr>
                  <tr>
                    <td className="p-3">Section 80C</td>
                    <td className="p-3">EPF, PPF, ELSS Mutual Funds, Life Insurance</td>
                    <td className="p-3 text-right text-forest">- ₹1,50,000</td>
                  </tr>
                  <tr>
                    <td className="p-3">Section 80CCD(1B) NPS</td>
                    <td className="p-3">National Pension System (Tier-1 self contribution)</td>
                    <td className="p-3 text-right text-forest">- ₹50,000</td>
                  </tr>
                  <tr>
                    <td className="p-3">Section 80D Health Insurance</td>
                    <td className="p-3">₹25k self & family + ₹25k parents</td>
                    <td className="p-3 text-right text-forest">- ₹50,000</td>
                  </tr>
                  <tr>
                    <td className="p-3">Section 10(13A) HRA Exemption</td>
                    <td className="p-3">Rent paid in metro/non-metro</td>
                    <td className="p-3 text-right text-forest">- ₹2,00,000</td>
                  </tr>
                  <tr className="bg-forest/5 font-semibold text-forest">
                    <td className="p-3">Net Taxable Income</td>
                    <td className="p-3">₹10,00,000 - ₹5,00,000 Deductions</td>
                    <td className="p-3 text-right text-base">₹5,00,000</td>
                  </tr>
                  <tr className="bg-paper-2 font-bold text-ink">
                    <td className="p-3">Tax Payable after Sec 87A Rebate</td>
                    <td className="p-3">Rebate of ₹12,500 applied fully</td>
                    <td className="p-3 text-right text-forest text-lg">₹0 (ZERO TAX!)</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h3 className="text-lg font-bold text-ink mt-6 mb-2">
              ₹0 tax on a ₹12 lakh salary in the old regime
            </h3>
            <p>
              This is also tax-free in the new regime with no paperwork. In the old regime you need total deductions of <strong>₹7,00,000</strong>:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-ink-soft">
              <li><strong>Standard Deduction:</strong> ₹50,000</li>
              <li><strong>Section 80C:</strong> ₹1,50,000 (EPF + ELSS / PPF)</li>
              <li><strong>Section 80CCD(1B) NPS:</strong> ₹50,000</li>
              <li><strong>Section 80D Health Insurance:</strong> ₹50,000 (Self + Senior Citizen Parents)</li>
              <li><strong>Section 24(b) Home Loan Interest:</strong> ₹2,00,000</li>
              <li><strong>Section 10(13A) HRA:</strong> ₹2,00,000 (rent receipts submitted to employer)</li>
              <li><strong>Net Taxable Income:</strong> ₹12,00,000 - ₹7,00,000 = <strong>₹5,00,000 → ₹0 Tax!</strong></li>
            </ul>

            <h3 className="text-lg font-bold text-ink mt-6 mb-2">
              Which regime should you choose?
            </h3>
            <p>
              Up to a ₹12.75 lakh salary the new regime cannot be beaten, because the tax is already zero. Above that, the old regime wins only if you have large deductions.
            </p>
            <ul className="list-disc pl-5 space-y-1 text-ink-soft">
              <li>₹10 lakh salary: ₹0 in the new regime, against ₹1,06,600 in the old regime with only the standard deduction.</li>
              <li>₹12 lakh salary: ₹0 in the new regime, against ₹1,63,800 in the old regime with only the standard deduction.</li>
              <li>₹15 lakh salary: ₹97,500 in the new regime, against ₹2,57,400 in the old regime with only the standard deduction.</li>
            </ul>

            <div className="mt-6 rounded-xl border border-line bg-paper p-4">
              <p className="text-sm text-ink-soft">
                Want to calculate your exact month-on-month take-home salary after PF and professional tax? Check our{" "}
                <Link
                  href="/calculators/take-home-salary"
                  className="font-semibold text-forest underline hover:text-forest-dark"
                >
                  In-Hand Take Home Salary Calculator
                </Link>
                , explore our{" "}
                <Link
                  href="/tax-regime-break-even"
                  className="font-semibold text-forest underline hover:text-forest-dark"
                >
                  Tax Regime Break-Even Guide
                </Link>
                , or calculate your HRA exemption with our{" "}
                <Link
                  href="/calculators/hra"
                  className="font-semibold text-forest underline hover:text-forest-dark"
                >
                  HRA Exemption Calculator
                </Link>
                .
              </p>
            </div>
          </>
        ),
      }}
      faqs={[
        {
          q: "Is a ₹10 lakh salary tax-free in India?",
          a: "Yes, in the new regime for FY 2026-27. The ₹75,000 standard deduction leaves ₹9,25,000 of taxable income, and the Section 87A rebate cancels the tax on it. You do not need any investments. In the old regime you would need ₹5,00,000 of deductions, including the ₹50,000 standard deduction, to get the same result.",
        },
        {
          q: "Is a ₹12 lakh salary tax-free in India?",
          a: "Yes, in the new regime for FY 2026-27. Taxable income after the ₹75,000 standard deduction is ₹11,25,000, which is within the ₹12,00,000 rebate limit, so the tax is ₹0. The old regime needs ₹7,00,000 of deductions to match that.",
        },
        {
          q: "What is the maximum salary with zero tax in the new regime?",
          a: "₹12,75,000 a year for a salaried person in FY 2025-26 and FY 2026-27. The ₹75,000 standard deduction brings it down to ₹12,00,000 of taxable income, and the rebate of up to ₹60,000 under Section 87A cancels the tax. An employer NPS contribution under Section 80CCD(2) can raise the limit further.",
        },
        {
          q: "Can I claim both HRA and Home Loan Interest deductions together?",
          a: "Yes. You can claim both Section 10(13A) HRA exemption and Section 24(b) Home Loan Interest deduction if you own a home in another city (or in a distant suburb) and reside in a rented house closer to your workplace for employment reasons, provided you can substantiate genuine rent payments and home loan interest certificates.",
        },
        {
          q: "What is the Section 87A rebate and how does it work?",
          a: "It is a rebate that cancels income tax for resident individuals below a set taxable income. In the new regime the limit is ₹12,00,000 and the rebate is up to ₹60,000. In the old regime the limit is ₹5,00,000 and the rebate is up to ₹12,500. It does not cover tax charged at special rates, such as on capital gains from shares.",
        },
        {
          q: "Is EPF contribution included in the Section 80C limit?",
          a: "Yes. Your employee EPF contribution (12% of basic pay deducted from your monthly salary) is counted towards the overall ₹1,50,000 limit under Section 80C. For most salaried professionals earning ₹10-12 Lakhs, EPF already utilizes ₹50,000 to ₹80,000 of their 80C basket.",
        },
        {
          q: "Can employer NPS contribution save tax in the New Regime?",
          a: "Yes! Section 80CCD(2) allows employer contributions to NPS of up to 14% of basic pay plus DA as a deduction in the new regime, for government and private employees alike. It lowers taxable income, so it can keep a salary above ₹12.75 lakh inside the rebate limit.",
        },
        {
          q: "When does the old regime beat the new regime?",
          a: "Only above a ₹12.75 lakh salary, and only with large deductions. At ₹10 lakh or ₹12 lakh the new regime already charges ₹0, so the old regime can at best equal it. Our regime break-even table shows the exact deduction needed at each salary.",
        },
      ]}
    />
  );
}
