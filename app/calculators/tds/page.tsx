import Link from "next/link";
import { calcMeta } from "@/lib/seo";
import TdsCalculator from "@/components/calc/TdsCalculator";
import CalcPage from "@/components/calc/CalcPage";
import { DataTable } from "@/components/ui/DataTable";

export const metadata = calcMeta(
  "tds",
  "TDS Calculator FY 2026-27: Rates and Limits by Payment",
  "Work out TDS on interest, rent, professional fees, contractors and commission for FY 2026-27. See each rate and limit, and the no-PAN rate."
);

export default function Page() {
  return (
    <CalcPage
      slug="tds"
      title="TDS calculator"
      subtitle="Find how much TDS is deducted from a payment, and when none is due."
      quickAnswer={{
        title: "Quick answer",
        text: "TDS is tax deducted before you are paid. For FY 2026-27 it is 10% on bank interest above ₹50,000 a year, or ₹1 lakh for people aged 60 and above. It is 10% on professional fees above ₹50,000 and 2% on commission above ₹20,000. Without a PAN it is usually 20%.",
      }}
      calculator={<TdsCalculator />}
      intro="The TDS calculator covers common payments to residents. It checks the limit first: no TDS is due up to the limit, but once the limit is crossed TDS applies to the whole amount, not only the part above it."
      how={{
        heading: "TDS rates and limits for FY 2026-27",
        body: (
          <>
            <p>
              The Income-tax Act, 2025 puts almost all TDS rates in one section, 393. Most people still know them by the old section numbers, so the table shows those.
            </p>
            <DataTable>
              <table>
                <thead>
                  <tr>
                    <th>Payment</th>
                    <th>Old section</th>
                    <th>TDS rate</th>
                    <th>No TDS up to</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Salary</td>
                    <td>192</td>
                    <td>Slab rate</td>
                    <td>Taxable income with nil tax</td>
                  </tr>
                  <tr>
                    <td>Bank or post office interest</td>
                    <td>194A</td>
                    <td>10%</td>
                    <td>₹50,000 a year (₹1,00,000 from age 60)</td>
                  </tr>
                  <tr>
                    <td>Interest from others</td>
                    <td>194A</td>
                    <td>10%</td>
                    <td>₹10,000 a year</td>
                  </tr>
                  <tr>
                    <td>Professional fees</td>
                    <td>194J</td>
                    <td>10%</td>
                    <td>₹50,000 a year</td>
                  </tr>
                  <tr>
                    <td>Technical services, call centres</td>
                    <td>194J</td>
                    <td>2%</td>
                    <td>₹50,000 a year</td>
                  </tr>
                  <tr>
                    <td>Contractor: individual or HUF</td>
                    <td>194C</td>
                    <td>1%</td>
                    <td>₹30,000 a payment, ₹1,00,000 a year</td>
                  </tr>
                  <tr>
                    <td>Contractor: company or firm</td>
                    <td>194C</td>
                    <td>2%</td>
                    <td>₹30,000 a payment, ₹1,00,000 a year</td>
                  </tr>
                  <tr>
                    <td>Rent of building paid by a business</td>
                    <td>194I</td>
                    <td>10%</td>
                    <td>₹50,000 a month</td>
                  </tr>
                  <tr>
                    <td>Rent paid by an individual tenant</td>
                    <td>194-IB</td>
                    <td>2%</td>
                    <td>₹50,000 a month</td>
                  </tr>
                  <tr>
                    <td>Commission or brokerage</td>
                    <td>194H</td>
                    <td>2%</td>
                    <td>₹20,000 a year</td>
                  </tr>
                  <tr>
                    <td>Sale of land or building</td>
                    <td>194-IA</td>
                    <td>1%</td>
                    <td>Below ₹50 lakh</td>
                  </tr>
                </tbody>
              </table>
            </DataTable>
            <h3 className="pt-3 font-display text-xl text-ink">TDS example</h3>
            <p>
              A bank pays you ₹60,000 of FD interest in a year. You are below 60, so the limit is ₹50,000. TDS is 10% of the full ₹60,000, which is ₹6,000. If the interest were ₹50,000, there would be no TDS.
            </p>
            <h3 className="pt-3 font-display text-xl text-ink">TDS without a PAN</h3>
            <p>
              If you do not give a valid PAN, the payer deducts 20%, or the normal rate if that is higher. The rule is in section 397, which replaced section 206AA.
            </p>
            <h3 className="pt-3 font-display text-xl text-ink">How to avoid TDS when you owe no tax</h3>
            <p>
              You can give the bank Form 121 if your tax for the year is nil. Form 121 replaced Forms 15G and 15H from 1 April 2026. If TDS was already deducted, file your income tax return to get the extra amount back. The deduction shows in Form 26AS and in your Annual Information Statement.
            </p>
            <p>
              Related pages: <Link href="/calculators/income-tax" className="text-forest font-medium hover:underline">income tax calculator</Link>, <Link href="/calculators/fd" className="text-forest font-medium hover:underline">FD calculator</Link>, <Link href="/calculators/crypto-tax" className="text-forest font-medium hover:underline">crypto tax calculator</Link> and <Link href="/calculators/gst" className="text-forest font-medium hover:underline">GST calculator</Link>.
            </p>
          </>
        ),
      }}
      faqs={[
        {
          q: "Is TDS the final tax?",
          a: "No. TDS is an advance payment. Interest with 10% TDS is still taxed at your slab rate. If your slab is 30%, you pay the balance. If your tax is nil, you get a refund.",
        },
        {
          q: "Is TDS charged on the GST part of a bill?",
          a: "No, if GST is shown separately on the invoice. TDS on professional fees, rent and contracts is worked out on the amount before GST.",
        },
        {
          q: "Does my tenant have to deduct TDS on rent?",
          a: "An individual tenant deducts 2% TDS only if the rent is above ₹50,000 a month. It is deducted once, from the last month's rent of the year or of the tenancy.",
        },
        {
          q: "When is TDS on salary deducted?",
          a: "Every month. Your employer estimates your tax for the year in the regime you chose and divides it over the months. There is no TDS if the estimated tax is zero.",
        },
      ]}
      sources={[
        { label: "Income-tax Act, 2025 and Rules, 2026", href: "https://www.incometaxindia.gov.in" },
        { label: "Income Tax Department", href: "https://www.incometax.gov.in" },
      ]}
    />
  );
}
