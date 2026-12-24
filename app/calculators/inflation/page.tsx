import { calcMeta } from "@/lib/seo";
import Link from "next/link";
import InflationCalculator from "@/components/calc/InflationCalculator";
import CalcPage from "@/components/calc/CalcPage";
import { Formula, Eq, Pow } from "@/components/calc/Formula";

export const metadata = calcMeta(
  "inflation",
  "Inflation Calculator India: Future Cost and Real Value",
  "See what today's money will be worth later. At 6% inflation, ₹1 lakh of costs becomes ₹1.79 lakh in 10 years. Work out future cost and real value."
);

export default function Page() {
  return (
    <CalcPage
      slug="inflation"
      title="Inflation Calculator"
      subtitle="See what something will cost later, and what your money will buy."
      calculator={<InflationCalculator />}
      quickAnswer={{
        title: "How does inflation change the value of money?",
        text: "At 6% inflation, something that costs ₹1,00,000 today will cost about ₹1,79,085 in 10 years. Seen the other way, ₹1,00,000 kept as cash will buy what about ₹55,839 buys today. India's consumer price inflation was 6.17% in November 2026.",
        formula: "Future cost = today's cost × (1 + inflation)^years",
      }}
      sources={[
        { label: "MoSPI - Consumer Price Index", href: "https://www.mospi.gov.in" },
        { label: "RBI - Monetary policy", href: "https://www.rbi.org.in" },
        { label: "World Bank - Inflation, consumer prices, India", href: "https://data.worldbank.org/indicator/FP.CPI.TOTL.ZG?locations=IN" },
      ]}
      intro="Enter an amount, a yearly inflation rate and the years. The calculator shows the future cost of the same goods and the buying power of the same cash. Nobody knows future inflation, so try 4%, 6% and 8%."
      how={{
        heading: "How inflation is calculated",
        body: (
          <>
            <p>The calculator uses the compound-growth formula:</p>
            <Formula>
              <Eq name="Future cost">P × (1 + i)<Pow>t</Pow></Eq>
            </Formula>
            <p>
              Where <strong>P</strong> is today&rsquo;s amount, <strong>i</strong>{" "}
              is the annual inflation rate, and <strong>t</strong> is the number of
              years. The same formula run in reverse, dividing instead of
              multiplying, gives the future purchasing power of today&rsquo;s
              money, i.e. what your cash will actually be worth once prices have risen.
            </p>
            <h3 className="text-lg font-bold text-ink mt-6 mb-2">What ₹1 lakh of costs becomes</h3>
            <div className="overflow-x-auto my-4">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="border-y border-line bg-paper-2 text-left text-ink">
                    <th className="px-3 py-2.5 font-semibold">Years</th>
                    <th className="px-3 py-2.5 font-semibold">At 4%</th>
                    <th className="px-3 py-2.5 font-semibold">At 6%</th>
                    <th className="px-3 py-2.5 font-semibold">At 8%</th>
                  </tr>
                </thead>
                <tbody className="text-ink-soft">
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">5 years</td><td className="px-3 py-2.5">₹1,21,665</td><td className="px-3 py-2.5">₹1,33,823</td><td className="px-3 py-2.5">₹1,46,933</td></tr>
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">10 years</td><td className="px-3 py-2.5">₹1,48,024</td><td className="px-3 py-2.5">₹1,79,085</td><td className="px-3 py-2.5">₹2,15,892</td></tr>
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">15 years</td><td className="px-3 py-2.5">₹1,80,094</td><td className="px-3 py-2.5">₹2,39,656</td><td className="px-3 py-2.5">₹3,17,217</td></tr>
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">20 years</td><td className="px-3 py-2.5">₹2,19,112</td><td className="px-3 py-2.5">₹3,20,714</td><td className="px-3 py-2.5">₹4,66,096</td></tr>
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">30 years</td><td className="px-3 py-2.5">₹3,24,340</td><td className="px-3 py-2.5">₹5,74,349</td><td className="px-3 py-2.5">₹10,06,266</td></tr>
                </tbody>
              </table>
            </div>
            <h3 className="text-lg font-bold text-ink mt-6 mb-2">Inflation in India</h3>
            <p>
              Consumer prices rose about 4.7% a year on average from 2016 to 2025, and about 6.5% a year from 2006 to 2025, based on World Bank data. The latest monthly figure was 6.17% for November 2026. The government has set the RBI a target of 4%, with a range of 2% to 6%, until 31 March 2031.
            </p>
            <p>
              To plan for a future cost, use the <Link href="/calculators/goal" className="font-semibold text-forest hover:underline">financial goal calculator</Link>, which adds inflation and shows the monthly saving. To check whether a deposit keeps up, use the <Link href="/calculators/fd" className="font-semibold text-forest hover:underline">FD calculator</Link>. For a one-time investment, use the <Link href="/calculators/lumpsum" className="font-semibold text-forest hover:underline">lumpsum calculator</Link>.
            </p>
          </>
        ),
      }}
      faqs={[
        {
          q: "How does inflation erode my savings?",
          a: "If savings earn less than inflation, they buy less each year. At 6% inflation, cash loses about half its buying power in 12 years. Money that earns 7% before tax barely keeps up once tax is paid.",
        },
        {
          q: "What inflation rate should I use for India?",
          a: "India averaged about 4.7% a year from 2016 to 2025, and about 6.5% over the 20 years to 2025, on World Bank consumer price data. Using 5% to 6% for long-term plans is common. Your own rate can be higher if you spend more on school fees or medical care.",
        },
        {
          q: "What return do I need to beat inflation?",
          a: "Your return after tax has to be higher than inflation. At 6% inflation, someone in the 30% slab needs a deposit paying about 8.7% just to stay level. Equity can beat inflation over long periods but can also lose money. Shorter goals need safety first.",
        },
        {
          q: "What is the difference between CPI and WPI inflation?",
          a: "CPI measures the prices households pay, including food, rent, fuel and services. RBI targets CPI. WPI measures the prices of goods sold in bulk between businesses and leaves out services. For your own budget, CPI is the one to use.",
        },
        {
          q: "What will ₹1 crore be worth in 20 years?",
          a: "At 6% inflation, ₹1 crore received in 20 years will buy what about ₹31.2 lakh buys today. At 5%, it is about ₹37.7 lakh. At 7%, it is about ₹25.8 lakh.",
        },
      ]}
    />
  );
}
