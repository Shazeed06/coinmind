import Link from "next/link";
import { calcMeta } from "@/lib/seo";
import HourlyToSalaryCalculator from "@/components/calc/HourlyToSalaryCalculator";
import CalcPage from "@/components/calc/CalcPage";
import { Formula, Eq } from "@/components/calc/Formula";
import { DataTable } from "@/components/ui/DataTable";

export const metadata = calcMeta(
  "hourly-to-salary",
  "Hourly to Salary Calculator: Monthly and Yearly Pay",
  "Turn an hourly rate into daily, weekly, monthly and yearly pay in ₹, $ or £. ₹500 an hour is ₹86,667 a month at 40 hours a week."
);

export default function Page() {
  return (
    <CalcPage
      slug="hourly-to-salary"
      title="Hourly to salary calculator"
      subtitle="Turn an hourly rate into monthly and yearly pay."
      quickAnswer={{
        title: "Quick answer",
        text: "To turn an hourly rate into a yearly salary, multiply it by the hours you work a week and by 52 weeks. ₹500 an hour for 40 hours a week is ₹10,40,000 a year, or ₹86,667 a month. $25 an hour is $52,000 a year. These amounts are before tax.",
      }}
      calculator={<HourlyToSalaryCalculator />}
      intro="The hourly to salary calculator lets you change the hours in a week and the weeks you are paid for in a year. Use 52 weeks if your leave is paid. If you are a freelancer or on a contract without paid leave, use 46 to 48 weeks for a more honest figure."
      how={{
        heading: "Hourly rate to monthly and yearly pay",
        body: (
          <>
            <p>
              This table assumes 40 hours a week for 52 weeks, which is 2,080 hours a year.
            </p>
            <DataTable>
              <table>
                <thead>
                  <tr>
                    <th>Hourly rate</th>
                    <th>Weekly</th>
                    <th>Monthly</th>
                    <th>Yearly</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>₹100</td>
                    <td>₹4,000</td>
                    <td>₹17,333</td>
                    <td>₹2,08,000</td>
                  </tr>
                  <tr>
                    <td>₹200</td>
                    <td>₹8,000</td>
                    <td>₹34,667</td>
                    <td>₹4,16,000</td>
                  </tr>
                  <tr>
                    <td>₹300</td>
                    <td>₹12,000</td>
                    <td>₹52,000</td>
                    <td>₹6,24,000</td>
                  </tr>
                  <tr>
                    <td>₹500</td>
                    <td>₹20,000</td>
                    <td>₹86,667</td>
                    <td>₹10,40,000</td>
                  </tr>
                  <tr>
                    <td>₹1,000</td>
                    <td>₹40,000</td>
                    <td>₹1,73,333</td>
                    <td>₹20,80,000</td>
                  </tr>
                </tbody>
              </table>
            </DataTable>
            <Formula>
              <Eq name="Yearly pay">Hourly rate × hours a week × weeks a year</Eq>
              <Eq name="Monthly pay">Yearly pay ÷ 12</Eq>
            </Formula>
            <p>
              Monthly pay is not weekly pay times four. A year has 52 weeks, so an average month has 4.33 weeks.
            </p>
            <h3 className="pt-3 font-display text-xl text-ink">Turn a monthly salary into an hourly rate</h3>
            <p>
              Multiply the monthly salary by 12 and divide by the hours you work in a year. A salary of ₹50,000 a month is ₹6,00,000 a year. Divided by 2,080 hours, that is about ₹288 an hour.
            </p>
            <h3 className="pt-3 font-display text-xl text-ink">Freelance rate and salary are not equal</h3>
            <p>
              An employee also gets paid leave, the employer&apos;s PF share, gratuity and often health insurance. A freelancer pays for these. A freelancer who wants to match a ₹10 lakh salary therefore needs a higher hourly rate than ₹10,00,000 ÷ 2,080 = ₹481.
            </p>
            <h3 className="pt-3 font-display text-xl text-ink">Working hours and overtime in India</h3>
            <p>
              India&apos;s labour codes, in force since 21 November 2025, set normal work at 8 hours a day and 48 hours a week. Overtime has to be paid at not less than twice the normal rate. States can set some of the details.
            </p>
            <p>
              Related pages: <Link href="/calculators/take-home-salary" className="text-forest font-medium hover:underline">take-home salary calculator</Link>, <Link href="/calculators/income-tax" className="text-forest font-medium hover:underline">income tax calculator</Link>, <Link href="/calculators/gratuity" className="text-forest font-medium hover:underline">gratuity calculator</Link> and <Link href="/calculators/epf" className="text-forest font-medium hover:underline">EPF calculator</Link>.
            </p>
          </>
        ),
      }}
      faqs={[
        {
          q: "How many working hours are there in a year?",
          a: "At 40 hours a week there are 2,080 hours in 52 weeks. At 48 hours a week, which is common in India, there are 2,496 hours.",
        },
        {
          q: "How much is $20 an hour a year?",
          a: "At 40 hours a week for 52 weeks, $20 an hour is $41,600 a year, or about $3,467 a month before tax.",
        },
        {
          q: "Is the result my take-home pay?",
          a: "No. It is pay before income tax, PF and other deductions. For an Indian salary, enter the yearly figure in the take-home salary calculator to see what reaches your bank account.",
        },
        {
          q: "How do I count part-time hours?",
          a: "Enter the actual hours you work in a week. For 20 hours a week at ₹300 an hour, the pay is ₹6,000 a week and ₹26,000 a month.",
        },
      ]}
      sources={[
        { label: "Labour Ministry: working hours and overtime FAQs", href: "https://labour.gov.in/en/faqs-occupational-safety-health-and-working-conditions-osh-code-2020" },
      ]}
    />
  );
}
