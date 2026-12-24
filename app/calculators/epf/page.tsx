import Link from "next/link";
import { calcMeta } from "@/lib/seo";
import EpfCalculator from "@/components/calc/EpfCalculator";
import CalcPage from "@/components/calc/CalcPage";
import { Formula, Eq } from "@/components/calc/Formula";
import { DataTable } from "@/components/ui/DataTable";

export const metadata = calcMeta(
  "epf",
  "EPF Calculator 2026-27: PF Balance, EPS Split, Interest",
  "See your monthly EPF and EPS split under the ₹25,000 wage ceiling and what your PF balance could be at retirement at the 8.25% rate."
);

export default function Page() {
  return (
    <CalcPage
      slug="epf"
      title="EPF calculator"
      subtitle="Work out your monthly PF, the EPS share and your balance at retirement."
      quickAnswer={{
        title: "Quick answer",
        text: "You and your employer each pay 12% of basic pay plus DA into PF. Since 17 September 2026 the wage ceiling is ₹25,000, up from ₹15,000. At the ceiling you pay ₹3,000 a month. Your employer also pays ₹3,000: ₹2,083 goes to pension (EPS) and ₹917 to your EPF.",
      }}
      calculator={<EpfCalculator />}
      intro="The EPF calculator uses your basic pay, age, present balance and yearly increase. It adds 12 months of deposits each year and applies interest on the running balance. The rate is set to 8.25%, the rate for FY 2025-26. The rate for FY 2026-27 has not been declared yet."
      how={{
        heading: "How EPF is split between you, your employer and EPS",
        body: (
          <>
            <p>
              Your own 12% goes fully into your EPF account. Your employer&apos;s 12% is divided. For an EPS member, 8.33% of wages up to ₹25,000 goes to the pension fund and the rest goes to EPF.
            </p>
            <Formula>
              <Eq name="Your EPF">12% × (basic + DA)</Eq>
              <Eq name="EPS">8.33% × (basic + DA, up to ₹25,000)</Eq>
              <Eq name="Employer to EPF">12% × (basic + DA) − EPS</Eq>
            </Formula>
            <DataTable>
              <table>
                <thead>
                  <tr>
                    <th>Basic + DA</th>
                    <th>You pay</th>
                    <th>Employer to EPF</th>
                    <th>Employer to EPS</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>₹15,000</td>
                    <td>₹1,800</td>
                    <td>₹550</td>
                    <td>₹1,250</td>
                  </tr>
                  <tr>
                    <td>₹20,000</td>
                    <td>₹2,400</td>
                    <td>₹734</td>
                    <td>₹1,666</td>
                  </tr>
                  <tr>
                    <td>₹25,000</td>
                    <td>₹3,000</td>
                    <td>₹917</td>
                    <td>₹2,083</td>
                  </tr>
                  <tr>
                    <td>₹50,000, PF on full basic</td>
                    <td>₹6,000</td>
                    <td>₹3,917</td>
                    <td>₹2,083</td>
                  </tr>
                  <tr>
                    <td>₹50,000, PF limited to ₹25,000</td>
                    <td>₹3,000</td>
                    <td>₹917</td>
                    <td>₹2,083</td>
                  </tr>
                </tbody>
              </table>
            </DataTable>
            <h3 className="pt-3 font-display text-xl text-ink">What changed on 17 September 2026</h3>
            <p>
              The EPF wage ceiling rose from ₹15,000 to ₹25,000 a month. Employees with PF wages up to ₹25,000 must now be members. At the ceiling, the employee&apos;s share rose from ₹1,800 to ₹3,000 a month and the highest EPS deposit rose from ₹1,250 to ₹2,083.
            </p>
            <p>
              If your PF was limited to ₹1,800, the higher deduction lowers your take-home pay by ₹1,200 a month, and your employer also deposits more. The <Link href="/calculators/epf-wage-ceiling" className="text-forest font-medium hover:underline">EPF wage ceiling calculator</Link> shows the effect on your own pay.
            </p>
            <h3 className="pt-3 font-display text-xl text-ink">EPF balance at retirement: an example</h3>
            <p>
              A 30-year-old EPS member with basic pay of ₹25,000, a 5% yearly increase and 8.25% interest has about ₹95.7 lakh at 58. Of this, about ₹35 lakh is deposits and ₹60.6 lakh is interest. If PF is limited to the ₹25,000 ceiling for the whole period, the balance is about ₹48.5 lakh.
            </p>
            <h3 className="pt-3 font-display text-xl text-ink">When you can withdraw EPF</h3>
            <p>
              After 12 months of membership you can withdraw up to 75% of the balance. The other 25% stays in the account. You can take the full balance on retirement, or after 12 months without a job. EPFO&apos;s board approved easier limits in November 2026, but we found no notification of them as of 24 December 2026. The <Link href="/blog/epf-withdrawal-online-2026" className="text-forest font-medium hover:underline">EPF withdrawal guide</Link> lists the steps.
            </p>
            <p>
              Related pages: <Link href="/research/epf-rate-history" className="text-forest font-medium hover:underline">EPF interest rate history</Link>, <Link href="/comparisons/nps-vs-epf" className="text-forest font-medium hover:underline">NPS vs EPF</Link>, <Link href="/calculators/gratuity" className="text-forest font-medium hover:underline">gratuity calculator</Link> and <Link href="/calculators/retirement" className="text-forest font-medium hover:underline">retirement calculator</Link>.
            </p>
          </>
        ),
      }}
      faqs={[
        {
          q: "My basic pay is above ₹25,000. Am I an EPS member?",
          a: "You are an EPS member if your wages were within the ceiling when you joined, or on the date the ceiling changed. If you were never within it, your employer's full 12% goes to your EPF account. Your EPFO passbook shows a pension contribution if you are a member.",
        },
        {
          q: "Is EPF withdrawal taxable?",
          a: "EPF withdrawal is tax-free after five years of continuous service. Service with an earlier employer counts if you transferred the balance. Before five years the withdrawal is usually taxable, and 10% TDS applies when the taxable amount is ₹50,000 or more.",
        },
        {
          q: "Is EPF interest taxable?",
          a: "EPF interest is tax-free on your own contributions of up to ₹2.5 lakh a year. Interest on anything you contribute above ₹2.5 lakh in a year is taxed at your slab rate.",
        },
        {
          q: "What happens to EPF when I change jobs?",
          a: "Your UAN stays the same. Transfer the old balance to the new employer's PF account on the EPFO member portal. The transfer keeps your five-year tax exemption and your EPS service record.",
        },
        {
          q: "Can I put in more than 12%?",
          a: "Yes. You can pay extra from your salary as Voluntary Provident Fund (VPF). It earns the same rate as EPF. Your employer does not have to match it.",
        },
      ]}
      sources={[
        { label: "Labour Ministry: wage ceiling raised to ₹25,000 (16 September 2026)", href: "https://www.labour.gov.in/static/uploads/2026/09/4f607a88c5342aeb980c6b999997caab.pdf" },
        { label: "Cabinet decision on the EPFO wage ceiling", href: "https://www.pmindia.gov.in/en/news_updates/cabinet-approves-enhancement-of-epfo-wage-ceiling-from-rs-15000-to-rs-25000-per-month/" },
        { label: "EPFO", href: "https://www.epfindia.gov.in" },
      ]}
    />
  );
}
