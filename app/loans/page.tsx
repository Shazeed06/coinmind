import type { Metadata } from "next";
import HubPage from "@/components/HubPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Loans in India: Rates, EMI, Eligibility and Prepayment" },
  description: "How loans work in India: what sets your rate, how much a lender will approve, what 8.5% costs over 20 years, and how prepaying cuts interest.",
  alternates: { canonical: `${site.url}/loans` },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: `${site.url}/loans`,
    siteName: "CoinMind",
    title: "Loans in India: Rates, EMI, Eligibility and Prepayment",
    description: "How loans work in India: what sets your rate, how much a lender will approve, what 8.5% costs over 20 years, and how prepaying cuts interest.",
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "CoinMind" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Loans in India: Rates, EMI, Eligibility and Prepayment",
    description: "How loans work in India: what sets your rate, how much a lender will approve, what 8.5% costs over 20 years, and how prepaying cuts interest.",
    images: ["/opengraph-image.png"],
  },
};

const LOANS_BODY = `
## Loan types in India compared

A loan backed by an asset costs less, because the lender can sell the asset if you stop paying. An unsecured loan is priced on your income and credit score.

| Loan | Security | Usual length | What it tends to cost |
| --- | --- | --- | --- |
| Home loan | The property | Up to 30 years | Lowest. SBI starts at 8.00%, HDFC Bank at 8.60% and ICICI Bank at 9.25% (December 2026) |
| Loan against property | The property | Up to 15 years or so | Above a home loan |
| Education loan | Often needed for larger amounts | Course period plus up to 15 years | Varies by college and course |
| Car loan | The car | Up to 7 years | Between a home loan and a personal loan |
| Gold loan | Your gold | Up to 1 year if repaid in one go | Varies widely by lender |
| Personal loan | None | Usually 1 to 5 years | Well above secured loans |
| Unpaid credit card balance | None | No fixed end | Highest. Often 3% to 3.75% a month, or 36% to 45% a year |

The gap is large. ₹5 lakh repaid over five years costs ₹1.23 lakh in interest at 9%, ₹1.98 lakh at 14% and ₹7.03 lakh at 42%.

## How much loan can you get

Lenders look at four things.

- **FOIR, your EMIs as a share of take-home pay.** Many lenders stop near 50%, though each sets its own limit. On ₹1 lakh a month with ₹15,000 of existing EMIs, a 50% limit leaves room for a new EMI of ₹35,000. That supports about ₹40.3 lakh at 8.5% for 20 years.
- **Credit score.** A score of 750 or more usually gets the better rates. The [credit score hub](/credit-score) explains how to raise yours.
- **Steady income.** Salaried applicants show payslips and Form 16. Self-employed applicants usually need two to three years of tax returns.
- **Loan to value.** RBI caps home loans at 90% of the property value for loans up to ₹30 lakh, 80% for ₹30 lakh to ₹75 lakh, and 75% above that. Stamp duty and registration are normally yours to pay.

The [home loan eligibility calculator](/calculators/home-loan-eligibility) puts these together. A lender's limit is not a budget: many households find 40% of take-home pay is already tight.

## Compare the APR, not the EMI

A longer loan always has a smaller EMI and a bigger cost. For ₹50 lakh at 8.5%:

| Loan length | EMI | Total interest |
| --- | --- | --- |
| 15 years | ₹49,237 | ₹38.6 lakh |
| 20 years | ₹43,391 | ₹54.1 lakh |
| 25 years | ₹40,261 | ₹70.8 lakh |
| 30 years | ₹38,446 | ₹88.4 lakh |

The annual percentage rate (APR) adds processing fees and other charges to the interest rate. Lenders must show it in the Key Facts Statement for retail loans. Ask for that statement from each lender and compare the APRs. Check also for insurance added to the loan amount, because you would pay interest on that premium for years.

## What a repo rate change does to your loan

Most new floating home loans from banks are tied to the RBI repo rate and reset at least once every three months. The repo rate rose from 5.25% to 5.50% on 7 October 2026 and to 6.00% on 4 December 2026. The [repo rate history](/research/rbi-repo-rate-history) lists every change.

If a home loan rate rises by the same 0.75 points, from 7.25% to 8.00%, the EMI on ₹50 lakh for 20 years goes from ₹39,519 to ₹41,822.

When rates rise, RBI says the lender must tell you and let you choose a higher EMI, a longer loan, or a mix of both. A longer loan feels easier but costs more. A higher EMI keeps the end date.

## How much prepaying saves

In the first five years of that ₹50 lakh loan, 77% of what you pay is interest. This is why early prepayments save the most.

| Action on a ₹50 lakh, 8.5%, 20-year loan | Loan ends in | Interest saved |
| --- | --- | --- |
| No prepayment | 20 years | None |
| One extra EMI every year | 16 years 9 months | ₹10.3 lakh |
| ₹5 lakh paid at the end of year 3 | 16 years 7 months | ₹13.2 lakh |
| EMI raised 5% every year | 12 years 3 months | ₹19.5 lakh |

**Charges:** for floating-rate loans to individuals for non-business use, sanctioned or renewed from 1 January 2026, RBI bars prepayment charges. Fixed-rate loans can still carry one, so read the loan agreement.

**Tax changes the answer a little.** In the old regime you can deduct up to ₹2 lakh of home loan interest a year on a house you live in. In the 30% slab that saves ₹62,400, which brings the first-year cost of a ₹50 lakh loan from 8.5% to about 7.25%. The new regime gives no deduction for a house you live in.

If you have a bonus or other one-time amount, compare the interest saved with the [lumpsum calculator](/calculators/lumpsum), or read [prepay or invest](/comparisons/loan-prepayment-vs-investing).

## Which loan to clear first

Pay the minimum on every loan, then send all extra money to the one with the highest rate. This costs the least overall. For most people the order is credit card balance, personal loan, car loan, then home loan. Some prefer to clear the smallest balance first because it feels like progress. That costs a little more.

Keep an emergency fund before you prepay. Money paid into a loan is hard to get back.

## Before you sign

- Ask for the Key Facts Statement and check the APR.
- Check if the quoted rate is flat or reducing balance. A 10% flat rate costs far more than 10% reducing.
- Apply to one or two lenders at a time. Each application adds a hard enquiry to your credit report.
- After the last payment, collect the no-dues certificate and any original property papers. Then check that your credit report says "closed".
- See that the EMI fits your monthly plan, using the [budgeting hub](/budgeting).
`;

const LOANS_FAQS = [
  {
    q: "Can I transfer my home loan to another bank for a lower rate?",
    a: "Yes. This is called a balance transfer. The new bank pays off the old loan and you continue with the new one. Compare the interest saved with the new processing fee, legal and valuation charges. It helps most when many years remain and the rate gap is 0.5 percentage points or more.",
  },
  {
    q: "What happens if I miss an EMI?",
    a: "The lender usually charges a penalty and reports the delay to the credit bureaus, which can lower your score. If payments stay overdue for 90 days, the loan is classed as non-performing and recovery can begin. If you expect trouble, contact the lender early and ask about restructuring.",
  },
  {
    q: "Does a joint home loan increase the amount I can borrow?",
    a: "Usually, because the lender counts both incomes. Both borrowers are responsible for the full loan, and a missed EMI affects both credit reports. In the old tax regime, each co-owner who is also a co-borrower can claim deductions separately.",
  },
  {
    q: "Is an education loan's interest tax deductible?",
    a: "In the old regime, yes. The interest is deductible without an upper limit for up to eight years, starting from the year you begin repaying. The new regime does not allow it. The principal is not deductible in either regime.",
  },
  {
    q: "Is a pre-approved loan offer guaranteed?",
    a: "No. It means the bank thinks you may qualify from the data it already has. Final approval still depends on your documents, income and credit report, and the rate can change.",
  },
];

export default function Page() {
  return (
    <HubPage
      title="Loans in India: EMI, eligibility and prepayment"
      description="A ₹50 lakh home loan at 8.5% for 20 years has an EMI of ₹43,391 and costs ₹54.1 lakh in interest, more than the loan itself. Three things decide whether a loan is affordable: the total interest, the yearly rate including fees, and how much of your income goes to EMIs."
      badge="Loans Hub"
      kind="loans"
      sections={[
        {
          title: "Loan calculators",
          columns: 3,
          links: [
            { title: "EMI Calculator", href: "/calculators/emi", desc: "Monthly payment, total interest and yearly schedule for any loan" },
            { title: "Home Loan Eligibility Calculator", href: "/calculators/home-loan-eligibility", desc: "How much you may be able to borrow on your salary" },
            { title: "Personal Loan EMI Calculator", href: "/calculators/personal-loan-emi", desc: "EMI and total cost over one to five years" },
            { title: "Car Loan EMI Calculator", href: "/calculators/car-loan-emi", desc: "EMI after your down payment" },
            { title: "Education Loan EMI Calculator", href: "/calculators/education-loan-emi", desc: "Repayment including the study-period break" },
            { title: "Rent vs Buy Calculator", href: "/calculators/rent-vs-buy", desc: "Buying a home against renting and investing the difference" },
          ],
        },
        {
          title: "Loan guides",
          columns: 2,
          links: [
            { title: "Prepay the loan or invest?", href: "/comparisons/loan-prepayment-vs-investing", desc: "The same ₹5 lakh used both ways, after tax" },
            { title: "December 2026 repo rate rise", href: "/blog/rbi-repo-rate-december-2026-emi-fd-impact", desc: "What the move to 6.00% does to your EMI" },
            { title: "Personal loan vs credit card", href: "/blog/personal-loan-vs-credit-card", desc: "Which costs less for the amount you need" },
            { title: "Flat vs reducing balance rate", href: "/blog/flat-vs-reducing-balance-interest", desc: "Why a low flat rate can be the dearer loan" },
            { title: "Home loan tax benefit", href: "/blog/home-loan-tax-benefit", desc: "What you can still claim in each tax regime" },
            { title: "Gold loan guide", href: "/blog/gold-loan-guide-india", desc: "How much you can borrow and what happens on default" },
          ],
        },
        {
          title: "Loan terms explained",
          columns: 3,
          links: [
            { title: "EMI", href: "/glossary/emi", desc: "The fixed monthly loan payment" },
            { title: "FOIR", href: "/glossary/foir", desc: "The share of income already going to EMIs" },
            { title: "Amortisation", href: "/glossary/amortisation", desc: "How each EMI splits into interest and principal" },
            { title: "CIBIL score", href: "/glossary/cibil-score", desc: "The score most lenders check first" },
            { title: "Secured vs unsecured loan", href: "/glossary/secured-vs-unsecured-loan", desc: "What the lender can take if you stop paying" },
          ],
        },
      ]}
      intro="Start with a calculator below. Then use the sections on eligibility, floating rates and prepayment to compare offers."
      bodyMarkdown={LOANS_BODY}
      faqs={LOANS_FAQS}
      relatedHubs={[
        { title: "Credit score", href: "/credit-score" },
        { title: "Budgeting", href: "/budgeting" },
        { title: "Investing", href: "/investing" },
        { title: "Savings", href: "/savings" },
      ]}
    />
  );
}
