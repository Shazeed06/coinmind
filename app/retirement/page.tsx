import type { Metadata } from "next";
import HubPage from "@/components/HubPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Retirement Planning in India: Corpus, EPF, NPS and SWP" },
  description: "How much you need to retire in India, what EPF, PPF, NPS and SIPs each add, the 2026 NPS and EPF rules, and how to turn savings into income.",
  alternates: { canonical: `${site.url}/retirement` },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: `${site.url}/retirement`,
    siteName: "CoinMind",
    title: "Retirement Planning in India: Corpus, EPF, NPS and SWP",
    description: "How much you need to retire in India, what EPF, PPF, NPS and SIPs each add, the 2026 NPS and EPF rules, and how to turn savings into income.",
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "CoinMind" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Retirement Planning in India: Corpus, EPF, NPS and SWP",
    description: "How much you need to retire in India, what EPF, PPF, NPS and SIPs each add, the 2026 NPS and EPF rules, and how to turn savings into income.",
    images: ["/opengraph-image.png"],
  },
};

const RETIREMENT_BODY = `
## How much money do you need to retire

Start with what you spend, not what you earn.

1. Add up a year of essential expenses today. Take out costs that will end, such as a home loan EMI. Add health insurance and medical costs.
2. Raise that figure by 6% a year until you retire. The [inflation calculator](/calculators/inflation) does this.
3. Multiply by 25 to 30.

| Yearly expenses today | Years to retirement | Yearly expenses then | Corpus at 25 times | Corpus at 30 times |
| --- | --- | --- | --- | --- |
| ₹6 lakh | 10 | ₹10.75 lakh | ₹2.69 crore | ₹3.22 crore |
| ₹6 lakh | 20 | ₹19.24 lakh | ₹4.81 crore | ₹5.77 crore |
| ₹6 lakh | 30 | ₹34.46 lakh | ₹8.62 crore | ₹10.34 crore |
| ₹12 lakh | 15 | ₹28.76 lakh | ₹7.19 crore | ₹8.63 crore |
| ₹12 lakh | 25 | ₹51.50 lakh | ₹12.88 crore | ₹15.45 crore |

Twenty-five times means withdrawing 4% in the first year. Thirty times means 3.3%. The 4% rule comes from US market data, so many planners use a lower figure for India, where inflation has been higher.

## EPF, PPF, NPS and other retirement options

| Option | Return | When you can take the money | Tax at the end |
| --- | --- | --- | --- |
| EPF | 8.25% for FY 2025-26 | On retirement; part earlier under set rules | Tax-free after 5 years of service |
| PPF | 7.1% until 31 December 2026 | After 15 years; part from the seventh year | Tax-free |
| NPS (non-government) | Market-linked | At 60, or after 15 years of subscription | 60% lump sum tax-free; pension taxed at slab |
| Equity funds | Market-linked | Any time | 12.5% on yearly gains above ₹1.25 lakh |
| SCSS, from 60 | 8.2% until 31 December 2026 | 5 years | Interest taxed at slab |
| Annuity | Fixed when you buy | Cannot usually be cashed in | Pension taxed at slab |

## EPF rules after the 2026 change

You and your employer each put in 12% of your PF wages. The wage ceiling for compulsory EPF rose from ₹15,000 to ₹25,000 a month on 17 September 2026. At the new ceiling your share is ₹3,000 a month. Your employer also pays ₹3,000, of which ₹2,083 goes to the pension scheme (EPS) and ₹917 to your EPF. Before the change your share at the ceiling was ₹1,800.

Many employers pay PF on the full basic salary, which builds much more. The EPS pension is worked out on wages up to the ceiling, so for most people it will cover only part of the household budget.

When you change jobs, move the balance to the new employer through your UAN. The money keeps growing, and your years of service continue to count. A withdrawal before five years of service can be taxed. The [EPF rate history](/research/epf-rate-history) shows the interest paid each year.

## NPS withdrawal rules now

For non-government subscribers, the compulsory annuity share is now 20%, not 40%.

- **Corpus above ₹12 lakh:** up to 80% can be taken as a lump sum. At least 20% must buy an annuity.
- **Corpus of ₹8 lakh to ₹12 lakh:** up to ₹6 lakh as a lump sum. The rest is paid out over at least six years or buys an annuity.
- **Corpus up to ₹8 lakh:** all of it can be withdrawn.
- **Before you qualify to exit:** at least 80% must buy an annuity, unless the corpus is ₹5 lakh or less.
- **Government staff in NPS:** still up to 60% lump sum and at least 40% annuity.

Only 60% of the corpus is clearly tax-free as a lump sum. The tax on the extra 20% was not settled in the sources we checked, so ask a tax adviser before taking it.

An employer's NPS contribution, up to 14% of basic pay in the new regime, is deductible. Your own extra ₹50,000 deduction is available only in the old regime. See the [NPS calculator](/calculators/nps).

## How much to invest each month

A SIP of ₹10,000 a month at an assumed 11% a year grows to:

| Years | You invest | Value at 11% | Value at 8% |
| --- | --- | --- | --- |
| 15 | ₹18 lakh | ₹45.9 lakh | ₹34.8 lakh |
| 20 | ₹24 lakh | ₹87.4 lakh | ₹59.3 lakh |
| 25 | ₹30 lakh | ₹1.59 crore | ₹95.7 lakh |
| 30 | ₹36 lakh | ₹2.83 crore | ₹1.50 crore |

At 11%, the last five years add ₹1.24 crore, more than the first 20 years built. If you start late, the strongest levers are a SIP that rises every year and working two or three years longer.

## How to split money as you get older

One common pattern, not a rule for everyone:

- **Up to 40:** 70% to 80% in equity. EPF and PPF make up most of the rest.
- **40 to 50:** 60% to 70% in equity.
- **50 to 60:** 50% to 60% in equity, while building a cash reserve.
- **After 60:** 30% to 50% in equity, because the money may need to last 30 years.

Some people hold 5% to 10% in gold as well. The [gold hub](/gold) explains the choices and tax.

A market fall just before or after you retire does the most harm, because you are selling at the same time. Keeping two to three years of expenses in deposits or short-term debt funds means you do not have to sell equity in a bad year.

## Turning the corpus into monthly income

- **SCSS:** up to ₹30 lakh per person, paying ₹61,500 a quarter at 8.2%.
- **Post office monthly income scheme:** ₹9 lakh pays ₹5,550 a month at 7.4%.
- **SWP from a mutual fund:** you choose the amount. Only the gain in each withdrawal is taxed. ₹1 crore at 4% gives about ₹33,300 a month in the first year. The balance can fall if markets do.
- **Annuity:** pays for life however long you live. The amount is usually fixed, so it buys less each year.

A practical order is to cover essentials with SCSS, the monthly income scheme and an annuity, and use an SWP for the rest.

## Mistakes to avoid

- **Withdrawing EPF at each job change.**
- **Counting the home you live in.** It saves rent but pays no income unless you sell or let it.
- **Relying only on employer health cover.** It usually ends when the job does. A new policy at 60 costs more and can have waiting periods.
- **Keeping everything in FDs.** At 6% inflation, ₹1 lakh of monthly costs becomes ₹4.29 lakh in 25 years.
- **Planning only to 75.** Test your plan to 90.
`;

const RETIREMENT_FAQS = [
  {
    q: "At what age should I start planning for retirement?",
    a: "As soon as you have a steady income. At 11% a year, ₹8,000 a month from age 25 grows to about ₹3.98 crore by 60. ₹20,000 a month from age 35 reaches about ₹3.18 crore. The return is an assumption, but time helps at any rate.",
  },
  {
    q: "Can I retire on ₹1 crore in India?",
    a: "At a 4% first-year withdrawal, ₹1 crore gives about ₹33,300 a month before tax. This may be enough with a paid-off home and low costs. It is less likely to last if you retire early or live in a large city.",
  },
  {
    q: "Is pension income taxed in India?",
    a: "Yes. EPS pension, NPS annuity and annuity policy income are taxed at your slab rate. If total income is within the new regime's ₹12 lakh rebate limit, no tax is due on it.",
  },
  {
    q: "What happens to my NPS or EPF if I die?",
    a: "The balance goes to your nominee. For EPF, a spouse and children may also receive a family pension under EPS. Check that nominations are up to date, especially after marriage.",
  },
  {
    q: "Is Atal Pension Yojana enough for retirement?",
    a: "On its own, no. It pays a fixed ₹1,000 to ₹5,000 a month from age 60. It is meant as a basic pension for workers without another scheme, and income-tax payers cannot newly join.",
  },
];

export default function Page() {
  return (
    <HubPage
      title="Retirement planning in India"
      description="To retire in India, plan for about 25 to 30 times your first year's expenses. If you spend ₹6 lakh a year now and retire in 20 years, 6% inflation makes that ₹19.2 lakh a year, so you need ₹4.8 crore to ₹5.8 crore. EPF, PPF, NPS and equity funds each build part of it."
      badge="Retirement Hub"
      kind="retirement"
      sections={[
        {
          title: "Retirement calculators",
          columns: 3,
          links: [
            { title: "Retirement Calculator", href: "/calculators/retirement", desc: "Your corpus and the monthly SIP to reach it" },
            { title: "EPF Calculator", href: "/calculators/epf", desc: "Provident fund balance at retirement" },
            { title: "NPS Calculator", href: "/calculators/nps", desc: "Pension corpus, lump sum and monthly annuity" },
            { title: "PPF Calculator", href: "/calculators/ppf", desc: "Tax-free balance after 15 years or more" },
            { title: "SWP Calculator", href: "/calculators/swp", desc: "How long a corpus lasts with monthly withdrawals" },
            { title: "SCSS Calculator", href: "/calculators/scss", desc: "Quarterly income for people over 60" },
            { title: "Step-Up SIP Calculator", href: "/calculators/step-up-sip", desc: "A SIP that rises every year" },
            { title: "Lumpsum Calculator", href: "/calculators/lumpsum", desc: "What a gratuity or PF payout could grow to" },
            { title: "FIRE Calculator", href: "/calculators/fire", desc: "The corpus to stop work early" },
          ],
        },
        {
          title: "Compare and learn",
          columns: 2,
          links: [
            { title: "NPS vs EPF", href: "/comparisons/nps-vs-epf", desc: "Return, tax and access side by side" },
            { title: "PPF vs NPS", href: "/comparisons/ppf-vs-nps", desc: "Tax-free lump sum against a pension" },
            { title: "NPS Tier 1 vs Tier 2", href: "/comparisons/nps-tier-1-vs-tier-2", desc: "Which account gives tax benefits" },
            { title: "UPS vs NPS", href: "/blog/ups-vs-nps", desc: "The choice for central government staff" },
            { title: "Retire early in India", href: "/blog/fire-retire-early-india", desc: "How the numbers change for a longer retirement" },
            { title: "Senior Citizens Savings Scheme", href: "/blog/senior-citizen-savings-scheme-2026", desc: "Rate, limit and early exit rules" },
          ],
        },
        {
          title: "Retirement terms explained",
          columns: 3,
          links: [
            { title: "Annuity", href: "/glossary/annuity", desc: "A policy that pays you for life" },
            { title: "SWP", href: "/glossary/swp", desc: "Regular withdrawals from a fund" },
            { title: "4% rule", href: "/glossary/4-percent-rule", desc: "A test for how much you can withdraw" },
            { title: "EPF", href: "/glossary/epf", desc: "The provident fund for salaried staff" },
            { title: "NPS", href: "/glossary/nps", desc: "National Pension System" },
            { title: "Atal Pension Yojana", href: "/glossary/atal-pension", desc: "A fixed small pension after 60" },
          ],
        },
      ]}
      intro="Start with the retirement calculator for your own number, then check how much EPF and NPS already cover."
      bodyMarkdown={RETIREMENT_BODY}
      faqs={RETIREMENT_FAQS}
      relatedHubs={[
        { title: "Investing", href: "/investing" },
        { title: "Savings", href: "/savings" },
        { title: "Gold", href: "/gold" },
        { title: "Tax", href: "/income-tax" },
        { title: "Budgeting", href: "/budgeting" },
      ]}
    />
  );
}
