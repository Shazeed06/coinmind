import Link from "next/link";
import { calcMeta } from "@/lib/seo";
import CapitalGainsCalculator from "@/components/calc/CapitalGainsCalculator";
import CalcPage from "@/components/calc/CalcPage";
import { DataTable } from "@/components/ui/DataTable";

export const metadata = calcMeta(
  "capital-gains",
  "Capital Gains Tax Calculator FY 2026-27: LTCG and STCG",
  "Work out LTCG and STCG tax on shares, mutual funds, property and gold for FY 2026-27, with 4% cess and the indexation option for old property."
);

export default function Page() {
  return (
    <CalcPage
      slug="capital-gains"
      title="Capital gains tax calculator"
      subtitle="Find the tax on selling shares, funds, property or gold."
      quickAnswer={{
        title: "Quick answer",
        text: "Profit on listed shares and equity funds held for more than 12 months is taxed at 12.5% above ₹1.25 lakh a year. If held for 12 months or less, it is taxed at 20%. Property and physical gold turn long-term after 24 months, at 12.5%. A 4% cess is added to the tax.",
      }}
      calculator={<CapitalGainsCalculator />}
      intro="The capital gains tax calculator takes your buy price, sell price and holding period and shows whether the gain is short-term or long-term, the tax with cess and what you keep. For land or a building bought before 23 July 2024 it also checks the tax with indexation and uses the lower one."
      how={{
        heading: "Capital gains tax rates for FY 2026-27",
        body: (
          <>
            <DataTable>
              <table>
                <thead>
                  <tr>
                    <th>Asset</th>
                    <th>Long-term if held for</th>
                    <th>Long-term rate</th>
                    <th>Short-term rate</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Listed shares, equity funds</td>
                    <td>More than 12 months</td>
                    <td>12.5% above ₹1.25 lakh a year</td>
                    <td>20%</td>
                  </tr>
                  <tr>
                    <td>Land or building</td>
                    <td>More than 24 months</td>
                    <td>12.5%, or 20% with indexation for older property</td>
                    <td>Your slab</td>
                  </tr>
                  <tr>
                    <td>Physical gold and jewellery</td>
                    <td>More than 24 months</td>
                    <td>12.5%</td>
                    <td>Your slab</td>
                  </tr>
                  <tr>
                    <td>Gold ETF (listed)</td>
                    <td>More than 12 months</td>
                    <td>12.5%</td>
                    <td>Your slab</td>
                  </tr>
                  <tr>
                    <td>Debt fund bought from 1 April 2023</td>
                    <td>Never</td>
                    <td>Your slab</td>
                    <td>Your slab</td>
                  </tr>
                  <tr>
                    <td>Debt fund bought before 1 April 2023</td>
                    <td>More than 24 months</td>
                    <td>12.5%</td>
                    <td>Your slab</td>
                  </tr>
                </tbody>
              </table>
            </DataTable>
            <p>
              All rates are before 4% cess. These rates apply to sales from 23 July 2024.
            </p>
            <h3 className="pt-3 font-display text-xl text-ink">Example: LTCG on shares</h3>
            <p>
              You buy shares for ₹1,00,000 and sell them after 18 months for ₹3,00,000. The gain is ₹2,00,000. The first ₹1,25,000 is exempt, so ₹75,000 is taxed at 12.5%. With cess the tax is ₹9,750. If you had sold within 12 months, the tax would be ₹41,600.
            </p>
            <h3 className="pt-3 font-display text-xl text-ink">Example: property with and without indexation</h3>
            <p>
              You bought a flat in 2010-11 for ₹30 lakh and sell it in 2026-27 for ₹80 lakh.
            </p>
            <ul className="list-disc space-y-1.5 pl-5">
              <li>Without indexation, the gain is ₹50 lakh. Tax at 12.5% plus cess is ₹6,50,000.</li>
              <li>With indexation, the cost becomes ₹30 lakh × 384 ÷ 167 = about ₹68.98 lakh. The gain is about ₹11.02 lakh. Tax at 20% plus cess is about ₹2,29,174.</li>
            </ul>
            <p>
              You pay the lower amount. This choice is only for resident individuals and HUFs, and only for land or buildings bought before 23 July 2024.
            </p>
            <h3 className="pt-3 font-display text-xl text-ink">Ways the law lets you reduce the tax</h3>
            <ul className="list-disc space-y-1.5 pl-5">
              <li><strong className="text-ink">Buy another home.</strong> Gains on a house can be exempt if you buy another within two years after the sale, or build one within three years (old section 54).</li>
              <li><strong className="text-ink">Buy capital gain bonds.</strong> Up to ₹50 lakh of gain on land or a building can go into specified bonds within six months (old section 54EC).</li>
              <li><strong className="text-ink">Use losses.</strong> A short-term loss can be set against any capital gain. A long-term loss can be set only against long-term gains. Unused losses carry forward for eight years if you file your return on time.</li>
            </ul>
            <p>
              Related pages: <Link href="/blog/capital-gains-tax-mutual-funds-shares" className="text-forest font-medium hover:underline">capital gains tax on shares and mutual funds</Link>, <Link href="/calculators/crypto-tax" className="text-forest font-medium hover:underline">crypto tax calculator</Link>, <Link href="/calculators/income-tax" className="text-forest font-medium hover:underline">income tax calculator</Link> and <Link href="/calculators/cagr" className="text-forest font-medium hover:underline">CAGR calculator</Link>.
            </p>
          </>
        ),
      }}
      faqs={[
        {
          q: "Do I pay capital gains tax if my income is below ₹12 lakh?",
          a: "You may. The ₹12 lakh rebate in the new regime does not cancel tax on gains taxed at special rates. A resident with little other income can set the unused part of the ₹4 lakh basic limit against long-term gains and short-term gains on shares.",
        },
        {
          q: "Is tax due when I inherit or receive a gift from a relative?",
          a: "No tax is due when you receive it. Tax arises when you sell. Your cost is what the previous owner paid, and their holding period is added to yours.",
        },
        {
          q: "Is the ₹1.25 lakh limit per share or per year?",
          a: "It is per person per financial year, for all long-term gains on listed shares and equity funds together. It cannot be carried to the next year.",
        },
        {
          q: "When do I pay the tax?",
          a: "Pay it as advance tax in the quarter after the sale if your total tax due for the year is ₹10,000 or more. Otherwise pay it before you file your return.",
        },
      ]}
      sources={[
        { label: "Income Tax Department", href: "https://www.incometax.gov.in" },
        { label: "Income-tax Act, 2025 and Rules, 2026", href: "https://www.incometaxindia.gov.in" },
      ]}
    />
  );
}
