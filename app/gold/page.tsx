import type { Metadata } from "next";
import HubPage from "@/components/HubPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Gold Investment in India: ETF, SGB, Digital or Physical" },
  description: "Compare gold ETFs, gold funds, sovereign gold bonds, digital gold and jewellery in India by cost, safety, ease of selling and tax in 2026-27.",
  alternates: { canonical: `${site.url}/gold` },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: `${site.url}/gold`,
    siteName: "CoinMind",
    title: "Gold Investment in India: ETF, SGB, Digital or Physical",
    description: "Compare gold ETFs, gold funds, sovereign gold bonds, digital gold and jewellery in India by cost, safety, ease of selling and tax in 2026-27.",
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "CoinMind" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Gold Investment in India: ETF, SGB, Digital or Physical",
    description: "Compare gold ETFs, gold funds, sovereign gold bonds, digital gold and jewellery in India by cost, safety, ease of selling and tax in 2026-27.",
    images: ["/opengraph-image.png"],
  },
};

const GOLD_BODY = `
## Five ways to buy gold compared

| Type | What you pay on top of the gold price | How you sell | Who regulates it |
| --- | --- | --- | --- |
| Gold ETF | Yearly expense ratio, brokerage | On the exchange, on any trading day | SEBI |
| Gold mutual fund | Expense ratio of the fund and of the ETF it holds | To the fund house, in a few working days | SEBI |
| Sovereign gold bond (SGB) | Brokerage when bought on the exchange | On the exchange, or to RBI from year five | RBI |
| Digital gold | 3% GST and the gap between buy and sell price | In the app | Not regulated by SEBI or RBI |
| Coins and jewellery | Making charge and 3% GST | To a jeweller, often below the day's rate | BIS sets the purity mark |

An example shows the gap. Suppose you spend ₹1 lakh:

- **Jewellery with a 15% making charge:** about ₹84,400 is gold.
- **A coin with a 5% making charge:** about ₹92,500 is gold.
- **Digital gold:** about ₹97,100 is gold after GST. If the app buys back 3% lower, you would get about ₹94,200 on the same day.
- **Gold ETF:** nearly the full amount is gold, less brokerage. The expense ratio is then charged every year.

Making charges and buy-back gaps differ by seller, so ask before you pay.

## Gold ETFs and gold mutual funds

A gold ETF unit is backed by physical gold held by a custodian. You need a demat account. Before choosing one, compare the expense ratio, how closely it has followed the gold price, and how much it trades each day. A thinly traded ETF can cost more to buy and sell.

A gold mutual fund usually invests in a gold ETF. You do not need a demat account, and you can set up a monthly SIP. The cost is a little higher because there are two layers of fees.

## Sovereign gold bonds in 2026

The government has not issued a new SGB series since February 2024. You can still buy older bonds on NSE or BSE. They follow the gold price and pay 2.5% a year on the original issue price. RBI buys them back at the end of eight years, and offers an early exit from the fifth year.

**The tax rule changed on 1 April 2026.** The gain at maturity is tax-free only if you bought the bond at the original issue and held it to maturity. If you buy one on the exchange, the gain is taxable, even at maturity. The 2.5% interest is taxed at your slab rate for every holder.

Compare the exchange price with the day's gold price before buying. Few bonds trade each day, so a large order can move the price.

## Digital gold risks

Digital gold lets you start with a very small amount. In November 2025, SEBI warned that digital gold sold on apps is outside its rules, so its investor protection does not apply. You depend on the seller and the vault company. If you use it, check who stores the gold, how long storage is free, and the charge for delivery.

## Buying coins and jewellery

Look for the BIS hallmark with a six-character HUID code, and check the code in the BIS Care app. Ask for a bill that lists gold weight, purity, making charge and GST separately. PAN is generally needed for purchases above ₹2 lakh, and paying ₹2 lakh or more in cash is not allowed.

## Tax on gold in FY 2026-27

| Type | Sold early | Held longer |
| --- | --- | --- |
| Gold ETF | Slab rate if held up to 12 months | 12.5% after 12 months |
| Gold mutual fund | Slab rate if held up to 24 months | 12.5% after 24 months |
| Coins, jewellery and digital gold | Slab rate if held up to 24 months | 12.5% after 24 months |
| SGB sold on the exchange | Slab rate if held up to 12 months | 12.5% after 12 months |
| SGB held to maturity | Not applicable | Tax-free for the original buyer only |

There is no indexation, and 4% cess is added. The ₹1.25 lakh tax-free limit for shares does not cover gold. For inherited gold, the previous owner's cost and holding period count. Work out a sale in the [capital gains tax calculator](/calculators/capital-gains).

## How much gold to hold

There is no official figure. Many planners suggest 5% to 15% of your investments. Gold pays no interest or profit, so its return depends only on price. It often moves differently from shares, which can steady a portfolio. It can also fall for years.

Three things move the price in India: the world price in dollars, the rupee's value against the dollar, and import duty, which has been 15% since 13 May 2026. Jewellery you plan to keep is not really an investment, so leave it out of the share. The [investing hub](/investing) covers the rest of the mix.

## Loan against gold

Lenders can give up to 85% of the gold's value for loans up to ₹2.5 lakh, 80% for ₹2.5 lakh to ₹5 lakh, and 75% above ₹5 lakh. These RBI limits apply from 1 April 2026. If you do not repay, the lender can auction the gold. The [loans hub](/loans) compares this with other loans.
`;

const GOLD_FAQS = [
  {
    q: "Is it better to buy gold now or wait?",
    a: "Nobody can predict the price. If you have decided how much gold you want, spreading the purchase over several months avoids putting everything in at one price. A fixed share of your portfolio is easier to follow than a price target.",
  },
  {
    q: "Is 22K or 24K gold better for investment?",
    a: "24K is purer, at 99.9%, and is used for coins and bars. 22K is 91.6% gold and is used for jewellery because it is harder. For investment, what matters is the cost above the gold value, which is usually lower for coins than jewellery.",
  },
  {
    q: "How much gold can I keep at home without a bill?",
    a: "There is no limit if you can show how you paid for it. In a tax search, officers generally do not seize up to 500 grams for a married woman, 250 grams for an unmarried woman and 100 grams for a man, even without bills.",
  },
  {
    q: "Is gold in a bank locker insured?",
    a: "Not by default. The bank does not insure the contents. Its liability is limited to 100 times the yearly locker rent in cases such as fire, theft or staff fraud. You can buy separate jewellery insurance.",
  },
  {
    q: "Is gold good for an emergency fund?",
    a: "Not usually. The price may be low when you need to sell, and jewellers often pay less than the day's rate. A savings account, sweep-in FD or liquid fund is easier to use.",
  },
];

export default function Page() {
  return (
    <HubPage
      title="Gold investment in India"
      description="You can own gold in India in five ways: gold ETFs, gold mutual funds, sovereign gold bonds, digital gold, and coins or jewellery. ETFs and funds have no making charge and are regulated by SEBI. Jewellery costs the most, because making charges and 3% GST are lost when you sell."
      badge="Gold Hub"
      kind="gold"
      sections={[
        {
          title: "Prices and calculators",
          columns: 3,
          links: [
            { title: "Gold rate today", href: "/gold-rate", desc: "24K, 22K and 18K price per gram and by city" },
            { title: "Silver rate today", href: "/silver-rate", desc: "Silver price per gram and per kilogram" },
            { title: "Lumpsum Calculator", href: "/calculators/lumpsum", desc: "What a one-time purchase could grow to" },
            { title: "SIP Calculator", href: "/calculators/sip", desc: "What a monthly gold fund SIP could grow to" },
            { title: "CAGR Calculator", href: "/calculators/cagr", desc: "The yearly return on gold you already own" },
            { title: "Capital Gains Tax Calculator", href: "/calculators/capital-gains", desc: "Tax when you sell gold" },
          ],
        },
        {
          title: "Gold guides",
          columns: 2,
          links: [
            { title: "SGB vs physical gold vs gold ETF", href: "/blog/sgb-vs-physical-gold-vs-gold-etf", desc: "The three main choices side by side" },
            { title: "Gold investment guide", href: "/blog/gold-investment-guide-india", desc: "How each type works, step by step" },
            { title: "Sovereign gold bonds", href: "/blog/how-to-invest-sovereign-gold-bonds", desc: "How to buy older bonds on the exchange" },
            { title: "Digital vs physical gold rate", href: "/blog/gold-rate-digital-vs-physical-2026", desc: "Why the two prices differ" },
            { title: "Gold loan guide", href: "/blog/gold-loan-guide-india", desc: "Loan limits, repayment and default" },
          ],
        },
        {
          title: "Gold terms explained",
          columns: 3,
          links: [
            { title: "Sovereign gold bond", href: "/glossary/sovereign-gold-bond", desc: "A government bond linked to the gold price" },
            { title: "Gold ETF", href: "/glossary/gold-etf", desc: "Gold you buy and sell on the stock exchange" },
            { title: "Digital gold", href: "/glossary/digital-gold", desc: "Gold bought in an app and stored for you" },
            { title: "Hallmark", href: "/glossary/hallmark", desc: "The BIS mark that proves purity" },
          ],
        },
      ]}
      intro="See today's gold price first, or read on to compare cost, tax and safety for each type."
      bodyMarkdown={GOLD_BODY}
      faqs={GOLD_FAQS}
      relatedHubs={[
        { title: "Investing", href: "/investing" },
        { title: "Gold rate today", href: "/gold-rate" },
        { title: "Savings", href: "/savings" },
        { title: "Loans", href: "/loans" },
        { title: "Tax", href: "/income-tax" },
      ]}
    />
  );
}
