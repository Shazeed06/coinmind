import type { Metadata } from "next";
import HubPage from "@/components/HubPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Investment Options in India: Risk, Tax and Time Needed" },
  description: "Compare mutual funds, shares, FDs, PPF, NPS, gold and REITs in India by risk, tax and how long to stay invested, with a simple plan to start.",
  alternates: { canonical: `${site.url}/investing` },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: `${site.url}/investing`,
    siteName: "CoinMind",
    title: "Investment Options in India: Risk, Tax and Time Needed",
    description: "Compare mutual funds, shares, FDs, PPF, NPS, gold and REITs in India by risk, tax and how long to stay invested, with a simple plan to start.",
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "CoinMind" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Investment Options in India: Risk, Tax and Time Needed",
    description: "Compare mutual funds, shares, FDs, PPF, NPS, gold and REITs in India by risk, tax and how long to stay invested, with a simple plan to start.",
    images: ["/opengraph-image.png"],
  },
};

const INVESTING_BODY = `
## Investment options compared

| Option | What drives the return | Can the value fall? | How soon you can get money | Suggested minimum time |
| --- | --- | --- | --- | --- |
| Equity mutual and index funds | Company profits and share prices | Yes, sharply in some years | A few working days | 7 years |
| Direct shares | The companies you pick | Yes, and one company can fail | One working day after sale | 7 years |
| Debt mutual funds | Interest rates and borrower quality | Yes, usually by small amounts | A few working days | 1 to 3 years |
| Fixed deposits | Rate fixed on day one (SBI 1 year: 6.50%) | No, if held to maturity | Early exit with a penalty | Any |
| PPF | Rate set by the government: 7.1% | No | Partly from the seventh year | 15 years |
| NPS | Your mix of equity and bonds | Yes | Mostly locked until 60 or 15 years of subscription | Until retirement |
| Gold (ETF or fund) | World gold price and the rupee | Yes | A few working days | 5 years |
| REITs | Office or mall rents and property value | Yes | One working day after sale | 5 years |

Rates are as of 24 December 2026. No return on a market-linked option is guaranteed.

## Why not leave the money in a savings account

Large banks pay 2.50% on savings accounts. Prices rose 6.17% in the year to November 2026. At 2.5% interest and 6% inflation, ₹10 lakh left alone for 20 years would buy only what ₹5.1 lakh buys today. A savings account is for bills and emergencies. Money for later needs a better rate or some growth.

## Match the investment to when you need the money

- **Within 1 year:** savings account, sweep-in FD or liquid fund.
- **1 to 3 years:** FD, RD or a short-term debt fund.
- **3 to 7 years:** a mix of deposits or debt funds with some equity.
- **More than 7 years:** mostly equity is common, because there is time to recover from a fall.

Falls do happen. The Nifty 50 lost about 52% in calendar 2008 and about 38% between January and late March 2020. Someone who needed the money in those months had to sell at a loss. Someone with ten more years did not.

A common mistake is to put a house down payment due in two years into an equity fund. The opposite mistake is to keep a 25-year retirement goal only in FDs.

## What a monthly SIP could grow to

These are calculations, not forecasts. The return each year will differ.

| ₹10,000 a month for | You invest | At 8% a year | At 12% a year |
| --- | --- | --- | --- |
| 10 years | ₹12 lakh | ₹18.4 lakh | ₹23.2 lakh |
| 20 years | ₹24 lakh | ₹59.3 lakh | ₹99.9 lakh |
| 30 years | ₹36 lakh | ₹1.50 crore | ₹3.53 crore |

Raising the SIP by 10% every year makes a large difference. At 12% for 20 years, ₹10,000 a month rising 10% yearly reaches about ₹1.99 crore instead of ₹99.9 lakh. You also put in more: about ₹68.7 lakh. Try it in the [step-up SIP calculator](/calculators/step-up-sip). If you have a bonus or maturity amount instead, use the [lumpsum calculator](/calculators/lumpsum).

## Which type of mutual fund does what

- **Index fund:** copies an index such as the Nifty 50. Low cost, and no manager's choices to judge.
- **Flexi-cap fund:** a manager picks companies of any size.
- **Mid-cap and small-cap funds:** can grow faster and fall harder.
- **ELSS:** an equity fund with a three-year lock-in. It counts for the ₹1.5 lakh deduction in the old tax regime only.
- **Debt fund:** lends to governments and companies. Steadier than equity.
- **Hybrid fund:** holds both equity and debt.

Two or three funds usually give enough spread. Ten equity funds mostly hold the same companies.

## Costs that reduce your return

A direct plan has no distributor commission, so its expense ratio is lower than the regular plan of the same fund. Small gaps add up. On ₹10,000 a month for 25 years, 12% a year gives ₹1.90 crore and 11% gives ₹1.59 crore. One percentage point of yearly cost takes about 16% of the final amount.

## Tax on investments in FY 2026-27

| Investment | Sold early | Held longer |
| --- | --- | --- |
| Listed shares and equity funds | 20% if held up to 12 months | 12.5% on yearly gains above ₹1.25 lakh |
| Debt funds bought from 1 April 2023 | Slab rate | Slab rate |
| Gold ETF | Slab rate if held up to 12 months | 12.5% |
| FD interest and dividends | Slab rate | Slab rate |
| PPF interest | Tax-free | Tax-free |

A 4% cess applies on top, and a surcharge above ₹50 lakh of income. Work out a sale with the [capital gains tax calculator](/calculators/capital-gains).

## How to start in six steps

1. Keep three to six months of essential costs in a savings account, sweep-in FD or liquid fund.
2. Clear credit card dues. They often cost 36% to 45% a year, far more than any investment can promise.
3. Get term life cover if someone depends on your income, and health cover either way.
4. Complete KYC with your PAN, address proof and bank account. It works across fund houses.
5. Write each goal with its year and future cost. ₹25 lakh of college fees today becomes about ₹44.8 lakh in 10 years at 6%.
6. Set a SIP for just after payday, and review the plan once a year.

When one asset grows far beyond your planned share, move the extra back once a year. EPF and PPF count as debt in that split, so include them. The [retirement hub](/retirement) shows how the split can change with age.

## Mistakes that cost the most

- **Stopping a SIP because the market fell.** The same amount buys more units at lower prices.
- **Buying last year's top fund.** The order changes often.
- **Mixing insurance and investment.** See [term plan vs ULIP vs endowment](/comparisons/term-vs-ulip-vs-endowment).
- **Trading futures and options for income.** SEBI found that about 91% of individual traders in equity derivatives lost money in FY 2024-25.
`;

const INVESTING_FAQS = [
  {
    q: "How much money do I need to start investing in India?",
    a: "Many mutual funds accept a SIP of ₹500 a month, and some accept ₹100. PPF needs at least ₹500 a year. The habit and the time matter more than the first amount.",
  },
  {
    q: "Is my mutual fund money safe if the fund company closes?",
    a: "The investments are held by a separate custodian under a trust, not by the fund company. If a company shuts down, its schemes can be moved to another fund house or the money returned at the current value. This does not protect you from market falls.",
  },
  {
    q: "Can I lose all my money in an index fund?",
    a: "It is very unlikely, because every company in the index would have to become worthless. But the value can halve in a bad year, as it did in 2008. That is why index funds suit money you will not need for at least seven years.",
  },
  {
    q: "Do I need a demat account to invest?",
    a: "Not for mutual funds bought from the fund house or a mutual fund platform. You need one for shares, ETFs, REITs and most IPOs.",
  },
  {
    q: "Should I invest while I still have a home loan?",
    a: "Many people do both. Prepaying gives a certain saving equal to the loan rate, while equity may return more or less. The answer depends on your loan rate, tax regime and how long you will invest.",
  },
];

export default function Page() {
  return (
    <HubPage
      title="Investment options in India"
      description="The main investment options in India are equity funds, shares, debt funds, fixed deposits, PPF, NPS, gold and REITs. Choose by when you need the money. Under three years, keep it in deposits. Beyond seven years, equity has time to recover from a fall, and long-term equity gains up to ₹1.25 lakh a year are tax-free."
      badge="Investing Hub"
      kind="investing"
      sections={[
        {
          title: "Investment calculators",
          columns: 3,
          links: [
            { title: "SIP Calculator", href: "/calculators/sip", desc: "What a monthly investment could grow to" },
            { title: "Lumpsum Calculator", href: "/calculators/lumpsum", desc: "What a one-time investment could grow to" },
            { title: "Step-Up SIP Calculator", href: "/calculators/step-up-sip", desc: "A SIP that rises with your salary" },
            { title: "Goal SIP Calculator", href: "/calculators/goal-sip", desc: "The monthly amount a goal needs" },
            { title: "SWP Calculator", href: "/calculators/swp", desc: "Monthly withdrawals from a fund" },
            { title: "CAGR Calculator", href: "/calculators/cagr", desc: "The yearly growth rate of any investment" },
            { title: "Capital Gains Tax Calculator", href: "/calculators/capital-gains", desc: "Tax on selling funds, shares, gold or property" },
            { title: "Inflation Calculator", href: "/calculators/inflation", desc: "What today's cost becomes in the future" },
            { title: "Retirement Calculator", href: "/calculators/retirement", desc: "The corpus and SIP for life after work" },
          ],
        },
        {
          title: "Compare two options",
          columns: 3,
          links: [
            { title: "SIP vs lumpsum", href: "/comparisons/sip-vs-lumpsum", desc: "Invest monthly or all at once" },
            { title: "SIP vs FD", href: "/comparisons/sip-vs-fd", desc: "The same money in equity and in a deposit" },
            { title: "Mutual funds vs stocks", href: "/comparisons/mutual-fund-vs-stocks", desc: "Cost, effort and risk compared" },
            { title: "ELSS vs PPF", href: "/comparisons/elss-vs-ppf", desc: "Two ways to use the ₹1.5 lakh deduction" },
            { title: "PPF vs NPS", href: "/comparisons/ppf-vs-nps", desc: "Fixed return against a market-linked pension" },
            { title: "FD vs debt fund", href: "/comparisons/fd-vs-debt-mutual-fund", desc: "Where to keep money for one to three years" },
          ],
        },
        {
          title: "Learn by type",
          columns: 3,
          links: [
            { title: "SIP investing", href: "/sip", desc: "How monthly fund investing works" },
            { title: "Gold", href: "/gold", desc: "ETFs, sovereign gold bonds, digital and physical gold" },
            { title: "Savings schemes", href: "/savings", desc: "FD, PPF, NSC and post office rates" },
            { title: "Index funds guide", href: "/blog/index-funds-india-guide", desc: "Funds that copy the Nifty 50 or another index" },
            { title: "Stock market for beginners", href: "/blog/stock-market-beginners-india", desc: "Demat account, orders and settlement" },
            { title: "ELSS vs PPF vs NPS", href: "/blog/elss-vs-ppf-vs-nps", desc: "The three common tax-saving choices" },
          ],
        },
        {
          title: "Investing terms explained",
          columns: 3,
          links: [
            { title: "Mutual fund", href: "/glossary/mutual-fund", desc: "A pool of money run by a fund manager" },
            { title: "NAV", href: "/glossary/nav", desc: "The price of one fund unit" },
            { title: "Expense ratio", href: "/glossary/expense-ratio", desc: "The yearly fee a fund charges" },
            { title: "Direct plan", href: "/glossary/direct-plan", desc: "A fund plan with no distributor commission" },
            { title: "Asset allocation", href: "/glossary/asset-allocation", desc: "How money is split across types" },
            { title: "ETF", href: "/glossary/etf", desc: "A fund you buy and sell on the exchange" },
          ],
        },
      ]}
      intro="Use the calculators to size a goal, or read on for the comparison table, tax rules and a six-step start."
      bodyMarkdown={INVESTING_BODY}
      faqs={INVESTING_FAQS}
      relatedHubs={[
        { title: "SIP", href: "/sip" },
        { title: "Gold", href: "/gold" },
        { title: "Savings", href: "/savings" },
        { title: "Retirement", href: "/retirement" },
        { title: "Tax", href: "/income-tax" },
      ]}
    />
  );
}
