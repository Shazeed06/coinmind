import type { Metadata } from "next";
import HubPage from "@/components/HubPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "How to Make a Monthly Budget in India (50/30/20 Method)" },
  description: "Make a monthly budget from your in-hand salary: 50/30/20 amounts for ₹30,000 to ₹2 lakh, a list of Indian expenses and a one-month plan.",
  alternates: { canonical: `${site.url}/budgeting` },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: `${site.url}/budgeting`,
    siteName: "CoinMind",
    title: "How to Make a Monthly Budget in India (50/30/20 Method)",
    description: "Make a monthly budget from your in-hand salary: 50/30/20 amounts for ₹30,000 to ₹2 lakh, a list of Indian expenses and a one-month plan.",
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "CoinMind" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "How to Make a Monthly Budget in India (50/30/20 Method)",
    description: "Make a monthly budget from your in-hand salary: 50/30/20 amounts for ₹30,000 to ₹2 lakh, a list of Indian expenses and a one-month plan.",
    images: ["/opengraph-image.png"],
  },
};

const BUDGETING_BODY = `
## Start with in-hand pay, not CTC

CTC includes money that never reaches your bank account, such as the employer's PF share and gratuity. Your own PF share and any tax come off as well. A ₹12 lakh CTC gives roughly ₹85,000 to ₹91,000 a month in the new tax regime, depending on how much PF is paid. This assumes basic pay is half of CTC. The [in-hand salary calculator](/calculators/take-home-salary) works out yours.

If your income changes from month to month, plan on the lowest month of the past year. Decide in advance how to split anything above it.

## 50/30/20 rule with rupee amounts

| In-hand pay a month | Needs (50%) | Wants (30%) | Savings and extra loan payments (20%) |
| --- | --- | --- | --- |
| ₹30,000 | ₹15,000 | ₹9,000 | ₹6,000 |
| ₹50,000 | ₹25,000 | ₹15,000 | ₹10,000 |
| ₹80,000 | ₹40,000 | ₹24,000 | ₹16,000 |
| ₹1,20,000 | ₹60,000 | ₹36,000 | ₹24,000 |
| ₹2,00,000 | ₹1,00,000 | ₹60,000 | ₹40,000 |

Change the split when it does not fit:

- **High rent:** if needs cross 50%, reduce wants first and keep some saving, even 10%.
- **Higher income:** needs do not double when pay does. At ₹2 lakh a month, 30% or more may be possible.
- **No time to track:** save 20% on payday and spend the rest freely. This is called the 80/20 rule.

## Budget categories for an Indian household

| Group | What goes in it |
| --- | --- |
| Needs | Rent or home loan EMI, society maintenance, groceries, electricity, water, gas, mobile, broadband, school fees, transport, insurance premiums, domestic help, minimum loan payments |
| Wants | Eating out, food delivery, streaming plans, travel, gadgets, clothes beyond the basics, gifts |
| Savings | Emergency fund, SIPs, PPF or NPS, goal savings, extra loan payments |
| Yearly costs | Insurance renewals, festivals, weddings, school admission, vehicle service, home repairs, health check-ups |

The last row breaks most budgets. Add up a year of these costs, divide by 12 and save that amount every month in a separate account. This is called a sinking fund. If your yearly costs are ₹96,000, set aside ₹8,000 a month.

## Build the emergency fund first

Keep three to six months of essential costs where you can reach them within a day or two. Use nine months or more if your income is irregular or your family depends on one salary. If essentials cost ₹45,000 a month, three to six months is ₹1.35 lakh to ₹2.7 lakh.

Keep one month in a savings account and the rest in a sweep-in FD or liquid fund. The [savings hub](/savings) compares rates and access. Shares and gold are poor choices here, because their price may be down when you need the money.

## How to track spending without giving up

1. **Two accounts, five minutes a month.** Bills and savings leave from one account. Spending money goes to the other. When the second account is empty, spending stops.
2. **A weekly look, 15 minutes.** Scan your UPI, bank and card entries and mark anything you did not expect.
3. **Full tracking, for two or three months.** Put every payment into the [budget planner](/tools/budget-planner). Once you know your real numbers, go back to option 1 or 2.

## Leave room for rising prices

At 6% a year, a ₹50,000 monthly cost becomes about ₹66,900 in five years and ₹89,500 in ten. If your savings amount never changes, it buys less every year. Raise it whenever your pay rises. The [step-up SIP calculator](/calculators/step-up-sip) shows the effect.

## A one-month plan to start

1. **Days 1 and 2:** find your in-hand pay and list every fixed payment.
2. **Days 3 to 5:** total three months of bank, UPI and card spending by group.
3. **Day 6:** add up yearly costs and divide by 12.
4. **Day 7:** set your split for needs, wants and savings.
5. **Day 8:** schedule the savings transfer for the day after payday.
6. **Days 9 to 30:** use one account for spending and check it once a week.

At the end of the month, adjust the numbers that were wrong. The second month's budget will be closer. When the emergency fund is full, the [investing hub](/investing) covers where the next rupee can go. For a bonus, the [lumpsum calculator](/calculators/lumpsum) shows what it could become.

## Mistakes that break a budget

- **Leaving no money for fun.** A plan with no treats rarely lasts.
- **Paying yearly bills by credit card.** An unpaid balance often costs 36% to 45% a year.
- **Investing while carrying card debt.** Clearing the card is the better use of the money.
- **Letting every raise go into rent, a car or subscriptions.** Decide the savings share of a raise before it arrives.
`;

const BUDGETING_FAQS = [
  {
    q: "Are EMIs a need or a savings item in the 50/30/20 rule?",
    a: "The EMI you must pay counts as a need. Anything extra you pay to finish the loan early counts in the 20% for savings and debt.",
  },
  {
    q: "Should I pay off a loan or invest first?",
    a: "Clear credit card and personal loan balances first, because their rates are higher than any return you can count on. With a home loan, many people pay the EMI and invest at the same time. Keep the emergency fund in either case.",
  },
  {
    q: "How can a couple share a budget?",
    a: "Many couples use one joint account for shared bills and savings, and keep personal accounts for their own spending. Each person can pay in the same amount, or a share that matches their income.",
  },
  {
    q: "How much rent can I afford on my salary?",
    a: "A common guide is up to 30% of in-hand pay. On ₹60,000 a month that is ₹18,000. In costly cities it may be higher, so check that needs as a whole stay close to half your income.",
  },
  {
    q: "How do freelancers set money aside for tax?",
    a: "Move a fixed share of every payment to a separate account on the day it arrives. If your tax for the year is ₹10,000 or more after TDS, you usually pay advance tax in instalments. Those using the presumptive scheme can pay it all by 15 March.",
  },
];

export default function Page() {
  return (
    <HubPage
      title="Monthly budget planning in India"
      description="To make a monthly budget, start with your in-hand salary, set aside savings on payday, then plan bills and spending with what is left. The 50/30/20 rule is a common start: on ₹50,000 a month, that is ₹25,000 for needs, ₹15,000 for wants and ₹10,000 for savings and extra loan payments."
      badge="Budgeting Hub"
      kind="budgeting"
      sections={[
        {
          title: "Budgeting tools",
          columns: 3,
          links: [
            { title: "Budget Planner", href: "/tools/budget-planner", desc: "Enter income and expenses and see what is left" },
            { title: "In-Hand Salary Calculator", href: "/calculators/take-home-salary", desc: "The amount that reaches your bank account" },
            { title: "Emergency Fund Calculator", href: "/calculators/goal-emergency-fund", desc: "How much to save and how long it takes" },
            { title: "Goal SIP Calculator", href: "/calculators/goal-sip", desc: "The monthly amount for a trip, car or down payment" },
            { title: "Net Worth Calculator", href: "/calculators/net-worth", desc: "What you own minus what you owe" },
            { title: "Financial Health Check", href: "/calculators/financial-health", desc: "Savings, debt and cover in one view" },
          ],
        },
        {
          title: "Budgeting guides",
          columns: 2,
          links: [
            { title: "50/30/20 budget rule", href: "/blog/50-30-20-budget-rule", desc: "How to apply the rule and when to change it" },
            { title: "Emergency fund guide", href: "/blog/emergency-fund-guide", desc: "How much to keep and where to keep it" },
            { title: "CTC vs in-hand salary", href: "/blog/ctc-vs-in-hand-salary", desc: "Why the amount you receive is lower than the offer" },
            { title: "AI tools for personal finance", href: "/blog/best-ai-tools-for-personal-finance", desc: "Apps that help sort and track spending" },
          ],
        },
        {
          title: "Where the savings can go",
          columns: 3,
          links: [
            { title: "EMI Calculator", href: "/calculators/emi", desc: "Check what a loan does to your month" },
            { title: "FD Calculator", href: "/calculators/fd", desc: "Keep near-term money in a deposit" },
            { title: "SIP Calculator", href: "/calculators/sip", desc: "What a monthly investment could grow to" },
            { title: "Inflation Calculator", href: "/calculators/inflation", desc: "How rising prices change the plan" },
            { title: "Are You Rich?", href: "/tools/are-you-rich", desc: "See where your income places you in India" },
          ],
        },
      ]}
      intro="Open the budget planner to fill in your own numbers, or read on for the category list and a one-month plan."
      bodyMarkdown={BUDGETING_BODY}
      faqs={BUDGETING_FAQS}
      relatedHubs={[
        { title: "Savings", href: "/savings" },
        { title: "In-hand salary", href: "/calculators/take-home-salary" },
        { title: "Investing", href: "/investing" },
        { title: "Loans", href: "/loans" },
        { title: "Retirement", href: "/retirement" },
      ]}
    />
  );
}
