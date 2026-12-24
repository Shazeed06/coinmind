import Link from "next/link";
import { calcMeta } from "@/lib/seo";
import SalesTaxCalculator from "@/components/calc/SalesTaxCalculator";
import CalcPage from "@/components/calc/CalcPage";
import { Formula, Eq } from "@/components/calc/Formula";
import { DataTable } from "@/components/ui/DataTable";

export const metadata = calcMeta(
  "sales-tax",
  "Sales Tax Calculator: Add or Remove US Sales Tax or VAT",
  "Add sales tax or VAT to a price, or take it out of a total, at any rate. Includes a chart for 5%, 6%, 7% and 8% with worked examples."
);

export default function Page() {
  return (
    <CalcPage
      slug="sales-tax"
      title="Sales tax calculator"
      subtitle="Add tax to a price, or find the tax inside a total."
      quickAnswer={{
        title: "Quick answer",
        text: "To add sales tax, multiply the price by the tax rate and add the result. A $100 item with 7% tax costs $107. To remove tax from a total, divide by 1 plus the rate. A $107 total divided by 1.07 is $100, so the tax was $7. VAT works the same way.",
      }}
      calculator={<SalesTaxCalculator />}
      intro="The sales tax calculator works for US sales tax, UK VAT and EU VAT. Choose Add tax if your price is before tax, or Remove tax if the total already includes it. For tax in India, use the GST calculator instead."
      how={{
        heading: "Sales tax chart: 5%, 6%, 7% and 8%",
        body: (
          <>
            <p>
              The chart shows the total price with the tax in brackets.
            </p>
            <DataTable>
              <table>
                <thead>
                  <tr>
                    <th>Price</th>
                    <th>5% tax</th>
                    <th>6% tax</th>
                    <th>7% tax</th>
                    <th>8% tax</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>$19.99</td>
                    <td>$20.99 ($1.00)</td>
                    <td>$21.19 ($1.20)</td>
                    <td>$21.39 ($1.40)</td>
                    <td>$21.59 ($1.60)</td>
                  </tr>
                  <tr>
                    <td>$29.99</td>
                    <td>$31.49 ($1.50)</td>
                    <td>$31.79 ($1.80)</td>
                    <td>$32.09 ($2.10)</td>
                    <td>$32.39 ($2.40)</td>
                  </tr>
                  <tr>
                    <td>$100.00</td>
                    <td>$105.00 ($5.00)</td>
                    <td>$106.00 ($6.00)</td>
                    <td>$107.00 ($7.00)</td>
                    <td>$108.00 ($8.00)</td>
                  </tr>
                  <tr>
                    <td>$500.00</td>
                    <td>$525.00 ($25.00)</td>
                    <td>$530.00 ($30.00)</td>
                    <td>$535.00 ($35.00)</td>
                    <td>$540.00 ($40.00)</td>
                  </tr>
                  <tr>
                    <td>$800.00</td>
                    <td>$840.00 ($40.00)</td>
                    <td>$848.00 ($48.00)</td>
                    <td>$856.00 ($56.00)</td>
                    <td>$864.00 ($64.00)</td>
                  </tr>
                  <tr>
                    <td>$1,000.00</td>
                    <td>$1,050.00 ($50.00)</td>
                    <td>$1,060.00 ($60.00)</td>
                    <td>$1,070.00 ($70.00)</td>
                    <td>$1,080.00 ($80.00)</td>
                  </tr>
                </tbody>
              </table>
            </DataTable>
            <h3 className="pt-3 font-display text-xl text-ink">How to add or remove sales tax</h3>
            <Formula>
              <Eq name="Total with tax">Price × (1 + rate ÷ 100)</Eq>
              <Eq name="Price before tax">Total ÷ (1 + rate ÷ 100)</Eq>
            </Formula>
            <p>
              To remove tax, always divide. For a £120 total with 20% VAT, £120 ÷ 1.20 is £100, so the VAT is £20. Taking 20% off £120 gives £96, which is wrong.
            </p>
            <h3 className="pt-3 font-display text-xl text-ink">How to find the tax rate from a receipt</h3>
            <p>
              Divide the tax by the price before tax and multiply by 100. If the price is $250 and the total is $300, the tax is $50. The rate is 50 ÷ 250 × 100 = 20%.
            </p>
            <h3 className="pt-3 font-display text-xl text-ink">Sales tax in the United States</h3>
            <p>
              There is no national sales tax in the US. Each state sets its own rate, and cities and counties can add to it. A few states have no state sales tax. Many states charge less or nothing on groceries and prescription medicines. Enter the combined rate for the place where you buy.
            </p>
            <p>
              For India, use the <Link href="/calculators/gst" className="text-forest font-medium hover:underline">GST calculator</Link>, which has the 5%, 18% and 40% rates and the CGST and SGST split. See also the <Link href="/calculators/discount" className="text-forest font-medium hover:underline">discount calculator</Link>, <Link href="/calculators/tip-calculator" className="text-forest font-medium hover:underline">tip calculator</Link> and <Link href="/calculators/percentage-calculator" className="text-forest font-medium hover:underline">percentage calculator</Link>.
            </p>
          </>
        ),
      }}
      faqs={[
        {
          q: "Is sales tax worked out before or after a discount?",
          a: "A store discount usually comes off first, and tax is charged on the lower price. A $100 item with 20% off and 7% tax costs $85.60. Rules for manufacturer coupons differ by state.",
        },
        {
          q: "What is the UK VAT rate?",
          a: "The standard UK VAT rate is 20%. A reduced rate of 5% applies to some items, such as home energy, and some goods are zero-rated. To find the VAT in a price with 20% VAT, divide the price by 6.",
        },
        {
          q: "What is the difference between sales tax and VAT?",
          a: "Sales tax is charged once, when the final customer buys, and is added at the till. VAT is collected at each stage of supply and is normally already in the price you see.",
        },
        {
          q: "Is tax charged on shipping?",
          a: "It depends on the place. In the UK, delivery charged as part of a sale normally has the same VAT rate as the goods. US states have different rules.",
        },
      ]}
      sources={[
        { label: "GOV.UK: VAT rates", href: "https://www.gov.uk/vat-rates" },
      ]}
    />
  );
}
