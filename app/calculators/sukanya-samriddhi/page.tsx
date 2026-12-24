import Link from "next/link";
import { calcMeta } from "@/lib/seo";
import SukanyaSamriddhiCalculator from "@/components/calc/SukanyaSamriddhiCalculator";
import CalcPage from "@/components/calc/CalcPage";
import { Formula, Eq, Pow } from "@/components/calc/Formula";
import { DataTable } from "@/components/ui/DataTable";

export const metadata = calcMeta(
  "sukanya-samriddhi",
  "Sukanya Samriddhi Calculator 2026-27: SSY Maturity Amount",
  "Find the Sukanya Samriddhi maturity amount at the current 8.2% rate. See ₹1,000 a month to ₹1.5 lakh a year, with deposit and withdrawal rules."
);

export default function Page() {
  return (
    <CalcPage
      slug="sukanya-samriddhi"
      title="Sukanya Samriddhi calculator"
      subtitle="See how much an SSY account for your daughter can grow to."
      quickAnswer={{
        title: "Quick answer",
        text: "Sukanya Samriddhi Yojana (SSY) pays 8.2% a year for October to December 2026. If you deposit ₹1.5 lakh at the start of each year for 15 years, you put in ₹22.5 lakh and get about ₹71.82 lakh after 21 years. The interest and maturity amount are tax-free.",
      }}
      calculator={<SukanyaSamriddhiCalculator />}
      intro="The Sukanya Samriddhi calculator adds your deposit at the start of each year for 15 years and then lets the balance grow until year 21. It uses one rate for the whole period, but the government reviews the rate every quarter."
      how={{
        heading: "SSY maturity amount at 8.2%",
        body: (
          <>
            <DataTable>
              <table>
                <thead>
                  <tr>
                    <th>Yearly deposit</th>
                    <th>Total deposit in 15 years</th>
                    <th>Maturity after 21 years</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>₹12,000</td>
                    <td>₹1,80,000</td>
                    <td>₹5,74,570</td>
                  </tr>
                  <tr>
                    <td>₹50,000</td>
                    <td>₹7,50,000</td>
                    <td>₹23,94,040</td>
                  </tr>
                  <tr>
                    <td>₹1,00,000</td>
                    <td>₹15,00,000</td>
                    <td>₹47,88,079</td>
                  </tr>
                  <tr>
                    <td>₹1,50,000</td>
                    <td>₹22,50,000</td>
                    <td>₹71,82,119</td>
                  </tr>
                </tbody>
              </table>
            </DataTable>
            <p>
              If you deposit every month instead of once a year, the maturity amount is a little lower because later deposits earn less interest.
            </p>
            <h3 className="pt-3 font-display text-xl text-ink">How SSY maturity is calculated</h3>
            <p>
              You deposit for 15 years. The account matures 21 years after it is opened, so the balance earns interest for 6 more years without new deposits.
            </p>
            <Formula>
              <Eq name="Maturity">Sum of D × (1 + r)<Pow>22 − y</Pow> for deposit years y = 1 to 15</Eq>
            </Formula>
            <p>
              D is the yearly deposit and r is the interest rate. The first deposit earns interest for 21 years and the last one for 7.
            </p>
            <h3 className="pt-3 font-display text-xl text-ink">Who can open an SSY account</h3>
            <p>
              A parent or guardian can open the account for a girl who is below 10 years of age. Each girl can have one account. A family can open accounts for two girls, with an exception for twins or triplets. You can deposit ₹250 to ₹1.5 lakh a year in an account.
            </p>
            <h3 className="pt-3 font-display text-xl text-ink">When you can take money out of SSY</h3>
            <ul className="list-disc space-y-1.5 pl-5">
              <li><strong className="text-ink">For studies:</strong> up to 50% of the previous year&apos;s balance after she turns 18 or passes class 10.</li>
              <li><strong className="text-ink">For marriage:</strong> the account can be closed after she turns 18.</li>
              <li><strong className="text-ink">Otherwise:</strong> at maturity, 21 years after opening. Early closure is allowed only in special cases such as death or serious illness.</li>
            </ul>
            <p>
              Related pages: <Link href="/blog/sukanya-samriddhi-yojana-guide" className="text-forest font-medium hover:underline">Sukanya Samriddhi rules in detail</Link>, <Link href="/calculators/ppf" className="text-forest font-medium hover:underline">PPF calculator</Link>, <Link href="/calculators/goal-child-education" className="text-forest font-medium hover:underline">child education goal calculator</Link> and <Link href="/calculators/sip" className="text-forest font-medium hover:underline">SIP calculator</Link>.
            </p>
          </>
        ),
      }}
      faqs={[
        {
          q: "Is Sukanya Samriddhi better than PPF?",
          a: "SSY pays 8.2% and PPF pays 7.1% at present, and both are tax-free. SSY is only for a girl child and the money is meant for her education or marriage. PPF is open to anyone and matures in 15 years.",
        },
        {
          q: "Do SSY deposits save tax?",
          a: "Yes, in the old tax regime, within the ₹1.5 lakh limit of Section 80C. The new regime gives no deduction for deposits, but the interest stays tax-free.",
        },
        {
          q: "What if I miss a yearly deposit?",
          a: "The account goes into default if you do not deposit at least ₹250 in a year. You can restart it by paying ₹250 for each missed year and a small default fee.",
        },
        {
          q: "Does interest continue after 21 years?",
          a: "No. The account stops earning interest after it matures, so withdraw the money then.",
        },
      ]}
      sources={[
        { label: "National Savings Institute: Sukanya Samriddhi interest rates", href: "https://www.nsiindia.gov.in/InternalPage.aspx?Id_Pk=179" },
        { label: "Indian Overseas Bank: small savings scheme rules", href: "https://www.iob.bank.in/en/small-savings-schemes" },
      ]}
    />
  );
}
