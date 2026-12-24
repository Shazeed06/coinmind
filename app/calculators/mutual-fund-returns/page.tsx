import { calcMeta } from "@/lib/seo";
import MutualFundReturnsCalculator from "@/components/calc/MutualFundReturnsCalculator";
import CalcPage from "@/components/calc/CalcPage";
import Link from "next/link";
import { Formula, Eq, Pow } from "@/components/calc/Formula";

export const metadata = calcMeta(
  "mutual-fund-returns",
  "Mutual Fund Return Calculator: Value, Gain and CAGR",
  "See the value, total gain and absolute return on a one-time mutual fund investment, how it is taxed, and why your statement shows XIRR instead."
);

export default function Page() {
  return (
    <CalcPage
      slug="mutual-fund-returns"
      title="Mutual Fund Returns Calculator"
      subtitle="See the value, total gain and yearly return on a one-time mutual fund investment."
      calculator={<MutualFundReturnsCalculator />}
      quickAnswer={{
        title: "How do you calculate mutual fund returns?",
        text: "For money invested once, total return is the current value minus the amount invested. Divide that by the amount invested for absolute return. For a yearly rate, use CAGR. ₹1,00,000 that grows at 12% a year for 10 years becomes ₹3,10,585, an absolute return of 210.6%.",
        formula: "Absolute return = (Current value − Invested) ÷ Invested × 100",
      }}
      intro="Enter the amount, a yearly return and the years you plan to stay invested. The result is before tax and exit load. For a SIP, each instalment is invested for a different time, so use the SIP calculator instead."
      how={{
        heading: "How mutual fund returns are calculated",
        body: (
          <>
            <p>
              For a lumpsum investment, the calculator compounds your money once
              a year using the standard future-value formula:
            </p>
            <Formula>
              <Eq name="Future value">P × (1 + r)<Pow>t</Pow></Eq>
            </Formula>
            <p>
              Here <strong>P</strong> is the amount you invested,{" "}
              <strong>r</strong> is the expected annual return (as a decimal) and{" "}
              <strong>t</strong> is the number of years. The{" "}
              <strong>total return</strong> is simply the future value minus what
              you put in, the <strong>absolute return</strong> expresses that gain
              as a percentage of the amount invested, and the{" "}
              <strong>CAGR</strong> is the smoothed annual growth rate,
              (Future value / P)^(1 / t) &minus; 1.
            </p>
            <h3 className="text-lg font-bold text-ink mt-6 mb-2">Which return figure should you look at?</h3>
            <div className="overflow-x-auto my-4">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="border-y border-line bg-paper-2 text-left text-ink">
                    <th className="px-3 py-2.5 font-semibold">Measure</th>
                    <th className="px-3 py-2.5 font-semibold">What it tells you</th>
                    <th className="px-3 py-2.5 font-semibold">Use it for</th>
                  </tr>
                </thead>
                <tbody className="text-ink-soft">
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">Absolute return</td><td className="px-3 py-2.5">Total gain as a percentage, ignoring time</td><td className="px-3 py-2.5">Periods under 1 year</td></tr>
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">CAGR</td><td className="px-3 py-2.5">Steady yearly rate from start to end</td><td className="px-3 py-2.5">One-time investments over 1 year</td></tr>
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">XIRR</td><td className="px-3 py-2.5">Yearly rate when money goes in or out on different dates</td><td className="px-3 py-2.5">SIPs, top-ups and part withdrawals</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              For monthly investing, use the <Link href="/calculators/sip" className="font-semibold text-forest hover:underline">SIP calculator</Link>. If you know what you paid and what it is worth now, the <Link href="/calculators/cagr" className="font-semibold text-forest hover:underline">CAGR calculator</Link> gives the yearly rate. For any other one-time investment, use the <Link href="/calculators/lumpsum" className="font-semibold text-forest hover:underline">lumpsum calculator</Link>. To estimate tax on a sale, use the <Link href="/calculators/capital-gains" className="font-semibold text-forest hover:underline">capital gains calculator</Link>.
            </p>
          </>
        ),
      }}
      faqs={[
        {
          q: "What return should I expect from mutual funds in India?",
          a: "No return is promised, and it depends on the type of fund. Equity funds can grow more over long periods but can fall sharply in a single year. Debt funds move less. Look at a fund's rolling returns over 5 or 10 years next to its benchmark index, then test a lower figure here as well.",
        },
        {
          q: "How are mutual fund returns taxed in India?",
          a: "Equity funds: 20% if sold within 12 months, and 12.5% on gains above ₹1.25 lakh a year after that. Debt funds bought on or after 1 April 2023: your slab rate, however long you hold them. A 4% cess is added. Tax applies only when you sell.",
        },
        {
          q: "Why does my mutual fund statement show XIRR?",
          a: "XIRR is the yearly return when money goes in or out on different dates. A SIP has a new date every month, so its statement shows XIRR. For a single one-time investment, XIRR and CAGR are almost the same.",
        },
        {
          q: "Does this calculator account for expense ratio and exit load?",
          a: "The expense ratio is already taken out of a fund's NAV, so a return based on NAV is after costs. Exit load, stamp duty and tax are not included. Many equity funds charge an exit load of up to 1% if you sell within a year, so check the scheme document.",
        },
      ]}
      sources={[
        { label: "AMFI", href: "https://www.amfiindia.com" },
        { label: "SEBI", href: "https://www.sebi.gov.in" },
      ]}
    />
  );
}
