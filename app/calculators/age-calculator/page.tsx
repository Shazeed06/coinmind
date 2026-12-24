import { calcMeta } from "@/lib/seo";
import AgeCalculator from "@/components/calc/AgeCalculator";
import CalcPage from "@/components/calc/CalcPage";
import Link from "next/link";
import { Formula, Eq } from "@/components/calc/Formula";

export const metadata = calcMeta(
  "age-calculator",
  "Age Calculator: Exact Age in Years, Months and Days",
  "Enter a date of birth to get exact age in years, months and days, on today or any other date. Also shows total days and the next birthday countdown."
);

export default function Page() {
  return (
    <CalcPage
      slug="age-calculator"
      title="Age Calculator"
      subtitle="Find your exact age in years, months and days, and count down to your next birthday."
      calculator={<AgeCalculator />}
      quickAnswer={{
        title: "How do you calculate age from date of birth?",
        text: "Count the full years since the date of birth, then the full months since the last birthday, then the days left over. Someone born on 15 June 1995 is 31 years, 6 months and 9 days old on 24 December 2026, or 11,515 days.",
      }}
      intro="Enter a date of birth above. The second date is today unless you change it, so you can also check age on an exam cut-off date, a joining date or a future birthday. The result shows total months, weeks, days, hours and minutes as well."
      how={{
        heading: "How age is calculated",
        body: (
          <>
            <p>
              Age is counted the way a form asks for it: completed years, then completed months, then the days left over. A year is complete only on the birthday, so a person turns 18 on their 18th birthday and not a day earlier.
            </p>
            <p>
              If the birth day does not exist in a month, the count runs from the last day of that month. Someone born on 31 January 2027 is 28 days old on 28 February and 1 month and 1 day old on 1 March.
            </p>
            <Formula>
              <Eq name="age">completed years, then completed months, then days left</Eq>
            </Formula>
            <p>
              Total days, weeks, hours and minutes come from the actual dates, so leap days are included. They will not match months × 30, because a month has 28 to 31 days.
            </p>
            <p>
              To count the days between any two dates that are not birthdays, use the <Link href="/calculators/date-difference-calculator" className="font-semibold text-forest hover:underline">date difference calculator</Link>. If you are checking how many years you have until you stop work, try the <Link href="/calculators/retirement" className="font-semibold text-forest hover:underline">retirement calculator</Link>.
            </p>
          </>
        ),
      }}
      faqs={[
        {
          q: "Why isn't my age in months just my years multiplied by 12?",
          a: "It is, plus the leftover months. Total months = (years × 12) + months. What doesn't line up neatly is converting months into days, because calendar months range from 28 to 31 days. That's why total days is counted from the actual dates, not by multiplying months by 30.",
        },
        {
          q: "Does the calculator account for leap years?",
          a: "Yes. Every 29 February you have lived through is in the total days. If you were born on 29 February, the calculator shows your next birthday on 1 March in years that are not leap years.",
        },
        {
          q: "Can I find my age on a past or future date?",
          a: "Yes. Change the 'Age at the date of' field to any date. It's useful for checking how old you were at a past event, or how old you'll be on a future one, for eligibility ages, retirement dates or milestone birthdays.",
        },
        {
          q: "What are the common minimum ages in India?",
          a: "You can vote from 18. A learner's licence for a car or a geared motorcycle also needs 18, and 16 is allowed for a gearless two-wheeler up to 50cc with a guardian's consent. The legal marriage age is 21 for men and 18 for women. Most central government employees retire at 60.",
        },
        {
          q: "How is age calculated for government job eligibility in India?",
          a: "The recruitment notice gives a cut-off date, and your age is counted on that date, not on the exam day. Central government notices commonly allow 3 extra years for OBC and 5 for SC and ST candidates. Enter the cut-off date as the second date above and check the limits in the official notice.",
        },
        {
          q: "What is the difference between completed age and running age?",
          a: "Completed age is the number of full years finished, which this calculator shows and most forms ask for. Running age is the year you are living in now, so someone aged 34 years and 5 months has a completed age of 34 and a running age of 35. Some insurers use age at the nearest birthday, so check the form.",
        },
      ]}
    />
  );
}
