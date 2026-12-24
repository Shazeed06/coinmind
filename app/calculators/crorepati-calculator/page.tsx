import { calcMeta } from "@/lib/seo";
import CrorepatiCalculator from "@/components/calc/CrorepatiCalculator";
import CalcPage from "@/components/calc/CalcPage";
import Link from "next/link";

export const metadata = calcMeta(
  "crorepati-calculator",
  "Crorepati Calculator: Monthly SIP for ₹1 Crore by Year",
  "See the monthly SIP for ₹1 crore in 5, 10, 15 or 20 years. At 12% a year, 10 years needs ₹43,041 a month, or ₹29,636 with a 10% yearly step-up.",
  "Investing"
);

export default function Page() {
  return (
    <CalcPage
      slug="crorepati-calculator"
      title="Crorepati Calculator"
      subtitle="See the monthly SIP you need for ₹1 crore in 5, 7, 10, 15 or 20 years, with or without a yearly step-up."
      calculator={<CrorepatiCalculator />}
      quickAnswer={{
        title: "How much SIP do I need for ₹1 crore?",
        text: "At an assumed 12% a year, you need ₹43,041 a month for 10 years, ₹19,819 for 15 years or ₹10,009 for 20 years to reach ₹1 crore. If you raise the SIP by 10% every year, the 10-year plan starts at ₹29,636 a month. Returns are not guaranteed.",
      }}
      sources={[
        { label: "Income Tax Department - Capital gains", href: "https://www.incometax.gov.in" },
        { label: "National Savings Institute - PPF", href: "https://www.nsiindia.gov.in" },
        { label: "AMFI - Investor information", href: "https://www.amfiindia.com" },
      ]}
      intro="The calculator opens with ₹1 crore, 10 years, 12% a year and a 10% yearly step-up. Set the step-up to 0 for a flat SIP. The result is before tax and inflation."
      how={{
        heading: "Monthly SIP needed for ₹1 crore",
        body: (
          <>
            <p>
              Two things decide the amount: how many years you have and the return you get. The last column raises the SIP by 10% once a year, so it shows the first-year amount.
            </p>
            <div className="overflow-x-auto my-4">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="border-y border-line bg-paper-2 text-left text-ink">
                    <th className="px-3 py-2.5 font-semibold">Years</th>
                    <th className="px-3 py-2.5 font-semibold">At 10%</th>
                    <th className="px-3 py-2.5 font-semibold">At 12%</th>
                    <th className="px-3 py-2.5 font-semibold">At 14%</th>
                    <th className="px-3 py-2.5 font-semibold">At 12% with 10% step-up</th>
                  </tr>
                </thead>
                <tbody className="text-ink-soft">
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">5 years</td><td className="px-3 py-2.5">₹1,28,070</td><td className="px-3 py-2.5">₹1,21,232</td><td className="px-3 py-2.5">₹1,14,678</td><td className="px-3 py-2.5">₹1,01,567</td></tr>
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">7 years</td><td className="px-3 py-2.5">₹81,995</td><td className="px-3 py-2.5">₹75,770</td><td className="px-3 py-2.5">₹69,918</td><td className="px-3 py-2.5">₹58,496</td></tr>
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">10 years</td><td className="px-3 py-2.5">₹48,414</td><td className="px-3 py-2.5">₹43,041</td><td className="px-3 py-2.5">₹38,155</td><td className="px-3 py-2.5">₹29,636</td></tr>
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">15 years</td><td className="px-3 py-2.5">₹23,928</td><td className="px-3 py-2.5">₹19,819</td><td className="px-3 py-2.5">₹16,317</td><td className="px-3 py-2.5">₹11,516</td></tr>
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">20 years</td><td className="px-3 py-2.5">₹13,060</td><td className="px-3 py-2.5">₹10,009</td><td className="px-3 py-2.5">₹7,597</td><td className="px-3 py-2.5">₹5,028</td></tr>
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">25 years</td><td className="px-3 py-2.5">₹7,474</td><td className="px-3 py-2.5">₹5,270</td><td className="px-3 py-2.5">₹3,667</td><td className="px-3 py-2.5">₹2,339</td></tr>
                </tbody>
              </table>
            </div>
            <h3 className="text-lg font-bold text-ink mt-6 mb-2">How a ₹43,041 SIP reaches ₹1 crore</h3>
            <p>
              Growth is slow at first and faster later, because returns are earned on a larger amount. At a steady 12% a year:
            </p>
            <div className="overflow-x-auto my-4">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="border-y border-line bg-paper-2 text-left text-ink">
                    <th className="px-3 py-2.5 font-semibold">Corpus</th>
                    <th className="px-3 py-2.5 font-semibold">Reached after</th>
                    <th className="px-3 py-2.5 font-semibold">You have paid in</th>
                  </tr>
                </thead>
                <tbody className="text-ink-soft">
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">₹25 lakh</td><td className="px-3 py-2.5">3.8 years</td><td className="px-3 py-2.5">₹19.8 lakh</td></tr>
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">₹50 lakh</td><td className="px-3 py-2.5">6.4 years</td><td className="px-3 py-2.5">₹33.1 lakh</td></tr>
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">₹75 lakh</td><td className="px-3 py-2.5">8.4 years</td><td className="px-3 py-2.5">₹43.5 lakh</td></tr>
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">₹1 crore</td><td className="px-3 py-2.5">10 years</td><td className="px-3 py-2.5">₹51.6 lakh</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              Real markets do not move in a straight line. The same SIP could reach ₹1 crore earlier or later, or fall short.
            </p>
            <h3 className="text-lg font-bold text-ink mt-6 mb-2">What will ₹1 crore be worth?</h3>
            <p>
              At 6% inflation, ₹1 crore received after 10 years buys what about ₹55.8 lakh buys today. After 20 years it is about ₹31.2 lakh. To aim for ₹1 crore in today&apos;s money, use the <Link href="/calculators/goal" className="font-semibold text-forest hover:underline">financial goal calculator</Link>, which adds inflation for you.
            </p>
            <p>
              Compare a yearly increase in the <Link href="/calculators/step-up-sip" className="font-semibold text-forest hover:underline">step-up SIP calculator</Link>, or see what one deposit would grow to in the <Link href="/calculators/lumpsum" className="font-semibold text-forest hover:underline">lumpsum calculator</Link>. For a different target, use the <Link href="/calculators/goal-sip" className="font-semibold text-forest hover:underline">goal SIP calculator</Link>. Our guide on <Link href="/blog/sip-to-become-crorepati" className="font-semibold text-forest hover:underline">SIP for ₹1 crore</Link> explains the plan in more detail.
            </p>
          </>
        ),
      }}
      faqs={[
        {
          q: "Can I make 1 crore in 5 years through SIP?",
          a: "At 12% a year you would need about ₹1,21,232 a month. You would pay in about ₹72.7 lakh and need about ₹27.3 lakh of growth. Five years is short for equity, so a fall near the end could leave you well below ₹1 crore.",
        },
        {
          q: "What is the 15x15x15 rule in mutual funds?",
          a: "It says ₹15,000 a month for 15 years at 15% a year becomes about ₹1 crore. The arithmetic is right: the result is about ₹1.02 crore on ₹27 lakh invested. The weak point is the 15% return, which is a high assumption. At 12%, the same SIP gives about ₹75.7 lakh.",
        },
        {
          q: "How does a step-up SIP help you reach ₹1 crore?",
          a: "You start lower and raise the amount once a year. For ₹1 crore in 10 years at 12%, a flat SIP needs ₹43,041 a month throughout. With a 10% step-up you pay about ₹29,636 a month in year one, ₹32,600 in year two and ₹69,880 in year ten.",
        },
        {
          q: "How much tax will I pay on ₹1 crore from a SIP?",
          a: "Only the gain is taxed, not the money you put in. In the 10-year plan at 12%, the gain is about ₹48.4 lakh. If you sold all of it in one year, with every unit held for more than 12 months, tax at 12.5% above the ₹1.25 lakh exemption plus 4% cess would be about ₹6.1 lakh.",
        },
        {
          q: "What happens if the stock market crashes during my 10-year SIP?",
          a: "Your instalments buy more units while prices are low, which helps if the market recovers before you need the money. A crash near the end hurts more, because most of your corpus is already invested. Many investors move money to debt funds or deposits in steps over the last few years.",
        },
        {
          q: "Can I reach ₹1 crore with PPF or FD instead of SIP?",
          a: "At a 7% fixed deposit rate, ₹1 crore in 10 years needs about ₹57,440 a month before tax. PPF pays 7.1% (October to December 2026) but takes only ₹1.5 lakh a year, so ₹1 crore needs about 25 years of full deposits. Both avoid market risk. An equity SIP may need less each month, but the result is not certain.",
        },
      ]}
    />
  );
}
