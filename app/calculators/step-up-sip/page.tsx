import { calcMeta } from "@/lib/seo";
import Link from "next/link";
import StepUpSipCalculator from "@/components/calc/StepUpSipCalculator";
import CalcPage from "@/components/calc/CalcPage";
import { Formula, Eq } from "@/components/calc/Formula";

export const metadata = calcMeta(
  "step-up-sip",
  "Step-Up SIP Calculator: Yearly Top-Up SIP Returns",
  "See how raising your SIP every year changes the result. ₹10,000 a month with a 10% yearly step-up becomes about ₹1.99 crore in 20 years at 12%."
);

export default function Page() {
  return (
    <CalcPage
      slug="step-up-sip"
      title="Step-up SIP Calculator"
      subtitle="See what your SIP grows to when you raise it by a fixed percentage every year."
      calculator={<StepUpSipCalculator />}
      quickAnswer={{
        title: "How much does a 10% step-up SIP add?",
        text: "₹10,000 a month at 12% a year becomes about ₹99.9 lakh in 20 years. Raise it by 10% every year and it becomes about ₹1.99 crore. You also pay in more: ₹68.7 lakh instead of ₹24 lakh, so part of the extra is your own money.",
      }}
      intro="A step-up SIP, also called a top-up SIP, raises your monthly amount once a year. Enter your first-year SIP, the yearly increase, the return and the years. The result also shows what a flat SIP of the same starting amount would reach."
      how={{
        heading: "How the step-up SIP calculator works",
        body: (
          <>
            <p>
              The calculator works month by month. Your SIP is added at the
              start of the month and the whole balance then earns one month of
              return:
            </p>
            <Formula>
              <Eq name="new balance">(old balance + monthly SIP) × (1 + i)</Eq>
            </Formula>
            <p>
              Here <strong>i</strong> is the monthly rate of return (annual rate
              &divide; 12). After every 12 months, the monthly SIP goes up by the
              percentage you chose.
            </p>
            <h3 className="text-lg font-bold text-ink mt-6 mb-2">10% step-up against a flat SIP</h3>
            <div className="overflow-x-auto my-4">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="border-y border-line bg-paper-2 text-left text-ink">
                    <th className="px-3 py-2.5 font-semibold">Years</th>
                    <th className="px-3 py-2.5 font-semibold">Flat ₹10,000: invested</th>
                    <th className="px-3 py-2.5 font-semibold">Flat: value</th>
                    <th className="px-3 py-2.5 font-semibold">10% step-up: invested</th>
                    <th className="px-3 py-2.5 font-semibold">10% step-up: value</th>
                  </tr>
                </thead>
                <tbody className="text-ink-soft">
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">5 years</td><td className="px-3 py-2.5">₹6,00,000</td><td className="px-3 py-2.5">₹8,25,000</td><td className="px-3 py-2.5">₹7,33,000</td><td className="px-3 py-2.5">₹9,85,000</td></tr>
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">10 years</td><td className="px-3 py-2.5">₹12,00,000</td><td className="px-3 py-2.5">₹23,23,000</td><td className="px-3 py-2.5">₹19,12,000</td><td className="px-3 py-2.5">₹33,74,000</td></tr>
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">15 years</td><td className="px-3 py-2.5">₹18,00,000</td><td className="px-3 py-2.5">₹50,46,000</td><td className="px-3 py-2.5">₹38,13,000</td><td className="px-3 py-2.5">₹86,84,000</td></tr>
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">20 years</td><td className="px-3 py-2.5">₹24,00,000</td><td className="px-3 py-2.5">₹99,91,000</td><td className="px-3 py-2.5">₹68,73,000</td><td className="px-3 py-2.5">₹1,98,89,000</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              At an assumed 12% a year, rounded to the nearest ₹1,000. Compare the invested columns as well as the values.
            </p>
            <p>
              Prefer a fixed monthly amount? Try the{" "}
              <Link href="/calculators/sip" className="font-semibold text-forest hover:underline">
                SIP calculator
              </Link>
              . Investing toward a specific target instead? The{" "}
              <Link href="/calculators/goal-sip" className="font-semibold text-forest hover:underline">
                goal SIP calculator
              </Link>{" "}
              works out the monthly amount you need.
            </p>
          </>
        ),
      }}
      faqs={[
        {
          q: "Why should I increase my SIP every year?",
          a: "A fixed SIP takes up a smaller share of your pay as your income grows, and inflation reduces what it buys. Raising it once a year keeps your saving in step with your income without a large jump at the start.",
        },
        {
          q: "What is an ideal step-up percentage?",
          a: "Pick a rate at or below the pay rise you expect. If your pay grows 8% a year, a 5% to 8% step-up leaves room for higher bills. At 10% a year the SIP doubles in a little over 7 years, so check that you can still pay the later amounts.",
        },
        {
          q: "How high does the monthly amount go with a 10% step-up?",
          a: "Starting at ₹10,000 and rising 10% a year, the SIP is about ₹23,579 a month in year 10 and ₹61,159 a month in year 20. The jump in the final value comes from paying in more as well as from growth.",
        },
        {
          q: "How do I set up a step-up SIP with my fund house?",
          a: "Choose the top-up option when you register the SIP, and pick a fixed rupee or percentage increase. Your bank mandate must allow the highest instalment you will reach, or later debits can fail. Some platforms cannot add a top-up to a running SIP, in which case you start a new one.",
        },
        {
          q: "Can I pause, reduce or stop a step-up SIP?",
          a: "Yes. You can pause it, cancel it or start a new SIP at a lower amount. Units you already hold stay invested, apart from any ELSS units, which are locked for 3 years.",
        },
        {
          q: "How are step-up SIP returns taxed in India?",
          a: "Each instalment is a separate purchase with its own holding period, and the oldest units are sold first. For equity funds, gains on units held over 12 months are taxed at 12.5% above ₹1.25 lakh a year, and at 20% within 12 months, plus 4% cess.",
        },
      ]}
    />
  );
}
