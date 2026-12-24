import { calcMeta } from "@/lib/seo";
import SwpCalculator from "@/components/calc/SwpCalculator";
import CalcPage from "@/components/calc/CalcPage";
import Link from "next/link";
import { Formula, Eq } from "@/components/calc/Formula";

export const metadata = calcMeta(
  "swp",
  "SWP Calculator: Monthly Income and How Long It Lasts",
  "See how long your money lasts with a monthly withdrawal. ₹1 crore at 8% pays ₹50,000 a month for 20 years with about ₹1.98 crore left over."
);

export default function Page() {
  return (
    <CalcPage
      slug="swp"
      title="SWP Calculator"
      subtitle="See how much monthly income your investment can pay and when it may run out."
      calculator={<SwpCalculator />}
      quickAnswer={{
        title: "How long will ₹1 crore last with an SWP?",
        text: "At a steady 8% a year, ₹1 crore can pay ₹50,000 a month for 20 years and still leave about ₹1.98 crore. At ₹1 lakh a month, it runs out in about 13 years and 10 months. The withdrawal stays the same every month, so inflation reduces what it buys.",
      }}
      intro="A systematic withdrawal plan (SWP) pays you a fixed amount from a mutual fund every month while the rest stays invested. Enter the investment, the monthly withdrawal, the return and the years. The result is before tax and exit load."
      how={{
        heading: "How an SWP is calculated",
        body: (
          <>
            <p>
              The calculator repeats this step for every month of your plan:
            </p>
            <Formula>
              <Eq name="new balance">old balance × (1 + yearly return ÷ 12) − monthly withdrawal</Eq>
            </Formula>
            <p>
              If the balance cannot cover a full withdrawal, the calculator pays
              what is left and shows the year the money ran out.
            </p>
            <h3 className="text-lg font-bold text-ink mt-6 mb-2">How long ₹1 crore lasts at 8% a year</h3>
            <div className="overflow-x-auto my-4">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="border-y border-line bg-paper-2 text-left text-ink">
                    <th className="px-3 py-2.5 font-semibold">Monthly withdrawal</th>
                    <th className="px-3 py-2.5 font-semibold">Same amount every month</th>
                    <th className="px-3 py-2.5 font-semibold">Raised 6% every year</th>
                  </tr>
                </thead>
                <tbody className="text-ink-soft">
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">₹33,000</td><td className="px-3 py-2.5">Does not run out</td><td className="px-3 py-2.5">About 38 years</td></tr>
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">₹40,000</td><td className="px-3 py-2.5">Does not run out</td><td className="px-3 py-2.5">About 29 years</td></tr>
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">₹50,000</td><td className="px-3 py-2.5">Does not run out</td><td className="px-3 py-2.5">About 21 years</td></tr>
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">₹75,000</td><td className="px-3 py-2.5">About 28 years</td><td className="px-3 py-2.5">About 13 years</td></tr>
                  <tr className="border-b border-line"><td className="px-3 py-2.5 font-medium text-ink">₹1,00,000</td><td className="px-3 py-2.5">About 14 years</td><td className="px-3 py-2.5">About 10 years</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              The calculator above uses the first method. The last column shows why inflation matters: a withdrawal that looks safe can run out once you raise it every year to keep up with prices.
            </p>
            <p>
              Still building the money? Start with the <Link href="/calculators/sip" className="font-semibold text-forest hover:underline">SIP calculator</Link> or the <Link href="/calculators/retirement" className="font-semibold text-forest hover:underline">retirement calculator</Link>. For the meaning of the term, see <Link href="/glossary/swp" className="font-semibold text-forest hover:underline">what an SWP is</Link>.
            </p>
          </>
        ),
      }}
      faqs={[
        {
          q: "How is an SWP different from a lump-sum withdrawal?",
          a: "Taking everything out ends the growth and puts the whole gain in one tax year. An SWP sells a few units each month, so the rest stays invested and the gain is spread over many years.",
        },
        {
          q: "Is SWP income taxable?",
          a: "Yes, but only the gain in each withdrawal is taxed. For equity funds, units held more than 12 months are taxed at 12.5% on gains above ₹1.25 lakh a year, and newer units at 20%, plus 4% cess. For debt funds bought since 1 April 2023, the gain is taxed at your slab rate.",
        },
        {
          q: "Will my money run out?",
          a: "It will if you keep taking out more than the investment earns. ₹1 crore at 8% earns about ₹66,700 in the first month, so a higher withdrawal eats into your money from the start. A bad market in the early years can make it run out sooner than the result shows.",
        },
        {
          q: "What is a safe SWP withdrawal rate?",
          a: "A common starting point is up to 4% of the money in the first year, or about ₹33,000 a month on ₹1 crore. That rule comes from US data. If the money must last more than 30 years, 3% to 3.5% leaves more room. No rate is fully safe.",
        },
        {
          q: "What type of fund is used for an SWP?",
          a: "It depends on when you need the money. Money for the next 2 to 3 years is safer in options that do not swing much. Money for later years can take more risk to keep up with inflation. This calculator does not recommend any fund.",
        },
        {
          q: "Is an SWP better than a fixed deposit for monthly income?",
          a: "A fixed deposit pays a known amount and suits people who cannot take risk. An SWP can last longer if returns are good, but it can also run out early. FD interest is taxed in full at your slab rate, while an SWP is taxed only on the gain in each withdrawal.",
        },
        {
          q: "Can I change or stop my SWP later?",
          a: "Yes. You can change the amount or date, or stop it, by giving the fund house or platform a few days' notice. Taking less for some time after a market fall leaves more units to recover.",
        },
      ]}
    />
  );
}
