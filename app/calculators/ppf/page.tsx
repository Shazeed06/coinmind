import Link from "next/link";
import { calcMeta } from "@/lib/seo";
import PpfCalculator from "@/components/calc/PpfCalculator";
import CalcPage from "@/components/calc/CalcPage";
import { Formula, Eq, Frac, Pow } from "@/components/calc/Formula";
import { DataTable } from "@/components/ui/DataTable";

export const metadata = calcMeta(
  "ppf",
  "PPF Calculator 2026-27: Maturity at 15, 20 and 25 Years",
  "Calculate PPF maturity at the current 7.1% rate. See what ₹500 a month, ₹5,000 a month and ₹1.5 lakh a year grow to in 15, 20 and 25 years."
);

export default function Page() {
  return (
    <CalcPage
      slug="ppf"
      title="PPF calculator"
      subtitle="See what your PPF deposits grow to, tax-free."
      quickAnswer={{
        title: "Quick answer",
        text: "PPF pays 7.1% a year for October to December 2026. If you deposit the maximum ₹1.5 lakh at the start of every year for 15 years, you put in ₹22.5 lakh and get about ₹40.68 lakh. The interest and the maturity amount are tax-free.",
      }}
      calculator={<PpfCalculator />}
      intro="The PPF calculator works for accounts at a post office or a bank, because the rate and rules are the same. It assumes one deposit at the start of each financial year and the same rate throughout. The government reviews the rate every quarter, so the actual amount can differ."
      how={{
        heading: "PPF maturity amounts at 7.1%",
        body: (
          <>
            <DataTable>
              <table>
                <thead>
                  <tr>
                    <th>Deposit</th>
                    <th>15 years</th>
                    <th>20 years</th>
                    <th>25 years</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>₹500 a month</td>
                    <td>₹1.58 lakh</td>
                    <td>₹2.58 lakh</td>
                    <td>₹4.00 lakh</td>
                  </tr>
                  <tr>
                    <td>₹5,000 a month</td>
                    <td>₹15.78 lakh</td>
                    <td>₹25.82 lakh</td>
                    <td>₹39.98 lakh</td>
                  </tr>
                  <tr>
                    <td>₹1.5 lakh a year, paid in early April</td>
                    <td>₹40.68 lakh</td>
                    <td>₹66.58 lakh</td>
                    <td>₹1.03 crore</td>
                  </tr>
                </tbody>
              </table>
            </DataTable>
            <p>
              The monthly rows assume each deposit is made by the 5th of the month. The 20 and 25 year columns assume you extend the account and keep depositing.
            </p>
            <h3 className="pt-3 font-display text-xl text-ink">How PPF interest is calculated</h3>
            <Formula>
              <Eq name="Maturity">A × <Frac top={<>(1 + r)<Pow>n</Pow> − 1</>} bottom="r" /> × (1 + r)</Eq>
            </Formula>
            <p>
              A is the yearly deposit, r is the interest rate and n is the number of years. PPF interest is worked out each month on the lowest balance between the 5th and the last day of the month, and is added to the account once a year. Money paid in by the 5th earns interest for that month. A full deposit before 5 April earns interest for the whole year.
            </p>
            <h3 className="pt-3 font-display text-xl text-ink">PPF rules to know</h3>
            <ul className="list-disc space-y-1.5 pl-5">
              <li><strong className="text-ink">Deposit:</strong> ₹500 to ₹1.5 lakh in a financial year. The limit includes deposits you make in your minor child&apos;s account.</li>
              <li><strong className="text-ink">Withdrawal:</strong> up to 50% of the balance from the seventh year.</li>
              <li><strong className="text-ink">Early closure:</strong> only for serious illness, higher education or moving abroad, and with a lower interest rate.</li>
              <li><strong className="text-ink">Extension:</strong> in blocks of 5 years after the first 15, as many times as you want, with or without new deposits.</li>
              <li><strong className="text-ink">Tax:</strong> deposits count under Section 80C in the old regime only. Interest and maturity are tax-free in both regimes.</li>
            </ul>
            <p>
              Related pages: <Link href="/research/ppf-rate-history" className="text-forest font-medium hover:underline">PPF rate history</Link>, <Link href="/comparisons/ppf-vs-fd" className="text-forest font-medium hover:underline">PPF vs FD</Link>, <Link href="/comparisons/ppf-vs-nps" className="text-forest font-medium hover:underline">PPF vs NPS</Link>, <Link href="/calculators/sukanya-samriddhi" className="text-forest font-medium hover:underline">Sukanya Samriddhi calculator</Link> and <Link href="/calculators/sip" className="text-forest font-medium hover:underline">SIP calculator</Link>.
            </p>
          </>
        ),
      }}
      faqs={[
        {
          q: "Can I have two PPF accounts?",
          a: "No. One person can hold only one PPF account in their own name, at a bank or a post office. You can also run one for a minor child, but the ₹1.5 lakh yearly limit covers both.",
        },
        {
          q: "What happens if I miss a year?",
          a: "The account becomes inactive. The balance still earns interest, but you cannot take a loan or withdraw part of it. To restart it, pay ₹500 for each missed year and a small default fee.",
        },
        {
          q: "Can I take a loan against PPF?",
          a: "Yes, for a limited period in the early years of the account, before partial withdrawals begin. The loan is up to 25% of the balance two years earlier.",
        },
        {
          q: "How do I extend PPF with deposits?",
          a: "Give the extension form to your bank or post office within one year of maturity. If you do nothing, the account continues without new deposits and the balance keeps earning interest.",
        },
      ]}
      sources={[
        { label: "National Savings Institute: PPF interest rates", href: "https://www.nsiindia.gov.in/InternalPage.aspx?Id_Pk=178" },
        { label: "Indian Overseas Bank: small savings scheme rules", href: "https://www.iob.bank.in/en/small-savings-schemes" },
      ]}
    />
  );
}
