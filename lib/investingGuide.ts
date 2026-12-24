import type { Post } from "./data";

// SEO/AEO pillar article targeting the high-volume "how to start investing in
// India" cluster. Deeply internal-linked to CoinMind's own investing
// calculators (which carry the demat affiliate CTA), so it doubles as a
// topical-authority hub and a monetisation funnel.
export const investingGuide: Post[] = [
  {
    slug: "how-to-start-investing-in-india",
    title: "How to Start Investing in India: Steps in the Right Order",
    metaTitle: "How to Start Investing in India: 6 Steps for Beginners",
    excerpt:
      "Start with an emergency fund and insurance, clear costly debt, then invest by goal. See the steps, which product fits which time frame and sample growth.",
    category: "Investing",
    readMinutes: 3,
    keyTakeaways: [
      "Build an emergency fund, buy insurance and clear costly debt first.",
      "Choose each product by when you need the money.",
      "Review once a year and move money for near goals out of equity.",
    ],
    faq: [
      { q: "How much of my salary should I invest?", a: "A common starting point is 20% of in-hand pay, but any fixed amount is better than waiting. Start with what you can keep up for a year." },
      { q: "Is it safe to invest through an app?", a: "Check that the company is registered with SEBI and that your units or shares show up in your CDSL, NSDL or CAS statement. The holding is then in your name, not the app's." },
    ],
    date: "Jul 19, 2026",
    updated: "Dec 24, 2026",
    keywords: [
      "how to start investing in india",
      "investing for beginners india",
      "how to start sip",
      "how to invest in mutual funds",
      "best investment for beginners",
    ],
    art: { variant: "chart", palette: "brass" },
    bodyMarkdown:
      `Start investing in this order: keep three to six months of expenses in the bank, buy health and term insurance if people depend on you, clear costly debt such as card dues, and then invest by goal. Money needed within three years goes in deposits. Money for seven years or more can go partly in equity through a monthly SIP.

## Step 1: build an emergency fund

Keep three to six months of expenses in a savings account and a short fixed deposit. Without it, one hospital bill can force you to sell an investment at a loss. The [emergency fund guide](/blog/emergency-fund-guide) shows how to size it.

## Step 2: cover the big risks

Buy health insurance for the family. Add [term life insurance](/blog/term-insurance-guide-india) if anyone depends on your income. These are costs, not investments, but they protect everything that follows.

## Step 3: clear costly debt

Card debt can cost more than 40% a year. No investment is likely to match that, so pay it off first. A home loan at 8% to 9% is different, and you can invest alongside it.

## Step 4: match the product to the date

| When you need the money | Products that fit |
| --- | --- |
| Under 1 year | Savings account, short FD, liquid fund |
| 1 to 3 years | FD, recurring deposit |
| 3 to 7 years | FD, debt or hybrid funds |
| 7 years or more | Equity index funds or diversified equity funds |
| 15 years or more, no risk to capital | PPF |
| Retirement | EPF, NPS, PPF, equity funds |

## Step 5: open the accounts you need

- **Mutual funds:** complete KYC once with PAN and address proof. No demat account is needed.
- **Shares and ETFs:** open a demat and trading account with a SEBI-registered broker. See [how to open a demat account](/blog/how-to-open-demat-account).
- **PPF:** open through your bank or post office.

## Step 6: automate and review once a year

Set the SIP for the day after payday. Raise it when your salary goes up. Once a year, check that each investment still fits its goal, and move money for a near goal out of equity.

## What a monthly investment could become

| ₹5,000 a month for | At 8% | At 10% | At 12% |
| --- | --- | --- | --- |
| 15 years | ₹17.4 lakh | ₹20.9 lakh | ₹25.2 lakh |
| 25 years | ₹47.9 lakh | ₹66.9 lakh | ₹94.9 lakh |

These are examples at fixed rates. Real returns change every year and equity can fall. Test your own figures on the [SIP calculator](/calculators/sip) or work back from a target on the [goal calculator](/calculators/goal).

## Mistakes that cost beginners

- Investing on tips from social media groups. Check that an adviser is registered with SEBI.
- Mixing insurance and investment without comparing the return.
- Stopping a SIP when the market falls.
- Paying for F&O trading courses. SEBI found that 93% of individual F&O traders lost money between FY 2021-22 and FY 2023-24.

Only have a small amount? Read [how to start investing with ₹500](/blog/how-to-start-investing-500-rs).`,
  },
];
