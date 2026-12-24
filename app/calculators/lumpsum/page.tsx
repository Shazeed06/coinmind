import { calcMeta } from "@/lib/seo";
import LumpsumCalculator from "@/components/calc/LumpsumCalculator";
import CalcPage from "@/components/calc/CalcPage";
import Link from "next/link";
import { Formula, Eq, Pow } from "@/components/calc/Formula";

export const metadata = calcMeta(
  "lumpsum",
  "Lumpsum Calculator: One-Time Investment Returns",
  "See what a one-time investment grows to. ₹1 lakh at 12% a year becomes about ₹3.11 lakh in 10 years. Try your own amount, return and years."
);

export default function Page() {
  return (
    <CalcPage
      slug="lumpsum"
      title="Lumpsum Calculator"
      subtitle="See what a single, one-time investment could grow into over the years."
      calculator={<LumpsumCalculator />}
      quickAnswer={{
        title: "How much will a lumpsum investment grow to?",
        text: "Multiply the amount by (1 + yearly return) for every year you stay invested. ₹1 lakh at an assumed 12% a year becomes about ₹3.11 lakh in 10 years and ₹9.65 lakh in 20 years. ₹10 lakh becomes about ₹54.7 lakh in 15 years. Market returns are not guaranteed.",
        formula: "Future value = Amount × (1 + yearly return)^years",
      }}
      intro="A lumpsum is money you invest in one go, such as a bonus, a maturity payout or the sale of a property. The calculator shows the final value and the gain at the return you assume. It leaves out tax, fund costs and inflation."
      how={{
        heading: "How lumpsum growth is calculated",
        body: (
          <>
            <p>The calculator uses the compound growth formula:</p>
            <Formula>
              <Eq name="FV">P × (1 + r)<Pow>n</Pow></Eq>
            </Formula>
            <p>
              <strong>P</strong> is the amount invested, <strong>r</strong> is the yearly return and <strong>n</strong> is the number of years. The return is compounded once a year.
            </p>
            <h3 className="text-lg font-bold text-ink mt-6 mb-2">What ₹1 lakh becomes at different returns</h3>
            <div className="overflow-x-auto my-4">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="border-y border-line bg-paper-2 text-left text-ink">
                    <th className="px-3 py-2.5 font-semibold">Years</th>
                    <th className="px-3 py-2.5 font-semibold">At 8%</th>
                    <th className="px-3 py-2.5 font-semibold">At 10%</th>
                    <th className="px-3 py-2.5 font-semibold">At 12%</th>
                  </tr>
                </thead>
                <tbody className="text-ink-soft">
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">5 years</td><td className="px-3 py-2.5">₹1,46,900</td><td className="px-3 py-2.5">₹1,61,100</td><td className="px-3 py-2.5">₹1,76,200</td></tr>
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">10 years</td><td className="px-3 py-2.5">₹2,15,900</td><td className="px-3 py-2.5">₹2,59,400</td><td className="px-3 py-2.5">₹3,10,600</td></tr>
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">15 years</td><td className="px-3 py-2.5">₹3,17,200</td><td className="px-3 py-2.5">₹4,17,700</td><td className="px-3 py-2.5">₹5,47,400</td></tr>
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">20 years</td><td className="px-3 py-2.5">₹4,66,100</td><td className="px-3 py-2.5">₹6,72,700</td><td className="px-3 py-2.5">₹9,64,600</td></tr>
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">25 years</td><td className="px-3 py-2.5">₹6,84,800</td><td className="px-3 py-2.5">₹10,83,500</td><td className="px-3 py-2.5">₹17,00,000</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              Rounded to the nearest ₹100. For ₹5 lakh, multiply by 5. For ₹10 lakh, multiply by 10.
            </p>
            <h3 className="text-lg font-bold text-ink mt-6 mb-2">Lumpsum or monthly SIP?</h3>
            <p>
              A lumpsum puts all the money to work on day one, so it ends higher when prices rise steadily. It also takes the full hit if prices fall soon after. A <Link href="/calculators/sip" className="font-semibold text-forest hover:underline">monthly SIP</Link> spreads the buying dates, which lowers that risk but leaves later instalments less time to grow. See the numbers side by side in <Link href="/comparisons/sip-vs-lumpsum" className="font-semibold text-forest hover:underline">SIP vs lumpsum</Link>.
            </p>
            <p>
              Already know the start and end values? The <Link href="/calculators/cagr" className="font-semibold text-forest hover:underline">CAGR calculator</Link> gives the yearly return. For bank deposits and other quarterly or monthly compounding, use the <Link href="/calculators/compound-interest" className="font-semibold text-forest hover:underline">compound interest calculator</Link>. To see what the final amount buys in today&apos;s money, use the <Link href="/calculators/inflation" className="font-semibold text-forest hover:underline">inflation calculator</Link>.
            </p>
          </>
        ),
      }}
      faqs={[
        {
          q: "What return should I assume?",
          a: "There is no safe single number, because it depends on what you invest in. For a fixed deposit, use the bank's own rate. For equity funds, people often test 8%, 10% and 12%. If your plan only works at the highest rate, it is a weak plan.",
        },
        {
          q: "Are the returns guaranteed?",
          a: "No, unless the product itself guarantees a rate, as a fixed deposit does. The calculator applies one constant return every year. Real market returns go up and down, and can be negative.",
        },
        {
          q: "How much will ₹10 lakh grow to in 15 years?",
          a: "At 12% a year, ₹10,00,000 becomes about ₹54.7 lakh in 15 years, a gain of about ₹44.7 lakh. At 10% it becomes about ₹41.8 lakh, and at 8% about ₹31.7 lakh.",
        },
        {
          q: "How is a lumpsum mutual fund investment taxed in India?",
          a: "For equity mutual funds held for more than 12 months, gains above ₹1.25 lakh in a year are taxed at 12.5%. If you sell within 12 months the rate is 20%. A 4% cess is added. Debt funds bought on or after 1 April 2023 are taxed at your slab rate however long you hold them.",
        },
        {
          q: "What is an STP?",
          a: "A Systematic Transfer Plan keeps the money in a liquid or short-term debt fund and moves a fixed amount into an equity fund at set intervals. It spreads your buying dates. The catch is that money still waiting misses any rise, and each transfer counts as a sale from the first fund for tax.",
        },
      ]}
    />
  );
}
