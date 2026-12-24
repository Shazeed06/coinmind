import Link from "next/link";
import { calcMeta } from "@/lib/seo";
import HraCalculator from "@/components/calc/HraCalculator";
import CalcPage from "@/components/calc/CalcPage";
import { DataTable } from "@/components/ui/DataTable";

export const metadata = calcMeta(
  "hra",
  "HRA Calculator FY 2026-27: Tax-Free HRA and Tax Saved",
  "Find your tax-free HRA for FY 2026-27. Bengaluru, Hyderabad, Pune and Ahmedabad now get the 50% limit. See the formula and an example."
);

export default function Page() {
  return (
    <CalcPage
      slug="hra"
      title="HRA calculator"
      subtitle="See how much of your HRA is tax-free and how much tax it saves."
      quickAnswer={{
        title: "Quick answer",
        text: "Your tax-free HRA is the lowest of three amounts: the HRA you receive, rent paid minus 10% of basic salary, and 50% of basic salary in eight cities or 40% elsewhere. From FY 2026-27 the 50% cities include Bengaluru, Hyderabad, Pune and Ahmedabad. It applies only in the old tax regime.",
        formula: "Exempt HRA = lowest of (HRA received, rent − 10% of basic, 50% or 40% of basic)",
      }}
      calculator={<HraCalculator />}
      intro="The HRA calculator works out all three limits from your basic salary, HRA and rent, and shows which one decides your exemption. Basic salary here includes dearness allowance if it counts towards retirement benefits."
      how={{
        heading: "How HRA exemption is calculated",
        body: (
          <>
            <p>
              Rule 279 of the Income-tax Rules, 2026 sets the HRA limits. It replaced Rule 2A from tax year 2026-27. The exempt amount is the lowest of:
            </p>
            <ul className="list-disc space-y-1.5 pl-5">
              <li>the HRA you received</li>
              <li>rent paid minus 10% of basic salary</li>
              <li>50% of basic salary in the eight cities listed below, or 40% anywhere else</li>
            </ul>
            <h3 className="pt-3 font-display text-xl text-ink">Which cities get the 50% limit</h3>
            <DataTable>
              <table>
                <thead>
                  <tr>
                    <th>Period</th>
                    <th>50% of basic salary</th>
                    <th>40% of basic salary</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>FY 2026-27 onward</td>
                    <td>Delhi, Mumbai, Kolkata, Chennai, Bengaluru, Hyderabad, Pune, Ahmedabad</td>
                    <td>All other places, including Noida and Gurugram</td>
                  </tr>
                  <tr>
                    <td>FY 2025-26 and earlier</td>
                    <td>Delhi, Mumbai, Kolkata, Chennai</td>
                    <td>All other places</td>
                  </tr>
                </tbody>
              </table>
            </DataTable>
            <p>
              The city that matters is where your rented home is, not where your office is. The <Link href="/blog/hra-exemption-calculator-india" className="text-forest font-medium hover:underline">HRA metro cities list</Link> has more on the change.
            </p>
            <h3 className="pt-3 font-display text-xl text-ink">HRA example for FY 2026-27</h3>
            <p>
              Suppose you live in Bengaluru, your basic salary is ₹50,000 a month, HRA is ₹20,000 a month and rent is ₹18,000 a month.
            </p>
            <DataTable>
              <table>
                <thead>
                  <tr>
                    <th>Limit</th>
                    <th>Yearly amount</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>HRA received</td>
                    <td>₹2,40,000</td>
                  </tr>
                  <tr>
                    <td>50% of basic salary</td>
                    <td>₹3,00,000</td>
                  </tr>
                  <tr>
                    <td>Rent paid minus 10% of basic salary (₹2,16,000 − ₹60,000)</td>
                    <td>₹1,56,000</td>
                  </tr>
                </tbody>
              </table>
            </DataTable>
            <p>
              The lowest amount is ₹1,56,000, so that much HRA is tax-free. The other ₹84,000 is taxed. In the 20% slab the exemption saves ₹32,448, including 4% cess.
            </p>
            <h3 className="pt-3 font-display text-xl text-ink">HRA in the old and new tax regimes</h3>
            <p>
              The HRA exemption is not available in the new tax regime, where all HRA is taxed. The old regime allows it along with 80C, 80D and home loan interest. For most salaries the new regime still costs less unless your deductions are large. The <Link href="/tax-regime-break-even" className="text-forest font-medium hover:underline">break-even table</Link> shows how much you need at each salary.
            </p>
            <h3 className="pt-3 font-display text-xl text-ink">Documents you need to claim HRA</h3>
            <ul className="list-disc space-y-1.5 pl-5">
              <li>Rent receipts and proof of payment, such as bank transfers.</li>
              <li>The rent agreement.</li>
              <li>Form 124 for your employer. It replaced Form 12BB from FY 2026-27 and asks for the landlord&apos;s name, address and your relationship with them.</li>
              <li>The landlord&apos;s PAN if your rent is above ₹1,00,000 a year.</li>
            </ul>
            <p>
              Related pages: <Link href="/blog/hra-exemption-calculation" className="text-forest font-medium hover:underline">HRA rules explained</Link>, <Link href="/calculators/income-tax" className="text-forest font-medium hover:underline">income tax calculator</Link> and <Link href="/calculators/take-home-salary" className="text-forest font-medium hover:underline">take-home salary calculator</Link>.
            </p>
          </>
        ),
      }}
      faqs={[
        {
          q: "Can I pay rent to my parents and claim HRA?",
          a: "Yes, if the arrangement is real. Your parents must own the house, you must pay the rent into their account, and they must show it as income in their tax return. Form 124 asks you to state the relationship.",
        },
        {
          q: "Can I claim HRA and a home loan together?",
          a: "Yes, in the old regime, if you live in a rented home and also have a loan on another house. A common case is a house in a different city from your workplace.",
        },
        {
          q: "What if I did not give rent proof to my employer?",
          a: "You can claim the exemption in your income tax return and get the extra TDS back. File by the due date, which is 31 July for most salaried people. A late return is taxed under the new regime, so the HRA claim is lost.",
        },
        {
          q: "I get no HRA. Can I claim rent?",
          a: "You may claim rent under old section 80GG in the old regime, up to ₹5,000 a month and subject to income limits. It is for people who receive no HRA and own no home where they live or work.",
        },
        {
          q: "Why is my exempt HRA zero?",
          a: "The exemption is zero when your rent is 10% of basic salary or less. With a basic salary of ₹50,000 a month, rent has to be more than ₹5,000 a month.",
        },
      ]}
      sources={[
        { label: "Income-tax Act, 2025 and Rules, 2026", href: "https://www.incometaxindia.gov.in" },
        { label: "Income Tax Department", href: "https://www.incometax.gov.in" },
        { label: "Taxmann: HRA exemption under the Income-tax Act, 2025", href: "https://www.taxmann.com/post/blog/hra-exemption-calculation-income-tax-act-2025" },
      ]}
    />
  );
}
