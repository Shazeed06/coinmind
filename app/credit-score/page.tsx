import type { Metadata } from "next";
import HubPage from "@/components/HubPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Credit Score in India: Ranges, Free Check and Repair Plan" },
  description: "What a good credit score is in India, what moves it, how to get your free yearly report from all four bureaus, and a month-by-month repair plan.",
  alternates: { canonical: `${site.url}/credit-score` },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: `${site.url}/credit-score`,
    siteName: "CoinMind",
    title: "Credit Score in India: Ranges, Free Check and Repair Plan",
    description: "What a good credit score is in India, what moves it, how to get your free yearly report from all four bureaus, and a month-by-month repair plan.",
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "CoinMind" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Credit Score in India: Ranges, Free Check and Repair Plan",
    description: "What a good credit score is in India, what moves it, how to get your free yearly report from all four bureaus, and a month-by-month repair plan.",
    images: ["/opengraph-image.png"],
  },
};

const CREDIT_BODY = `
## What each credit score range means

Each lender sets its own cut-off, so treat this table as a guide.

| Score | What it usually means |
| --- | --- |
| 800 to 900 | Among the strongest. You can ask for a better rate or lower fee |
| 750 to 799 | Meets the preferred range at many banks |
| 700 to 749 | Often approved, sometimes at a higher rate |
| 650 to 699 | Harder for unsecured loans and cards |
| Below 650 | Many banks decline unsecured credit |
| NH or NA | No credit history yet. It is not a bad score |

A credit score is not one number. TransUnion CIBIL, Experian, Equifax and CRIF High Mark each have their own formula, so your four scores will differ. "CIBIL score" is only the one from TransUnion CIBIL. Lenders also read the report behind it. A loan marked "settled" can lead to a rejection even when the score looks fine.

## What a better score is worth

Banks often price loans by credit score. On a ₹50 lakh home loan for 20 years, 8.5% costs ₹43,391 a month and 9% costs ₹44,986. That half a percentage point adds about ₹3.8 lakh over the full loan. Compare your own offers in the [EMI calculator](/calculators/emi).

## What affects your credit score

The bureaus do not publish their exact formulas. These are the factors they name.

1. **Payment history.** The most important one. A late EMI or card payment stays visible in the month-by-month record.
2. **How much credit you use.** Using most of your card limit can lower the score. Staying below 30% is a common guide.
3. **Age of your accounts.** Older accounts with clean payments help.
4. **Type of credit.** A mix of secured loans, such as a home loan, and unsecured credit, such as a card, can help. It is not a reason to borrow.
5. **New applications.** Each loan or card application adds a hard enquiry. Several in a short time can hurt.

Your salary, savings and job are not part of the score. Lenders check them separately.

## How to check your credit score free

- **From the bureaus:** RBI requires each bureau to give you one free full report every calendar year, with the score. Ask on the four official websites.
- **From your bank app:** many banks show a score from one bureau at no cost.
- **From free apps:** they show the score but may send loan and card offers.

Checking your own score is a soft enquiry. It never lowers the score. Since 1 July 2026, lenders send data to the bureaus about four times a month, so a payment can show up within days or weeks instead of a month or two.

## How to raise a low credit score

How long it takes depends on the cause. A wrong entry can be fixed in weeks. Missed payments fade slowly, with many months of clean payments. No one can remove a correct entry for a fee.

**First month**

- Get all four reports. Look for loans you never took, closed loans shown as open, wrong late payments and wrong personal details.
- Raise a dispute on the bureau's website. If it is not settled within 30 days, RBI rules give you ₹100 for each extra day.
- Pay every overdue amount. Set auto-pay for at least the minimum due on every card and loan.

**Months 2 to 6**

- Bring card use below 30% of your limit. The balance on your statement date is what usually gets reported, so pay part of it before that date.
- Ask for a higher limit on a card you already have, but keep spending the same.
- Stop applying for new loans and cards.
- If you cannot clear a card balance, compare the cost of a personal loan. Cards often charge 36% to 45% a year.

**After 6 months**

- Keep the oldest card open if it has no high fee.
- If you have no history, consider a card issued against a fixed deposit. It is easier to get and is reported like other cards.
- Close loans in full instead of settling for less. Collect the no-dues certificate and check that the report says "closed".

Before a big loan, check the reports three to six months ahead, so there is time to correct mistakes. The [budgeting hub](/budgeting) can help you find money to clear dues.

## Credit score myths

- **"Checking my score lowers it."** It does not. Only a lender's check after you apply can.
- **"No loans means a top score."** It usually means no score at all.
- **"Settling is the same as closing."** A settled loan tells lenders you paid less than you owed.
- **"A high salary gives a high score."** Income is not in the formula.
`;

const CREDIT_FAQS = [
  {
    q: "What CIBIL score do I need for a home loan?",
    a: "There is no legal minimum. Many banks prefer 750 or more and may offer lower rates at that level. Some lenders accept lower scores with a higher rate, a larger down payment or a co-applicant.",
  },
  {
    q: "Can I get a loan with a low credit score?",
    a: "Loans backed by an asset are easier to get. A gold loan or a loan against a fixed deposit depends more on the asset than on the score. Unsecured loans at a low score usually cost much more.",
  },
  {
    q: "Does closing a credit card hurt my score?",
    a: "It can. Your total limit falls, so the same spending uses a larger share of it. If the card has a high fee and you do not use it, closing may still make sense.",
  },
  {
    q: "Does being a guarantor affect my credit score?",
    a: "It can. The loan appears on your report, and if the borrower misses payments your score can fall too. Lenders may also count it when you apply for your own loan.",
  },
  {
    q: "Does paying the minimum due protect my score?",
    a: "It avoids a missed payment on your record. But the unpaid balance attracts interest, often 36% to 45% a year, and a high balance can lower the score.",
  },
];

export default function Page() {
  return (
    <HubPage
      title="Credit score in India"
      description="A credit score in India runs from 300 to 900, and many lenders look for 750 or more. Paying every EMI and card bill on time matters most. You can get one free full report a year from each of the four bureaus: TransUnion CIBIL, Experian, Equifax and CRIF High Mark."
      badge="Credit Hub"
      kind="credit-score"
      sections={[
        {
          title: "Credit score guides",
          columns: 2,
          links: [
            { title: "Check your CIBIL score", href: "/blog/cibil-score-check-improve-guide", desc: "Free ways to see your score and report" },
            { title: "Improve your credit score", href: "/blog/how-to-improve-credit-score", desc: "What to do first and how long it takes" },
            { title: "Personal loan vs credit card", href: "/blog/personal-loan-vs-credit-card", desc: "Which borrowing costs less" },
            { title: "Credit cards in India", href: "/blog/best-credit-cards-india-2026", desc: "Fees, rewards and eligibility compared" },
          ],
        },
        {
          title: "Before you borrow",
          columns: 3,
          links: [
            { title: "Home Loan Eligibility Calculator", href: "/calculators/home-loan-eligibility", desc: "How much you may be able to borrow" },
            { title: "EMI Calculator", href: "/calculators/emi", desc: "What a lower rate saves each month" },
            { title: "Personal Loan EMI Calculator", href: "/calculators/personal-loan-emi", desc: "The cost of moving a card balance to a loan" },
            { title: "Car Loan EMI Calculator", href: "/calculators/car-loan-emi", desc: "EMI after your down payment" },
            { title: "Budget Planner", href: "/tools/budget-planner", desc: "Find room to clear dues faster" },
            { title: "Loans hub", href: "/loans", desc: "How lenders set rates and limits" },
          ],
        },
        {
          title: "Credit terms explained",
          columns: 3,
          links: [
            { title: "CIBIL score", href: "/glossary/cibil-score", desc: "The score from TransUnion CIBIL" },
            { title: "Credit report", href: "/glossary/credit-report", desc: "The full record behind the score" },
            { title: "Credit utilisation", href: "/glossary/credit-utilization", desc: "How much of your card limit you use" },
            { title: "FOIR", href: "/glossary/foir", desc: "The share of income going to EMIs" },
            { title: "Loan default", href: "/glossary/loan-default", desc: "What happens when payments stop" },
            { title: "Secured vs unsecured loan", href: "/glossary/secured-vs-unsecured-loan", desc: "Loans with and without collateral" },
          ],
        },
      ]}
      intro="Check your report first, then use the plan below. Most of the work is paying on time and using less of your card limit."
      bodyMarkdown={CREDIT_BODY}
      faqs={CREDIT_FAQS}
      relatedHubs={[
        { title: "Loans", href: "/loans" },
        { title: "Budgeting", href: "/budgeting" },
        { title: "Credit cards", href: "/blog/best-credit-cards-india-2026" },
        { title: "Savings", href: "/savings" },
      ]}
    />
  );
}
