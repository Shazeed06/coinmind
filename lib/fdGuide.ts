import type { Post } from "./data";

// "How it's calculated" finance guides added 2026-07-19. Kept in a separate
// module so the large markdown bodies don't bloat data.ts; spread into `posts`
// there alongside morePosts.
export const fdGuide: Post[] = [
  {
    slug: "how-fd-interest-is-calculated",
    title: "How FD Interest Is Calculated: Formula and Examples",
    metaTitle: "How FD Interest Is Calculated: Formula With Examples",
    excerpt:
      "Banks compound FD interest every quarter: A = P(1 + r/4)^(4t). ₹1 lakh at 6.5% becomes ₹1,06,660 in a year. See payout options, short terms and TDS.",
    category: "Savings",
    readMinutes: 3,
    keyTakeaways: [
      "Most banks compound FD interest every quarter.",
      "₹1,00,000 at 6.5% becomes ₹1,06,660 in one year.",
      "TDS of 10% applies above ₹50,000 of interest a year, or ₹1 lakh for senior citizens.",
    ],
    faq: [
      { q: "Does a longer FD always pay a higher rate?", a: "No. Banks often pay the most for terms of about two to three years. SBI pays 6.65% for two to three years but 6.05% for five years or more." },
      { q: "How much more do senior citizens get?", a: "At SBI it is 0.50 percentage points more for most terms and 1 point more for five years or longer. Other banks set their own extra." },
    ],
    date: "Jul 19, 2026",
    updated: "Dec 24, 2026",
    keywords: [
      "how is fd interest calculated",
      "fd interest calculation",
      "fixed deposit interest formula",
      "fd compound interest",
      "cumulative vs non cumulative fd",
    ],
    art: { variant: "coins", palette: "brass" },
    bodyMarkdown:
      `Most Indian banks compound fixed deposit interest every quarter. The formula is A = P × (1 + r ÷ 4)^(4 × t), where P is the deposit, r the yearly rate and t the years. ₹1,00,000 at 6.5% becomes ₹1,06,660 after one year, so you earn ₹6,660 rather than the ₹6,500 that simple interest would give.

## FD interest formula, step by step

For ₹1,00,000 at 6.5% for one year:

1. Quarterly rate: 6.5% ÷ 4 = 1.625%.
2. Number of quarters: 4.
3. Maturity value: ₹1,00,000 × (1.01625)^4 = ₹1,06,660.
4. Interest: ₹6,660.

Because interest earns interest, the real yearly yield is 6.66%.

## FD maturity examples

| Deposit | Rate | Term | Maturity value | Interest |
| --- | --- | --- | --- | --- |
| ₹1,00,000 | 6.50% | 1 year | ₹1,06,660 | ₹6,660 |
| ₹1,00,000 | 6.65% | 2 years | ₹1,14,100 | ₹14,100 |
| ₹1,00,000 | 6.30% | 3 years | ₹1,20,626 | ₹20,626 |
| ₹1,00,000 | 6.05% | 5 years | ₹1,35,018 | ₹35,018 |

The rates are SBI's for the general public, from its [official rate page](https://sbi.co.in/web/interest-rates/deposit-rates/retail-domestic-term-deposits) effective 15 December 2026. Try any amount on the [FD calculator](/calculators/fd).

## Short FDs use simple interest

For terms below six months, banks usually pay simple interest for the exact number of days. The formula is P × r × days ÷ 365. For example, ₹1,00,000 at 5.20% for 120 days earns about ₹1,710.

## Cumulative vs payout FD

| Type | Interest goes to | Total interest |
| --- | --- | --- |
| Cumulative | Added to the deposit, paid at maturity | Highest |
| Quarterly payout | Your savings account | Lower, no compounding |
| Monthly payout | Your savings account | Slightly lower still, as the bank discounts it |

## Interest if you break an FD early

The bank does not pay the rate you booked. It pays the rate for the time the deposit actually ran, less a penalty. If you booked three years at 6.30% and close after one year, the bank looks up its one-year rate on the booking date and subtracts the penalty.

## TDS and tax on FD interest

FD interest is taxed at your slab rate every year, even in a cumulative FD that has paid you nothing yet. The bank deducts 10% TDS if interest from that bank is above ₹50,000 in a year, or ₹1,00,000 for senior citizens. The rate is 20% if the bank does not have your PAN. If your tax for the year is nil, give Form 121. It replaced Forms 15G and 15H.

## Is an FD safe?

DICGC insures up to ₹5 lakh per depositor per bank, including interest. Branches of one bank count together. For how joint accounts are counted, see this [guide to the ₹5 lakh deposit insurance limit](https://checkmatter.in/bank-deposit-insurance-india-dicgc-5-lakh-rule/).

If you can save monthly rather than all at once, compare [FD, RD and PPF](/blog/fd-vs-rd-vs-ppf). To decide how much to leave in the bank, see [savings account vs fixed deposit](/blog/savings-account-vs-fixed-deposit).`,
  },
  {
    slug: "how-emi-is-calculated",
    title: "How EMI Is Calculated: Formula and Worked Example",
    metaTitle: "How EMI Is Calculated: Formula With a ₹10 Lakh Example",
    excerpt:
      "EMI = P × r × (1+r)^n ÷ ((1+r)^n − 1). A ₹10 lakh loan at 9% for 20 years costs ₹8,997 a month. See how rate, term and part-payment change the total.",
    category: "Loans",
    readMinutes: 3,
    keyTakeaways: [
      "₹10 lakh at 9% for 20 years has an EMI of ₹8,997.",
      "In the first month, 83% of that EMI is interest.",
      "A longer term lowers the EMI but raises the total interest.",
    ],
    faq: [
      { q: "What happens if I miss an EMI?", a: "The lender adds a penal charge and may report the delay to credit bureaus. After 90 days overdue, the loan is classed as a non-performing asset." },
      { q: "Is it better to lower the EMI or the term after a part-payment?", a: "Lowering the term saves more interest. Lowering the EMI helps if your monthly budget is tight." },
    ],
    date: "Jul 19, 2026",
    updated: "Dec 24, 2026",
    keywords: [
      "how is emi calculated",
      "emi calculation formula",
      "emi formula",
      "how to calculate emi",
      "reducing balance emi",
    ],
    art: { variant: "chart", palette: "deep" },
    bodyMarkdown:
      `EMI is worked out with one formula: EMI = P × r × (1 + r)^n ÷ ((1 + r)^n − 1). P is the loan, r is the monthly interest rate and n is the number of months. For ₹10 lakh at 9% over 20 years, the EMI is ₹8,997 and you pay ₹21.59 lakh in total, of which ₹11.59 lakh is interest.

## EMI formula example: ₹10 lakh at 9% for 20 years

1. Monthly rate r = 9 ÷ 12 ÷ 100 = 0.0075.
2. Months n = 20 × 12 = 240.
3. (1.0075)^240 = 6.0092.
4. EMI = 10,00,000 × 0.0075 × 6.0092 ÷ 5.0092 = ₹8,997.

In Excel or Google Sheets, use =PMT(9%/12, 240, -1000000). The [EMI calculator](/calculators/emi) does the same.

## How each EMI splits into interest and principal

The EMI stays the same but its parts change. Interest is charged on the balance left, so it falls every month.

| Month | EMI | Interest | Principal | Balance left |
| --- | --- | --- | --- | --- |
| 1 | ₹8,997 | ₹7,500 | ₹1,497 | ₹9,98,503 |
| 2 | ₹8,997 | ₹7,489 | ₹1,508 | ₹9,96,994 |
| 3 | ₹8,997 | ₹7,477 | ₹1,520 | ₹9,95,474 |

In the first month, 83% of the EMI is interest. That is why a part-payment early in the loan saves far more than one near the end.

## How the loan term changes the cost

₹10 lakh at 9%:

| Term | EMI | Total interest |
| --- | --- | --- |
| 10 years | ₹12,668 | ₹5,20,109 |
| 15 years | ₹10,143 | ₹8,25,680 |
| 20 years | ₹8,997 | ₹11,59,342 |
| 25 years | ₹8,392 | ₹15,17,589 |

Going from 20 to 25 years lowers the EMI by ₹605 a month but adds about ₹3.58 lakh of interest.

## How the interest rate changes the EMI

| Rate | EMI on ₹10 lakh, 20 years |
| --- | --- |
| 8% | ₹8,364 |
| 9% | ₹8,997 |
| 10% | ₹9,650 |

When a floating rate rises, the lender may raise the EMI or add months. RBI requires lenders to offer you the choice. See [what the December 2026 rate rise does to EMIs](/blog/rbi-repo-rate-december-2026-emi-fd-impact).

## Costs that are not in the EMI

Processing fee, legal charges, insurance and GST on fees are extra. The Key Facts Statement from the lender shows the APR, which includes them. Also check that the rate is on a reducing balance. A [flat rate costs much more](/blog/flat-vs-reducing-balance-interest) for the same number.

## Three ways to lower total interest

- Pick the shortest term whose EMI you can afford.
- Make part-payments in the early years. Lenders cannot charge for this on floating-rate loans to individuals for personal use.
- Compare offers by APR, not by EMI alone.`,
  },
];
