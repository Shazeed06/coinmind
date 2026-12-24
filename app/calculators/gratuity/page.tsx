import Link from "next/link";
import { calcMeta } from "@/lib/seo";
import GratuityCalculator from "@/components/calc/GratuityCalculator";
import CalcPage from "@/components/calc/CalcPage";
import { Formula, Eq, Frac } from "@/components/calc/Formula";
import { DataTable } from "@/components/ui/DataTable";

export const metadata = calcMeta(
  "gratuity",
  "Gratuity Calculator India: 2026 Rules and Formula",
  "Calculate gratuity from your last basic pay and years of service. Covers the 1-year rule for fixed-term staff and the ₹20 lakh limit in 2026."
);

export default function Page() {
  return (
    <CalcPage
      slug="gratuity"
      title="Gratuity calculator"
      subtitle="See what you are owed when you leave a job, and whether you qualify."
      quickAnswer={{
        title: "Quick answer",
        text: "Gratuity is 15 days of your last basic pay plus DA for every year of service: salary × 15 ÷ 26 × years. With ₹60,000 and 10 years, you get ₹3,46,154. Permanent staff need 5 years of service. Fixed-term staff need only 1 year. The legal maximum is ₹20 lakh.",
      }}
      calculator={<GratuityCalculator />}
      intro="The gratuity calculator is for private-sector employees. It rounds service of more than six extra months up to a full year, checks whether you meet the minimum service, and shows both the formula amount and the ₹20 lakh limit."
      how={{
        heading: "How gratuity is calculated",
        body: (
          <>
            <Formula>
              <Eq name="Gratuity"><Frac top="15" bottom="26" /> × last basic pay plus DA × years of service</Eq>
            </Formula>
            <p>
              The 15 stands for half a month&apos;s wages and the 26 for the working days in a month. Service of 10 years and 7 months counts as 11 years. Service of 10 years and 5 months counts as 10.
            </p>
            <DataTable>
              <table>
                <thead>
                  <tr>
                    <th>Last basic + DA</th>
                    <th>5 years</th>
                    <th>10 years</th>
                    <th>20 years</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>₹30,000</td>
                    <td>₹86,538</td>
                    <td>₹1,73,077</td>
                    <td>₹3,46,154</td>
                  </tr>
                  <tr>
                    <td>₹50,000</td>
                    <td>₹1,44,231</td>
                    <td>₹2,88,462</td>
                    <td>₹5,76,923</td>
                  </tr>
                  <tr>
                    <td>₹1,00,000</td>
                    <td>₹2,88,462</td>
                    <td>₹5,76,923</td>
                    <td>₹11,53,846</td>
                  </tr>
                </tbody>
              </table>
            </DataTable>
            <h3 className="pt-3 font-display text-xl text-ink">What changed on 21 November 2025</h3>
            <p>
              The Code on Social Security, 2020 came into force on 21 November 2025 and replaced the Payment of Gratuity Act, 1972. The formula stayed the same. Two rules changed:
            </p>
            <ul className="list-disc space-y-1.5 pl-5">
              <li><strong className="text-ink">Fixed-term staff</strong> qualify after one year of service instead of five.</li>
              <li><strong className="text-ink">Wages</strong> now mean basic pay, DA and retaining allowance. If the other parts of your pay are more than 50% of the total, the excess is added back to wages. This can raise gratuity for people with a low basic pay.</li>
            </ul>
            <h3 className="pt-3 font-display text-xl text-ink">When gratuity is paid</h3>
            <p>
              Your employer must pay gratuity within 30 days of the date it becomes payable. If you die or become disabled in service, the minimum service rule does not apply.
            </p>
            <h3 className="pt-3 font-display text-xl text-ink">Tax on gratuity</h3>
            <p>
              For private-sector employees covered by the law, gratuity up to ₹20 lakh is tax-free over your lifetime. Anything above is added to your salary income. The <Link href="/calculators/income-tax" className="text-forest font-medium hover:underline">income tax calculator</Link> shows the tax on it. Gratuity of central government employees is fully tax-free, and their own limit is ₹25 lakh.
            </p>
            <p>
              Related pages: <Link href="/blog/gratuity-rules-india-2026" className="text-forest font-medium hover:underline">gratuity rules in detail</Link>, <Link href="/calculators/epf" className="text-forest font-medium hover:underline">EPF calculator</Link> and <Link href="/calculators/take-home-salary" className="text-forest font-medium hover:underline">take-home salary calculator</Link>.
            </p>
          </>
        ),
      }}
      faqs={[
        {
          q: "Is gratuity part of my CTC?",
          a: "Many companies show 4.81% of basic pay as gratuity in the CTC. That is 15 ÷ 26 ÷ 12. You do not receive it every month. You get gratuity only if you complete the required service.",
        },
        {
          q: "Can an employer pay more than ₹20 lakh?",
          a: "Yes. The law only requires payment up to ₹20 lakh. An employer can pay the full formula amount or more, but the part above the tax-free limit is taxable.",
        },
        {
          q: "Do contract workers get gratuity?",
          a: "A worker hired through a contractor claims gratuity from the contractor, not from the company where they work. An employee hired directly on a fixed-term contract claims it from the employer after one year.",
        },
        {
          q: "Can an employer refuse gratuity?",
          a: "Only in narrow cases, such as dismissal for wilful damage or violent conduct, and usually only up to the loss caused. A delay in applying is not a reason to refuse. You can complain to the controlling authority of the labour department.",
        },
      ]}
      sources={[
        { label: "Ministry of Labour and Employment", href: "https://labour.gov.in" },
        { label: "Labour Ministry: FAQs on the labour codes", href: "https://labour.gov.in/en/faqs-labour-codes" },
      ]}
    />
  );
}
