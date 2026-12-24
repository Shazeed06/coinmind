import Link from "next/link";
import { calcMeta } from "@/lib/seo";
import NpsCalculator from "@/components/calc/NpsCalculator";
import CalcPage from "@/components/calc/CalcPage";
import { Formula, Eq, Frac, Pow } from "@/components/calc/Formula";
import { DataTable } from "@/components/ui/DataTable";

export const metadata = calcMeta(
  "nps",
  "NPS Calculator 2026: Pension and Lump Sum, New Exit Rules",
  "Estimate your NPS corpus, lump sum and monthly pension under the new rules: 20% annuity for private subscribers and 40% for government staff."
);

export default function Page() {
  return (
    <CalcPage
      slug="nps"
      title="NPS calculator"
      subtitle="Estimate your NPS balance, lump sum and monthly pension."
      quickAnswer={{
        title: "Quick answer",
        text: "Investing ₹5,000 a month in NPS from age 30 to 60 at 10% a year builds about ₹1.14 crore. Private-sector subscribers must now use only 20% of it to buy a pension. Government staff must use 40%. Up to 60% of the corpus is tax-free as a lump sum.",
      }}
      calculator={<NpsCalculator />}
      intro="The NPS calculator projects your balance from a monthly contribution, then splits it into a lump sum and an annuity that pays a pension. Returns and annuity rates are not fixed, so treat the result as an estimate."
      how={{
        heading: "NPS exit rules at 60",
        body: (
          <>
            <p>
              The pension regulator, PFRDA, changed the exit rules in December 2025. The share that must buy an annuity now depends on who you are and how large your corpus is.
            </p>
            <DataTable>
              <table>
                <thead>
                  <tr>
                    <th>Subscriber and corpus</th>
                    <th>Least share for annuity</th>
                    <th>Lump sum you can take</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Private or self-employed, above ₹12 lakh</td>
                    <td>20%</td>
                    <td>Up to 80%</td>
                  </tr>
                  <tr>
                    <td>Private or self-employed, ₹8 lakh to ₹12 lakh</td>
                    <td>The balance</td>
                    <td>Up to ₹6 lakh</td>
                  </tr>
                  <tr>
                    <td>Private or self-employed, up to ₹8 lakh</td>
                    <td>None</td>
                    <td>Up to 100%</td>
                  </tr>
                  <tr>
                    <td>Central or state government staff</td>
                    <td>40%</td>
                    <td>Up to 60%</td>
                  </tr>
                </tbody>
              </table>
            </DataTable>
            <p>
              Private subscribers can also exit normally after 15 years in NPS, even before 60. They can stay invested until 85.
            </p>
            <h3 className="pt-3 font-display text-xl text-ink">Tax on the NPS lump sum</h3>
            <p>
              Only 60% of the corpus is tax-free as a lump sum. If you take 80%, the extra 20% is added to your income and taxed at your slab rate. The monthly pension from the annuity is also taxed at your slab rate.
            </p>
            <h3 className="pt-3 font-display text-xl text-ink">NPS examples: from age 30 to 60 at a 10% return</h3>
            <DataTable>
              <table>
                <thead>
                  <tr>
                    <th>Monthly amount</th>
                    <th>Corpus at 60</th>
                    <th>Pension with 20% annuity</th>
                    <th>Pension with 40% annuity</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>₹2,000</td>
                    <td>₹45.6 lakh</td>
                    <td>₹4,559 a month</td>
                    <td>₹9,117 a month</td>
                  </tr>
                  <tr>
                    <td>₹5,000</td>
                    <td>₹1.14 crore</td>
                    <td>₹11,397 a month</td>
                    <td>₹22,793 a month</td>
                  </tr>
                  <tr>
                    <td>₹10,000</td>
                    <td>₹2.28 crore</td>
                    <td>₹22,793 a month</td>
                    <td>₹45,587 a month</td>
                  </tr>
                </tbody>
              </table>
            </DataTable>
            <p>
              The pension figures assume the annuity pays 6% a year. A smaller annuity means a larger lump sum but a smaller pension.
            </p>
            <h3 className="pt-3 font-display text-xl text-ink">How the NPS corpus is calculated</h3>
            <Formula>
              <Eq name="Corpus">P × <Frac top={<>(1 + i)<Pow>n</Pow> − 1</>} bottom="i" /> × (1 + i)</Eq>
            </Formula>
            <p>
              P is the monthly contribution, i is the monthly return and n is the number of months.
            </p>
            <h3 className="pt-3 font-display text-xl text-ink">Tax deductions on NPS contributions</h3>
            <ul className="list-disc space-y-1.5 pl-5">
              <li><strong className="text-ink">Your own contribution</strong> is deductible only in the old regime: within the ₹1.5 lakh limit of 80C, plus ₹50,000 more under old section 80CCD(1B).</li>
              <li><strong className="text-ink">Your employer&apos;s contribution</strong> is deductible in both regimes. The limit is 14% of basic pay plus DA in the new regime. In the old regime it is 10% for private staff and 14% for government staff.</li>
            </ul>
            <p>
              Related pages: <Link href="/comparisons/nps-vs-epf" className="text-forest font-medium hover:underline">NPS vs EPF</Link>, <Link href="/comparisons/nps-tier-1-vs-tier-2" className="text-forest font-medium hover:underline">NPS Tier 1 vs Tier 2</Link>, <Link href="/blog/nps-explained" className="text-forest font-medium hover:underline">NPS explained</Link>, <Link href="/blog/ups-vs-nps" className="text-forest font-medium hover:underline">UPS vs NPS</Link> and <Link href="/calculators/retirement" className="text-forest font-medium hover:underline">retirement calculator</Link>.
            </p>
          </>
        ),
      }}
      faqs={[
        {
          q: "What happens if I leave NPS before 60?",
          a: "If the corpus is ₹5 lakh or less, you can take all of it. If it is more, up to 20% can be taken as a lump sum and at least 80% must buy an annuity.",
        },
        {
          q: "Is the NPS return fixed?",
          a: "No. NPS invests in shares, corporate bonds and government bonds. The return depends on the market and on the mix you choose. Try 8% and 12% in the calculator to see how much the result changes.",
        },
        {
          q: "What is an annuity?",
          a: "An annuity is a pension plan from an insurance company. You pay a lump sum once and it pays you an income for life. The rate is fixed on the day you buy it and depends on your age and the type of plan.",
        },
        {
          q: "Is NPS Tier 2 the same?",
          a: "No. This calculator is for Tier 1, the retirement account. Tier 2 is an optional account that you can withdraw from at any time. It has no annuity rule and usually no tax deduction.",
        },
      ]}
      sources={[
        { label: "PFRDA", href: "https://www.pfrda.org.in" },
        { label: "NPS Trust", href: "https://npstrust.org.in" },
        { label: "Income-tax Act, 2025 and Rules, 2026", href: "https://www.incometaxindia.gov.in" },
      ]}
    />
  );
}
