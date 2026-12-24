import type { Post } from "./data";

// Seasonal high-intent pillar: ITR filing season peaks in July (31 July due
// date). Targets the "which ITR form" cluster and links into the tax
// calculators. Accurate for AY 2026-27 (the return for FY 2025-26).
export const itrGuide: Post[] = [
  {
    slug: "which-itr-form-should-i-file",
    title: "Which ITR Form Should You File? ITR-1, 2, 3 or 4 Explained",
    metaTitle: "Which ITR Form Should I File? ITR-1, 2, 3 or 4",
    excerpt:
      "Salary up to ₹50 lakh with no share sales is usually ITR-1. Short-term gains mean ITR-2, and business income means ITR-3 or ITR-4. See the rules.",
    category: "Tax",
    readMinutes: 3,
    keyTakeaways: [
      "ITR-1 is for residents with income up to ₹50 lakh from salary, up to two houses and interest.",
      "Any short-term gain on shares or funds needs ITR-2.",
      "Freelance or business income needs ITR-3, or ITR-4 for the presumptive scheme.",
    ],
    faq: [
      { q: "Which form do I use if I changed jobs?", a: "Changing jobs does not change the form. Add the salary from both Form 16s. ITR-1 still works if you meet its other conditions." },
      { q: "Which form is for rental income?", a: "ITR-1 covers up to two house properties. Use ITR-2 if you own more or have a house property loss to carry forward." },
    ],
    date: "Jul 22, 2026",
    updated: "Dec 24, 2026",
    keywords: [
      "which itr form should i file",
      "itr 1 or itr 2",
      "itr form for salaried",
      "how to file itr",
      "itr filing last date",
    ],
    art: { variant: "card", palette: "deep" },
    bodyMarkdown:
      `File ITR-1 if you are a resident with income up to ₹50 lakh from salary or pension, up to two house properties and interest. File ITR-2 if you have capital gains beyond the small ITR-1 limit, foreign assets or income above ₹50 lakh. File ITR-3 for business or freelance income, or ITR-4 if you use the presumptive scheme.

## ITR form by type of income (AY 2026-27)

| Your income | Form |
| --- | --- |
| Salary, pension, interest, up to two houses, total up to ₹50 lakh | ITR-1 |
| The above plus long-term equity gains up to ₹1.25 lakh, no losses to carry forward | ITR-1 |
| Any short-term capital gain, or long-term equity gains above ₹1.25 lakh | ITR-2 |
| Income above ₹50 lakh, foreign assets, unlisted shares or a directorship | ITR-2 |
| Non-resident with no business income | ITR-2 |
| Crypto gains and no business income | ITR-2 |
| Business, freelancing, F&O or intraday trading | ITR-3 |
| Presumptive income (44AD, 44ADA, 44AE), total up to ₹50 lakh | ITR-4 |

## ITR-1 (Sahaj): most salaried people

ITR-1 is only for resident individuals. You can also have agricultural income up to ₹5,000. You cannot use it if you are a company director, hold unlisted shares, have foreign assets or income, or want to carry forward a loss.

## ITR-2: capital gains and higher incomes

You need ITR-2 if you sold shares or mutual funds at a short-term gain, even a small one. A mutual fund switch also counts as a sale. The [capital gains calculator](/calculators/capital-gains) separates short-term and long-term gains.

## ITR-3 and ITR-4: business and freelance income

ITR-4 is the shorter form for people who declare income at a fixed percentage of receipts. ITR-3 is for those who report actual profit from their books, or who trade in F&O. You also need ITR-3 if you have presumptive income along with short-term capital gains, because ITR-4 does not accept them.

## A common mistake: ITR-1 after selling shares

Many salaried people file ITR-1 from habit in a year when they redeemed a mutual fund. That can make the return defective. Check the capital gains statement from your broker or fund registrar, not only Form 16, before you choose.

## Which form to use if you are filing late

A belated return for FY 2025-26 uses the same forms and can be filed until 31 December 2026. Choose section 139(4) as the filing type. If you already filed in the wrong form, submit a revised return in the correct one. Our guides cover [how to file a belated return](/blog/how-to-file-belated-return) and [belated vs revised returns](/blog/belated-vs-revised-itr-31-december-2026-deadline).

## Documents to keep ready

- Form 16, AIS and Form 26AS
- Bank interest certificates
- Capital gains statement, if you sold anything
- Loan and investment proofs, if you filed on time and use the old regime

After submitting, [e-verify the return](/blog/how-to-e-verify-itr) within 30 days.`,
  },
];
