import Link from "next/link";
import { calcMeta } from "@/lib/seo";
import GstCalculator from "@/components/calc/GstCalculator";
import CalcPage from "@/components/calc/CalcPage";
import { Formula, Eq } from "@/components/calc/Formula";
import { DataTable } from "@/components/ui/DataTable";

export const metadata = calcMeta(
  "gst",
  "GST Calculator: Add or Remove GST at 5%, 18% or 40%",
  "Add GST to a price or take it out of a bill at the current 3%, 5%, 18% and 40% rates. Shows the CGST and SGST split with worked examples."
);

export default function Page() {
  return (
    <CalcPage
      slug="gst"
      title="GST calculator"
      subtitle="Add GST to a price, or find the GST inside a total."
      quickAnswer={{
        title: "Quick answer",
        text: "India's main GST rates are 5%, 18% and 40% since 22 September 2025. The old 12% and 28% slabs ended for almost all goods. To add 18% GST, multiply the price by 1.18: ₹10,000 becomes ₹11,800. To remove it, divide by 1.18: ₹11,800 contains ₹1,800 of GST.",
      }}
      calculator={<GstCalculator />}
      intro="The GST calculator works both ways. Choose Add GST if your price is before tax, or Remove GST if the bill already includes it. The old 12% and 28% rates are kept for checking older invoices."
      how={{
        heading: "How to add and remove GST",
        body: (
          <>
            <Formula>
              <Eq name="Price with GST">Price × (1 + rate ÷ 100)</Eq>
              <Eq name="Price before GST">Total ÷ (1 + rate ÷ 100)</Eq>
            </Formula>
            <p>
              To remove GST, divide. Do not subtract the percentage from the total. 18% of ₹11,800 is ₹2,124, but the GST inside the bill is only ₹1,800.
            </p>
            <DataTable>
              <table>
                <thead>
                  <tr>
                    <th>Price before GST</th>
                    <th>With 5% GST</th>
                    <th>With 18% GST</th>
                    <th>With 40% GST</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>₹1,000</td>
                    <td>₹1,050</td>
                    <td>₹1,180</td>
                    <td>₹1,400</td>
                  </tr>
                  <tr>
                    <td>₹5,000</td>
                    <td>₹5,250</td>
                    <td>₹5,900</td>
                    <td>₹7,000</td>
                  </tr>
                  <tr>
                    <td>₹10,000</td>
                    <td>₹10,500</td>
                    <td>₹11,800</td>
                    <td>₹14,000</td>
                  </tr>
                  <tr>
                    <td>₹50,000</td>
                    <td>₹52,500</td>
                    <td>₹59,000</td>
                    <td>₹70,000</td>
                  </tr>
                </tbody>
              </table>
            </DataTable>
            <h3 className="pt-3 font-display text-xl text-ink">GST rates in India now</h3>
            <DataTable>
              <table>
                <thead>
                  <tr>
                    <th>Rate</th>
                    <th>What it covers</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Nil</td>
                    <td>Fresh food, individual life and health insurance premiums</td>
                  </tr>
                  <tr>
                    <td>3%</td>
                    <td>Gold, silver and jewellery</td>
                  </tr>
                  <tr>
                    <td>5%</td>
                    <td>Most packaged food, medicines and other daily needs</td>
                  </tr>
                  <tr>
                    <td>18%</td>
                    <td>Most other goods and services, including electronics, small cars and cement</td>
                  </tr>
                  <tr>
                    <td>40%</td>
                    <td>Luxury and harmful goods, such as large cars and sugary fizzy drinks</td>
                  </tr>
                </tbody>
              </table>
            </DataTable>
            <p>
              The exact rate depends on the HSN code of the product, so check your code on the CBIC website before you raise an invoice.
            </p>
            <h3 className="pt-3 font-display text-xl text-ink">CGST, SGST and IGST</h3>
            <p>
              GST on a sale within one state is split equally into CGST and SGST. At 18%, each is 9%. A sale to another state carries a single IGST of 18%. The buyer pays the same total either way.
            </p>
            <p>
              Buying jewellery? The <Link href="/gold-rate" className="text-forest font-medium hover:underline">gold rate page</Link> shows prices before GST. For other taxes, see the <Link href="/calculators/tds" className="text-forest font-medium hover:underline">TDS calculator</Link>, and <Link href="/blog/gst-registration-process-india" className="text-forest font-medium hover:underline">how to register for GST</Link> if you run a business. For US sales tax or UK VAT, use the <Link href="/calculators/sales-tax" className="text-forest font-medium hover:underline">sales tax calculator</Link>.
            </p>
          </>
        ),
      }}
      faqs={[
        {
          q: "Are the 12% and 28% GST rates still in use?",
          a: "The 56th GST Council meeting replaced them from 22 September 2025. Most 12% goods moved to 5% and most 28% goods moved to 18%. Use the old rates only for invoices dated before the change.",
        },
        {
          q: "Is GST charged on the discounted price?",
          a: "GST is charged on the price after a discount, if the discount is shown on the invoice. A ₹1,000 item sold at ₹800 with 18% GST costs ₹944.",
        },
        {
          q: "How do I find the GST rate from a bill?",
          a: "Divide the GST amount by the price before GST and multiply by 100. If the price is ₹2,000 and the GST is ₹360, the rate is 18%.",
        },
        {
          q: "Do I pay GST on an MRP price?",
          a: "MRP already includes GST. A shop cannot add GST on top of the MRP.",
        },
      ]}
      sources={[
        { label: "PIB: GST rates decided at the 56th GST Council meeting", href: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2163560" },
        { label: "Central Board of Indirect Taxes and Customs", href: "https://www.cbic.gov.in" },
      ]}
    />
  );
}
