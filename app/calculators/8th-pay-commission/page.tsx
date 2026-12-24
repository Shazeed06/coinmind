import Link from "next/link";
import { calcMeta } from "@/lib/seo";
import EighthPayCommissionCalculator from "@/components/calc/EighthPayCommissionCalculator";
import CalcPage from "@/components/calc/CalcPage";
import { Formula, Eq } from "@/components/calc/Formula";
import { DataTable } from "@/components/ui/DataTable";

export const metadata = calcMeta(
  "8th-pay-commission",
  "8th Pay Commission Calculator: Salary by Fitment Factor",
  "Estimate your 8th Pay Commission salary with 63% DA counted. See pay for Levels 1 to 10, and what is notified and what is only an estimate."
);

export default function Page() {
  return (
    <CalcPage
      slug="8th-pay-commission"
      title="8th Pay Commission calculator"
      subtitle="Compare your pay today, with DA, against an estimated new basic pay."
      quickAnswer={{
        title: "Quick answer",
        text: "No 8th Pay Commission salary has been notified yet. The commission was set up on 3 November 2025 and its report is due in about May 2027. At an assumed fitment factor of 1.83, basic pay of ₹25,500 becomes ₹46,665. That is 12.3% more than today's basic plus 63% DA.",
        formula: "New basic pay = current basic pay × fitment factor (not yet announced)",
      }}
      calculator={<EighthPayCommissionCalculator />}
      intro="The 8th Pay Commission calculator multiplies your basic pay by the fitment factor you choose. It then compares the new basic pay and HRA with your basic pay, DA and HRA today. DA is merged when a new pay structure starts, so a comparison without DA makes the rise look much larger than it is."
      how={{
        heading: "What is notified and what is only an estimate",
        body: (
          <>
            <h3 className="pt-3 font-display text-xl text-ink">Notified by the government</h3>
            <ul className="list-disc space-y-1.5 pl-5">
              <li>The 8th Central Pay Commission was constituted by a notification dated 3 November 2025. Justice Ranjana Prakash Desai is the chairperson.</li>
              <li>It has 18 months to report, which is about May 2027. It can send interim reports.</li>
              <li>DA is 63% of basic pay from 1 July 2026.</li>
              <li>HRA is 30%, 20% or 10% of basic pay for X, Y and Z cities.</li>
            </ul>
            <h3 className="pt-3 font-display text-xl text-ink">Not notified: estimates and demands</h3>
            <ul className="list-disc space-y-1.5 pl-5">
              <li><strong className="text-ink">Fitment factor.</strong> In July 2026 the government told Parliament that the commission will decide this. One brokerage estimate is 1.83. The staff side has asked for 3.833, which means a minimum basic pay of about ₹69,000.</li>
              <li><strong className="text-ink">Start date.</strong> The government has said the effect &quot;would normally be expected from 01.01.2026&quot;. That is an expectation, not an order.</li>
              <li><strong className="text-ink">Arrears.</strong> No order says from which date arrears will be paid.</li>
              <li><strong className="text-ink">New HRA rates and pay matrix.</strong> This calculator assumes HRA of 24%, 18% and 9% on the new basic pay, as the 7th Pay Commission did at its start.</li>
            </ul>
            <h3 className="pt-3 font-display text-xl text-ink">Estimated basic pay for Levels 1 to 10</h3>
            <p>
              The table uses the first basic pay of each level. Compare the new basic pay with the &quot;basic + DA&quot; column, because DA restarts at zero.
            </p>
            <DataTable>
              <table>
                <thead>
                  <tr>
                    <th>Level</th>
                    <th>Basic now</th>
                    <th>Basic + 63% DA now</th>
                    <th>New basic at 1.83</th>
                    <th>New basic at 2.86</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>1</td>
                    <td>₹18,000</td>
                    <td>₹29,340</td>
                    <td>₹32,940</td>
                    <td>₹51,480</td>
                  </tr>
                  <tr>
                    <td>2</td>
                    <td>₹19,900</td>
                    <td>₹32,437</td>
                    <td>₹36,417</td>
                    <td>₹56,914</td>
                  </tr>
                  <tr>
                    <td>3</td>
                    <td>₹21,700</td>
                    <td>₹35,371</td>
                    <td>₹39,711</td>
                    <td>₹62,062</td>
                  </tr>
                  <tr>
                    <td>4</td>
                    <td>₹25,500</td>
                    <td>₹41,565</td>
                    <td>₹46,665</td>
                    <td>₹72,930</td>
                  </tr>
                  <tr>
                    <td>5</td>
                    <td>₹29,200</td>
                    <td>₹47,596</td>
                    <td>₹53,436</td>
                    <td>₹83,512</td>
                  </tr>
                  <tr>
                    <td>6</td>
                    <td>₹35,400</td>
                    <td>₹57,702</td>
                    <td>₹64,782</td>
                    <td>₹1,01,244</td>
                  </tr>
                  <tr>
                    <td>7</td>
                    <td>₹44,900</td>
                    <td>₹73,187</td>
                    <td>₹82,167</td>
                    <td>₹1,28,414</td>
                  </tr>
                  <tr>
                    <td>8</td>
                    <td>₹47,600</td>
                    <td>₹77,588</td>
                    <td>₹87,108</td>
                    <td>₹1,36,136</td>
                  </tr>
                  <tr>
                    <td>9</td>
                    <td>₹53,100</td>
                    <td>₹86,553</td>
                    <td>₹97,173</td>
                    <td>₹1,51,866</td>
                  </tr>
                  <tr>
                    <td>10</td>
                    <td>₹56,100</td>
                    <td>₹91,443</td>
                    <td>₹1,02,663</td>
                    <td>₹1,60,446</td>
                  </tr>
                </tbody>
              </table>
            </DataTable>
            <h3 className="pt-3 font-display text-xl text-ink">How the 8th Pay Commission estimate is worked out</h3>
            <Formula>
              <Eq name="New basic pay">Current basic pay × fitment factor</Eq>
            </Formula>
            <p>
              Take a Level 4 employee with basic pay of ₹25,500 in an X city. Today basic pay, 63% DA and 30% HRA add up to ₹49,215. At 1.83 the new basic pay is ₹46,665, and 24% HRA adds ₹11,200, so the total is ₹57,865. The rise is ₹8,650 a month, or 17.6%. DA is likely to rise again before the new pay starts, which would make the real gain smaller.
            </p>
            <p>
              Related pages: <Link href="/calculators/take-home-salary" className="text-forest font-medium hover:underline">take-home salary calculator</Link>, <Link href="/calculators/income-tax" className="text-forest font-medium hover:underline">income tax calculator</Link>, <Link href="/calculators/hra" className="text-forest font-medium hover:underline">HRA calculator</Link> and <Link href="/blog/ups-vs-nps" className="text-forest font-medium hover:underline">UPS vs NPS</Link>.
            </p>
          </>
        ),
      }}
      faqs={[
        {
          q: "When will the 8th Pay Commission be implemented?",
          a: "No date has been notified. The commission's report is due in about May 2027. The government then has to accept it and issue orders. Dates such as October 2027 in news reports are brokerage assumptions.",
        },
        {
          q: "What will the minimum salary be under the 8th Pay Commission?",
          a: "The minimum basic pay is ₹18,000 today. It would be about ₹32,940 at a factor of 1.83, ₹46,260 at 2.57, ₹51,480 at 2.86 and ₹68,994 at 3.833. None of these is official.",
        },
        {
          q: "Why is the rise at 2.57 not 157%?",
          a: "The 7th Pay Commission's 2.57 also absorbed the DA of that time, so the real rise was far smaller. The same will happen now: basic pay plus 63% DA is already 1.63 times basic pay. A factor of 1.83 is therefore a 12.3% rise over basic plus DA.",
        },
        {
          q: "Can pensioners use this calculator?",
          a: "Yes, for a rough idea. Enter your basic pension in place of basic pay and ignore the HRA line. The commission's terms cover pensions, but no pension formula has been announced.",
        },
      ]}
      sources={[
        { label: "8th Central Pay Commission", href: "https://8cpc.gov.in/" },
        { label: "PIB: terms of reference of the 8th Pay Commission", href: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2183290" },
        { label: "Cabinet release: DA raised by 3 points from 1 July 2026", href: "https://www.pmindia.gov.in/en/news_updates/cabinet-approves-dearness-allowance-to-central-government-employees-and-dearness-relief-to-pensioners/" },
      ]}
    />
  );
}
