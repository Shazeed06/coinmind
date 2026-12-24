import { calcMeta } from "@/lib/seo";
import DiscountCalculator from "@/components/calc/DiscountCalculator";
import CalcPage from "@/components/calc/CalcPage";
import Link from "next/link";
import { Formula, Eq } from "@/components/calc/Formula";

export const metadata = calcMeta(
  "discount",
  "Discount Calculator: Sale Price, Savings and % Off",
  "Find the final price and savings on any discount. 30% off ₹2,499 is ₹1,749.30, so you save ₹749.70. Also covers extra discounts and flat offers."
);

export default function Page() {
  return (
    <CalcPage
      slug="discount"
      title="Discount Calculator"
      subtitle="Find the price after a discount and how much you save."
      calculator={<DiscountCalculator />}
      quickAnswer={{
        title: "How do I calculate a discount?",
        text: "Multiply the price by the discount percentage and divide by 100 to get the saving. Subtract it from the price. For 30% off ₹2,499, the saving is ₹749.70 and you pay ₹1,749.30. A quicker way is to multiply by what is left: ₹2,499 × 0.70.",
        formula: "Final price = price × (100 − discount%) ÷ 100",
      }}
      intro="Enter the original price and the discount. For an offer with an extra discount on top, take the first result and enter it again as the price with the second discount."
      how={{
        heading: "How the discount is calculated",
        body: (
          <>
            <p>
              A discount is simply a percentage taken off the original price. We
              multiply the price by the discount rate to get the saving, then
              subtract it to get the final sale price:
            </p>
            <Formula>
              <Eq name="amount saved">original price × (discount% ÷ 100)</Eq>
              <Eq name="final price">original price − amount saved</Eq>
            </Formula>
            <h3 className="text-lg font-bold text-ink mt-6 mb-2">Final price after a discount</h3>
            <div className="overflow-x-auto my-4">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="border-y border-line bg-paper-2 text-left text-ink">
                    <th className="px-3 py-2.5 font-semibold">Original price</th>
                    <th className="px-3 py-2.5 font-semibold">10% off</th>
                    <th className="px-3 py-2.5 font-semibold">20% off</th>
                    <th className="px-3 py-2.5 font-semibold">30% off</th>
                    <th className="px-3 py-2.5 font-semibold">50% off</th>
                  </tr>
                </thead>
                <tbody className="text-ink-soft">
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">₹500</td><td className="px-3 py-2.5">₹450</td><td className="px-3 py-2.5">₹400</td><td className="px-3 py-2.5">₹350</td><td className="px-3 py-2.5">₹250</td></tr>
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">₹1,000</td><td className="px-3 py-2.5">₹900</td><td className="px-3 py-2.5">₹800</td><td className="px-3 py-2.5">₹700</td><td className="px-3 py-2.5">₹500</td></tr>
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">₹2,000</td><td className="px-3 py-2.5">₹1,800</td><td className="px-3 py-2.5">₹1,600</td><td className="px-3 py-2.5">₹1,400</td><td className="px-3 py-2.5">₹1,000</td></tr>
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">₹5,000</td><td className="px-3 py-2.5">₹4,500</td><td className="px-3 py-2.5">₹4,000</td><td className="px-3 py-2.5">₹3,500</td><td className="px-3 py-2.5">₹2,500</td></tr>
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">₹10,000</td><td className="px-3 py-2.5">₹9,000</td><td className="px-3 py-2.5">₹8,000</td><td className="px-3 py-2.5">₹7,000</td><td className="px-3 py-2.5">₹5,000</td></tr>
                </tbody>
              </table>
            </div>
            <h3 className="text-lg font-bold text-ink mt-6 mb-2">Two discounts in a row</h3>
            <p>
              The second discount is taken from the lower price, so you cannot add them. 50% off and then 20% off a ₹1,000 item gives ₹500 and then ₹400. That is 60% off in total, not 70%.
            </p>
            <p>
              For other percentage sums, use the <Link href="/calculators/percentage-calculator" className="font-semibold text-forest hover:underline">percentage calculator</Link>. To add or remove tax from a price, use the <Link href="/calculators/gst" className="font-semibold text-forest hover:underline">GST calculator</Link>.
            </p>
          </>
        ),
      }}
      faqs={[
        {
          q: "How do I find what percentage discount I was given?",
          a: "Divide the saving by the original price and multiply by 100. A shirt marked ₹2,499 and sold for ₹1,499 saves ₹1,000, which is about 40% off.",
        },
        {
          q: "Is GST charged before or after the discount?",
          a: "After, if the discount is shown on the bill at the time of sale. On a ₹10,000 item with ₹2,000 off on the invoice, GST is charged on ₹8,000. For packed goods, the MRP already includes GST, so a discount on MRP is a discount on the full price.",
        },
        {
          q: "What does 'up to 70% off' actually mean?",
          a: "It means the largest discount in the sale is 70%. Many items may have much less off. Check the price of the item you want against what it sold for before the sale.",
        },
        {
          q: "Is a flat ₹500 off better than 10% off?",
          a: "At ₹5,000, a flat ₹500 off and 10% off are the same. Below ₹5,000 the flat ₹500 saves more. Above it, 10% saves more, unless the offer has an upper limit.",
        },
      ]}
    />
  );
}
