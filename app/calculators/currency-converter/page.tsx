import { calcMeta } from "@/lib/seo";
import Link from "next/link";
import CurrencyConverter from "@/components/calc/CurrencyConverter";
import CalcPage from "@/components/calc/CalcPage";
import { CURRENCY_PAIRS, pairSlug } from "@/lib/pseo-currency";
import { Formula, Eq } from "@/components/calc/Formula";

export const metadata = calcMeta(
  "currency-converter",
  "Currency Converter: USD, EUR, GBP and More to INR",
  "Convert between 20+ currencies using mid-market rates updated daily. See dollar to rupee and other pairs, and what your bank may add on top."
);

// Internal links to the "<X> to INR" programmatic pages. Without these the 17
// currency pages are reachable only from each other and from the sitemap, so
// they receive no internal link equity at all (the orphan-page problem we
// already fixed for /sip/*).
function PopularCurrencyPairs() {
  return (
    <div className="max-w-3xl">
      <h2 className="font-display text-2xl text-ink">
        Popular currency pairs
      </h2>
      <p className="mt-2 text-ink-soft leading-relaxed">
        Each pair has its own page with the latest rate, a conversion table for
        common amounts, and what actually moves that exchange rate.
      </p>
      <div className="mt-5 flex flex-wrap gap-2.5">
        {CURRENCY_PAIRS.map((pair) => (
          <Link
            key={pairSlug(pair)}
            href={`/currency/${pairSlug(pair)}`}
            className="rounded-full border border-line bg-card px-4 py-2 text-sm font-medium text-ink-soft transition-colors hover:border-forest hover:text-forest"
          >
            {pair.from} to {pair.to}
          </Link>
        ))}
      </div>
    </div>
  );
}

export default function Page() {
  return (
    <CalcPage
      extra={<PopularCurrencyPairs />}
      slug="currency-converter"
      title="Currency Converter"
      subtitle="Convert between more than 20 currencies using reference rates updated once a day."
      calculator={<CurrencyConverter />}
      quickAnswer={{
        title: "How do I convert one currency to another?",
        text: "Pick the two currencies and enter an amount. The converter uses the mid-market rate, which sits between the buying and selling rates banks use with each other. On 24 December 2026, 1 US dollar was about ₹92.91. Your bank or card will usually give you a little less than this.",
      }}
      intro="Use the result to check a quote, not as the rate you will get. Banks, cards and transfer services add a margin, a fee or both. The time of the last update is shown under the result."
      how={{
        heading: "How the conversion works",
        body: (
          <>
            <p>
              Exchange rates are quoted against a base currency (here, the US
              dollar). To convert from one currency to another, we first express
              your amount in dollars, then multiply by the target currency&apos;s
              rate:
            </p>
            <Formula>
              <Eq name="result">(amount ÷ rate_from) × rate_to</Eq>
            </Formula>
            <p>
              Rates come from open.er-api.com, which updates once a day. For
              example, 100 euros is first turned into dollars and then into
              rupees.
            </p>
          </>
        ),
      }}
      faqs={[
        {
          q: "How often are the rates updated?",
          a: "Once a day. The time of the last update is shown under the result. Market rates move all day, so check the rate with your bank just before you send or change money.",
        },
        {
          q: "Why is the rate different from what my bank gives?",
          a: "Banks, cards and transfer services add a margin to the mid-market rate, and some add a fee. To find the real cost, compare the rupees you pay or receive with the figure shown here.",
        },
        {
          q: "How many currencies can I convert?",
          a: "More than 20, including USD, INR, EUR, GBP, JPY, AUD, CAD, CNY, AED and SGD. You can pick any pair.",
        },
        {
          q: "Why do exchange rates change every day?",
          a: "Currencies are traded all day, so prices move with demand. Interest rates, inflation, trade and foreign investment all matter. For the rupee, the price of crude oil is important because India imports most of its oil. The RBI may also buy or sell dollars to limit sharp moves.",
        },
        {
          q: "What is the difference between the buying rate and the selling rate?",
          a: "The buying rate is what a bank pays when you sell it foreign money. The selling rate is what it charges when you buy. As an example, with a mid-market rate of ₹93, a bank might buy a dollar at ₹91.50 and sell it at ₹94.50. The ₹3 gap is its earning.",
        },
        {
          q: "Should I use a forex card, a credit card or cash abroad?",
          a: "A forex card fixes the rate when you load it, but reloads and cash withdrawals can cost extra. Many credit and debit cards add a foreign currency fee plus GST on that fee. Carry a little cash for arrival and avoid changing much at the airport, where rates are often poor. Compare the fees on your own card first.",
        },
        {
          q: "How much foreign currency can I send or take abroad from India?",
          a: "A resident can send up to $250,000 in a financial year under the RBI's Liberalised Remittance Scheme. From 1 April 2026, tax collected at source is 2% on overseas tour packages, 2% above ₹10 lakh for education or medical care, and 20% above ₹10 lakh for most other uses. You can adjust it against your income tax.",
        },
      ]}
    />
  );
}
