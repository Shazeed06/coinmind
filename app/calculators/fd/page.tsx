import Link from "next/link";
import { calcMeta } from "@/lib/seo";
import FdCalculator from "@/components/calc/FdCalculator";
import CalcPage from "@/components/calc/CalcPage";
import { Formula, Eq, Pow } from "@/components/calc/Formula";
import { DataTable } from "@/components/ui/DataTable";
import { FD_AMOUNTS, fdSlug, fdLabel } from "@/lib/pseo-fd";

export const metadata = calcMeta(
  "fd",
  "FD Calculator 2026: Fixed Deposit Interest and Maturity",
  "Find your fixed deposit maturity amount and interest for any rate and term. See ₹1 lakh at 6% to 7.5%, TDS limits and early withdrawal rules."
);

// Internal links to the "FD on Rs X" programmatic pages. Without these the 15
// amount pages have no inbound links anywhere on the site, so they receive no
// internal link equity at all (the same orphan problem already fixed for
// /currency/*, /in-hand-salary/* and /income-tax/*). The list is derived from
// FD_AMOUNTS so a new amount can never ship unlinked.
function FdByAmount() {
  return (
    <div className="max-w-3xl">
      <h2 className="font-display text-2xl text-ink">
        FD maturity by deposit amount
      </h2>
      <p className="mt-3 text-ink-soft leading-relaxed">
        Already know how much you want to deposit? Each amount has its own page
        with the full maturity grid from 6% to 8% across 1, 2, 3, 5 and 10 year
        tenures, the interest earned at each, and the tax and TDS rules that
        apply to it.
      </p>
      <div className="mt-5 flex flex-wrap gap-2.5">
        {FD_AMOUNTS.map((amount) => (
          <Link
            key={amount}
            href={`/calculators/fd/${fdSlug(amount)}`}
            className="inline-flex items-center rounded-full border border-line bg-card px-4 py-2 text-sm font-medium text-ink-soft transition-colors hover:border-forest hover:text-forest"
          >
            {fdLabel(amount)}
          </Link>
        ))}
      </div>
    </div>
  );
}

export default function Page() {
  return (
    <CalcPage
      slug="fd"
      title="FD calculator"
      subtitle="See what a fixed deposit will be worth when it matures."
      quickAnswer={{
        title: "Quick answer",
        text: "A fixed deposit of ₹1,00,000 at 7% for 5 years becomes ₹1,41,478, because most Indian banks add interest every quarter. At 6% it becomes ₹1,34,686 and at 7.5% ₹1,44,995. The interest is taxed at your slab rate, and TDS applies above ₹50,000 a year.",
      }}
      calculator={<FdCalculator />}
      extra={<FdByAmount />}
      intro="The FD calculator works out a cumulative deposit, where the interest stays in the account and earns more interest. Enter the rate your bank offers for your exact term. Banks often pay a different rate for a term that is only a few days longer."
      how={{
        heading: "FD maturity amount on ₹1 lakh",
        body: (
          <>
            <DataTable>
              <table>
                <thead>
                  <tr>
                    <th>Interest rate</th>
                    <th>1 year</th>
                    <th>3 years</th>
                    <th>5 years</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>6%</td>
                    <td>₹1,06,136</td>
                    <td>₹1,19,562</td>
                    <td>₹1,34,686</td>
                  </tr>
                  <tr>
                    <td>6.5%</td>
                    <td>₹1,06,660</td>
                    <td>₹1,21,341</td>
                    <td>₹1,38,042</td>
                  </tr>
                  <tr>
                    <td>7%</td>
                    <td>₹1,07,186</td>
                    <td>₹1,23,144</td>
                    <td>₹1,41,478</td>
                  </tr>
                  <tr>
                    <td>7.5%</td>
                    <td>₹1,07,714</td>
                    <td>₹1,24,972</td>
                    <td>₹1,44,995</td>
                  </tr>
                </tbody>
              </table>
            </DataTable>
            <Formula>
              <Eq name="Maturity">P × (1 + r/n)<Pow>n × t</Pow></Eq>
            </Formula>
            <p>
              P is the deposit, r is the yearly rate, n is how many times a year interest is added (4 for quarterly) and t is the number of years. At 7% with quarterly interest, your money really grows by 7.19% a year. The calculator shows this as the effective yearly yield.
            </p>
            <h3 className="pt-3 font-display text-xl text-ink">Cumulative and payout FDs</h3>
            <p>
              A cumulative FD pays everything at the end. A payout FD sends you the interest every month, quarter or year, so the interest does not grow. At 7%, a ₹1 lakh payout FD gives ₹7,000 a year and returns ₹1 lakh at the end.
            </p>
            <h3 className="pt-3 font-display text-xl text-ink">Tax and TDS on FD interest</h3>
            <p>
              FD interest is added to your income every year and taxed at your slab rate. The bank deducts 10% TDS once your interest from that bank crosses ₹50,000 in a year, or ₹1,00,000 if you are 60 or above. If your tax for the year is nil, submit Form 121, which replaced Forms 15G and 15H. Check the amount with the <Link href="/calculators/tds" className="text-forest font-medium hover:underline">TDS calculator</Link>.
            </p>
            <h3 className="pt-3 font-display text-xl text-ink">Breaking an FD early</h3>
            <p>
              Most banks let you close an FD early. They pay the rate for the time the money stayed with them, usually minus a penalty. The penalty differs by bank, so check it before you deposit. A tax-saving FD cannot be closed before 5 years.
            </p>
            <h3 className="pt-3 font-display text-xl text-ink">How safe an FD is</h3>
            <p>
              Deposit insurance from DICGC covers up to ₹5 lakh per person in each bank, including interest. If you have more than that, you can spread it over different banks.
            </p>
            <p>
              Related pages: <Link href="/calculators/rd" className="text-forest font-medium hover:underline">RD calculator</Link>, <Link href="/comparisons/ppf-vs-fd" className="text-forest font-medium hover:underline">PPF vs FD</Link>, <Link href="/comparisons/sip-vs-fd" className="text-forest font-medium hover:underline">SIP vs FD</Link>, <Link href="/calculators/nsc" className="text-forest font-medium hover:underline">NSC calculator</Link> and <Link href="/blog/how-fd-interest-is-calculated" className="text-forest font-medium hover:underline">how FD interest is calculated</Link>.
            </p>
          </>
        ),
      }}
      faqs={[
        {
          q: "Do senior citizens get a higher FD rate?",
          a: "Most banks add a little extra for people aged 60 or above, often around 0.5%. The exact extra rate depends on the bank and the term, so check its rate card.",
        },
        {
          q: "What is a tax-saving FD?",
          a: "It is an FD with a 5-year lock-in that counts under Section 80C, up to ₹1.5 lakh a year, in the old tax regime. The interest is still taxed. There is no benefit in the new regime.",
        },
        {
          q: "What happens when my FD matures?",
          a: "The bank either pays the money into your account or renews the FD at the rate of that day, depending on the instruction you gave. Check this instruction before the maturity date.",
        },
        {
          q: "Can I take a loan against an FD?",
          a: "Yes. Many banks lend against a part of the FD at a rate slightly above the FD rate. This can cost less than breaking the deposit when you need money for a short time.",
        },
      ]}
      sources={[
        { label: "Reserve Bank of India", href: "https://www.rbi.org.in" },
        { label: "DICGC: deposit insurance", href: "https://www.dicgc.org.in" },
        { label: "Income-tax Act, 2025 and Rules, 2026", href: "https://www.incometaxindia.gov.in" },
      ]}
    />
  );
}
