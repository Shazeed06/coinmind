import Link from "next/link";
import { calcMeta } from "@/lib/seo";
import CalcPage from "@/components/calc/CalcPage";
import EpfWageCeilingCalculator from "@/components/calc/EpfWageCeilingCalculator";

export const metadata = calcMeta(
  "epf-wage-ceiling",
  "EPF Wage Ceiling ₹25,000: Take-Home Pay Calculator",
  "The EPF wage ceiling rose from ₹15,000 to ₹25,000 on 17 September 2026. See your new PF deduction and how much your monthly take-home pay changes.",
);

const LINK = "text-forest underline underline-offset-2";
const TH = "px-4 sm:px-5 py-3 font-semibold text-ink";
const TD = "px-4 sm:px-5 py-3 text-ink-soft";

// EPFO FAQ, question 13. In the last row the worker is not an EPS member.
const TABLE = [
  ["₹10,000", "₹1,200", "₹833", "₹367"],
  ["₹15,000", "₹1,800", "₹1,250", "₹550"],
  ["₹20,000", "₹2,400", "₹1,666", "₹734"],
  ["₹25,000", "₹3,000", "₹2,083", "₹917"],
  ["₹35,000", "₹3,000", "Nil", "₹3,000"],
];

export default function Page() {
  return (
    <CalcPage
      slug="epf-wage-ceiling"
      title="EPF Wage Ceiling Calculator"
      subtitle="See what the new ₹25,000 PF limit does to your deduction and your monthly take-home pay."
      quickAnswer={{
        title: "What changed on 17 September 2026",
        text: "The EPF wage ceiling rose from ₹15,000 to ₹25,000 a month. If your PF was capped at ₹1,800 and your basic pay is ₹25,000 or more, your deduction can rise to ₹3,000. That is ₹1,200 less in hand each month, and ₹2,400 more saved in your name, because your employer adds ₹1,200 too.",
        formula: "New PF deduction = 12% × basic plus DA, up to ₹25,000",
      }}
      calculator={<EpfWageCeilingCalculator />}
      intro="The wage ceiling is the highest monthly pay on which PF is compulsory. It had stayed at ₹15,000 since September 2014. The new limit matters most if your basic plus DA is above ₹15,000 and your PF was capped or not deducted at all."
      how={{
        heading: "Who is affected by the ₹25,000 ceiling",
        body: (
          <>
            <p>
              <strong className="text-ink">Basic plus DA up to ₹15,000.</strong> Nothing changes. PF was
              already 12% of your full basic.
            </p>
            <p>
              <strong className="text-ink">Between ₹15,001 and ₹25,000.</strong> PF, pension (EPS) and
              insurance (EDLI) are now compulsory. If you had no PF, your employer must enrol you from
              17 September 2026. You do not need to apply.
            </p>
            <p>
              <strong className="text-ink">Above ₹25,000 with capped PF.</strong> Your deduction can rise
              from ₹1,800 to ₹3,000 a month. If you already pay PF on your full basic, the new ceiling
              does not reduce it.
            </p>
            <h3 className="pt-4 text-xl text-ink">Monthly PF split at the new ceiling</h3>
            <div className="overflow-x-auto rounded-2xl border border-line bg-card">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-line text-left">
                    <th className={TH}>Basic plus DA</th>
                    <th className={`${TH} text-right`}>You pay</th>
                    <th className={`${TH} text-right`}>Employer to pension</th>
                    <th className={`${TH} text-right`}>Employer to PF</th>
                  </tr>
                </thead>
                <tbody>
                  {TABLE.map((row) => (
                    <tr key={row[0]} className="border-b border-line last:border-0">
                      <td className={TH}>{row[0]}</td>
                      {row.slice(1).map((c, i) => (
                        <td key={i} className={`${TD} text-right`}>{c}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm text-ink-faint">
              From the EPFO FAQ. The ₹35,000 row is for a worker whose PF is capped and who is not in the
              pension scheme.
            </p>
            <p>
              To see your full monthly pay after PF and tax, use the{" "}
              <Link href="/calculators/take-home-salary" className={LINK}>in-hand salary calculator</Link>. To
              see what the savings grow to, use the{" "}
              <Link href="/calculators/epf" className={LINK}>EPF calculator</Link>.
            </p>
          </>
        ),
      }}
      faqs={[
        {
          q: "Is the EPF wage ceiling ₹21,000 or ₹25,000?",
          a: "It is ₹25,000 a month. The Labour Ministry notified it as S.O. 5109(E), dated 17 September 2026. Before that the ceiling was ₹15,000. If you see ₹21,000 for PF in an older article or PDF, do not use it.",
        },
        {
          q: "Will my take-home salary go down because of the new EPF limit?",
          a: "It can, by up to ₹1,200 a month, if your PF was capped at ₹1,800. If you had no PF and your basic plus DA is ₹25,000, the deduction is ₹3,000. The money goes to your own PF account, and your employer adds the same amount.",
        },
        {
          q: "Can my employer take its extra PF share out of my salary?",
          a: "EPFO says the employer's share cannot be treated as a deduction from you just because it is part of CTC. In practice, some offer letters fix the CTC, so a higher employer share can leave a smaller gross salary. Ask HR to show the old and new salary structure side by side.",
        },
        {
          q: "Is the ₹25,000 limit based on gross salary?",
          a: "No. It is based on PF wages, which are mainly basic pay and DA. A person with a gross salary of ₹50,000 and PF wages of ₹25,000 is covered. Since 21 November 2025 the labour codes count at least half of total pay as wages.",
        },
        {
          q: "My basic is above ₹25,000. Is PF compulsory for me?",
          a: "Not if you have never been a PF member. You can still join with your employer's consent. If you are already a member, you stay one, and your contribution may be limited to the ceiling.",
        },
        {
          q: "Will my pension increase with the new ceiling?",
          a: "It may. EPS pension depends on your pensionable salary and years of service, and wages up to ₹25,000 can now count. EPFO says the change does not raise every pension automatically.",
        },
        {
          q: "What happened to PF for September 2026?",
          a: "September was split in two. The ₹15,000 ceiling applied up to 16 September and the ₹25,000 ceiling from 17 September. October 2026 was the first full month at the new limit.",
        },
      ]}
      sources={[
        { label: "EPFO", href: "https://www.epfindia.gov.in" },
        {
          label: "EPFO FAQ on the revised wage ceiling, S.O. 5109(E) (copy)",
          href: "https://www.sgcms.com/regulatory-updates/faqs-by-epfo-wage-ceiling-raised-to-25000/",
        },
        { label: "Ministry of Labour: FAQs on the labour codes", href: "https://labour.gov.in/en/faqs-labour-codes" },
      ]}
    />
  );
}
