import Link from "next/link";
import { calcMeta } from "@/lib/seo";
import CryptoTaxCalculator from "@/components/calc/CryptoTaxCalculator";
import CalcPage from "@/components/calc/CalcPage";
import { Formula, Eq } from "@/components/calc/Formula";
import { DataTable } from "@/components/ui/DataTable";

export const metadata = calcMeta(
  "crypto-tax",
  "Crypto Tax Calculator India FY 2026-27: 30% Tax and TDS",
  "Calculate tax on Bitcoin and other crypto in India: 30% plus 4% cess on each gain, 1% TDS credit, and why losses cannot be set off."
);

export default function Page() {
  return (
    <CalcPage
      slug="crypto-tax"
      title="Crypto tax calculator"
      subtitle="Work out the tax on selling, swapping or cashing out crypto in India."
      quickAnswer={{
        title: "Quick answer",
        text: "Crypto profit in India is taxed at a flat 30% plus 4% cess, which is 31.2% of the gain. If you buy for ₹50,000 and sell for ₹1,20,000, the tax on the ₹70,000 gain is ₹21,840. Only the purchase cost is deducted, and losses cannot reduce the tax.",
      }}
      calculator={<CryptoTaxCalculator />}
      intro="The crypto tax calculator works out the tax for one coin sold, swapped or received as a gift, and takes off the 1% TDS already deducted. It does not include surcharge, which applies when total income is above ₹50 lakh."
      how={{
        heading: "How crypto is taxed in India",
        body: (
          <>
            <Formula>
              <Eq name="Gain">Sale value − purchase cost</Eq>
              <Eq name="Tax">Gain × 30% × 1.04</Eq>
            </Formula>
            <p>
              The law calls crypto and NFTs &quot;virtual digital assets&quot;. They are taxed under section 194 of the Income-tax Act, 2025, which replaced section 115BBH from 1 April 2026. The rate is the same in both tax regimes and for any holding period.
            </p>
            <DataTable>
              <table>
                <thead>
                  <tr>
                    <th>What you do</th>
                    <th>How it is taxed</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Sell crypto for rupees</td>
                    <td>31.2% of the gain</td>
                  </tr>
                  <tr>
                    <td>Swap one coin for another</td>
                    <td>Same as a sale. The gain is the value on that day minus the cost of the coin you gave up</td>
                  </tr>
                  <tr>
                    <td>Spend crypto</td>
                    <td>Same as a sale</td>
                  </tr>
                  <tr>
                    <td>Buy with rupees and hold</td>
                    <td>No tax</td>
                  </tr>
                  <tr>
                    <td>Move coins between your own wallets</td>
                    <td>No tax</td>
                  </tr>
                  <tr>
                    <td>Receive a gift above ₹50,000 from a non-relative</td>
                    <td>Taxed at your slab when received, then 31.2% of any later gain</td>
                  </tr>
                </tbody>
              </table>
            </DataTable>
            <h3 className="pt-3 font-display text-xl text-ink">Crypto losses cannot be set off</h3>
            <p>
              A loss on one coin cannot be used against a gain on another coin, your salary or any other income. It also cannot be carried to the next year. Suppose you gain ₹1,00,000 on Bitcoin and lose ₹60,000 on another coin. You still pay 31.2% on the full ₹1,00,000, which is ₹31,200.
            </p>
            <h3 className="pt-3 font-display text-xl text-ink">Fees and mining costs</h3>
            <p>
              Only the cost of buying the coin can be deducted. Trading fees paid on a sale, transfer fees, electricity and mining equipment are not allowed.
            </p>
            <h3 className="pt-3 font-display text-xl text-ink">1% TDS on crypto</h3>
            <p>
              An exchange deducts 1% TDS on the sale value. TDS applies when your sales in the year cross ₹10,000. For buyers who are individuals without a large business, the limit is ₹50,000. TDS is not an extra tax. It is adjusted against your final tax, and any extra is refunded after you file.
            </p>
            <p>
              Related pages: <Link href="/blog/how-to-report-crypto-itr-schedule-vda" className="text-forest font-medium hover:underline">how to report crypto in your ITR</Link>, <Link href="/blog/cryptocurrency-tax-india-2026" className="text-forest font-medium hover:underline">crypto tax rules explained</Link>, <Link href="/calculators/capital-gains" className="text-forest font-medium hover:underline">capital gains tax calculator</Link> and <Link href="/calculators/tds" className="text-forest font-medium hover:underline">TDS calculator</Link>.
            </p>
          </>
        ),
      }}
      faqs={[
        {
          q: "Do I pay crypto tax if my income is below ₹12 lakh?",
          a: "Yes. The ₹12 lakh rebate does not apply to crypto gains. Tax of 31.2% is due on the gain even if you have no other income.",
        },
        {
          q: "How are airdrops, staking rewards and mined coins taxed?",
          a: "The law has no separate rule for each of them. The common treatment is to tax the value at your slab rate when you receive the coins, and then 31.2% on any later gain. Ask a tax professional if the amounts are large.",
        },
        {
          q: "Do I have to report crypto if I made a loss?",
          a: "Yes. Every sale or swap in the year goes in Schedule VDA of the income tax return, even if you made a loss or TDS was already deducted.",
        },
        {
          q: "Is tax due on crypto held on a foreign exchange?",
          a: "Yes. Residents pay tax in India on worldwide gains. Coins held abroad may also have to be reported in Schedule FA of the return. A foreign exchange may not deduct TDS, but the tax is still due.",
        },
        {
          q: "What is the last date to file?",
          a: "The due date is 31 July after the financial year for people whose accounts are not audited. For FY 2026-27 that is 31 July 2027.",
        },
      ]}
      sources={[
        { label: "Income Tax Department", href: "https://www.incometax.gov.in" },
        { label: "Income-tax Act, 2025 and Rules, 2026", href: "https://www.incometaxindia.gov.in" },
      ]}
    />
  );
}
