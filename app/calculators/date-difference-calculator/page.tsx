import { calcMeta } from "@/lib/seo";
import DateDifferenceCalculator from "@/components/calc/DateDifferenceCalculator";
import CalcPage from "@/components/calc/CalcPage";
import Link from "next/link";
import { Formula, Eq } from "@/components/calc/Formula";

export const metadata = calcMeta(
  "date-difference-calculator",
  "Date Difference Calculator: Days Between Two Dates",
  "Free day difference calculator. Count the exact days, weeks, months and weekdays between two dates, or add and subtract days from any date."
);

export default function Page() {
  return (
    <CalcPage
      slug="date-difference-calculator"
      title="Date Difference Calculator"
      subtitle="Count the days, weeks, months and years between any two dates, or add and subtract days from a date."
      calculator={<DateDifferenceCalculator />}
      quickAnswer={{
        title: "How many days are there between two dates?",
        text: "Pick a start date and an end date to see the number of days between them. From 1 January 2026 to 24 December 2026 is 357 days, or 11 months and 23 days. The start date is counted and the end date is not. Tick the include option to count both days, which gives 358.",
        formula: "Days between = end date − start date (add 1 to count both dates)",
      }}
      intro="The day difference calculator above also shows full weeks, total months, hours, weekdays and weekend days for the same period. Leap years and month lengths are handled for you. To find a future or past date instead, switch to the add or subtract mode and enter days, weeks, months or years."
      how={{
        heading: "How the days between two dates are counted",
        body: (
          <>
            <p>
              The calculator turns each date into a day number and subtracts one from the other. That gives the days that have passed. The start date is counted and the end date is not, so 1 March to 2 March is 1 day.
            </p>
            <Formula>
              <Eq name="days between">end date − start date</Eq>
              <Eq name="days including both dates">end date − start date + 1</Eq>
            </Formula>
            <p>
              For years, months and days, it counts whole calendar months first and then the days left over. Months have different lengths, so the same number of days can give a different answer. For example, 32 days from 1 January is 1 month and 1 day, but 32 days from 1 February 2027 is 1 month and 4 days.
            </p>
            <p>
              If the start date is the 29th, 30th or 31st and a month is too short, the last day of that month is used. So 31 January to 28 February is 28 days, and 31 January to 1 March 2027 is 1 month and 1 day.
            </p>
            <h3 className="text-lg font-bold text-ink mt-6 mb-2">Worked examples</h3>
            <div className="overflow-x-auto my-4">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="border-y border-line bg-paper-2 text-left text-ink">
                    <th className="px-3 py-2.5 font-semibold">From</th>
                    <th className="px-3 py-2.5 font-semibold">To</th>
                    <th className="px-3 py-2.5 font-semibold">Days between</th>
                    <th className="px-3 py-2.5 font-semibold">Counting both dates</th>
                  </tr>
                </thead>
                <tbody className="text-ink-soft">
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">1 January 2026</td><td className="px-3 py-2.5">31 December 2026</td><td className="px-3 py-2.5">364</td><td className="px-3 py-2.5">365</td></tr>
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">24 December 2026</td><td className="px-3 py-2.5">31 March 2027</td><td className="px-3 py-2.5">97</td><td className="px-3 py-2.5">98</td></tr>
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">1 February 2027</td><td className="px-3 py-2.5">1 March 2027</td><td className="px-3 py-2.5">28</td><td className="px-3 py-2.5">29</td></tr>
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">1 February 2028 (leap year)</td><td className="px-3 py-2.5">1 March 2028</td><td className="px-3 py-2.5">29</td><td className="px-3 py-2.5">30</td></tr>
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">15 August 1947</td><td className="px-3 py-2.5">15 August 2026</td><td className="px-3 py-2.5">28,855</td><td className="px-3 py-2.5">28,856</td></tr>
                </tbody>
              </table>
            </div>
            <h3 className="text-lg font-bold text-ink mt-6 mb-2">Three everyday examples</h3>
            <div className="overflow-x-auto my-4">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="border-y border-line bg-paper-2 text-left text-ink">
                    <th className="px-3 py-2.5 font-semibold">Situation</th>
                    <th className="px-3 py-2.5 font-semibold">What to enter</th>
                    <th className="px-3 py-2.5 font-semibold">Answer</th>
                  </tr>
                </thead>
                <tbody className="text-ink-soft">
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">60-day notice period starting 15 January 2027</td><td className="px-3 py-2.5">Add 59 days, as the first day counts</td><td className="px-3 py-2.5">Last day is 15 March 2027</td></tr>
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">1-year warranty from 24 December 2026</td><td className="px-3 py-2.5">Add 1 year to the bill date</td><td className="px-3 py-2.5">24 December 2027</td></tr>
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">30-day visa stay from arrival on 10 February 2027</td><td className="px-3 py-2.5">Add 29 days, as the arrival day counts</td><td className="px-3 py-2.5">Last day is 11 March 2027</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              Rules on the first and last day differ. Follow your appointment letter, warranty card or visa when it says something else.
            </p>
            <h3 className="text-lg font-bold text-ink mt-6 mb-2">Counting weekdays only</h3>
            <p>
              The result also shows Monday to Friday days on their own. From 24 December 2026 to 31 March 2027 there are 97 days, of which 69 are weekdays. Public holidays are not taken out.
            </p>
            <h3 className="text-lg font-bold text-ink mt-6 mb-2">Should you count the end date?</h3>
            <p>
              Count both dates when each day is used in full, such as days of leave, days of a hotel booking by date, or the length of an event. Do not count the end date when you want time passed, such as nights stayed, age, or days until a deadline. For a legal or bank deadline, follow the wording in the document.
            </p>
            <p>
              Working out someone&apos;s age? The <Link href="/calculators/age-calculator" className="font-semibold text-forest hover:underline">age calculator</Link> gives years, months and days from a date of birth. To see what a deposit earns between two dates, use the <Link href="/calculators/fd" className="font-semibold text-forest hover:underline">FD calculator</Link> or the <Link href="/calculators/simple-interest" className="font-semibold text-forest hover:underline">simple interest calculator</Link>.
            </p>
          </>
        ),
      }}
      faqs={[
        {
          q: "How do I count business days (weekdays) between dates?",
          a: "The results split the period into weekdays (Monday to Friday) and weekend days. Public holidays are not removed, because they differ by state and employer, so subtract any that fall in your dates. If you work Saturdays, add those back.",
        },
        {
          q: "Does the calculator handle leap years correctly?",
          a: "Yes. It uses real calendar dates, so 29 February is counted whenever it falls inside the period. For example, 1 January 2028 to 1 January 2029 is 366 days because 2028 is a leap year.",
        },
        {
          q: "How do I add or subtract days from a date?",
          a: "Choose 'Add / subtract from a date', pick a date and enter a number of days, weeks, months or years. Use a minus sign to go back. You get the full date and the day of the week. Adding a month to 31 January gives the last day of February.",
        },
        {
          q: "What happens if my end date is before my start date?",
          a: "The two dates are swapped so the answer stays positive, and a note tells you it happened.",
        },
        {
          q: "How do I count down the days until a deadline?",
          a: "Set the start date to today and the end date to the deadline. The total is the number of days left, not counting the deadline day itself. The weekday figure shows how many Monday to Friday days you have.",
        },
        {
          q: "How do I work out my last working day after serving notice?",
          a: "Choose 'Add / subtract from a date' and enter the day your notice starts. If that day counts, add one day less than the notice period: 59 days for a 60-day notice. If it does not count, add the full 60. Your appointment letter decides this, so confirm the date with HR.",
        },
        {
          q: "How many working days are there in a year in India?",
          a: "2026 and 2027 each have 261 weekdays from Monday to Friday, and 2028 has 260. Your own working days are lower after public holidays and leave, or higher if you work Saturdays. Enter 1 January and 31 December here and include the end date to check any year.",
        },
        {
          q: "How do I find the days between two dates in Excel or Google Sheets?",
          a: "Put the dates in A1 and B1 and use =B1-A1 for the days between them. Use =DATEDIF(A1,B1,\"m\") for complete months. =NETWORKDAYS(A1,B1) counts Monday to Friday and includes both dates, so it can be one more than a count that leaves out the end date.",
        },
      ]}
    />
  );
}
