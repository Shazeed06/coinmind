import { calcMeta } from "@/lib/seo";
import CagrCalculator from "@/components/calc/CagrCalculator";
import CalcPage from "@/components/calc/CalcPage";
import Link from "next/link";
import { Formula, Eq, Frac, Pow } from "@/components/calc/Formula";

export const metadata = calcMeta(
  "cagr",
  "CAGR Calculator: Yearly Return From Start to End Value",
  "Find the compound annual growth rate from a start value, end value and years. ₹1 lakh growing to ₹2 lakh in 5 years is a CAGR of 14.87%."
);

export default function Page() {
  return (
    <CalcPage
      slug="cagr"
      title="CAGR Calculator"
      subtitle="Turn a start value, an end value and a number of years into one yearly growth rate."
      calculator={<CagrCalculator />}
      quickAnswer={{
        title: "How do you calculate CAGR?",
        text: "Divide the end value by the start value, raise the result to the power of 1 ÷ years, then subtract 1. ₹1,00,000 growing to ₹2,00,000 in 5 years is a CAGR of 14.87% a year. The total return over the same time is 100%.",
        formula: "CAGR = (End value ÷ Start value)^(1 ÷ years) − 1",
      }}
      intro="CAGR lets you compare investments held for different lengths of time. It works for one amount invested once, with nothing added or taken out. It does not show how rough the ride was, because it assumes the same growth every year."
      how={{
        heading: "How CAGR is calculated",
        body: (
          <>
            <p>The calculator uses the standard CAGR formula:</p>
            <Formula>
              <Eq name="CAGR">(<Frac top="Final value" bottom="Initial value" />)<Pow>1 / years</Pow> − 1</Eq>
            </Formula>
            <p>
              For ₹1,00,000 growing to ₹2,00,000 over 5 years, that is 2 raised to
              the power of 0.2, minus 1, or 14.87%. The calculator also shows the{" "}
              <strong>absolute return</strong> (total gain as a percentage) and the{" "}
              <strong>total gain</strong> in rupees.
            </p>
            <h3 className="text-lg font-bold text-ink mt-6 mb-2">How time changes CAGR</h3>
            <p>
              The same doubling of money gives a very different yearly rate:
            </p>
            <div className="overflow-x-auto my-4">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="border-y border-line bg-paper-2 text-left text-ink">
                    <th className="px-3 py-2.5 font-semibold">Money doubles in</th>
                    <th className="px-3 py-2.5 font-semibold">Absolute return</th>
                    <th className="px-3 py-2.5 font-semibold">CAGR</th>
                  </tr>
                </thead>
                <tbody className="text-ink-soft">
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">3 years</td><td className="px-3 py-2.5">100%</td><td className="px-3 py-2.5">25.99%</td></tr>
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">5 years</td><td className="px-3 py-2.5">100%</td><td className="px-3 py-2.5">14.87%</td></tr>
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">7 years</td><td className="px-3 py-2.5">100%</td><td className="px-3 py-2.5">10.41%</td></tr>
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">10 years</td><td className="px-3 py-2.5">100%</td><td className="px-3 py-2.5">7.18%</td></tr>
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">15 years</td><td className="px-3 py-2.5">100%</td><td className="px-3 py-2.5">4.73%</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              To go the other way and find what an amount will become at a given rate, use the <Link href="/calculators/lumpsum" className="font-semibold text-forest hover:underline">lumpsum calculator</Link>. For a fund you have held for a few years, the <Link href="/calculators/mutual-fund-returns" className="font-semibold text-forest hover:underline">mutual fund returns calculator</Link> shows the value and the total gain. For monthly investing, start with the <Link href="/calculators/sip" className="font-semibold text-forest hover:underline">SIP calculator</Link>.
            </p>
          </>
        ),
      }}
      faqs={[
        {
          q: "What is the difference between CAGR and absolute return?",
          a: "Absolute return is the total gain and ignores time. CAGR turns it into a yearly rate. A 100% gain over 5 years is 14.87% a year, but over 10 years it is only 7.18% a year.",
        },
        {
          q: "Is CAGR the same as actual returns?",
          a: "No. It is one steady rate that gives the same end value. A fund with a 12% CAGR may have had years with losses. Use CAGR to compare past results over the same period, not to predict next year.",
        },
        {
          q: "What counts as a good CAGR?",
          a: "Compare it with what you could have earned at lower risk over the same years, such as a fixed deposit, and with a market index for equity. A CAGR below inflation means your money lost buying power. Past growth does not promise future growth.",
        },
        {
          q: "What is the difference between CAGR and XIRR?",
          a: "CAGR needs one start amount and one end amount. XIRR handles many payments on different dates, which is why SIP statements show XIRR. For a one-time investment the two are almost the same. For a SIP, use XIRR.",
        },
        {
          q: "Can CAGR be negative?",
          a: "Yes, when the end value is lower than the start value. ₹1,00,000 falling to ₹80,000 over 3 years is a CAGR of about −7.2% a year.",
        },
        {
          q: "How do I calculate CAGR in Excel or Google Sheets?",
          a: "Use =(end/start)^(1/years)-1 and format the cell as a percentage. =RRI(years, start, end) gives the same answer. For 30 months, enter 2.5 years.",
        },
      ]}
    />
  );
}
