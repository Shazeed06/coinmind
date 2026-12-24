// Programmatic Finance + AI glossary.
//
// Each term becomes a statically-generated page at /glossary/<slug> (see
// app/glossary/[slug]/page.tsx) plus a row on the /glossary index. The `short`
// is a tight 1-2 sentence definition written to be lifted verbatim into Google
// AI Overviews and cited by ChatGPT/Perplexity (AEO/GEO), so keep it accurate
// and self-contained (max 160 chars for the meta description). `bodyMarkdown` is
// prose rendered by components/ArticleMarkdown.tsx. It supports ## headings,
// paragraphs, **bold** and inline links to internal routes, plus pipe tables.

export type GlossaryCategory = "Investing" | "Tax" | "Credit" | "Banking" | "AI" | "Crypto";

/** One People-Also-Ask style question and its 40-70 word answer. */
export type GlossaryFaq = {
  q: string;
  a: string;
};

export type GlossaryTerm = {
  slug: string;
  term: string;
  category: GlossaryCategory;
  /** 1-2 sentence plain-English definition: the AEO snippet target (max 160 chars). */
  short: string;
  /** Long-form explainer: ## headings, paragraphs, **bold**, [links], bullet lists and pipe tables. */
  bodyMarkdown: string;
  /** Only questions the body does not already answer; rendered on-page and emitted as FAQPage JSON-LD. */
  faq: GlossaryFaq[];
  /** Slugs of other glossary terms to cross-link. */
  related: string[];
  /** Optional link to a real calculator/tool/guide most relevant to the term. */
  relatedHref?: string;
  /** Button label for relatedHref. */
  relatedLabel?: string;
};

/**
 * Acronym expansions. GSC shows "<term> full form" is one of the highest-volume
 * query shapes in India (e.g. "sip full form" ~228 impressions, "etf full form"
 * ~216). The glossary page uses these to put "Full Form" + the expansion in the
 * title, H1 and quick answer for any term whose slug is listed here, which
 * targets the "full form" and "meaning" queries together. Keyed by slug; a slug
 * not present simply keeps the generic "What is X?" treatment.
 */
export const FULL_FORMS: Record<string, string> = {
  sip: "Systematic Investment Plan",
  etf: "Exchange-Traded Fund",
  nav: "Net Asset Value",
  ppf: "Public Provident Fund",
  epf: "Employees' Provident Fund",
  nps: "National Pension System",
  elss: "Equity Linked Savings Scheme",
  nsc: "National Savings Certificate",
  ipo: "Initial Public Offering",
  foir: "Fixed Obligation to Income Ratio",
  cagr: "Compound Annual Growth Rate",
  xirr: "Extended Internal Rate of Return",
  emi: "Equated Monthly Instalment",
  gst: "Goods and Services Tax",
  tds: "Tax Deducted at Source",
  hra: "House Rent Allowance",
  ulip: "Unit Linked Insurance Plan",
  swp: "Systematic Withdrawal Plan",
  "demat-account": "Dematerialised Account",
};

/** Display order for the index page and category grouping. */
export const GLOSSARY_CATEGORIES: GlossaryCategory[] = [
  "Investing",
  "Tax",
  "Credit",
  "Banking",
  "AI",
  "Crypto",
];

export const GLOSSARY: GlossaryTerm[] = [
  // -- Investing ----------------------------------------------------------
  {
    slug: "sip",
    term: "SIP",
    category: "Investing",
    short:
      "A SIP invests a fixed amount in a mutual fund at regular intervals, usually monthly. Each instalment buys units at that day's price (NAV).",
    bodyMarkdown: `A SIP is a way to invest a fixed amount in a [mutual fund](/glossary/mutual-fund) at regular intervals, usually every month. The money is debited from your bank account on a set date and buys fund units at that day's price. For example, ₹5,000 a month buys 100 units when the price is ₹50 and 125 units when it is ₹40.

## How a SIP actually works

On your chosen date, the money leaves your account and buys units at that day's [NAV](/glossary/nav), the fund's per-unit price. If the NAV is ₹50, your ₹5,000 buys 100 units. If markets have fallen and the NAV is ₹40, the same ₹5,000 buys 125 units. Your unit count grows every month, and what those units are worth depends on where the fund's holdings are priced when you eventually sell.

There is no lock-in on an open-ended equity fund, with one exception: an [ELSS](/glossary/elss) tax-saving fund locks each instalment for three years from the date it was invested.

## Rupee cost averaging, with real numbers

Suppose you invest ₹6,000 a month for three months and the NAV moves ₹100, then ₹75, then ₹120. You buy 60 units, then 80 units, then 50 units: 190 units for ₹18,000, an average cost of about ₹94.74 per unit. But the simple average of the three prices is ₹98.33. You paid less than the average price, without predicting anything, purely because a fixed rupee amount automatically buys more units when prices are low. That is [rupee cost averaging](/glossary/rupee-cost-averaging).

It does not protect you from a market that falls and stays down. It protects you from the far more common problem of investing everything on one unlucky day.

## What a SIP can realistically grow to

A ₹5,000 monthly SIP, if it earned 12% a year, would be worth roughly ₹11.6 lakh after 10 years against ₹6 lakh invested. Stretch it to 20 years and it reaches about ₹50 lakh against ₹12 lakh invested. Doubling the time did not double the outcome. It more than quadrupled it, because [compound interest](/glossary/compound-interest) does most of its work late.

Treat 12% as an assumption, not a promise. Equity returns are not smooth or guaranteed, and a decade that averages 12% will still contain years of double-digit losses. Our [SIP calculator](/calculators/sip) lets you test more conservative rates, which is a healthier way to plan.

## SIP or lump sum?

If the money arrives monthly from a salary, the question does not really exist. A SIP is simply how you invest income as it comes. The comparison only matters when you are holding a lump sum, from a bonus or a maturity, and wondering whether to deploy it at once or spread it out.

Mathematically, investing a lump sum immediately wins more often than not, because markets rise over most long periods and money invested earlier compounds longer. Behaviourally, staggering it hurts far less when the market drops the following week. Our guide on [SIP vs lump sum](/blog/sip-vs-lumpsum) works through both cases.

## How to start one

You need a PAN, a bank account and completed KYC. From there you can start directly on a fund house's own website, through a broker or investment app, or via a registered mutual fund distributor. You choose the fund, the amount, the date and the frequency, and set up a mandate that lets the fund debit your account each month.

Start with an amount you will not be tempted to stop during a bad quarter. ₹1,000 sustained for a decade beats ₹10,000 abandoned after eight months.

## Where people go wrong

The most expensive mistake is stopping a SIP when markets fall. Those are precisely the instalments that buy the most units, and cancelling them converts a temporary decline into a permanent loss of the recovery.

The second is chasing last year's best-performing fund each year, which reliably buys high. The third is running a SIP with no goal and no horizon, so there is nothing to hold on to when the value dips. Decide upfront what the money is for and when you need it, then let the automation do its job.`,
    faq: [
      {
        q: "What is the minimum amount to start a SIP in India?",
        a: "Most Indian fund houses accept SIPs from ₹500 a month, and several now allow ₹100 on selected schemes. The minimum is set by the fund, not by regulation, so it varies. Check the scheme information document before assuming a figure, and pick an amount you can sustain for years.",
      },
      {
        q: "Can I stop or pause my SIP anytime?",
        a: "Yes. An open-ended fund SIP can be cancelled or paused online with no exit penalty, though most platforms need a few working days notice before the next debit date. The exception is ELSS, where each instalment already invested stays locked for three years even after you stop.",
      },
      {
        q: "Is SIP better than a fixed deposit?",
        a: "They answer different questions. An FD guarantees a return and suits money you need within one to three years. An equity SIP has no guarantee and can fall in value, but over ten years or more it has historically delivered considerably higher returns. Horizon, not preference, should decide.",
      },
      {
        q: "Do I need a demat account for a SIP?",
        a: "No. Mutual fund units are held in a statement of account with the registrar, so a PAN, a bank account and completed KYC are enough. A demat account is only needed if you want to hold units in demat form or buy ETFs, which trade on an exchange.",
      },
      {
        q: "How is SIP return taxed in India?",
        a: "Each instalment counts as a separate purchase. For equity funds, units sold within 12 months are taxed at 20%. Units held longer are taxed at 12.5% on gains above ₹1.25 lakh a year. Debt fund gains are taxed at your slab rate.",
      },
      {
        q: "What happens if my SIP debit fails?",
        a: "One failed debit is not a default. The instalment is simply missed, your bank may levy a mandate bounce charge, and the SIP continues next month. Most fund houses cancel the SIP only after three or so consecutive failures, and you can restart it at any time.",
      },
    ],
    related: ["mutual-fund", "rupee-cost-averaging", "lumpsum", "compound-interest"],
    relatedHref: "/calculators/sip",
    relatedLabel: "SIP Calculator",
  },
  {
    slug: "mutual-fund",
    term: "Mutual Fund",
    category: "Investing",
    short:
      "A mutual fund pools money from many people and invests it in shares, bonds or both. You own units, and each unit's price is called the NAV.",
    bodyMarkdown: `A mutual fund is a pool of money from many investors that a fund manager invests in shares, bonds or other assets. You own units of the fund, not the shares themselves. The price of one unit is the [NAV](/glossary/nav), and it rises or falls with what the fund holds.

In India every mutual fund is run by an asset management company registered with SEBI, and the money itself sits with a separate custodian and trustee. That structure matters: if a fund house were to fail, your units are not part of its balance sheet.

## How the money actually moves

Say you invest ₹10,000 in an equity fund whose NAV that day is ₹25. You are allotted 400 units. The fund manager pools your money with everyone else's and buys shares according to the scheme's mandate.

If the portfolio rises 10% over the next year, the NAV moves to roughly ₹27.50 and your 400 units are worth ₹11,000. You have not received any cash. The gain sits in the unit price until you redeem. When you do redeem, the fund sells assets, credits your bank account, and the profit becomes a taxable [capital gain](/glossary/capital-gains).

## The main types you will meet

- **Equity funds** hold shares. Highest long-term potential, highest short-term swings. Sub-categories include large cap, mid cap, small cap, flexi cap and sector funds.
- **Debt funds** hold bonds, treasury bills and money market instruments. Steadier, but not risk-free: they can fall when interest rates rise or an issuer defaults.
- **Hybrid funds** mix equity and debt. A [balanced advantage fund](/glossary/balanced-advantage-fund) changes the mix as markets move.
- **Index funds and ETFs** simply track an index instead of picking stocks, which is why their fees are so much lower. See [index fund](/glossary/index-fund) and [ETF](/glossary/etf).
- **[ELSS](/glossary/elss)** is an equity fund that also earns a Section 80C deduction, with a three year lock-in on each instalment.
- **Liquid and overnight funds** are used as a parking place for short-term money, often as part of an [emergency fund](/glossary/emergency-fund).

## Regular plan or direct plan

Every scheme comes in two versions holding exactly the same portfolio.

| | Regular plan | Direct plan |
| --- | --- | --- |
| Bought through | Distributor, agent, bank | Fund house or a direct platform |
| Commission built into fee | Yes | No |
| Typical extra annual cost | Roughly 0.5% to 1% | None |
| Advice included | Usually | You decide yourself |

On a ₹10 lakh holding, a 0.8% difference is ₹8,000 in year one and considerably more as the balance grows, because the fee is charged on the whole corpus every year. If you are comfortable choosing your own funds, the direct plan is simply the cheaper way to own the identical thing.

## What it costs and what it returns

The [expense ratio](/glossary/expense-ratio) is deducted from the fund's assets daily, so the NAV you see is already net of fees. There is no separate bill, which is exactly why the cost is so easy to ignore.

Some funds also charge an exit load, typically around 1%, if you redeem within a defined period such as one year. Read that before investing money you might need back quickly.

Published returns are historical and say nothing binding about the future. A fund that returned 22% over the last three years was very likely helped by a strong market, not only by skill.

## Common mistakes

- **Chasing last year's top performer.** Rankings reshuffle constantly, and buying the recent winner is usually buying high.
- **Owning eight funds that hold the same fifty stocks.** That is duplication, not diversification.
- **Judging a fund by NAV.** A ₹12 NAV is not cheaper than a ₹400 NAV. Only the percentage change matters.
- **Redeeming during a fall.** This converts a paper decline into a permanent loss.
- **Ignoring the horizon.** Equity money you need in eight months is in the wrong place.

You can invest through a [SIP](/glossary/sip) for regular monthly amounts or a one-time [lumpsum](/glossary/lumpsum) when you have a windfall, and returns are best measured with [XIRR](/glossary/xirr) rather than a simple percentage.`,
    faq: [
      {
        q: "Are mutual funds safe in India?",
        a: "They are tightly regulated by SEBI, and the assets are held by an independent custodian, so fraud risk at the fund house level is low. But safety of structure is not safety of value. Equity funds can and do fall sharply in a bad year, and no return is guaranteed.",
      },
      {
        q: "How much money do I need to start investing in mutual funds?",
        a: "Many schemes accept a lumpsum from ₹500 or ₹1,000, and SIPs commonly start at ₹500 a month with some as low as ₹100. You need a PAN, a bank account and completed KYC. A demat account is not required for regular mutual fund units.",
      },
      {
        q: "Can I lose all my money in a mutual fund?",
        a: "Losing everything is extremely unlikely because a fund holds dozens of securities and is regulated. Losing a large share of your value temporarily is entirely possible in equity funds, where 30% or more drawdowns have happened in past market cycles. Debt funds carry smaller but real credit and rate risk.",
      },
      {
        q: "How long should I stay invested in an equity mutual fund?",
        a: "Five years is usually treated as the minimum sensible horizon for equity, and seven to ten years is more comfortable. Shorter horizons expose you to the risk of having to sell during a downturn. For money needed within three years, a debt fund or a fixed deposit is a better fit.",
      },
      {
        q: "Do mutual funds pay dividends in India?",
        a: "Some schemes offer an IDCW option, formerly called the dividend option, which pays out part of the gains. The payout is not extra money: the NAV falls by the same amount, and the receipt is taxed at your slab rate. The growth option is usually the more tax-efficient default.",
      },
    ],
    related: ["sip", "nav", "etf", "index-fund", "demat-account", "direct-plan"],
    relatedHref: "/calculators/mutual-fund-returns",
    relatedLabel: "Mutual Fund Returns Calculator",
  },
  {
    slug: "ppf",
    term: "PPF",
    category: "Investing",
    short:
      "PPF is a 15-year government savings scheme that pays 7.1% a year, tax free. You can deposit ₹500 to ₹1.5 lakh in each financial year.",
    bodyMarkdown: `PPF, the Public Provident Fund, is a 15-year government savings scheme you can open at a post office or bank. It pays **7.1% a year** for October to December 2026, and the interest is tax free. You can deposit ₹500 to ₹1.5 lakh in a financial year.

## The rules that define the account

- **Deposit limits.** A minimum of ₹500 and a maximum of ₹1.5 lakh in a financial year, across all PPF accounts you hold. You can pay it in one go or in instalments.
- **One account per person.** You may also open one on behalf of a minor child, but the ₹1.5 lakh ceiling is combined, not doubled.
- **Term.** 15 financial years, counted from the end of the year in which you open it, which is why the account effectively runs a few months past 15 calendar years.
- **Extension.** After maturity you can extend in blocks of 5 years, with or without fresh contributions.
- **Interest rate.** Set by the Ministry of Finance each quarter and compounded annually. It is 7.1% for October to December 2026.

## Why the deposit date matters

Interest is calculated on the **lowest balance between the 5th and the last day of each month**. Deposit on the 6th and that month's contribution earns nothing for the month.

Paying your annual ₹1.5 lakh before the 5th of April, rather than in March of the following year, earns a full year of extra interest on that contribution. Over a 15 year account, that habit alone is worth a meaningful sum for zero extra money invested.

## A worked example

Suppose you deposit ₹1.5 lakh at the start of every financial year for 15 years, and the rate averages 7.1%.

You will have contributed ₹22.5 lakh. The maturity value works out to about **₹40.7 lakh**, of which about ₹18.2 lakh is interest, and none of it is taxed. Halve the contribution to ₹75,000 a year and the corpus lands near ₹20 lakh on ₹11.25 lakh invested.

Because the rate is reset quarterly, treat these figures as illustrations rather than promises. Run your own numbers in the [PPF calculator](/calculators/ppf).

## The EEE tax treatment

PPF sits in the small group of instruments taxed at Exempt-Exempt-Exempt:

- **Exempt on the way in:** contributions count toward the [Section 80C](/glossary/section-80c) deduction, subject to the overall ₹1.5 lakh cap shared with EPF, ELSS, life insurance premiums and the rest.
- **Exempt while growing:** the annual interest is not taxable and does not need to be declared as income.
- **Exempt on the way out:** the maturity amount is received tax-free.

One important caveat: the 80C deduction is available under the **old tax regime**. If you have opted for the new regime you still get tax-free interest and tax-free maturity, but not the deduction on the way in. That changes the arithmetic of whether PPF is the right 80C vehicle for you, so compare both regimes before deciding.

## Getting money out early

You cannot simply close a PPF account when you feel like it, but there are three routes:

- **Partial withdrawal** is allowed from the 7th financial year, capped at 50% of the balance at the end of the 4th preceding year or the previous year, whichever is lower.
- **Loan against the balance** is available between roughly the 3rd and 6th years, at a small spread over the PPF rate, repayable within a defined window.
- **Premature closure** is permitted after 5 years only for specified reasons such as serious illness or higher education, and it carries an interest penalty.

## Where PPF fits, and where it does not

PPF is excellent for the safe, long-horizon part of a portfolio: retirement money, a child's education fund, the ballast that lets you hold equity through a bad year without panicking.

It is a poor fit for an [emergency fund](/glossary/emergency-fund), because the money is not reachable. And relying on it alone for a 25 year goal is risky in a different way: a roughly 7% return is only a couple of points above typical [inflation](/glossary/inflation), so real growth is slow. Most people are better served pairing PPF with equity through [ELSS](/glossary/elss) or an index [SIP](/glossary/sip). See how it compares against fixed deposits and pension products in our [PPF vs FD vs NPS guide](/blog/ppf-vs-fd-vs-nps).`,
    faq: [
      {
        q: "What is the full form of PPF?",
        a: "PPF stands for Public Provident Fund. It is a government-backed long-term savings scheme with a 15-year lock-in, tax-free interest and Section 80C deductions, opened at a post office or an authorised bank.",
      },
      {
        q: "Can I open more than one PPF account?",
        a: "No. An individual is allowed one PPF account. You may additionally open one on behalf of a minor child, but the ₹1.5 lakh annual ceiling applies to your own and the minor's account combined. Duplicate accounts are typically frozen and earn no interest on the extra deposits.",
      },
      {
        q: "What happens if I do not deposit the minimum ₹500 in a year?",
        a: "The account is treated as discontinued. It keeps earning interest on the existing balance, but you cannot take a loan or make partial withdrawals until it is revived. Reviving it means paying a small default fee plus the ₹500 minimum for each missed year.",
      },
      {
        q: "Which is better, PPF or ELSS?",
        a: "They serve different roles. PPF gives a guaranteed, tax-free return with a 15 year lock-in. ELSS invests in equity, has only a three year lock-in per instalment, and has historically returned more over long periods, but with real volatility and taxable gains. Many investors hold both rather than choosing.",
      },
    ],
    related: ["epf", "nps", "sukanya-samriddhi", "nsc", "section-80c"],
    relatedHref: "/calculators/ppf",
    relatedLabel: "PPF Calculator",
  },
  {
    slug: "nps",
    term: "NPS",
    category: "Investing",
    short:
      "NPS is a retirement account regulated by PFRDA. Your money is invested in equity and debt, then paid out as a lump sum and a pension after 60.",
    bodyMarkdown: `NPS, the National Pension System, is a retirement account regulated by the PFRDA. You contribute while you work, fund managers invest the money in equity and debt, and at 60 you take part as a lump sum and use the rest to buy a pension. Since December 2025, private-sector and self-employed subscribers can take up to **80%** as a lump sum.

## NPS Tier I and Tier II

- **Tier I** is the pension account. It has the lock-in and the tax benefits.
- **Tier II** is an optional account with no lock-in and no deduction for most people. You need Tier I first.

## How NPS money is invested

NPS offers two ways to invest. In **active choice** you set the split between equity, corporate bonds and government securities. In **auto choice** the equity share falls as you get older. You can change the fund manager and the split without paying tax.

## NPS withdrawal rules at 60

NPS exit rules depend on whether you are a government or non-government subscriber.

| At normal exit | Non-government | Government |
| --- | --- | --- |
| Maximum lump sum | 80% | 60% |
| Minimum used to buy an [annuity](/glossary/annuity) | 20% | 40% |

A corpus of up to ₹8 lakh can be withdrawn in full. The tax rule did not change with the exit rule: a lump sum of up to **60%** of the corpus is tax free. The extra 20% that non-government subscribers can now take is taxable at slab rates. Pension from the annuity is also taxed as income.

## NPS tax benefits

| Contribution | Section in the 1961 Act | Limit | New regime? |
| --- | --- | --- | --- |
| Your own | 80CCD(1) | Within the ₹1.5 lakh [80C](/glossary/section-80c) limit | No |
| Your own, extra | 80CCD(1B) | ₹50,000 more | No |
| Employer's | 80CCD(2) | 14% of basic plus DA in the new regime, 10% in the old for private staff | Yes |

The extra ₹50,000 saves ₹15,600 for someone in the 30% slab, including cess. The employer route is the only one of the three that works in the [new tax regime](/glossary/new-tax-regime).

## NPS example

A 30-year-old puts ₹5,000 a month into NPS until 60, and it grows at an assumed 10% a year.

- Total paid in: ₹18 lakh.
- Corpus at 60: about ₹1.14 crore.
- Tax-free lump sum at 60%: about ₹68 lakh.
- Extra 20%, taxable if taken: about ₹23 lakh.
- Remaining 20% buys an annuity: about ₹23 lakh. At a 6% annuity rate, that pays about ₹11,400 a month before tax.

The 10% return and 6% annuity rate are assumptions, not promises. Try other figures in the [NPS calculator](/calculators/nps).

## NPS limits to know about

NPS is not a guaranteed pension, because its value follows the markets. Money in Tier I is locked in: partial withdrawals are allowed after three years for listed reasons, up to 25% of your own contributions. For a comparison with a fixed-rate option, see [PPF vs FD vs NPS](/blog/ppf-vs-fd-vs-nps).`,
    faq: [
      {
        q: "What is the full form of NPS?",
        a: "NPS stands for National Pension System. It was earlier called the New Pension Scheme.",
      },
      {
        q: "Is NPS better than PPF for retirement?",
        a: "They do different jobs. PPF pays a government-set rate and is tax free at maturity. NPS can hold equity, so it may grow more or fall, and part of it is taxable when you retire. Some people use both.",
      },
      {
        q: "What is the minimum NPS contribution?",
        a: "A Tier I account needs at least ₹1,000 in a financial year. If you miss it, the account is frozen until you pay the shortfall and a small penalty.",
      },
    ],
    related: ["annuity", "atal-pension", "epf", "ppf", "new-tax-regime"],
    relatedHref: "/calculators/nps",
    relatedLabel: "NPS Calculator",
  },
  {
    slug: "epf",
    term: "EPF",
    category: "Investing",
    short:
      "EPF is a retirement fund where you and your employer each put in 12% of basic pay every month. It is run by the EPFO and earns interest set yearly.",
    bodyMarkdown: `EPF, the Employees' Provident Fund, is a retirement savings scheme run by the EPFO for salaried employees. You and your employer each contribute 12% of your basic pay plus dearness allowance every month. Joining is compulsory if your PF wages are up to **₹25,000 a month**. That limit was ₹15,000 until 16 September 2026.

The scheme covers establishments with 20 or more employees. Each member has a Universal Account Number (UAN) that stays the same when they change jobs.

## Where the EPF contribution goes

Your own 12% goes fully into your EPF account. Your employer's 12% is split between EPF and the pension scheme, EPS.

| Contribution | Share of PF wages | Goes to |
| --- | --- | --- |
| Yours | 12% | EPF |
| Employer's | 8.33%, on wages up to ₹25,000 | EPS, the monthly pension |
| Employer's | The rest of the 12% | EPF |

The pension share is therefore capped at **₹2,083 a month** (it was ₹1,250 under the old ceiling). If you are not an EPS member, because your PF wages were above the ceiling when you joined, the employer's full 12% goes to EPF.

## EPF calculation example

EPF on a basic salary of ₹40,000 a month, paid on full basic to an EPS member, works out like this:

| Item | Working | Amount a month |
| --- | --- | --- |
| Your EPF | 12% of ₹40,000 | ₹4,800 |
| Employer to EPS | 8.33% of ₹25,000 | ₹2,083 |
| Employer to EPF | ₹4,800 minus ₹2,083 | ₹2,717 |
| Total added to your EPF | ₹4,800 plus ₹2,717 | ₹7,517 |

Some employers limit PF to the wage ceiling. In that case you pay ₹3,000 a month, and the employer pays ₹3,000: ₹2,083 to EPS and ₹917 to EPF. Under the old ceiling the figures were ₹1,800, ₹1,250 and ₹550. Use the [EPF calculator](/calculators/epf) for your own salary.

## EPF interest rate

The EPF interest rate was 8.25% for FY 2025-26. The EPFO board recommends a rate for each year and the government approves it, so next year's rate is not fixed in advance. Interest is worked out on the monthly balance and credited once a year.

## Tax on EPF

- **Contribution:** your share counts towards the ₹1.5 lakh [Section 80C](/glossary/section-80c) limit in the old regime. There is no deduction for it in the new regime.
- **Interest:** tax free, except interest on your own contributions above ₹2.5 lakh in a year.
- **Withdrawal:** tax free after five years of continuous service. Service with earlier employers counts if you transferred the balance. Before five years, the withdrawal is taxable and [TDS](/glossary/tds) can apply.

## EPF withdrawal rules

EPF can be withdrawn in part while you work, for needs such as illness, education, marriage or a house. The rules announced in October 2025 need 12 months of service and keep 25% of contributions in the account.

After losing a job you can take 75% of the balance at once and the rest after 12 months without work. In November 2026 the EPFO board approved a lower minimum balance of 10% and a two-month wait for full settlement. We found no notification bringing that change into force as of 24 December 2026, so check the EPFO website before you claim.

## Transfer or withdraw when you change jobs

Transferring EPF keeps your five-year tax clock running and leaves the money invested. Withdrawing restarts the clock. You can transfer online with your UAN. EPF builds up alongside [gratuity](/glossary/gratuity) and any [NPS](/glossary/nps) account you hold.`,
    faq: [
      {
        q: "What is the full form of EPF?",
        a: "EPF stands for Employees' Provident Fund. It is managed by the Employees' Provident Fund Organisation (EPFO).",
      },
      {
        q: "Is EPF compulsory if my basic salary is above ₹25,000?",
        a: "Not for someone who has never been a PF member. If your PF wages at joining are above ₹25,000 a month, you can opt out at that point. If you are already an EPF member, you stay a member when you change jobs.",
      },
      {
        q: "Will my take-home pay fall because of the new ₹25,000 ceiling?",
        a: "It can. If your employer limits PF to the ceiling, your own deduction goes from ₹1,800 to as much as ₹3,000 a month, so take-home falls by up to ₹1,200. The money goes into your own EPF account.",
      },
      {
        q: "What is VPF?",
        a: "The Voluntary Provident Fund lets you pay more than 12% into the same account at the same interest rate. The employer does not have to match it. Interest on your own contributions above ₹2.5 lakh a year is taxable.",
      },
    ],
    related: ["gratuity", "nps", "ppf", "atal-pension", "section-80c"],
    relatedHref: "/calculators/epf",
    relatedLabel: "EPF Calculator",
  },
  {
    slug: "elss",
    term: "ELSS",
    category: "Investing",
    short:
      "ELSS is a tax-saving equity mutual fund with a three-year lock-in. Up to ₹1.5 lakh a year counts for the Section 80C deduction in the old regime.",
    bodyMarkdown: `ELSS, or Equity Linked Savings Scheme, is an equity [mutual fund](/glossary/mutual-fund) that qualifies for the [Section 80C](/glossary/section-80c) deduction. Each investment is locked in for three years. The fund must keep at least 80% of its money in equity, so its value rises and falls with the share market.

It has the shortest lock-in of the common 80C options. [ULIPs](/glossary/ulip) and NPS can also hold equity, but they lock money in for longer.

## The lock-in works instalment by instalment

The three years are counted from **each individual purchase**, not from when you started. A SIP instalment paid in April 2026 is free in April 2029. The instalment paid in March 2027 is not free until March 2030. So a 12 month SIP does not become fully liquid three years later, it unlocks in twelve monthly tranches.

There is no way to break the lock-in early. Not for an emergency, not for a job loss, not by paying a penalty. Unlike a fixed deposit, there is no premature-withdrawal window at all.

## How the tax saving actually works

Investing ₹1.5 lakh in an ELSS reduces your taxable income by ₹1.5 lakh, subject to the shared Section 80C ceiling.

| Your tax slab (old regime) | Tax saved on ₹1.5 lakh, with 4% cess |
| --- | --- |
| 30% | ₹46,800 |
| 20% | ₹31,200 |
| 5% | ₹7,800 |

Two important qualifications. First, the ₹1.5 lakh is a **shared** limit: your [EPF](/glossary/epf) contribution, life insurance premiums, home loan principal, children's tuition fees and [PPF](/glossary/ppf) all compete for the same space, and many salaried people have already used a large part of it through EPF alone.

Second, the deduction is available only under the **old tax regime**. If you have chosen the new regime, an ELSS gives you no tax benefit at all, and you are simply buying an equity fund with a pointless three year lock-in. In that case a plain [index fund](/glossary/index-fund) is the better instrument.

## Tax when you sell

The deduction on the way in does not make the gains tax-free on the way out. ELSS is taxed like any other equity fund.

Because of the three year lock-in, every redemption is automatically a long-term [capital gain](/glossary/capital-gains). For FY 2026-27, equity gains above ₹1.25 lakh a year are taxed at 12.5%, plus cess. On a gain of ₹2,00,000, tax is 12.5% of ₹75,000, which is ₹9,375, or ₹9,750 with cess.

## ELSS against the other 80C options

| | ELSS | PPF | 5 year tax-saving FD |
| --- | --- | --- | --- |
| Lock-in | 3 years per instalment | 15 years | 5 years |
| Return | Market linked, not guaranteed | Government declared | Fixed at booking |
| Risk of loss | Real | None | None |
| Tax on gains | LTCG above the annual exemption | Fully exempt | Taxed at your slab rate |

The three way trade is straightforward. ELSS offers the highest long-run potential and the only real risk of loss. PPF offers certainty and tax-free maturity at the cost of a very long lock-in. A tax-saving FD offers certainty with the worst tax treatment of the three.

## How to use one sensibly

**Invest monthly, not in March.** The annual scramble to save tax in the last week of the financial year means you buy at whatever price the market happens to be at, and you lock the whole amount for three years from that single date. A 12 month SIP spreads both the price and the unlock dates. That is [rupee cost averaging](/glossary/rupee-cost-averaging) doing useful work.

**Do not redeem at the three year mark by default.** The lock-in ending is not a signal to sell. If the fund is good and you do not need the money, an ELSS after year three is just a normal equity fund with no restrictions, and equity rewards long holding periods.

**Do not accumulate a new ELSS every year.** Investors who buy a different scheme each March end up with eight overlapping funds holding the same large-cap stocks. One or two is enough.

**Check the plan.** A direct plan of the same ELSS charges no distributor commission, and that gap compounds.`,
    faq: [
      {
        q: "How much can I invest in ELSS in a year?",
        a: "There is no upper limit on how much you can invest, but only ₹1.5 lakh in a financial year qualifies for the Section 80C deduction, and that ceiling is shared with EPF, PPF, insurance premiums and other eligible items. Anything above that is locked for three years without any tax benefit.",
      },
      {
        q: "What is the full form of ELSS?",
        a: "ELSS stands for Equity Linked Savings Scheme.",
      },
    ],
    related: ["mutual-fund", "section-80c", "ppf", "sip", "capital-gains"],
    relatedHref: "/calculators/sip",
    relatedLabel: "SIP Calculator",
  },
  {
    slug: "nav",
    term: "NAV",
    category: "Investing",
    short:
      "NAV is the price of one mutual fund unit. It equals the fund's assets minus its liabilities, divided by units, and is set once every working day.",
    bodyMarkdown: `NAV, or Net Asset Value, is the price of one unit of a [mutual fund](/glossary/mutual-fund). It equals everything the fund owns minus what it owes, divided by the number of units.

If a fund holds securities and cash worth ₹100 crore, owes ₹1 crore in fees and payables, and has 9.9 crore units outstanding, its NAV is ₹10 per unit.

## When the NAV is set

Indian mutual funds are priced **once a day**, after the markets close. The fund values every holding at that day's closing price, deducts expenses, and publishes a single NAV for the day.

This has a practical consequence people trip over. If you place an order at 11 am, you do not get the price you saw at 11 am. You get that day's closing NAV, provided your money reached the fund before the applicable cut-off time. Miss the cut-off, or have your payment clear the next morning, and you receive the following day's NAV instead.

Under current SEBI rules, units are allotted based on the NAV of the day the money is actually **realised** by the fund, not the day you clicked submit. For a large lumpsum, that one day gap can matter.

An [ETF](/glossary/etf) works differently: it trades continuously on an exchange, so its market price moves through the day and can sit slightly above or below its true underlying NAV.

## A worked example

You invest ₹6,000 in a fund with a NAV of ₹30. You are allotted 200 units.

Two years later the NAV is ₹45. Your 200 units are now worth ₹9,000. Your return is not "₹15 per unit", it is 50%, which is the only number that lets you compare this fund against any other.

If you had instead put ₹6,000 into a fund with a NAV of ₹300, you would hold 20 units. If that fund also rose 50%, your holding is also worth ₹9,000. The unit count is bookkeeping. The percentage move is the return.

## Does a low NAV mean a cheap fund?

A low NAV does not mean a fund is cheap, and a new fund offer at ₹10 is not a bargain.

A share price of ₹50 tells you something, because it is a claim on a specific business relative to its earnings. A mutual fund NAV tells you almost nothing, because it is simply the fund's assets divided by its units. Both numbers move together whenever anyone invests or redeems.

A fund with a NAV of ₹800 is usually just an old fund that has compounded for twenty years. A fund with a NAV of ₹10 is usually just a new one. Neither fact predicts anything about future returns.

## What NAV does and does not include

- **Already deducted:** the [expense ratio](/glossary/expense-ratio), accrued daily. The NAV you see is net of fees, which is why fund costs are so easy to overlook.
- **Not deducted:** exit load, which is applied at redemption if you sell within the specified period, and any tax on your [capital gains](/glossary/capital-gains), which is your responsibility.

So the amount that reaches your bank account is NAV multiplied by units, minus exit load, and you settle the tax separately when you file.

## Growth versus IDCW, and why the NAV differs

The same scheme shows two different NAVs for its growth and IDCW options. This confuses people, but the reason is simple.

In the growth option, gains stay inside the fund and the NAV compounds upward. In the IDCW option, payouts are made from the fund, and the NAV drops by exactly the amount paid out. You did not gain anything on payout day. Money moved from one pocket to another, and it became taxable in the process.

## How to use NAV properly

Use it for two things only: to work out how many units you hold, and to track the percentage change in your investment. Judge a fund by its returns over full market cycles, its consistency, its expense ratio and its mandate. Never by the absolute size of its NAV.`,
    faq: [
      {
        q: "At what time is mutual fund NAV declared in India?",
        a: "Funds calculate NAV after market close and typically publish it the same evening, with AMFI hosting the official figures. Equity fund NAVs are usually available by late evening on a working day. There is no intraday NAV, which is one of the main differences between a mutual fund and an exchange-traded fund.",
      },
      {
        q: "Can a mutual fund NAV become zero?",
        a: "Effectively no for a diversified fund, because it would require every holding to become worthless simultaneously. NAV can fall sharply in a market crash or, for a debt fund, if a large issuer defaults and the holding is written down. Falling significantly is possible; going to zero is not realistic.",
      },
    ],
    related: ["mutual-fund", "etf", "index-fund", "expense-ratio"],
    relatedHref: "/calculators/mutual-fund-returns",
    relatedLabel: "Mutual Fund Returns Calculator",
  },
  {
    slug: "etf",
    term: "ETF",
    category: "Investing",
    short:
      "An ETF is a fund that trades on a stock exchange like a share. Most ETFs copy an index such as the Nifty 50. You need a demat account to buy one.",
    bodyMarkdown: `An ETF, or Exchange-Traded Fund, is a fund whose units trade on a stock exchange like a share. Most ETFs copy an index such as the Nifty 50, and others hold gold or bonds. The price moves through the trading day, and you need a [demat account](/glossary/demat-account) and a trading account to buy one.

## How an ETF differs from a mutual fund

The holdings can be identical. The difference is the wrapper.

A mutual fund is priced once a day. Whatever time you place your order, you get that day's [NAV](/glossary/nav), and you transact with the fund house itself. An ETF trades continuously, so its price moves minute to minute, and you transact with another investor on the exchange rather than with the fund.

That gives ETFs intraday flexibility. You can place limit orders, buy at a specific price, or sell mid-session. It also introduces two frictions a mutual fund does not have: you pay brokerage on each trade, and the market price can drift slightly away from the fund's true underlying value.

## Tracking error and the price gap

Two small imperfections are worth understanding before you buy.

**Tracking error** is the gap between the index's return and the ETF's return. It exists because the fund charges a fee, holds a little cash, and has to trade when the index rebalances. A well-run large ETF keeps this small; a thinly-traded one may not.

**The premium or discount** is the gap between the ETF's market price and the value of what it actually holds. In a liquid ETF this stays negligible. In an illiquid one, especially during a volatile session, you can pay meaningfully more than the units are worth. Checking the traded volume before buying matters more with ETFs than with mutual funds.

## Why the cost is so low

Most ETFs are passive: they mirror an index such as the Nifty 50 rather than employing a manager to pick stocks. No research team means no research budget, which is why the [expense ratio](/glossary/expense-ratio) on a large index ETF is often a small fraction of what an actively managed fund charges.

That gap looks trivial in one year and decisive over twenty. For example, on ₹10,00,000 a fee of 0.1% is about ₹1,000 a year, and a fee of 1.1% is about ₹11,000.

## What you actually own

A Nifty 50 ETF gives you a proportional stake in India's fifty largest listed companies in a single trade. If those companies collectively rise, so does your ETF, minus the fee. If they fall, so does it. You are accepting the market's return rather than trying to beat it, and consistently beating it turns out to be rare.

Beyond equity indices, ETFs exist for gold, for bonds, for international indices, and for narrower themes and sectors. A narrow theme or sector ETF holds fewer companies, so it carries more risk than a broad index ETF. See [gold ETF](/glossary/gold-etf) for how the gold version works.

## ETF or index fund?

They do the same job through different plumbing, and for most people the [index fund](/glossary/index-fund) is the more practical choice.

An index fund needs no demat account, charges no brokerage, and accepts a [SIP](/glossary/sip). You can automate ₹2,000 a month and never think about it. An ETF needs a demat and trading account and cannot be automated in the same way, but gives you intraday pricing and often a marginally lower expense ratio.

If you are investing a fixed amount every month and want it hands-off, the index fund wins on convenience. If you already trade, hold a demat account, and are deploying larger sums at once, the ETF's lower running cost starts to matter.

Either way you get instant [diversification](/glossary/diversification) at a low cost, which is the substance of the decision. The wrapper is a detail.`,
    faq: [
      {
        q: "How are ETFs taxed in India?",
        a: "Equity ETFs are taxed at 20% if sold within 12 months. After that, the rate is 12.5% on gains above ₹1.25 lakh a year. Gold ETFs are taxed at your slab rate within 12 months and at 12.5% after that, without the ₹1.25 lakh exemption.",
      },
      {
        q: "Can I do a SIP in an ETF?",
        a: "Not in the automated way you can with a mutual fund. Because ETFs trade on an exchange, most brokers cannot debit your bank and buy units automatically each month. Some platforms offer a scheduled-order feature that approximates it, but if hands-off automation matters, an index fund is the cleaner option.",
      },
    ],
    related: ["index-fund", "mutual-fund", "nav", "demat-account", "diversification", "trading-account"],
  },
  {
    slug: "index-fund",
    term: "Index Fund",
    category: "Investing",
    short:
      "An index fund is a mutual fund that copies a market index such as the Nifty 50. It holds the same shares in the same proportions, at a low cost.",
    bodyMarkdown: `An index fund is a [mutual fund](/glossary/mutual-fund) that copies a market index, such as the Nifty 50. It buys the same shares in the same proportions as the index. If the Nifty 50 rises 10% in a year, a Nifty 50 index fund aims to return close to 10%, minus a small fee.

## How it works mechanically

Suppose the Nifty 50 has a particular company at a 6% weight. The index fund holds roughly 6% of its portfolio in that company. When money comes in, the manager buys across all 50 names in those proportions. When the index provider adds or removes a company at its periodic review, the fund follows.

There is no analyst deciding anything is overvalued. There is no view. The fund's only job is to mirror the benchmark as closely as possible, and its quality is judged by **tracking error**, the gap between the index return and the fund's return.

## The cost argument, with numbers

A large Nifty 50 index fund often charges an [expense ratio](/glossary/expense-ratio) well under 0.3%. An actively managed large cap fund typically charges considerably more, and a regular plan more still.

Take a ₹10,000 monthly [SIP](/glossary/sip) over 25 years at a gross 12%:

- At a total cost of 0.2%, the corpus is about ₹1.83 crore.
- At a total cost of 1.7%, it is about ₹1.41 crore.

The gap of about ₹42 lakh comes only from the fee. An active fund with this extra cost has to beat the index by 1.5 percentage points every year to match it. The 12% return is an assumption.

## What indexes are available in India

- **Nifty 50 and Sensex** track the largest listed companies. The default starting point.
- **Nifty Next 50** covers the tier below the top 50, historically more volatile.
- **Nifty 500 and total market indices** give the broadest domestic coverage in one fund.
- **Midcap and smallcap indices** concentrate risk deliberately and swing much harder.
- **International indices**, such as US-focused ones, add currency and geography diversification, though Indian rules on overseas investment limits have changed periodically.
- **Debt indices** track government or corporate bond baskets with defined maturities.

For a first equity investment, a broad large cap or total market index fund does the job. The narrower the index, the more you are making an active bet while telling yourself you are being passive.

## Index fund or ETF?

They track the same thing through different plumbing.

| | Index fund | [ETF](/glossary/etf) |
| --- | --- | --- |
| Account needed | PAN, bank, KYC | Demat plus trading account |
| Priced | Once daily at [NAV](/glossary/nav) | Continuously through the session |
| Monthly SIP | Fully automatic | Not really |
| Extra costs | None | Brokerage on each trade |
| Expense ratio | Very low | Often marginally lower |

If you are investing a fixed amount monthly and want it hands-off, the index fund wins. If you already hold a demat account and deploy larger sums at once, the ETF's slightly lower running cost starts to count.

## What indexing does not protect you from

An index fund gives you the market's return. That includes the market's losses. In a year when the Nifty falls 25%, your index fund falls close to 25%, and no manager will step in to cut exposure. Passive means passive in both directions.

It also does not remove the need for a horizon. Index investing works because it is held through cycles. Sold in a panic after eighteen months, it fails exactly as badly as anything else.

## Common mistakes

- **Comparing two Nifty 50 index funds on returns.** They hold identical stocks. Compare expense ratio and tracking error instead.
- **Buying a regular plan.** A regular plan of an index fund pays a commission out of the fund and undoes much of the cost advantage that is the whole point.
- **Owning several large cap index funds.** All 30 Sensex companies are large caps, and most are also in the Nifty 50. Holding both adds little [diversification](/glossary/diversification).
- **Buying a narrow sector index as a main holding.** It rises and falls with one industry.`,
    faq: [
      {
        q: "Are index funds good for beginners in India?",
        a: "They are one of the simplest sensible starting points. You get exposure to a broad set of large companies, costs are very low, no fund manager judgement is involved, and a monthly SIP can be automated. The main requirement is a horizon of at least five to seven years to ride out volatility.",
      },
      {
        q: "What returns do Nifty 50 index funds give?",
        a: "They give the Nifty 50's return minus the fund's cost and tracking error. That return can be strongly negative in one year and strongly positive in the next. Past returns do not predict future ones.",
      },
      {
        q: "Do index funds pay dividends in India?",
        a: "Dividends received from the underlying companies are reinvested into the fund in the growth option, which is reflected in a rising NAV rather than a cash payout. Some schemes offer an IDCW option that distributes them, but the NAV falls by the payout amount and the receipt is taxed at your slab rate.",
      },
    ],
    related: ["etf", "mutual-fund", "expense-ratio", "sip", "diversification", "direct-plan"],
    relatedHref: "/calculators/sip",
    relatedLabel: "SIP Calculator",
  },
  {
    slug: "compound-interest",
    term: "Compound Interest",
    category: "Investing",
    short:
      "Compound interest is interest on your money and on the interest already added. ₹1,00,000 at 10% a year becomes ₹2,59,374 in 10 years.",
    bodyMarkdown: `Compound interest is interest earned on your original money and on the interest already added to it. [Simple interest](/glossary/simple-interest) is earned only on the original money. At 10% a year for 10 years, ₹1,00,000 becomes ₹2,00,000 with simple interest and ₹2,59,374 with compound interest.

## Simple against compound, with numbers

Put ₹1,00,000 away at 10% a year.

| Years | Simple interest | Compounded annually |
| --- | --- | --- |
| 5 | ₹1,50,000 | ₹1,61,051 |
| 10 | ₹2,00,000 | ₹2,59,374 |
| 20 | ₹3,00,000 | ₹6,72,750 |
| 30 | ₹4,00,000 | ₹17,44,940 |

Look at what happens between year 20 and year 30. Simple interest adds another ₹1 lakh, exactly as it did in every previous decade. Compounding adds nearly ₹11 lakh. Same rate, same money, entirely different outcome, purely because of time.

## Why compounding frequency matters

Interest can be added annually, half-yearly, quarterly, monthly or daily. The more often it is added, the sooner it starts earning on itself.

₹1,00,000 at 8% for 5 years:

- Compounded annually: about ₹1,46,933
- Compounded quarterly: about ₹1,48,595
- Compounded monthly: about ₹1,48,985

The differences look small over five years and widen over twenty. In India, most bank [fixed deposits](/glossary/fixed-deposit) compound quarterly, [PPF](/glossary/ppf) and [EPF](/glossary/epf) compound annually, and savings accounts credit interest quarterly on a daily balance. This is also why the "effective annual rate" can be slightly higher than the advertised rate.

## The rule of 72

A shortcut worth memorising: divide 72 by the annual return to estimate how many years your money takes to double.

- At 6%, money doubles in about 12 years
- At 8%, about 9 years
- At 12%, about 6 years
- At 15%, about 4.8 years

It also works in reverse for [inflation](/glossary/inflation). At 6% inflation, prices double in roughly 12 years, which is the same statement as your money losing half its purchasing power.

## The cost of starting late

Two people both invest until 60 at an assumed 12%:

- **Ananya** invests ₹5,000 a month from age 25. She contributes ₹21 lakh over 35 years and ends with about **₹3.25 crore**.
- **Rohit** starts at 35 with the same ₹5,000 a month. He contributes ₹15 lakh over 25 years and ends with about **₹94.9 lakh**.

Rohit invested 71% of what Ananya did and ended with under a third of her corpus. The missing decade was the one where her early money had the longest to compound. Rohit would need roughly ₹17,000 a month to catch up, which is why "start early" is advice about arithmetic rather than discipline.

Treat 12% as an assumption for illustration, not a promise. Equity returns are lumpy and no rate is guaranteed. Test different assumptions in our [compound interest calculator](/calculators/compound-interest).

## It works against you too

Compounding is the reason credit card debt is so dangerous. At 3.5% a month, the yearly cost is about 51%, not 42%, because each month's interest is added to the balance. An unpaid ₹50,000 becomes about ₹75,550 in 12 months, before late fees and GST.`,
    faq: [
      {
        q: "What is the formula for compound interest?",
        a: "The standard formula is A equals P multiplied by (1 plus r divided by n) raised to the power of n times t. Here P is the principal, r the annual rate as a decimal, n the number of times interest compounds per year, and t the number of years. A is the final amount.",
      },
      {
        q: "Which Indian investments offer compound interest?",
        a: "PPF and EPF compound annually, bank fixed deposits and recurring deposits usually compound quarterly, and savings accounts credit quarterly on a daily balance. Mutual funds do not pay interest at all, but reinvested growth in the NAV produces a compounding effect that behaves similarly over long periods.",
      },
    ],
    related: ["simple-interest", "cagr", "inflation", "ppf", "recurring-deposit"],
    relatedHref: "/calculators/compound-interest",
    relatedLabel: "Compound Interest Calculator",
  },
  {
    slug: "inflation",
    term: "Inflation",
    category: "Investing",
    short:
      "Inflation is the rise in prices over time. At 6% a year, something that costs ₹100 today costs ₹106 next year, so the same money buys less.",
    bodyMarkdown: `Inflation is the rate at which the general price level rises over time. If inflation is 6% a year, a basket of goods costing ₹100 today costs about ₹106 next year. The number in your bank account has not changed. What it can buy has shrunk.

In India it is measured mainly by the Consumer Price Index, which tracks a basket weighted towards food, fuel, housing and services. The Reserve Bank of India operates a flexible inflation targeting framework, aiming for CPI inflation around 4% with a tolerance band of plus or minus two percentage points, and it adjusts the repo rate largely in response to it.

## How inflation reduces the value of money

Inflation compounds exactly as [compound interest](/glossary/compound-interest) does, just in the wrong direction.

At 6% a year, the purchasing power of ₹10 lakh sitting in cash:

| Years from now | What it can buy in today's terms |
| --- | --- |
| 5 | About ₹7.47 lakh |
| 10 | About ₹5.58 lakh |
| 20 | About ₹3.12 lakh |
| 30 | About ₹1.74 lakh |

The balance stays at ₹10 lakh, but after 30 years about 83% of its buying power is gone.

## Real return after inflation and tax

Nominal return is what the product advertises. Real return is what you keep after inflation.

The approximation most people use is simply nominal minus inflation. A fixed deposit paying 7% while inflation runs at 6% gives a real return of about 1%.

Now apply tax, which is charged on the nominal figure, not the real one:

- FD interest: 7%
- Tax at a 30% slab: minus 2.1%
- Post-tax return: 4.9%
- Inflation: 6%
- **Real return: about minus 1.1%**

The deposit grew. The buying power fell. This is the trap in treating fixed deposits as a safe place for long-horizon money: safe from volatility is not the same as safe from erosion. See [fixed deposit](/glossary/fixed-deposit) for how the tax works.

## Why your own inflation rate can differ

Headline CPI is an average across a national basket. Your own rate depends on what you actually spend on.

Education fees, private healthcare, domestic help and residential rent in Indian metros have frequently risen faster than headline CPI. Electronics and telecom have often risen more slowly or fallen. A young family paying school fees and rent experiences a materially higher effective inflation rate than the headline number suggests.

If you are planning for a child's education twenty years out, using 6% will almost certainly understate the bill.

## What this means for planning

- **An [emergency fund](/glossary/emergency-fund) should still be in cash-like instruments.** Losing a little to inflation is the price of certain access, and it is worth paying for money you might need next week.
- **Long-horizon money needs assets that can outpace inflation.** Historically that has meant equity through a [SIP](/glossary/sip) or [index fund](/glossary/index-fund), which is volatile in the short run and has beaten inflation comfortably over long periods.
- **Retirement figures must be inflated.** ₹50,000 a month of expenses today becomes roughly ₹1.6 lakh a month in 20 years at 6%. Planning on today's numbers is the most common and most expensive retirement mistake.
- **Fixed income has a role, just not the whole role.** [PPF](/glossary/ppf) and [EPF](/glossary/epf) have historically stayed slightly ahead of inflation with the advantage of favourable tax treatment.

Test your own numbers with our [inflation calculator](/calculators/inflation).

## Related terms worth knowing

**Deflation** is falling prices, which sounds pleasant and is generally a sign of a weak economy. **Disinflation** is inflation slowing down while prices still rise. **Stagflation** is high inflation combined with weak growth, the hardest combination for a central bank to fix, because raising rates to fight inflation weakens growth further.`,
    faq: [
      {
        q: "What is the current inflation rate in India?",
        a: "India's headline retail inflation is published monthly as the Consumer Price Index by the Ministry of Statistics, and the RBI targets 4% with a two percentage point tolerance band on either side. The actual figure moves month to month with food and fuel prices, so check the latest MoSPI or RBI release.",
      },
      {
        q: "How much will ₹1 crore be worth in 20 years?",
        a: "At 6% inflation, ₹1 crore twenty years from now would buy roughly what ₹31 lakh buys today. At 7% it falls closer to ₹26 lakh. This is why retirement targets set in today's rupees are usually far too low, and why long-term goals must be inflated before you plan for them.",
      },
      {
        q: "Does the RBI repo rate affect inflation?",
        a: "Yes. The RBI raises the repo rate to make borrowing costlier and cool demand when inflation runs above its target, and cuts it to support growth when inflation is contained. The effect works with a lag of several quarters, and it also feeds directly into your home loan EMI and deposit rates.",
      },
    ],
    related: ["compound-interest", "cagr", "fixed-deposit", "net-worth"],
    relatedHref: "/calculators/inflation",
    relatedLabel: "Inflation Calculator",
  },
  {
    slug: "cagr",
    term: "CAGR",
    category: "Investing",
    short:
      "CAGR is the steady yearly rate at which an investment would have grown from its start value to its end value. ₹1 lakh to ₹2 lakh in 6 years is 12.2%.",
    bodyMarkdown: `CAGR, or Compound Annual Growth Rate, is the steady yearly rate that takes an investment from its starting value to its ending value. Real returns go up and down each year, and CAGR smooths them into one number. For example, ₹1,00,000 growing to ₹2,00,000 in six years is a CAGR of 12.2%.

## The formula, in words

Divide the ending value by the beginning value, raise the result to the power of one divided by the number of years, then subtract one.

If ₹1,00,000 grows to ₹2,00,000 over 6 years, the ratio is 2. The sixth root of 2 is about 1.122, so the CAGR is roughly **12.2%**.

## A worked example that shows why it is needed

Suppose a fund's actual annual returns over five years are:

- Year 1: plus 30%
- Year 2: minus 15%
- Year 3: plus 25%
- Year 4: minus 5%
- Year 5: plus 20%

The simple average of those five numbers is 11%. But an investment of ₹1,00,000 actually ends at ₹1,57,463, which is a CAGR of about **9.5%**.

The simple average overstates the outcome, and it always will when returns fluctuate, because a loss requires a larger percentage gain to recover from. A 50% fall needs a 100% rise to get back to level. CAGR accounts for this automatically. A simple average never does.

## Where CAGR is the right tool and where it is not

CAGR assumes one amount invested at the start and left untouched until the end. That makes it correct for:

- A [lumpsum](/glossary/lumpsum) mutual fund investment
- A fixed deposit or PPF balance over a defined period
- A property bought once and sold once
- Comparing two funds over the same fixed window

It is the wrong tool the moment money goes in or out at different dates. A monthly [SIP](/glossary/sip) makes 36 separate investments over three years, each held for a different length of time. Applying CAGR to the total invested against the final value overstates or understates the return depending on the pattern. That is what [XIRR](/glossary/xirr) exists for, and it is the number Indian mutual fund statements now report for SIPs.

## What CAGR deliberately hides

| | Fund A | Fund B |
| --- | --- | --- |
| 3 year CAGR | 12% | 12% |
| Worst single year | minus 4% | minus 38% |
| Best single year | plus 21% | plus 61% |
| Path | Steady | Violent |

Both funds have the same CAGR and are not remotely the same investment. Fund B is far harder to hold, and an investor who panicked and sold at the bottom would never have realised that 12%.

CAGR tells you where you arrived. It says nothing about how uncomfortable the journey was, and discomfort is what causes people to sell at the wrong time.

## Two more limitations worth knowing

**Start and end dates are chosen, and can be chosen flatteringly.** A 5 year CAGR measured from a market bottom looks spectacular. The same fund measured from the peak a year earlier looks poor. When you see an impressive CAGR in marketing material, check the window, and compare rolling returns across several starting points rather than one convenient one.

**It is not adjusted for inflation or tax.** A 9% CAGR while [inflation](/glossary/inflation) runs at 6% is a real return of roughly 3%, before any tax on [capital gains](/glossary/capital-gains). The headline number flatters.

## Where to calculate CAGR

Work out CAGR from a start value, an end value and the number of years in the [CAGR calculator](/calculators/cagr). For a side-by-side example with other measures, read [CAGR vs XIRR vs absolute return](/blog/cagr-vs-xirr-vs-absolute-return).`,
    faq: [
      {
        q: "What is the difference between CAGR and absolute return?",
        a: "Absolute return is the total percentage gain regardless of time: ₹1 lakh becoming ₹2 lakh is 100%, whether it took two years or twenty. CAGR annualises that into a per-year rate, which is the only way to compare investments held for different lengths of time on equal footing.",
      },
      {
        q: "Can CAGR be negative?",
        a: "Yes. If the ending value is lower than the starting value, the CAGR is negative and tells you the average annual rate of decline. A fund that fell from ₹1 lakh to ₹80,000 over three years has a CAGR of roughly minus 7.2% a year.",
      },
    ],
    related: ["xirr", "compound-interest", "inflation", "mutual-fund"],
    relatedHref: "/calculators/cagr",
    relatedLabel: "CAGR Calculator",
  },
  {
    slug: "xirr",
    term: "XIRR",
    category: "Investing",
    short:
      "XIRR is the yearly return on an investment with many payments on different dates, such as a SIP. Excel and Google Sheets have an XIRR function.",
    bodyMarkdown: `XIRR stands for Extended Internal Rate of Return. It is the annualised return of an investment where money goes in and out on **irregular dates**, which describes almost every real portfolio: a monthly [SIP](/glossary/sip), a top-up after a bonus, a partial redemption for a wedding, a fresh purchase eight months later.

[CAGR](/glossary/cagr) can only handle one amount in and one amount out. XIRR handles any number of dated cash flows, which is why Indian mutual fund statements and platforms now report XIRR rather than CAGR for SIP investors.

## Why a SIP needs it

Consider a ₹5,000 monthly SIP run for three years. You have invested ₹1,80,000 in total, but not on one day. The first instalment has been working for 36 months. The last has been working for one.

If the portfolio is worth ₹2,10,000 at the end, a naive calculation says you gained ₹30,000 on ₹1,80,000, which is 16.7%, and over three years that "sounds like" about 5.3% a year. Both figures are wrong. Your average rupee was invested for roughly 18 months, not 36, so the actual yearly return is about **10.3%**.

XIRR gets this right automatically because it weights every instalment by how long it was actually invested.

## How the calculation works

XIRR finds the single annual discount rate at which the present value of all your cash flows, each dated, sums to zero.

You do not solve this by hand. There is no closed-form answer; spreadsheets find it by iteration. In practice:

- List every date on which money moved
- Enter money you paid in as a **negative** number
- Enter money you received, plus the current value on today's date, as a **positive** number
- Apply the XIRR function to the two columns

The sign convention is where most people go wrong. If every number is positive, the function returns an error or nonsense.

## A worked layout

| Date | Cash flow |
| --- | --- |
| 01 Apr 2023 | minus 5,000 |
| 01 May 2023 | minus 5,000 |
| ... each month ... | minus 5,000 |
| 01 Mar 2026 | minus 5,000 |
| 31 Mar 2026 | plus 2,10,000 |

The final positive row is not a real redemption. It is the current market value entered on the day you measure it, which is how you measure an ongoing investment without selling anything.

## XIRR against the alternatives

| | Best used for | Handles multiple dates | Handles withdrawals |
| --- | --- | --- | --- |
| Absolute return | Total gain, any period | No | No |
| CAGR | A single lumpsum, start to end | No | No |
| XIRR | SIPs, top-ups, partial exits | Yes | Yes |

For a one-time [lumpsum](/glossary/lumpsum) held untouched, XIRR and CAGR give the same answer. The moment there is a second transaction, only XIRR is correct.

## Reading your XIRR sensibly

**A short-horizon XIRR is unstable.** In the first year of a SIP, a small market move produces an extreme annualised figure because the numbers are being scaled up to a yearly rate from a few months of data. A 40% XIRR after eight months means very little.

**It is nominal and pre-tax.** Subtract [inflation](/glossary/inflation) and the tax you will owe on [capital gains](/glossary/capital-gains) to know what you actually kept.

**It reflects your behaviour, not just the fund's.** If you invested heavily near a peak and stopped during a fall, your XIRR will be below the fund's own published return. That gap is the cost of timing, and seeing it measured is useful.

**Compare like with like.** An XIRR on an equity SIP started three years ago is not comparable to an FD rate, because one is a realised path through a specific market and the other is a contracted rate.

## Where to find yours

Most Indian platforms show XIRR on the portfolio page. The consolidated account statement from CAMS or KFintech can be exported and run through a spreadsheet if you hold funds across several apps and want one honest number across all of them.`,
    faq: [
      {
        q: "How do I calculate XIRR in Excel or Google Sheets?",
        a: "Put every transaction date in one column and the amount in the next, entering investments as negative numbers and redemptions plus today's portfolio value as positive. Then use the XIRR function with the values range first and the dates range second. It returns an annualised decimal you format as a percentage.",
      },
      {
        q: "Can XIRR be negative?",
        a: "Yes. A negative XIRR means your portfolio is worth less than what you put in, on a time-weighted basis. It is common in the first year or two of an equity SIP started before a market correction, and it usually reverses over longer holding periods rather than indicating a broken investment.",
      },
    ],
    related: ["cagr", "sip", "mutual-fund", "compound-interest"],
    relatedHref: "/calculators/sip",
    relatedLabel: "SIP Calculator",
  },
  {
    slug: "ipo",
    term: "IPO",
    category: "Investing",
    short:
      "IPO means Initial Public Offering: the first time a company sells its shares to the public. After listing, the shares trade on the NSE or BSE.",
    bodyMarkdown: `An IPO, or Initial Public Offering, is the first sale of a company's shares to the public. Before it, founders, employees and early investors own the company. After it, the shares are listed and anyone with a [demat account](/glossary/demat-account) can trade them on the NSE or BSE.

## Why companies go public

Two reasons, usually at once. The company raises capital it does not have to repay, funding expansion or clearing debt. And early backers (founders, employees, venture investors who have been locked in for years) finally get a market where they can sell.

That second reason matters to you as a buyer. An IPO where the company issues new shares brings money into the business. An offer for sale, where existing shareholders simply sell their stakes, brings the company nothing at all. The cash goes to the sellers. The offer document says which is which, and the mix tells you something about who the listing is really for.

## How to apply

You apply through ASBA, which stands for Application Supported by Blocked Amount, from your bank's net banking or your broker's app. Your money is not debited when you apply. It is **blocked** in your account. If you get an allotment, the amount is taken; if you do not, the block simply lifts and the money was never gone.

You apply in lots at a price within the announced band, and the issue stays open for a few days. Retail applications up to ₹2 lakh fall in the retail category, which has its own reserved portion.

## What happens when it is oversubscribed

Popular issues attract far more applications than there are shares. When that happens, retail investors go into a lottery: applications are randomly selected, and you either get one full lot or nothing at all.

This has a practical consequence people learn the hard way. Applying for a larger quantity does not improve your odds in the retail lottery, because selection happens per application, not per rupee. Nor does applying on the last day, or the first.

## What grey market premium (GMP) means

Before listing, you will see a widely-quoted grey market premium purporting to predict the listing price. It is an unofficial price from off-market dealers. No regulator checks it, and nobody has to honour it.

GMP is often wrong and can be moved by people who gain from it. It says nothing about the quality of the business.

## The real risk

If a company offers shares at ₹500 and lists at ₹650, early allottees see a listing gain. That is the version that gets discussed. Issues also list below their offer price, and there is no mechanism protecting you when they do.

The deeper problem is that an IPO is the one moment when the seller controls the timing, the price band and the narrative, and knows the business far better than you do. Companies list when conditions favour sellers, not buyers. That does not make every IPO bad, but it does mean the odds are not naturally tilted your way.

## How to look at one seriously

Read the red herring prospectus rather than the coverage. It is long, but the sections that matter are short: what the money will be used for, the risk factors, the financial history, and whether promoters are selling.

Compare the asking valuation to already-listed peers you can actually check. A company priced at a large premium to established competitors needs a specific reason for that premium, and if you cannot articulate the reason, that is your answer.

Finally, size the position as though it might halve, because sometimes it does. If you want equity exposure without judging individual listings, a [mutual fund](/glossary/mutual-fund) or [index fund](/glossary/index-fund) gets you there without needing to be right about any single company. When you do sell, remember the profit is taxable. See [capital gains](/glossary/capital-gains), check [live IPO GMP today](/ipos/ipo-gmp-today), browse [upcoming IPOs 2026](/ipos/upcoming-ipo), or view [NTPC Green Energy IPO status](/ipos/ntpc-green-energy-ipo).`,
    faq: [
      {
        q: "Are IPO listing gains taxable in India?",
        a: "Yes. Shares sold within 12 months of allotment are taxed at 20% on the gain, plus 4% cess. A listing gain of ₹10,000 costs ₹2,080 in tax. After 12 months, the rate is 12.5% on gains above ₹1.25 lakh a year.",
      },
      {
        q: "Can I apply for an IPO without a demat account?",
        a: "No. Allotted shares are credited in electronic form, so a demat account is mandatory before you apply. Opening one takes a day or two with any SEBI-registered broker and requires PAN, Aadhaar, a bank account and completed KYC. You also need a linked bank account for the ASBA block.",
      },
    ],
    related: ["dividend", "capital-gains", "mutual-fund", "diversification", "demat-account"],
    relatedHref: "/ipos/ipo-gmp-today",
    relatedLabel: "IPO GMP Today",
  },
  {
    slug: "dividend",
    term: "Dividend",
    category: "Investing",
    short:
      "A dividend is a share of profit a company pays its shareholders. At ₹10 a share, 100 shares earn ₹1,000, which is taxed at your slab rate.",
    bodyMarkdown: `A dividend is a share of a company's profits paid out in cash to its shareholders. When a company earns money, its board has a choice: reinvest the profit into the business, or distribute part of it. The distributed part is the dividend.

If a company declares a dividend of ₹10 per share and you hold 100 shares, ₹1,000 is credited to your bank account, usually within a few weeks of the record date.

## The four dates that matter

Dividends run on a fixed calendar, and knowing it prevents a common mistake.

- **Declaration date:** the board announces the dividend and its amount.
- **Ex-dividend date:** the cutoff. To receive the dividend you must own the share **before** this date. Buy on or after it and the dividend goes to the seller.
- **Record date:** the company checks who holds its shares. In India this is now usually the same day as the ex-dividend date, because trades settle in one working day.
- **Payment date:** the money actually reaches your bank account.

Here is the part people miss: on the ex-dividend date, the share price typically **falls by roughly the dividend amount**. A ₹500 share paying a ₹10 dividend tends to open around ₹490. You have not gained ₹10. ₹10 of company value moved from the share price into your bank account, and it became taxable on the way.

Buying a share purely to capture an upcoming dividend is therefore not free money. It is usually a way to convert untaxed unrealised value into taxed income.

## Dividend yield

Dividend yield is the annual dividend divided by the current share price.

A share priced at ₹400 paying ₹20 a year yields 5%. In India, public sector undertakings, utilities, large FMCG companies and established banks have historically been among the higher-yielding names, while fast-growing companies often pay nothing at all.

A very high yield is worth investigating rather than celebrating. Yield rises when the price falls, so an unusually high figure often means the market expects trouble, or reflects a one-off special dividend that will not repeat. Check whether the dividend is sustainable out of actual earnings before treating the yield as an income stream.

## How dividends are taxed in India

Dividends have been taxed in the investor's hands since April 2020:

- Dividends are added to your total income and taxed at **your slab rate**. In the 30% slab, tax with cess on a ₹1,000 dividend is ₹312, which leaves ₹688.
- A company deducts 10% [TDS](/glossary/tds) if it pays you more than ₹10,000 in a financial year. You adjust this when you file your return.
- There is no separate concessional rate as there is for long-term [capital gains](/glossary/capital-gains).

## Mutual funds and IDCW

Mutual funds once offered a "dividend option", renamed **IDCW**, meaning Income Distribution cum Capital Withdrawal. SEBI required the change because the old name was misleading, and the new one describes exactly what happens.

An IDCW payout is not a bonus. It comes out of the fund's own assets, so the [NAV](/glossary/nav) drops by the amount distributed, and the payout is taxed at your slab rate. You are being handed back part of your own investment and taxed on it.

For almost every investor, the **growth option** is the better default: value stays in the NAV, compounds, and is taxed only when you sell, at capital gains rates that are usually more favourable than slab rates. If you need regular income, an [SWP](/glossary/swp) is generally more tax-efficient than IDCW because only the gain portion of each withdrawal is taxed.`,
    faq: [
      {
        q: "Do all companies pay dividends?",
        a: "No. The board decides each time, and many growing companies keep their profits to invest in the business. A company can also cut or skip a dividend.",
      },
      {
        q: "Is a dividend paid on shares bought on the ex-dividend date?",
        a: "No. You must have bought the shares before the ex-dividend date. If you buy on that date or later, the seller receives the dividend.",
      },
    ],
    related: ["ipo", "capital-gains", "mutual-fund", "net-worth"],
    relatedHref: "/calculators/capital-gains",
    relatedLabel: "Capital Gains Calculator",
  },
  {
    slug: "expense-ratio",
    term: "Expense Ratio",
    category: "Investing",
    short:
      "Expense ratio is the yearly fee a mutual fund or ETF charges, as a percentage of your money. On ₹1,00,000, a 1% ratio costs about ₹1,000 a year.",
    bodyMarkdown: `The expense ratio is the yearly fee a [mutual fund](/glossary/mutual-fund) or [ETF](/glossary/etf) charges, shown as a percentage of the money it manages. A 1% ratio on ₹1,00,000 costs about ₹1,000 a year. It pays for fund management and running costs, and, in a regular plan, the distributor's commission.

## How it is actually charged

The fee is accrued **daily** and deducted from the fund's assets before the [NAV](/glossary/nav) is published. So the NAV you see every evening is already net of costs.

A fund with a 1.5% annual expense ratio deducts roughly 1.5 divided by 365 of its assets each day. If the underlying portfolio gained 10% in a year, the NAV rises by about 8.5%. Nothing tells you the other 1.5% existed.

## What it costs over a lifetime

Take a ₹10,000 monthly [SIP](/glossary/sip) for 25 years, assuming the underlying portfolio returns 12% before fees.

| Expense ratio | Final corpus (approx) | Cost of the fee |
| --- | --- | --- |
| 0.2% | ₹1.83 crore | Baseline |
| 1.0% | ₹1.59 crore | About ₹24 lakh |
| 1.8% | ₹1.38 crore | About ₹45 lakh |
| 2.2% | ₹1.29 crore | About ₹54 lakh |

The percentages look like rounding errors. The rupee figures do not. The reason is that the fee is charged on the **whole balance every year**, so it grows exactly as your corpus grows, and the money removed also stops compounding.

## SEBI limits on expense ratio

SEBI sets the most a fund can charge, and the limit falls as the fund grows. Since 1 April 2026 the limits apply to the **base expense ratio**, which leaves out GST, stamp duty and brokerage. For open-ended equity schemes, the highest base ratio is 2.10% on the first ₹500 crore of assets. For other actively managed open-ended schemes it is 1.85%.

Index funds and ETFs usually charge far less than active funds, and direct plans charge less than regular plans. Check the current figure on the fund house or AMFI website, because it changes.

## Expense ratio in direct and regular plans

A direct plan and a regular plan of the same scheme hold an **identical portfolio** managed by the same person. The only difference is that the regular plan's expense ratio includes distributor commission.

The gap is often 0.5% to 1% a year. The [direct plan](/glossary/direct-plan) page shows what that adds up to.

In return, you choose and track the fund yourself, without a distributor's help.

## What the expense ratio does not include

- **Exit load**, charged if you redeem within a defined period, commonly around 1% within a year
- **Brokerage** you pay your broker when buying or selling an ETF
- **Securities transaction tax** and other statutory charges
- **Your own tax** on [capital gains](/glossary/capital-gains) when you sell

So the true cost of owning a fund is a little higher than the headline ratio.`,
    faq: [
      {
        q: "What is a good expense ratio for a mutual fund in India?",
        a: "Compare funds of the same type. For two funds that copy the same index, the lower ratio is usually better if tracking error is similar. For an active fund, check whether its returns after costs have beaten its index over several years.",
      },
    ],
    related: ["direct-plan", "index-fund", "etf", "mutual-fund", "nav"],
    relatedHref: "/calculators/mutual-fund-returns",
    relatedLabel: "Mutual Fund Returns Calculator",
  },
  {
    slug: "lumpsum",
    term: "Lumpsum",
    category: "Investing",
    short:
      "A lumpsum is a one-time investment of a large amount. ₹5 lakh growing at an assumed 12% a year becomes about ₹15.5 lakh in 10 years.",
    bodyMarkdown: `A lumpsum investment is a single, one-time deposit of a large amount, as opposed to spreading the same money across monthly instalments through a [SIP](/glossary/sip). The whole sum starts working, and compounding, from day one.

Most people do not choose between the two in the abstract. The question arises when money arrives in a lump: an annual bonus, a maturing [fixed deposit](/glossary/fixed-deposit), gratuity on leaving a job, the sale of a property, an inheritance.

## What ₹5 lakh becomes

At an assumed 12% a year, compounded:

| Years | Value of ₹5 lakh |
| --- | --- |
| 5 | About ₹8.8 lakh |
| 10 | About ₹15.5 lakh |
| 15 | About ₹27.4 lakh |
| 20 | About ₹48.2 lakh |

Twelve percent is an assumption for illustration, not a forecast. Equity returns are uneven and any of these paths would contain years of losses. Run your own assumptions in the [lumpsum calculator](/calculators/lumpsum).

## Lumpsum or SIP

The mathematical answer and the practical answer differ, and both are worth knowing.

**The maths favours lumpsum.** Markets rise over most long periods, so money invested earlier compounds longer. The longer the period, the stronger this effect tends to be.

**Behaviour often favours staggering.** The majority-of-the-time result is cold comfort if you deploy ₹20 lakh a fortnight before a 25% correction. Staggering does not improve the expected return. It improves your odds of still being invested in two years, which for many people is the binding constraint.

| | Lumpsum | SIP |
| --- | --- | --- |
| Money working from day one | All of it | A twelfth each month |
| Timing risk | Concentrated on one date | Spread across dates |
| Best when | Markets rise from here | Markets fall then recover |
| Emotional difficulty | High | Low |
| Suits | Existing capital | Monthly income |

## Spreading a lumpsum with an STP

A **[Systematic Transfer Plan](/glossary/stp)** (STP) spreads a large sum over several months.

You park the full amount in a liquid or ultra-short debt fund of the same fund house, where it earns a modest return with low volatility. You then instruct the AMC to transfer a fixed amount into your chosen equity fund every week or month, typically over six to twelve months.

The idle portion keeps earning something rather than sitting in a savings account, and the equity exposure builds gradually. Note that each transfer out of the debt fund is technically a redemption and can create a small taxable gain, so check the treatment before setting up a long STP.

## Where lumpsum is clearly right

- **Debt and guaranteed instruments.** There is no timing risk in a fixed deposit or a PPF contribution, so staggering achieves nothing. Deposit early and earn more.
- **Money that has been sitting in cash for months.** Waiting for a better entry point is itself a timing bet, and one you have already been losing to [inflation](/glossary/inflation).
- **A long horizon.** Over fifteen or twenty years, the entry date matters far less than the number of years invested.

## Where it is clearly wrong

- **Money you need within three years.** Lumpsum into equity with a short horizon is not investing, it is a bet on the next 24 months.
- **Your entire emergency reserve.** Keep that separate and accessible. See [emergency fund](/glossary/emergency-fund).
- **Immediately after a large windfall, without a plan.** Sitting on it in a liquid fund for a month while you decide costs very little and prevents expensive impulses.

## Common mistakes

**Waiting for a correction.** People hold cash for a year waiting for a dip, then miss a 20% rally and invest at a higher price anyway. Time in the market has historically beaten timing it.

**Putting it all in one fund or one sector.** A large sum is exactly where [diversification](/glossary/diversification) matters most.

**Forgetting the tax.** A lumpsum redeemed later is a single large [capital gain](/glossary/capital-gains) in one financial year, which may push you past the annual exemption in a way that staggered redemptions would not.

If the money arrives monthly from a salary, this whole debate does not apply. A SIP is simply how you invest income as it comes, and [rupee cost averaging](/glossary/rupee-cost-averaging) happens as a by-product.`,
    faq: [
      {
        q: "What is the minimum amount for a lumpsum mutual fund investment?",
        a: "Most Indian schemes accept a one-time investment from ₹1,000, and some from ₹500 or ₹5,000 depending on the fund. There is no regulatory minimum, so the figure is set by each asset management company. Check the scheme information document before assuming a particular amount.",
      },
      {
        q: "How is a lumpsum mutual fund investment taxed?",
        a: "Equity fund units sold within 12 months are taxed at 20% on the gain. After 12 months, the rate is 12.5% on gains above ₹1.25 lakh a year. Selling in two different financial years lets you use the ₹1.25 lakh exemption twice.",
      },
    ],
    related: ["sip", "stp", "rupee-cost-averaging", "mutual-fund", "cagr"],
    relatedHref: "/calculators/lumpsum",
    relatedLabel: "Lumpsum Calculator",
  },
  {
    slug: "swp",
    term: "SWP",
    category: "Investing",
    short:
      "An SWP pays you a fixed amount from your mutual fund at set intervals, usually monthly. The rest stays invested, so your balance can grow or run out.",
    bodyMarkdown: `An SWP, or Systematic Withdrawal Plan, pays you a fixed amount from your mutual fund at regular intervals, usually every month. The fund sells just enough units each time, and the rest stay invested. It works like a [SIP](/glossary/sip) in reverse.

## How the mechanics work

You hold units. Each month, on your chosen date, the fund redeems just enough units to pay you the amount you specified, at that day's [NAV](/glossary/nav).

Say you hold ₹50 lakh and want ₹25,000 a month. If the NAV is ₹100, the fund sells 250 units. If the NAV has risen to ₹110 the next month, it sells about 227 units. If it has fallen to ₹90, it sells about 278.

That last case is the important one. When markets fall, an SWP sells **more** units for the same rupees. This is [rupee cost averaging](/glossary/rupee-cost-averaging) running in reverse, and it works against you rather than for you.

## Will the corpus last?

The arithmetic is simply growth against withdrawal rate.

On a ₹50 lakh corpus with an assumed 10% annual return:

| Monthly withdrawal | Annual withdrawal rate | Rough outcome |
| --- | --- | --- |
| ₹25,000 | 6% | Corpus grows slowly over time |
| ₹35,000 | 8.4% | Roughly stable, sensitive to bad years |
| ₹50,000 | 12% | Runs out in about 18 years |
| ₹70,000 | 16.8% | Runs out in about 9 years |

These figures assume the same return every year, which does not happen in practice. Lower withdrawals last longer. For the research behind one common guideline, see the [4 percent rule](/glossary/4-percent-rule).

## Sequence of returns risk

This is the genuine danger in an SWP, and it is not obvious.

Two retirees both average 10% a year over twenty years. One has good years first and bad years later; the other has the bad years first. The average is identical, the outcome is not. The one who hit a market crash in the first three years of withdrawals sold a large number of units at depressed prices, permanently removing them from the recovery, and may run out of money years earlier.

The practical defences are to keep two to three years of planned withdrawals in a liquid or short-duration debt fund so you are not forced to sell equity during a fall, to hold the equity portion for the later years of the plan, and to be willing to reduce withdrawals temporarily in a bad year.

## Tax on SWP and on IDCW

An IDCW or dividend payout is taxed in full at your **slab rate**. On ₹25,000 in the 30% slab, tax with cess is ₹7,800.

An SWP withdrawal is a redemption, so only the **gain portion** of each withdrawal is taxable, and it is taxed at [capital gains](/glossary/capital-gains) rates. If ₹25,000 of units includes ₹5,000 of gain, only that ₹5,000 is assessed, and for equity units held over a year it falls under the long-term rate with an annual exemption threshold applied first.

The rest is your own capital coming back, which was never income. For a retiree drawing from a large corpus, the difference over a decade is substantial. Rates and exemptions change with Budget announcements, so confirm the current figures.

## Practical points before you start one

- **Check the exit load.** Withdrawals within the load period, often one year, attract a charge on top of tax. Many people start an SWP only after that window closes.
- **Growth option only.** Running an SWP on an IDCW plan combines the worst of both.
- **Debt funds for short horizons.** If the corpus must last only three or four years, an equity SWP exposes you to exactly the volatility you cannot afford.
- **You can change or stop it any time.** Unlike an annuity, an SWP is fully reversible and the corpus remains yours and inheritable, which is one of its main advantages over the annuity leg of [NPS](/glossary/nps).

Model your own withdrawal rate in the [SWP calculator](/calculators/swp).`,
    faq: [
      {
        q: "Is SWP better than a fixed deposit for regular income?",
        a: "An SWP usually delivers better post-tax income because only the gain portion is taxed, while FD interest is fully taxed at your slab rate. The trade-off is that an SWP corpus can fall in value, whereas an FD cannot. Many retirees use both: an FD for essentials, an SWP for the rest.",
      },
      {
        q: "Can I stop or change my SWP anytime?",
        a: "Yes. An SWP is an instruction to the fund house, not a contract. You can pause it, change the amount or frequency, or cancel it entirely, usually with a few working days notice. The corpus remains yours throughout and passes to your nominee, unlike money locked into an annuity.",
      },
    ],
    related: ["sip", "4-percent-rule", "annuity", "capital-gains", "debt-fund"],
    relatedHref: "/calculators/swp",
    relatedLabel: "SWP Calculator",
  },
  {
    slug: "rupee-cost-averaging",
    term: "Rupee Cost Averaging",
    category: "Investing",
    short:
      "Rupee cost averaging means a fixed monthly amount buys more units when prices are low and fewer when they are high. A SIP does this for you.",
    bodyMarkdown: `Rupee cost averaging is what happens automatically when you invest a **fixed rupee amount** at regular intervals rather than buying a fixed number of units. Because the amount is fixed and the price is not, your money buys more units when prices are low and fewer when they are high. Your average cost per unit ends up below the average of the prices you paid.

Every [SIP](/glossary/sip) in a mutual fund works this way without any extra step.

## The proof, with numbers

Invest ₹6,000 a month for four months into a fund whose [NAV](/glossary/nav) moves as follows.

| Month | NAV | Units bought |
| --- | --- | --- |
| 1 | ₹100 | 60 |
| 2 | ₹75 | 80 |
| 3 | ₹60 | 100 |
| 4 | ₹120 | 50 |

Total invested: ₹24,000. Total units: 290.

Your average cost per unit is 24,000 divided by 290, which is about **₹82.76**.

Now take the simple average of the four prices: (100 plus 75 plus 60 plus 120) divided by 4 equals **₹88.75**.

You paid roughly ₹6 less per unit than the average price, without predicting anything, without a view on the market, and without a single decision after setting up the mandate. The mechanism is entirely arithmetic: the low-price months automatically received more of your money because each rupee bought more.

## What it does not do

**It does not guarantee a profit.** If a fund falls steadily for five years and stays down, rupee cost averaging simply means you accumulated units cheaply in a market that never recovered. You still lose money.

**It does not beat a lumpsum on average.** Over most historical periods, investing a lump sum immediately has outperformed staggering it, because markets rise more often than they fall and earlier money compounds longer. See [lumpsum](/glossary/lumpsum) for that comparison.

**It is not risk management.** It reduces the risk of a single unlucky entry date. It does nothing about the risk of the asset itself.

**It has no benefit in a fixed-return product.** A recurring deposit involves no varying price, so there is nothing to average. The averaging effect exists only where the purchase price fluctuates.

## What it actually gives you

Three real benefits, none of them magical:

- **It removes the entry-date decision.** You never have to be right about whether today is a good day to invest, which is a judgement almost nobody makes consistently well.
- **It keeps you buying during falls.** This is the one that matters most. The instalments during a bad quarter are the ones that buy the most units, and they are precisely the ones people cancel.
- **It matches how income arrives.** Salary comes monthly, so investing monthly is simply the natural rhythm, not a compromise.

## Where investors defeat it

The most expensive mistake is stopping a SIP when markets fall. Pausing during a correction cancels exactly the instalments that rupee cost averaging depends on, and converts a temporary decline into a permanent loss of the recovery.

The second is treating it as a licence to ignore what you are buying. Averaging into a persistently poor fund still leaves you in a poor fund. The mechanism improves your entry price; it does not improve the asset.

The third is expecting it to work over short periods. Four months of averaging in a flat market achieves nothing measurable. Its value accumulates across full market cycles, which is another way of saying it needs years.

## The reverse also exists

An [SWP](/glossary/swp) applies the same arithmetic in reverse: withdrawing a fixed amount monthly sells more units when prices are low, which works against you. Retirees drawing an income should understand that the mechanism is symmetric, and it is not friendly on the way out.`,
    faq: [
      {
        q: "Does rupee cost averaging apply to recurring deposits?",
        a: "No. An RD has a fixed contracted interest rate and no varying purchase price, so there is nothing to average. The effect exists only where you are buying units at a fluctuating price, which means market-linked products such as equity mutual funds, index funds and ETFs.",
      },
      {
        q: "How long does rupee cost averaging take to show a benefit?",
        a: "It needs full market cycles, so think in years rather than months. A few instalments in a flat market produce no measurable effect. The advantage accumulates when a SIP runs through at least one meaningful correction and the subsequent recovery, which typically means a horizon of five years or more.",
      },
    ],
    related: ["sip", "lumpsum", "mutual-fund", "diversification", "sip-full-form"],
    relatedHref: "/calculators/sip",
    relatedLabel: "SIP Calculator",
  },
  {
    slug: "diversification",
    term: "Diversification",
    category: "Investing",
    short:
      "Diversification means spreading money across investments that do not move together, so a loss in one has a limited effect on the whole.",
    bodyMarkdown: `Diversification means spreading money across investments that do not all move together, so a loss in any one of them has only a limited effect on your total portfolio. The old saying about eggs and baskets captures it, but the useful version is more precise: what matters is not how many holdings you have, it is whether they behave differently from each other.

## Two ways to diversify

**Within an asset class.** Owning 50 stocks instead of one. If a single company collapses in a fraud or a sector downturn, it is one holding among many rather than your entire savings. A [mutual fund](/glossary/mutual-fund) or [index fund](/glossary/index-fund) delivers this automatically for a few thousand rupees, which is why it is the practical starting point for most investors.

**Across asset classes.** Holding equity, debt, gold, real estate and cash. This is the layer that matters more, because within-equity diversification does nothing when the whole market falls. In 2008 and again in early 2020, essentially every Indian stock fell together. Debt and gold did not.

## What correlation means in practice

Two assets are correlated when they tend to rise and fall at the same time. Diversification only works when correlation is low.

- **Equity and debt** typically have low or negative correlation. Bonds often hold up or rise when equity falls, particularly when interest rates are cut in response.
- **Equity and gold** have historically been weakly correlated in India, and gold has often risen during crises and currency weakness.
- **Two large-cap equity funds** are close to perfectly correlated. Owning both is duplication.
- **International equity** adds geographic and currency diversification, though global markets have become more correlated over time.

## Diversification example

Suppose Indian equity falls 30% in a year while debt returns 7% and gold rises 15%.

| Portfolio | Composition | Approximate year return |
| --- | --- | --- |
| All equity | 100% equity | minus 30% |
| Diversified | 60% equity, 30% debt, 10% gold | minus 14.4% |

The diversified portfolio still lost money. Diversification is not insurance. But a 14% fall is one most investors can hold through, and a 30% fall is where people capitulate and sell at the bottom. The real benefit is that it keeps you invested.

The cost is symmetric: in a year when equity rises 30% and the others return the same, the diversified portfolio gains 21.6%. You give up upside to buy the ability to stay in the game.

## A common starting framework

There is no single correct allocation. It depends on your horizon, your income stability and how much volatility you can actually tolerate rather than how much you think you can.

- **Long horizon, stable income:** equity-heavy, with debt as ballast and a small gold allocation.
- **Approaching a goal within three to five years:** shift progressively into debt so a crash cannot derail it.
- **Retired and drawing income:** enough in debt and liquid funds to cover several years of withdrawals, so equity is never sold at a low. See [SWP](/glossary/swp).

Whatever you choose, **rebalance** periodically, perhaps once a year. If equity has run up and now forms 80% of a portfolio you intended to be 60%, selling the excess and topping up debt restores your intended risk. It also forces you to sell high and buy low, which is difficult to do on instinct. Note that rebalancing triggers [capital gains](/glossary/capital-gains), so consider doing it with fresh contributions where possible.

## Over-diversification is real

Owning twelve mutual funds does not make you twelve times safer. Beyond a point, additional funds add overlap, not protection.

Three equity funds in India frequently hold the same twenty large companies at similar weights. What you have built is an expensive, hard-to-track index fund. Two or three well-chosen funds across market caps, plus a debt allocation, is usually sufficient. Adding more mainly adds paperwork and dilutes any advantage your better holdings provide.

## What diversification cannot do

- **It does not prevent losses.** In a systemic crash, correlations rise and nearly everything falls together, at least temporarily.
- **It does not rescue a bad plan.** Diversifying across five poor investments still produces a poor outcome.
- **It does not remove the need for an [emergency fund](/glossary/emergency-fund).** A diversified portfolio can still be down when you need cash.

Its purpose is narrower and more valuable than people assume: it makes the outcome less dependent on you being right about any single thing.`,
    faq: [
      {
        q: "How many mutual funds should I hold for proper diversification?",
        a: "Usually two to four equity funds across market caps, plus a debt allocation, is sufficient for most Indian investors. Beyond that, funds start holding the same large companies and you gain overlap rather than protection. A single broad index fund plus a debt fund is a perfectly reasonable complete portfolio.",
      },
      {
        q: "How often should I rebalance my portfolio?",
        a: "Once a year is enough for most people, or whenever an allocation drifts more than about five to ten percentage points from your target. Where possible, rebalance using fresh contributions rather than selling, since selling triggers capital gains tax and, within a year of purchase, possible exit load.",
      },
    ],
    related: ["asset-allocation", "index-fund", "mutual-fund", "gold-etf", "debt-fund"],
  },

  // -- Tax ----------------------------------------------------------------
  {
    slug: "capital-gains",
    term: "Capital Gains",
    category: "Tax",
    short:
      "A capital gain is the profit from selling an asset. On listed shares, tax is 20% within 12 months and 12.5% above ₹1.25 lakh a year after that.",
    bodyMarkdown: `A capital gain is the profit you make when you sell an asset, such as shares, mutual funds, gold or property, for more than it cost. It is taxed only when you sell. On listed shares and equity funds, the rate is **20%** if you held them for 12 months or less, and **12.5%** above a yearly exemption of ₹1.25 lakh if you held them longer.

## Capital gains tax rates for FY 2026-27

The holding period decides whether a gain is short-term or long-term.

| Asset | Long-term after | Short-term rate | Long-term rate |
| --- | --- | --- | --- |
| Listed shares, equity mutual funds | 12 months | 20% | 12.5% above ₹1.25 lakh a year |
| Listed [gold ETFs](/glossary/gold-etf) | 12 months | Slab rate | 12.5% |
| Physical gold, gold funds, unlisted shares | 24 months | Slab rate | 12.5% |
| Property | 24 months | Slab rate | 12.5% |
| Debt funds bought on or after 1 April 2023 | Never | Slab rate | Slab rate |

A 4% cess is added to the tax. For a house or land bought before 23 July 2024, a resident individual can pay 20% after indexation instead of 12.5%, if that is lower.

## Capital gains tax example

Suppose you sell equity fund units held for two years and make a gain of ₹3,00,000. The first ₹1,25,000 is exempt. Tax on the other ₹1,75,000 at 12.5% is ₹21,875, or **₹22,750** with cess.

If you had sold within 12 months, the whole ₹3,00,000 would be taxed at 20%. That is ₹60,000, or ₹62,400 with cess. Try your own figures in the [capital gains calculator](/calculators/capital-gains).

## How to set off capital losses

A capital loss can reduce the tax on your gains:

- A short-term loss can be set off against short-term and long-term gains.
- A long-term loss can be set off only against long-term gains.
- An unused loss can be carried forward for eight years, but only if you file your return by the due date.

Selling a losing investment to use the loss this way is called [tax-loss harvesting](/glossary/tax-loss-harvesting).

## Ways to reduce capital gains tax

- **Use the ₹1.25 lakh exemption each year.** It cannot be carried forward.
- **Check the holding period before you sell.** Each SIP instalment has its own purchase date, and the oldest units are sold first.
- **Property sellers** can claim relief under Sections 54, 54F and 54EC of the 1961 Act by reinvesting within set time limits.

A [dividend](/glossary/dividend) is not a capital gain. It is taxed at your slab rate.`,
    faq: [
      {
        q: "Do I pay tax if my investment has gone up but I have not sold?",
        a: "No. The gain is taxed only when you sell, redeem or transfer the asset.",
      },
      {
        q: "Does the tax-free limit of ₹12 lakh cover capital gains?",
        a: "No. The Section 87A rebate in the new regime does not reduce tax charged at special rates, such as 20% and 12.5% on equity gains.",
      },
    ],
    related: ["tax-loss-harvesting", "elss", "gold-etf", "dividend", "itr"],
    relatedHref: "/calculators/capital-gains",
    relatedLabel: "Capital Gains Calculator",
  },
  {
    slug: "tds",
    term: "TDS",
    category: "Tax",
    short:
      "TDS is income tax cut by the payer before you get salary, interest or rent. It is set off against your final tax, and any excess is refunded.",
    bodyMarkdown: `TDS, or Tax Deducted at Source, is income tax that the payer cuts from your income before paying you. The payer deposits it with the government against your PAN. TDS is not an extra tax. It is set off against your final tax when you file your return, and any excess comes back as a refund.

## TDS rates and limits for FY 2026-27

TDS applies only when a payment crosses a set limit. These are the ones most individuals meet, for payments to residents.

| Payment | No TDS up to | Rate |
| --- | --- | --- |
| Salary | Tax on the year's income is nil | Your average tax rate |
| Bank interest, below 60 | ₹50,000 a year per bank | 10% |
| Bank interest, 60 and above | ₹1,00,000 a year per bank | 10% |
| Dividend | ₹10,000 a year per company | 10% |
| Professional fees | ₹50,000 a year | 10% |
| Rent paid by an individual tenant | ₹50,000 a month | 2% |
| Property purchase | Below ₹50 lakh | 1% |

If the payer does not have your PAN, the rate is usually 20%. Under the Income-tax Act, 2025, salary TDS is in Section 392 and most other payments are in Section 393. Work out an amount with the [TDS calculator](/calculators/tds).

## TDS example

A 40-year-old earns ₹80,000 of interest from one bank in a year. That is above ₹50,000, so the bank deducts 10% of the full ₹80,000, which is ₹8,000, and pays ₹72,000. If this person is in the 30% slab, tax on the interest is ₹24,960 with cess. They pay the remaining ₹16,960 themselves. If their total tax for the year is nil, they claim the ₹8,000 back.

## How to check TDS and get a refund

TDS cut in your name appears in [Form 26AS](/glossary/form-26as), and in the Annual Information Statement on the income tax portal. Compare it with your [Form 16](/glossary/form-16) or bank certificate. Then file your [income tax return](/glossary/itr) and enter the TDS. If TDS is more than your tax, the difference is refunded to your bank account.

## How to stop TDS when you owe no tax

You can give the bank a declaration that your total tax for the year will be nil. Until March 2026 this was Form 15G for people below 60 and Form 15H for senior citizens. From 1 April 2026, one form, **Form 121**, replaces both. The declaration stops the deduction. It does not make taxable interest tax free.

## When you have to deduct TDS yourself

Two cases apply to ordinary individuals:

- **Rent:** a tenant paying more than ₹50,000 a month to a resident landlord must deduct 2%. This is separate from the [HRA](/glossary/hra) claim.
- **Property:** a buyer of property worth ₹50 lakh or more must deduct 1% and deposit it. On a ₹60 lakh flat that is ₹60,000.

## TDS and TCS

TDS is cut by the person paying you. TCS, or Tax Collected at Source, is added by a seller on some transactions, such as overseas tour packages. Both count towards your income tax. Neither is related to [GST](/glossary/gst).`,
    faq: [
      {
        q: "Does splitting fixed deposits avoid TDS?",
        a: "Not at the same bank, because the limit applies to your total interest from that bank. Interest from different banks is counted separately for TDS, but all of it is still taxable.",
      },
      {
        q: "Is TDS the final tax on interest?",
        a: "No. TDS is a flat 10%. If your slab rate is higher, you pay the balance when you file. If it is lower, you get a refund.",
      },
    ],
    related: ["form-26as", "form-16", "itr", "advance-tax", "fixed-deposit"],
    relatedHref: "/calculators/tds",
    relatedLabel: "TDS Calculator",
  },
  {
    slug: "gst",
    term: "GST",
    category: "Tax",
    short:
      "GST is India's single tax on most goods and services. The main rates are 5% and 18%, with 40% on luxury and harmful goods. The buyer pays it.",
    bodyMarkdown: `GST, the Goods and Services Tax, is a single indirect tax on most goods and services sold in India. Businesses collect it, but the final buyer pays it. Since 22 September 2025 the main rates are **5% and 18%**, with **40%** on luxury and harmful goods. Many essentials are taxed at nil.

GST started on 1 July 2017 and replaced VAT, service tax, central excise and several other taxes. The rates are set by the GST Council.

## GST rates in 2026

| Rate | Typical items |
| --- | --- |
| Nil | Fresh milk, unpacked grains, individual life and health insurance |
| 3% | Gold and silver |
| 5% | Most packaged food and daily-use items |
| 18% | Most other goods and services |
| 40% | Luxury cars, aerated drinks and similar goods |

The old 12% and 28% slabs ended for most items on 22 September 2025. Petrol, diesel and alcohol for drinking are outside GST. The centre and states tax them separately, which is why fuel prices differ between states.

## CGST, SGST and IGST

GST is split according to where the seller and buyer are.

- **CGST** goes to the central government and **SGST** to the state. Both apply when the sale is within one state.
- **IGST** applies when goods or services move between states, and on imports.

At 18%, a sale within Maharashtra shows 9% CGST and 9% SGST. A sale from Maharashtra to Karnataka shows 18% IGST. The buyer pays the same total.

## GST calculation example

To add GST, multiply the price by the rate. A ₹1,000 service at 18% has GST of ₹180, so the bill is ₹1,180.

To remove GST from an inclusive price, divide by 1 plus the rate. ₹1,180 / 1.18 = ₹1,000, so the GST is ₹180. The [GST calculator](/calculators/gst) does both.

## Input tax credit in GST

Input tax credit lets a registered business subtract the GST it paid on purchases from the GST it collects on sales. Tax is then paid only on the value each business adds. Here is a chain at 18%:

| Stage | Sale price | GST charged | Credit | GST paid to government |
| --- | --- | --- | --- | --- |
| Manufacturer | ₹1,000 | ₹180 | Nil | ₹180 |
| Wholesaler | ₹1,400 | ₹252 | ₹180 | ₹72 |
| Retailer | ₹2,000 | ₹360 | ₹252 | ₹108 |

The government receives ₹360, which is 18% of the final price of ₹2,000.

## Who must register for GST

GST registration is required when yearly turnover crosses **₹40 lakh for goods** or **₹20 lakh for services** in most states. Limits are lower in some special category states. Some sellers must register whatever their turnover, such as most people selling goods to other states. A business that is not registered cannot charge GST.`,
    faq: [
      {
        q: "Is GST charged on credit card interest?",
        a: "Yes, at 18%. It also applies to late fees and annual fees. Interest of ₹1,000 on a card bill therefore costs ₹1,180.",
      },
      {
        q: "Is GST included in the MRP?",
        a: "Yes. The maximum retail price printed on a pack already includes GST. A shop cannot add GST on top of it.",
      },
      {
        q: "Is GST the same as income tax?",
        a: "No. GST is charged on what you buy. Income tax and TDS are charged on what you earn.",
      },
    ],
    related: ["tds", "itr", "pan-card", "hallmark"],
    relatedHref: "/calculators/gst",
    relatedLabel: "GST Calculator",
  },
  {
    slug: "hra",
    term: "HRA",
    category: "Tax",
    short:
      "HRA is the part of your salary meant for rent. Some of it is tax free in the old regime if you pay rent. The new tax regime has no HRA exemption.",
    bodyMarkdown: `HRA, or House Rent Allowance, is the part of a salary paid to help with rent. If you pay rent and choose the **old tax regime**, some of it is exempt from tax. The exempt amount is the lowest of three figures. The new tax regime gives no HRA exemption.

## How HRA exemption is calculated

HRA exemption is the **lowest** of these three amounts:

1. The HRA you received.
2. Rent paid minus 10% of salary.
3. 50% of salary in a listed metro city, or 40% elsewhere.

Salary here means basic pay plus dearness allowance that counts for retirement benefits. It does not include bonus or other allowances.

## Which cities get 50% HRA

From FY 2026-27, the 50% limit covers eight cities: Delhi, Mumbai, Kolkata, Chennai, Bengaluru, Hyderabad, Pune and Ahmedabad. For FY 2025-26 and earlier, only the first four counted. Everywhere else the limit is 40%.

## HRA exemption example

A Mumbai employee has a basic salary of ₹40,000 a month, HRA of ₹20,000 and rent of ₹18,000.

| Test | Working for the year | Amount |
| --- | --- | --- |
| HRA received | ₹20,000 x 12 | ₹2,40,000 |
| Rent minus 10% of salary | ₹2,16,000 minus ₹48,000 | **₹1,68,000** |
| 50% of salary | 50% of ₹4,80,000 | ₹2,40,000 |

The lowest is ₹1,68,000, so that much is exempt and ₹72,000 is taxable. In the 30% slab the exemption saves ₹52,416, including cess. If rent is 10% of salary or less, the exemption is zero. Work out yours with the [HRA calculator](/calculators/hra).

## Documents needed to claim HRA

- Rent receipts and a rent agreement.
- Bank records of the rent paid.
- The landlord's PAN if rent is more than ₹1,00,000 a year.

These go to your employer with the investment declaration, which is Form 124 from April 2026 (earlier Form 12BB). When rent is above ₹1,00,000 a year, the form also asks how you are related to the landlord. If you miss your employer's deadline, you can still claim the exemption in your [income tax return](/glossary/itr).

If rent is more than ₹50,000 a month, you must also deduct 2% [TDS](/glossary/tds) from it.

## HRA when you live with parents or own a house

- **Paying rent to parents:** allowed if they own the house, you really pay the rent, and they declare it as income.
- **Living in your own house:** no exemption.
- **Owning a house in another city:** you can claim HRA on your rent and also home loan interest on the house you own.
- **Salary without HRA:** Section 80GG allows a smaller deduction, also only in the old regime.

HRA alone rarely decides the regime. Compare your total deductions on the [tax regime break-even page](/tax-regime-break-even).`,
    faq: [
      {
        q: "Is it compulsory to give the landlord's PAN for HRA?",
        a: "Yes, if you pay more than ₹1,00,000 of rent in a year. Below that, the employer may accept receipts without a PAN.",
      },
      {
        q: "Can a husband and wife both claim HRA for the same house?",
        a: "Each can claim only for the rent they themselves pay. If they split the rent and have proof of both payments, each can claim on their own share.",
      },
    ],
    related: ["new-tax-regime", "section-80c", "tds", "form-16", "itr"],
    relatedHref: "/calculators/hra",
    relatedLabel: "HRA Calculator",
  },
  {
    slug: "section-80c",
    term: "Section 80C",
    category: "Tax",
    short:
      "Section 80C cuts taxable income by up to ₹1.5 lakh a year for PPF, EPF, ELSS, insurance and similar payments. It works only in the old tax regime.",
    bodyMarkdown: `Section 80C is a tax deduction of up to **₹1.5 lakh a year** for certain savings and expenses, such as PPF, EPF, ELSS and life insurance. It reduces your taxable income, not your tax. It is available only in the **old tax regime**. In the Income-tax Act, 2025, which applies from 1 April 2026, the same deduction is Section 123.

## How much tax Section 80C saves

The saving depends on your slab. These figures are for the full ₹1.5 lakh and include 4% cess.

| Old regime slab | Tax saved |
| --- | --- |
| 5% | ₹7,800 |
| 20% | ₹31,200 |
| 30% | ₹46,800 |

## What counts under Section 80C

**Savings and investments**

- Your own [EPF](/glossary/epf) contribution, and [PPF](/glossary/ppf)
- [ELSS](/glossary/elss) mutual funds
- [National Savings Certificate](/glossary/nsc)
- [Sukanya Samriddhi](/glossary/sukanya-samriddhi) for a daughter
- [Senior Citizens Savings Scheme](/glossary/senior-citizen-savings)
- Five-year tax-saving fixed deposit
- [ULIP](/glossary/ulip) premiums

**Expenses**

- Life insurance premiums for yourself, your spouse and children
- Home loan principal
- Tuition fees for up to two children in India
- Stamp duty and registration when you buy a house

## The ₹1.5 lakh limit is shared

All Section 80C items share one ₹1.5 lakh limit, so check what you have already used. For example, a basic salary of ₹50,000 a month with 12% EPF uses ₹72,000 a year. That leaves ₹78,000 for everything else.

## 80C options compared

| Option | Lock-in | Return | Tax on gains |
| --- | --- | --- | --- |
| ELSS | 3 years | Follows the share market | 12.5% above ₹1.25 lakh a year |
| PPF | 15 years | 7.1%, reset every quarter | None |
| Tax-saving FD | 5 years | Fixed when you open it | Slab rate |
| NSC | 5 years | 7.7%, fixed when you buy | Slab rate |
| Sukanya Samriddhi | Until the girl is an adult | 8.2%, reset every quarter | None |

Scheme rates are for October to December 2026.

## Deductions outside the 80C limit

Some old regime deductions have their own limits: [NPS](/glossary/nps) contributions (₹50,000 more under 80CCD(1B)), health insurance under [Section 80D](/glossary/section-80d), education loan interest under 80E, and home loan interest under 24(b).

Decide the regime before you invest to save tax. In the [new tax regime](/glossary/new-tax-regime), 80C investments give no deduction. The guide on [how to save income tax](/blog/how-to-save-income-tax) covers the order to do this in.`,
    faq: [
      {
        q: "Can I claim 80C if I forgot to tell my employer?",
        a: "Yes. Claim it in your income tax return in the old regime, as long as you paid within the financial year. Any extra TDS comes back as a refund.",
      },
      {
        q: "Is 80C allowed on a parent's insurance premium?",
        a: "No. Life insurance premiums count for yourself, your spouse and your children. Health insurance for parents is covered separately by Section 80D.",
      },
    ],
    related: ["ppf", "elss", "nsc", "section-80d", "new-tax-regime"],
    relatedHref: "/blog/how-to-save-income-tax",
    relatedLabel: "How to Save Income Tax",
  },

  // -- Credit -------------------------------------------------------------
  {
    slug: "cibil-score",
    term: "CIBIL Score",
    category: "Credit",
    short:
      "A CIBIL score is a number from 300 to 900 that shows how well you have repaid loans and cards. Many lenders prefer a score of 750 or more.",
    bodyMarkdown: `A CIBIL score is a three-digit number from **300 to 900** that shows how well you have repaid loans and credit cards. TransUnion CIBIL, one of India's four credit bureaus, works it out from your credit report. A higher score is better, and many lenders treat **750 or more** as good.

## CIBIL score ranges

There is no official cut-off, and each lender sets its own rule. This is a general guide.

| CIBIL score | What it usually means |
| --- | --- |
| 750 to 900 | Good. Easier approval, often at better rates |
| 700 to 749 | Fair to good. Approval is likely, but the rate may be higher |
| 600 to 699 | Weak. Fewer lenders, higher rates |
| 300 to 599 | Poor. Unsecured loans and cards are hard to get |
| NA, NH or -1 | No credit history. This is not a bad score |

## What changes a CIBIL score

- **Payment history:** late payments and defaults do the most harm.
- **Credit utilisation:** using a large part of your card limit lowers the score. Many lenders and bureaus suggest staying under 30%. See [credit utilisation](/glossary/credit-utilization).
- **Age of accounts:** a longer record helps.
- **Type of credit:** a mix of secured and unsecured loans can help a little.
- **New applications:** several loan or card applications close together can lower it.

Income, savings and your job are not part of the score.

## CIBIL score example

Take someone with a card limit of ₹2,00,000 and a bill of ₹1,60,000. Their utilisation is 80%, which looks risky to a lender even if they pay on time. Paying ₹1,00,000 before the statement date brings the bill to ₹60,000 and utilisation to 30%.

## How to check your CIBIL score for free

You can get one free full credit report from CIBIL every calendar year on its website. Checking your own score does not lower it. The [CIBIL score check guide](/blog/cibil-score-check-improve-guide) shows the steps.

## How to correct a CIBIL report

Read the account list in your [credit report](/glossary/credit-report), not just the score. Look for loans you did not take, closed accounts shown as open and wrong overdue amounts. You can raise a dispute free on the CIBIL website. Under RBI rules, the lender and bureau have 30 days to resolve it, and must pay ₹100 a day for delay after that.

## CIBIL score and credit score: the difference

A CIBIL score is one brand of [credit score](/glossary/credit-score). Experian, Equifax and CRIF High Mark also give scores in India. The numbers can differ because each bureau has its own data and method.`,
    faq: [
      {
        q: "How often is a CIBIL score updated?",
        a: "From 1 July 2026, RBI rules require lenders to send updates to credit bureaus every week. A payment can therefore show up sooner than under the earlier fortnightly cycle. How much the score moves still depends on your whole record.",
      },
      {
        q: "What does a CIBIL score of -1, NA or NH mean?",
        a: "It means CIBIL has no history, or too little recent history, to give a score. It is common for people who have never had a loan or card. Some banks offer a card against a fixed deposit to help build a record.",
      },
      {
        q: "Can someone remove a late payment from my CIBIL report for a fee?",
        a: "No one can remove correct information. If the entry is wrong, you can dispute it yourself for free.",
      },
    ],
    related: ["credit-score", "credit-report", "credit-utilization", "loan-default", "foir"],
    relatedHref: "/blog/cibil-score-check-improve-guide",
    relatedLabel: "How to Check Your CIBIL Score",
  },
  {
    slug: "credit-score",
    term: "Credit Score",
    category: "Credit",
    short:
      "A credit score is a number from 300 to 900 that tells lenders how reliably you repay. Checking your own score is a soft check and never lowers it.",
    bodyMarkdown: `A credit score is a three-digit number that tells lenders how reliably you repay loans and card bills. In India it runs from **300 to 900**, and higher is better. Many lenders treat 750 or more as strong. A better score can mean easier approval and a lower interest rate.

## What does a credit score check mean?

A credit score check means someone looks up your score or credit report at a bureau. There are two kinds. A **soft check** happens when you look at your own score, and it does not affect the score. A **hard check** happens when you apply for a loan or card and the lender pulls your report.

| | Soft check | Hard check |
| --- | --- | --- |
| Who does it | You, or a lender or app looking for offers to show you | A lender, after you apply for a loan or card |
| Does it affect the score? | No | It can lower it slightly, mainly if there are many in a short time |
| Who can see it | You. It is not normally shown to other lenders | You and lenders who later check your report |
| Example | Opening your score in a banking app | Applying for a home loan |

You can check your own score as often as you like. The [credit score check guide](/blog/cibil-score-check-improve-guide) shows how to do it free.

## Credit score ranges in India

| Credit score range | Rating | What it usually means |
|---|---|---|
| **750 to 900** | Excellent | Easier approval and better rates at many lenders |
| **700 to 749** | Good | Approval is likely, sometimes at a higher rate |
| **650 to 699** | Fair | Higher rates, and some cards may be declined |
| **300 to 649** | Weak | Many banks may decline an unsecured loan |

These bands are a general guide. Each lender sets its own cut-off.

## The four credit bureaus in India

India has four credit bureaus licensed by the RBI: **TransUnion CIBIL, Experian, Equifax and CRIF High Mark**. Your score can differ between them because each has its own data and method. None is the official one. The [CIBIL score](/glossary/cibil-score) page covers the most widely used of the four.

## What affects a credit score

| Factor | How much it matters | What helps |
|---|---|---|
| **Payment history** | Most | Pay every EMI and card bill on time |
| **Credit utilisation** | High | Use less than 30% of your card limit |
| **Age of credit** | Medium | Keep old, well-managed accounts open |
| **Credit mix** | Lower | Have both secured and unsecured credit over time |
| **New applications** | Lower | Avoid many applications close together |

Your income is not part of the score. Carrying a card balance does not help either. Pay the bill in full.

## What a low credit score can cost

Suppose two people each borrow ₹50 lakh for 20 years. One is offered 8.5% and the other, with a weaker score, 9.5%. Their EMIs are ₹43,391 and ₹46,607. The difference is about ₹3,215 a month, or **₹7.7 lakh** over the full loan. The rates are examples. Try your own in the [EMI calculator](/calculators/emi).

## How to improve a credit score

1. Pay anything overdue first.
2. Check your [credit report](/glossary/credit-report) for mistakes and dispute them free with the bureau.
3. Pay down card balances before the statement date.
4. Pay every bill on time from now on.
5. Wait before making new loan or card applications.

From 1 July 2026, lenders must update credit bureaus every week, so a payment can show up sooner than before. A weak record still takes months of on-time payments to repair. See [how to improve your credit score](/blog/how-to-improve-credit-score) for a full plan.`,
    faq: [
      {
        q: "Why is my credit score different on different apps?",
        a: "The apps may be using different bureaus. Each bureau holds slightly different data and uses its own method, so the numbers rarely match exactly.",
      },
      {
        q: "Does closing an old credit card improve my score?",
        a: "Usually not. Closing it cuts your total limit, which raises your utilisation, and it can shorten your credit history over time.",
      },
      {
        q: "Is Equifax the same as CIBIL?",
        a: "No. They are two separate credit bureaus. Both give scores from 300 to 900 in India, but from their own data.",
      },
      {
        q: "Why has my score not gone up after I repaid a loan?",
        a: "The lender may not have reported it yet. If the report still shows the loan as open or as settled instead of closed after a few weeks, ask the lender for a no-dues certificate and raise a dispute.",
      },
    ],
    related: ["cibil-score", "credit-report", "credit-utilization", "foir", "emi"],
    relatedHref: "/blog/how-to-improve-credit-score",
    relatedLabel: "How to Improve Your Credit Score",
  },

  // -- Banking ------------------------------------------------------------
  {
    slug: "emi",
    term: "EMI",
    category: "Banking",
    short:
      "An EMI is the fixed monthly payment on a loan, made up of interest and principal. A ₹20 lakh loan at 9% for 20 years has an EMI of ₹17,995.",
    bodyMarkdown: `An EMI, or Equated Monthly Instalment, is the fixed amount you pay a lender every month until a loan is repaid. Part of it is interest and part reduces the loan. For example, a ₹20 lakh loan at 9% for 20 years has an EMI of ₹17,995.

Three inputs determine the size of an EMI: the loan amount, the interest rate, and the tenure. Nothing else.

## How the interest and principal split changes

In the early months, almost all of your EMI is interest, because the outstanding balance is at its largest. As the principal slowly falls, the interest component shrinks and more of the same fixed payment goes toward reducing the loan.

Take a ₹20 lakh home loan at 9% over 20 years. The EMI is about **₹17,995**.

| Month | Interest portion | Principal portion |
| --- | --- | --- |
| 1 | About ₹15,000 | About ₹2,995 |
| 60 | About ₹13,340 | About ₹4,655 |
| 120 | About ₹10,710 | About ₹7,285 |
| 240 | About ₹134 | About ₹17,861 |

After five years of paying ₹17,995 every month, roughly ₹10.8 lakh has left your account and the loan balance has fallen by only about ₹2.3 lakh. This is not a trick; it is simply what interest on a large outstanding balance looks like. But it explains why selling a house early in a loan often leaves borrowers surprised at how little equity they have built.

## How loan tenure changes the total cost

Lengthening the tenure lowers the monthly figure and raises the total cost sharply.

On the same ₹20 lakh at 9%:

| Tenure | EMI | Total interest paid |
| --- | --- | --- |
| 10 years | About ₹25,335 | About ₹10.4 lakh |
| 15 years | About ₹20,285 | About ₹16.5 lakh |
| 20 years | About ₹17,995 | About ₹23.2 lakh |
| 30 years | About ₹16,092 | About ₹37.9 lakh |

Going from 20 to 30 years saves ₹1,903 a month and costs nearly ₹15 lakh extra in interest. Lenders will often suggest a longer tenure because it makes the EMI look affordable. It is the most expensive kind of affordable.

Test your own combination in the [EMI calculator](/calculators/emi).

## Fixed and floating rates

**Floating rate** loans are linked to an external benchmark, usually the RBI repo rate under the external benchmark lending rate framework. When the repo rate moves, your rate moves. Most Indian home loans are floating.

Important detail: when rates rise on a floating home loan, most lenders keep your EMI unchanged and **extend the tenure** instead. Your monthly outgo looks stable while the loan quietly gets longer and more expensive. Check your amortisation schedule after any rate change rather than assuming nothing happened.

**Fixed rate** loans hold the rate for a defined period. They cost more upfront and remove uncertainty. They are more common in personal and car loans than home loans.

## How prepayment saves interest

Because interest is charged on the outstanding balance, any prepayment removes interest for the entire remaining tenure. The earlier it happens, the more it saves.

On the ₹20 lakh, 20 year, 9% loan, paying an extra ₹5,000 a month from the start clears the loan in just under 12 years instead of 20 and saves about ₹10.7 lakh of interest.

Under RBI rules, **floating rate loans taken by individuals for non-business purposes carry no prepayment or foreclosure penalty**. Fixed rate loans can carry a charge, so check your loan agreement. When you prepay, tell the lender explicitly to reduce the tenure rather than the EMI, since reducing the tenure saves far more.

## What else affects your EMI

Your [credit score](/glossary/credit-score) directly determines the rate you are offered, and many lenders now publish different rates for different score bands. A one percentage point difference on a ₹50 lakh, 20 year loan is about ₹7.7 lakh over the term.

Lenders also apply a **[fixed obligation to income ratio](/glossary/foir)** (FOIR), usually wanting your total EMIs to stay within roughly 40% to 50% of net monthly income. Existing car loans and credit card dues therefore reduce how much home loan you can get.

## Common mistakes

- **Choosing the longest tenure the bank offers** because the EMI looks comfortable
- **Prepaying and asking for a lower EMI** instead of a shorter tenure
- **Ignoring processing fees, insurance bundled with the loan, and legal charges** when comparing offers
- **Taking a personal loan to close a credit card** without addressing the spending that created the balance
- **Not maintaining a buffer.** A missed EMI is reported to the bureaus and damages your score for years

Home loan interest also carries tax relief under Section 24(b) and the principal counts toward [Section 80C](/glossary/section-80c), mainly in the old tax regime. In the new regime, interest is deductible only for a let-out property.`,
    faq: [
      {
        q: "How is EMI calculated in India?",
        a: "The standard formula is P multiplied by r multiplied by (1 plus r) to the power n, divided by (1 plus r) to the power n minus 1. P is the principal, r the monthly interest rate (annual rate divided by 12 divided by 100), and n the number of months. An EMI calculator does this instantly.",
      },
      {
        q: "What happens if I miss an EMI payment?",
        a: "The lender can add a penal charge, and the delay is reported to the credit bureaus, which can lower your score. After 90 days overdue, the loan is classed as a non-performing asset. Contact the lender early if you cannot pay.",
      },
    ],
    related: ["amortisation", "foir", "credit-score", "loan-default", "secured-vs-unsecured-loan"],
    relatedHref: "/calculators/emi",
    relatedLabel: "EMI Calculator",
  },
  {
    slug: "fixed-deposit",
    term: "Fixed Deposit (FD)",
    category: "Banking",
    short:
      "A fixed deposit (FD) keeps a lump sum with a bank for a set term at a fixed interest rate. Deposits are insured up to ₹5 lakh per bank.",
    bodyMarkdown: `A fixed deposit (FD) is a lump sum you keep with a bank for a chosen term, from 7 days to 10 years, at an interest rate fixed on the day you open it. The rate does not change during the term. For example, ₹1,00,000 at 7% for five years grows to ₹1,41,478.

## How FD interest is calculated

Most bank FDs compound quarterly, which is why the maturity value is a little higher than simple interest would suggest.

Put ₹1,00,000 into a 5-year FD at 7% compounded quarterly and it matures at roughly **₹1,41,478**. Simple interest at the same rate would have given ₹1,35,000. The extra ₹6,478 is interest earning interest: modest over five years, and the reason longer terms pull ahead disproportionately. You can test any combination in the [FD calculator](/calculators/fd).

Note that the advertised rate is annual. A "7% FD" does not pay 7% per quarter.

## Cumulative or payout

An FD comes in two shapes, and the right one depends on whether you need income now.

A **cumulative** FD reinvests the interest, so nothing is paid out until maturity and the whole sum compounds. This is the version that produces the ₹1,41,478 above, and it suits anyone who does not need the money in the meantime.

A **non-cumulative** FD pays interest out monthly or quarterly. The total return is slightly lower because nothing compounds, but it produces regular income, which is why retirees frequently choose it.

## Is a fixed deposit safe?

Deposits are insured by the DICGC up to **₹5 lakh per depositor per bank**, and that limit is worth reading carefully. It covers principal and interest combined, it applies per bank rather than per deposit, and it aggregates across all your accounts at that bank including savings.

Someone holding ₹12 lakh at a single bank is insured for ₹5 lakh, not ₹12 lakh. Spreading large sums across banks is the straightforward fix, and it matters most with small finance banks and co-operative banks, which is precisely where the highest advertised rates tend to appear. A higher rate is compensation for higher risk, not a free gift.

## Tax and TDS on FD interest

FD interest is fully taxable at your slab rate, and it is taxable **as it accrues** each year, not only when the deposit matures. People with 5-year cumulative FDs are regularly caught out by this, having declared nothing for four years.

A bank deducts 10% [TDS](/glossary/tds) when your interest from that bank is more than **₹50,000** in a year, or **₹1,00,000** if you are 60 or older. If you owe no tax for the year, Form 121 stops the deduction. It replaced Forms 15G and 15H from 1 April 2026.

Senior citizens also receive a higher interest rate at most banks, usually around half a percentage point.

## Breaking it early

You can withdraw before maturity, and it costs you twice. The bank applies a penalty, typically around 0.5% to 1%, and, more significantly, recalculates your interest at the rate applicable to the period you actually stayed invested, not the rate you originally booked.

Break a 5-year FD after 18 months and you earn the 18-month rate minus the penalty, which can be far below what you expected. Splitting a large amount into several smaller FDs is a simple hedge: you break only the one you need.

## Where an FD fits

An FD is the right home for money you cannot afford to see fall: an emergency fund, a house deposit you need next year, cash you will spend within a defined period. It is a poor vehicle for long-horizon wealth building, because the post-tax return often barely clears [inflation](/glossary/inflation).

For goals a decade away, a [SIP](/glossary/sip) into equity has historically done far better while being far more volatile along the way. Compare post-tax returns in our [PPF vs FD comparison](/comparisons/ppf-vs-fd), track [RBI Repo Rate History](/research/rbi-repo-rate-history), or estimate maturity in the [FD Calculator](/calculators/fd). See also [recurring deposit](/glossary/recurring-deposit) if you want FD-like safety but are saving monthly rather than investing a lump sum.`,
    faq: [
      {
        q: "Do senior citizens get a higher FD rate?",
        a: "Most banks pay people aged 60 and above a little more, often about 0.5 percentage points. Their TDS limit on bank interest is also higher, at ₹1,00,000 a year.",
      },
      {
        q: "Is a 5 year tax-saving FD worth it?",
        a: "It qualifies for a Section 80C deduction under the old regime, but the interest is fully taxed at your slab rate and the money is locked for five years with no premature withdrawal. Compared with ELSS, which has a three year lock-in, or PPF, which is tax-free, it is usually the weakest 80C option.",
      },
    ],
    related: ["recurring-deposit", "tds", "senior-citizen-savings", "nsc", "compound-interest"],
    relatedHref: "/calculators/fd",
    relatedLabel: "FD Calculator",
  },
  {
    slug: "recurring-deposit",
    term: "Recurring Deposit (RD)",
    category: "Banking",
    short:
      "A recurring deposit (RD) is a bank deposit you build with a fixed monthly payment. The interest rate is fixed when you open it, as in an FD.",
    bodyMarkdown: `A recurring deposit (RD) is a bank deposit you build by paying a fixed amount every month, for a term of six months to ten years. The interest rate is fixed on the day you open it. For example, ₹5,000 a month for 12 months at 7% grows to about ₹62,300.

## Who it is actually for

An RD suits someone who wants [fixed deposit](/glossary/fixed-deposit) safety and predictability but does not have a lump sum to place. That is most salaried people early in their careers, and anyone saving toward a defined near-term goal from monthly income.

The commitment is the feature. Money leaves the account on a fixed date before it can be spent, which is the same behavioural trick that makes a [SIP](/glossary/sip) work, with a guaranteed return instead of a market-linked one.

## Why the return is lower than an FD at the same rate

In a fixed deposit the entire amount earns interest for the whole term. In a recurring deposit each instalment only earns interest for the months remaining after it is paid. Your first ₹5,000 earns for the full term; your last ₹5,000 earns for about a month.

Deposit ₹5,000 a month for 12 months at 7% and you will have paid in ₹60,000 and receive about **₹62,300** at maturity, or about ₹2,300 of interest. A single ₹60,000 FD at the same 7% for the same year would have earned closer to ₹4,300, because all of it was working from day one.

Neither is a better rate. They are the same rate applied to different amounts of time, which is exactly what you would expect. The RD's real comparison is not against an FD you could not have funded. It is against leaving the money in a savings account, where it would have earned considerably less.

## RD or SIP?

They solve the same behavioural problem and produce very different outcomes, so the choice comes down to your time horizon.

An RD gives a **guaranteed** return, taxed at your slab rate, with no possibility of loss. Over one to three years, for money you know you will spend (a deposit, a wedding, a planned purchase), that certainty is worth more than a higher expected return.

An equity SIP has no guarantee and can be worth less than you put in at any given moment. Over ten years or more it has historically delivered considerably more, and its long-term gains are taxed more favourably than interest income. For money you will not touch for a decade, that trade has usually been worth making.

The mistake is using an RD for a twenty-year goal, where inflation quietly erodes it, or a SIP for money you need in fourteen months, where a bad quarter can force you to sell at the worst time.

## Missing an instalment

Miss a month and the bank levies a small penalty, and repeated defaults can lead to the account being closed prematurely with interest recalculated on less favourable terms. Set the standing instruction for a date shortly after your salary lands rather than late in the month.

## Tax

RD interest is fully taxable at your slab rate, and taxable as it accrues rather than only at maturity. RD and FD interest from the same bank is added together for [TDS](/glossary/tds). The bank deducts 10% if the total is more than ₹50,000 in a year, or ₹1,00,000 if you are 60 or older. Form 121 stops the deduction if you owe no tax for the year.

Senior citizens generally receive a higher rate, and the same **₹5 lakh per depositor per bank** DICGC insurance that covers fixed deposits covers recurring deposits too, counted together across all your accounts at that bank.

## Before you open one

Compare rates across banks, since the spread is wider than people assume, and check the premature-closure terms rather than assuming they are standard. Use the [RD calculator](/calculators/rd) to see the actual maturity value for your amount and term before committing. The number is usually lower than a first guess, for the timing reason above, and it is better to know that at the start.`,
    faq: [
      {
        q: "Can I withdraw an RD before maturity?",
        a: "Yes, but it costs you. The bank applies a premature closure penalty and recalculates interest at the rate applicable to the period you actually stayed invested rather than the contracted rate. Some banks also refuse withdrawals within an initial minimum period, so check the terms before opening one.",
      },
    ],
    related: ["fixed-deposit", "ppf", "sip", "tds"],
    relatedHref: "/calculators/rd",
    relatedLabel: "RD Calculator",
  },
  {
    slug: "gratuity",
    term: "Gratuity",
    category: "Banking",
    short:
      "Gratuity is a lump sum an employer pays for long service: 15 days' wages for each year worked. Permanent staff qualify after five years.",
    bodyMarkdown: `Gratuity is a lump sum an employer must pay an employee for long service. It equals 15 days' wages for every completed year. Permanent employees qualify after **five years** with the same employer. Fixed-term employees qualify after **one year** under the Code on Social Security, 2020, which replaced the Payment of Gratuity Act on 21 November 2025.

The law covers factories, mines, shops and establishments with 10 or more employees. Gratuity is payable when you resign, retire or are laid off.

## Who can get gratuity

| Situation | Service needed |
| --- | --- |
| Permanent employee | 5 years of continuous service |
| Fixed-term employee hired directly | 1 year, paid in proportion to the contract |
| Death or disablement | No minimum |

Some courts have treated 4 years and 240 days as five years. Not every employer accepts this, so ask HR which rule it follows. Contract workers supplied by an agency are not fixed-term employees of the company they work at.

## Gratuity formula and example

**Gratuity = last monthly wages x 15 / 26 x years of service.** A final part-year of more than six months counts as a full year.

With wages of ₹50,000 and 10 years of service: ₹50,000 x 15 / 26 x 10 = **₹2,88,462**. With 15 years and 7 months, service rounds up to 16 years and gratuity is **₹4,61,538**. Work out yours with the [gratuity calculator](/calculators/gratuity).

## What counts as wages for gratuity

Wages for gratuity mean basic pay plus dearness allowance, with one new rule. If your other allowances add up to more than half of total pay, the excess is added back to wages.

For example, take total pay of ₹1,00,000 a month with basic of ₹35,000. Allowances are ₹65,000, which is ₹15,000 over half. Wages for gratuity become ₹50,000, so each year of service earns ₹28,846 instead of ₹20,192.

## Tax on gratuity

Gratuity is tax free for private-sector employees up to the lowest of three amounts: the gratuity received, the formula amount, and **₹20 lakh**. The ₹20 lakh is a lifetime limit across all employers. Anything above it is taxed as salary. Government employees pay no tax on gratuity.

## When gratuity must be paid

Gratuity must be paid within 30 days of becoming due. After that the employer owes simple interest. Apply in writing when you leave. If the employer does not pay, you can complain to the labour department's competent authority.

Gratuity does not carry over between employers, so three jobs of four years each earn a permanent employee nothing. The gratuity line in a CTC letter is the employer's yearly provision, not money you already own. For more detail on the new law, read [gratuity rules in India for 2026](/blog/gratuity-rules-india-2026).`,
    faq: [
      {
        q: "Do I get gratuity if I resign before 5 years?",
        a: "A permanent employee usually does not. The exceptions are death or disablement, where no minimum applies, and fixed-term employees, who qualify after one year.",
      },
      {
        q: "Is gratuity part of CTC?",
        a: "Many employers include it, at about 4.81% of basic pay (15/26 divided by 12). It is not paid monthly, and you receive it only if you qualify when you leave.",
      },
      {
        q: "Can an employer refuse to pay gratuity?",
        a: "Only in limited cases, such as dismissal for wilful damage to property or a serious offence. Even then, damage-related forfeiture is limited to the value of the loss.",
      },
    ],
    related: ["epf", "nps", "hra", "net-worth"],
    relatedHref: "/calculators/gratuity",
    relatedLabel: "Gratuity Calculator",
  },
  {
    slug: "term-insurance",
    term: "Term Insurance",
    category: "Banking",
    short:
      "Term insurance pays your family a fixed sum if you die during the policy term. If you live past the term, a plain plan pays nothing back.",
    bodyMarkdown: `Term insurance is life cover for a fixed number of years. If you die during the term, your nominee receives the sum assured. If you survive, a plain term plan pays nothing. Because there is no savings part, the premium is much lower than for an endowment policy with the same cover.

## Term insurance compared with endowment plans

| | Term plan | Endowment plan |
| --- | --- | --- |
| Pays on death | Yes | Yes |
| Pays if you survive | No | Yes |
| Premium for the same cover | Low | Much higher |
| Main purpose | Protection | Protection and savings |

The premium depends on your age, health, smoking, cover and term, so compare quotes from several insurers. GST on individual life insurance premiums has been nil since 22 September 2025. A [ULIP](/glossary/ulip) also combines cover with investment, but its value follows the market.

## How much cover you need

The common rule of thumb is **10 to 15 times your annual income**. It is a starting point, not an answer.

A more careful method adds up:

- The income your dependants would need, multiplied by the years they would need it
- All outstanding liabilities, especially a home loan, so the family is not forced to sell the house
- Specific future costs such as children's education and marriage
- Then subtracts existing assets and any employer-provided cover

For example, someone earns ₹12 lakh a year, has a home loan of ₹40 lakh and savings of ₹15 lakh. Ten times income is ₹1.2 crore. Adding the loan and subtracting the savings gives cover of about **₹1.45 crore**.

Do not rely on employer group cover as your main protection. It usually ends the day you leave the job, and it is typically a small multiple of salary.

## Buy it early

The premium is set by your age and health when you buy, and usually stays the same for the whole term. The same cover costs less a year at 25 than at 35.

Health also matters. Once a condition such as diabetes or hypertension is on record, premiums rise or exclusions appear. Buying while healthy is one of the few decisions in personal finance where waiting has no upside at all.

## Why term insurance claims get rejected

A common reason for rejection is **non-disclosure**. Smoking, alcohol consumption, existing medical conditions, family medical history, income, and any other policies you hold must all be declared truthfully.

Understating smoking to get a cheaper premium is a false statement that can void the entire claim at exactly the moment your family needs it. The premium difference is small. The consequence of hiding it is total.

Insurers must generally settle honestly disclosed claims, and Section 45 of the Insurance Act limits an insurer's ability to challenge a policy after three years. That protection depends on having disclosed properly in the first place.

## Riders and variants worth understanding

- **Critical illness rider:** pays a lump sum on diagnosis of specified conditions. Often useful, but compare against a standalone health or critical illness policy.
- **Accidental death benefit:** increases the payout if death is accidental. Cheap, and of limited value if your base cover is already adequate.
- **Waiver of premium:** future premiums are waived on disability. Usually worth having.
- **Return of premium plans:** give your premiums back if you survive. They cost much more than a plain plan with the same cover.

## Practical points

- **Name a nominee and keep it updated.** Under the MWP Act, a policy taken for the benefit of wife and children is protected from creditors, which is worth knowing if you have business liabilities.
- **Tell your family the policy exists** and where the papers are.
- **Check the claim settlement ratio and the amount settlement ratio** of the insurer, published annually by IRDAI.
- **Premiums qualify under [Section 80C](/glossary/section-80c)** under the old regime, though tax saving is a reason to buy the right cover, never a reason to buy the wrong product.

Term insurance protects income. An [emergency fund](/glossary/emergency-fund) protects against smaller shocks. Health insurance protects against medical bills. All three do different jobs, and none substitutes for another.`,
    faq: [
      {
        q: "Is term insurance premium eligible for tax deduction?",
        a: "Yes, under Section 80C within the ₹1.5 lakh limit, in the old regime only. The money paid to the nominee on death is tax free in both regimes.",
      },
    ],
    related: ["ulip", "section-80c", "section-80d", "emergency-fund", "net-worth"],
    relatedHref: "/blog/term-insurance-guide-india",
    relatedLabel: "Term Insurance Guide",
  },
  {
    slug: "emergency-fund",
    term: "Emergency Fund",
    category: "Banking",
    short:
      "An emergency fund is money kept aside for sudden costs such as job loss or a medical bill. A common target is 3 to 6 months of basic expenses.",
    bodyMarkdown: `An emergency fund is money kept aside for sudden costs, such as a job loss, a medical bill or an urgent repair. A common target is three to six months of essential expenses. If your essentials cost ₹45,000 a month, that is ₹1,35,000 to ₹2,70,000.

## How much you actually need

The standard guideline is **three to six months of essential expenses**, but the right number depends on how stable your income is and how many people rely on it.

| Your situation | Suggested buffer |
| --- | --- |
| Salaried, dual income, no dependants | 3 months |
| Salaried, sole earner with dependants | 6 months |
| Freelance, contract or commission income | 9 to 12 months |
| Business owner with variable receipts | 12 months |
| Approaching retirement or with health issues in the family | Larger, and more conservative |

Note the phrase **essential expenses**, not income. Count rent or EMI, groceries, utilities, school fees, insurance premiums, medicines, fuel and transport. Exclude eating out, travel and discretionary shopping, since those stop in a genuine emergency.

Work out your own target with the [emergency fund calculator](/calculators/goal-emergency-fund).

## Where to keep it

The requirements are safety, access within a day or two, and no chance of the value falling. Return is the last consideration, not the first.

- **A separate savings account.** Simplest, instantly accessible, and the low interest is the price of that. Keeping it at a different bank from your salary account creates helpful friction against casual spending.
- **A sweep-in or flexi fixed deposit.** Earns FD rates while allowing withdrawal in units without breaking the whole deposit. A good middle option.
- **Liquid or overnight mutual funds.** Slightly better returns, redemption typically in one working day, with instant redemption available up to a limit on many schemes. Very low but not literally zero risk.
- **Several smaller FDs rather than one large one.** So you break only what you need. See [fixed deposit](/glossary/fixed-deposit).

Where **not** to keep it: equity funds, stocks, [ELSS](/glossary/elss) (locked three years), [PPF](/glossary/ppf) (locked 15 years), real estate, gold jewellery, or anything with an exit load or a lock-in. The one guarantee about emergencies is that they do not wait for a good market.

## What counts as an emergency

The test is whether the expense is **unexpected, necessary and urgent**. All three.

Genuine: job loss, a medical bill insurance does not cover, urgent home or vehicle repair, an unplanned trip for a family emergency, sudden income loss for the self-employed.

Not emergencies: a festival sale, a phone upgrade, a planned holiday, an insurance premium you knew was due, a wedding you have known about for a year. Those are planned expenses and belong in a separate savings pot, often a [recurring deposit](/glossary/recurring-deposit).

## Building one from nothing

The full six months is intimidating, which is why people never start. Break it up.

1. **Reach ₹25,000 first.** This alone covers most small shocks and stops the reflex of reaching for a credit card.
2. **Get to one month of expenses.** Automate a transfer on salary day so it happens before you can spend it.
3. **Build to three months.** Direct bonuses, tax refunds, appraisal increments and any windfall here rather than into lifestyle.
4. **Extend to six, or more if your income is irregular.**

A useful sequencing note: if you have credit card debt, build a small buffer of around ₹25,000, then clear that debt aggressively, then return to building the full fund. Card interest is far higher than what a savings account pays.

## After you use it

Using the fund is not a failure. That is what it was for. But rebuilding it becomes the immediate priority, ahead of resuming [SIP](/glossary/sip) top-ups or discretionary spending, because you are now exposed until it is replenished.

## It is not a substitute for insurance

An emergency fund handles the gap and the deductible. It does not handle a ₹15 lakh hospital bill or the loss of a breadwinner's income permanently.

Health insurance covers medical costs. [Term insurance](/glossary/term-insurance) replaces income for dependants. The emergency fund covers everything smaller and faster than those. All three are separate jobs, and holding one does not excuse skipping the others.

Read our full [emergency fund guide](/blog/emergency-fund-guide) for a step by step plan.`,
    faq: [
      {
        q: "Should I invest my emergency fund to earn better returns?",
        a: "No. The purpose of the fund is certainty of access, not return. Chasing an extra two or three percent by putting it in equity means it may be down exactly when you need it. Accept a modest return as the cost of the guarantee, and invest separately for growth.",
      },
      {
        q: "Is a liquid fund good for an emergency fund?",
        a: "Yes, for part of it. Liquid and overnight funds typically redeem within one working day, and many offer instant redemption up to a limit. They usually earn more than a savings account with very low risk. Keeping some money in a savings account alongside covers the truly immediate needs.",
      },
    ],
    related: ["liquid-fund", "fixed-deposit", "term-insurance", "net-worth"],
    relatedHref: "/calculators/goal-emergency-fund",
    relatedLabel: "Emergency Fund Calculator",
  },
  {
    slug: "net-worth",
    term: "Net Worth",
    category: "Banking",
    short:
      "Net worth is everything you own minus everything you owe. Assets of ₹89 lakh and loans of ₹52.6 lakh give a net worth of ₹36.4 lakh.",
    bodyMarkdown: `Net worth is everything you own minus everything you owe. If your savings, investments and property are worth ₹89 lakh and your loans total ₹52.6 lakh, your net worth is ₹36.4 lakh. It can be negative if you owe more than you own.

Income tells you what flows in. Net worth tells you what you have kept. Two people earning identical salaries can have wildly different net worths after ten years, and the gap has almost nothing to do with the salary.

## How to calculate it

**Assets:** cash and bank balances, [fixed deposits](/glossary/fixed-deposit) and recurring deposits, [mutual funds](/glossary/mutual-fund) and stocks at current market value, [PPF](/glossary/ppf) and [EPF](/glossary/epf) balances, [NPS](/glossary/nps) corpus, gold at current value, the market value of any property, the surrender value of insurance policies, and money owed to you.

**Liabilities:** the outstanding principal on a home loan, car loan, personal loan or education loan, credit card balances, any borrowing from family, and taxes payable.

**Net worth equals assets minus liabilities.**

A worked example for a 32 year old:

| Assets | Amount |
| --- | --- |
| Savings and emergency fund | ₹3,00,000 |
| EPF balance | ₹8,00,000 |
| Mutual funds | ₹6,50,000 |
| PPF | ₹4,00,000 |
| Flat, current market value | ₹65,00,000 |
| Gold | ₹2,50,000 |
| **Total assets** | **₹89,00,000** |

| Liabilities | Amount |
| --- | --- |
| Home loan outstanding | ₹48,00,000 |
| Car loan outstanding | ₹4,00,000 |
| Credit card balance | ₹60,000 |
| **Total liabilities** | **₹52,60,000** |

Net worth: **₹36,40,000**. Add up your own in the [net worth calculator](/calculators/net-worth).

## How to value your assets

The calculation is only as useful as the inputs, and there are four places people flatter themselves.

**Value property realistically.** Use a price similar flats in your building have actually sold for, not the asking price of the most optimistic listing. If you would need to accept 10% less to sell within three months, use that.

**Use current market value, not what you paid.** For equity and gold, today's value is the only relevant number, in both directions.

**Count the outstanding loan principal, not the total you borrowed.** Your amortisation schedule shows the current balance, which early in an [EMI](/glossary/emi) schedule is far higher than people expect.

**Do not count a car as an appreciating asset.** It is worth roughly its resale value, and that falls every year while the loan on it may not fall as quickly.

**Depreciating assets like electronics and furniture** are usually left out entirely, because their resale value is negligible and including them just adds noise.

## Negative net worth is normal

Early in a career, a student loan or a new home loan can easily exceed your assets. That is not failure. A 26 year old with an education loan and ₹40,000 in savings has a negative net worth and may be in an excellent position, because the loan bought earning capacity.

What matters is the **direction of travel**, measured over years. Net worth improving steadily is the signal. A single snapshot means very little.

## Net worth compared with income

Income is easy to grow and easy to spend. Net worth only grows when you keep some of it.

The pattern that catches people is lifestyle inflation: a salary doubles, and so does spending, so net worth barely moves. Meanwhile someone earning less but saving 30% of it compounds quietly past them. Tracking net worth makes this visible in a way a payslip never does.

It also captures debt properly. A person who buys a ₹15 lakh car on loan sees their assets rise and their liabilities rise more, and their net worth falls. Income accounting would have shown nothing.

## How to track it

Once or twice a year is enough. Quarterly if you enjoy it. More often than that and you are just watching market noise.

Keep a simple spreadsheet with the same categories each time so the comparison is meaningful. Record the date. Over five years the trend line tells you more about your financial life than any single decision within it.

Useful things to watch alongside the headline number:

- **Savings rate:** what percentage of income you actually kept this year
- **The debt portion:** liabilities as a share of assets, which should fall over time
- **Liquid net worth:** net worth excluding your primary residence, since you cannot spend the house you live in
- **Real growth:** whether net worth grew faster than [inflation](/glossary/inflation)

That last point matters. A net worth rising 5% a year while inflation runs at 6% is quietly shrinking.

Net worth is a scorecard, not a plan. It works best alongside an adequate [emergency fund](/glossary/emergency-fund), sensible [diversification](/glossary/diversification), and enough [term insurance](/glossary/term-insurance) that a single event cannot undo years of accumulation.`,
    faq: [
      {
        q: "What is a good net worth for my age in India?",
        a: "There is no reliable benchmark, since it depends on income, city, family responsibilities and when you started earning. A more useful measure is your savings rate and whether net worth is growing faster than inflation. Comparing your own trajectory year on year is far more informative than comparing against averages.",
      },
      {
        q: "Does my EPF balance count as an asset?",
        a: "Yes. Your accumulated EPF, PPF and NPS balances are real assets and should be included, even though they are illiquid until specified conditions are met. For many salaried Indians, EPF is the single largest financial asset outside a house, and leaving it out understates net worth considerably.",
      },
    ],
    related: ["emergency-fund", "diversification", "term-insurance", "inflation"],
    relatedHref: "/calculators/net-worth",
    relatedLabel: "Net Worth Calculator",
  },

  // -- AI -----------------------------------------------------------------
  {
    slug: "artificial-intelligence",
    term: "Artificial Intelligence",
    category: "AI",
    short:
      "Artificial intelligence (AI) is software that does tasks that normally need human intelligence, such as reading text or spotting card fraud.",
    bodyMarkdown: `Artificial Intelligence is the broad field of building computer systems that do things which normally require human intelligence: recognising a face, understanding a sentence, planning a route, spotting a fraudulent transaction, writing a paragraph.

## The layers, from widest to narrowest

- **Artificial Intelligence** is the umbrella: any technique that makes a machine behave in a way we would call intelligent.
- **[Machine learning](/glossary/machine-learning)** is the subset where the system learns patterns from examples instead of being given explicit rules.
- **Deep learning** is machine learning built on [neural networks](/glossary/neural-network) with many layers, which is what made modern image and speech recognition work.
- **[Generative AI](/glossary/generative-ai)** is deep learning applied to producing new content rather than only classifying existing content.
- **[Large language models](/glossary/large-language-model)** are the specific kind of generative AI behind ChatGPT, Claude and Gemini.

When someone says "we use AI", the useful follow-up question is which of these layers they actually mean.

## Rule-based AI and learned AI

Early AI was written by hand. An expert wrote out thousands of if-then rules, and the system followed them. This worked for narrow problems like chess openings and tax calculations, and failed completely at anything fuzzy, because nobody can write down the rules that distinguish a cat from a dog.

Modern AI mostly learns. You show it a million labelled photos and it works out the distinguishing patterns itself. Nobody programmed the definition of a cat. The system inferred it from examples, which is why it can also be confidently wrong in ways nobody anticipated.

## Narrow AI is all that currently exists

Every AI system in use today is **narrow**: excellent at the specific task it was trained for, and useless outside it. A model that beats every human at Go cannot order a taxi. A model that writes fluent essays cannot reliably add up a column of numbers.

**Artificial general intelligence**, a system with broad human-level ability across arbitrary tasks, does not exist. It is a research goal and a subject of serious disagreement about timelines. Marketing that implies otherwise is marketing.

This matters practically. The right question about an AI tool is never "is it intelligent" but "what exactly was it trained to do, and is my task inside that boundary".

## Where you already meet it in India

Most people use AI dozens of times a day without noticing:

- **UPI and card fraud detection** flagging an unusual transaction in milliseconds
- **Loan underwriting** at banks and NBFCs scoring applications
- **Voice assistants and speech recognition** in Hindi, Tamil, Bengali and other Indian languages
- **Recommendations** on YouTube, Instagram, Amazon and streaming apps
- **Maps** predicting traffic and arrival times
- **Spam and phishing filters** in Gmail
- **Chatbots** on banking, telecom and government service portals
- **Document processing** for KYC, insurance claims and cheque reading

## Practical implications if you are using AI tools

**It does not understand, it predicts.** A model producing a confident paragraph about Indian tax law is producing statistically likely text, not consulting the Income Tax Act. See [hallucination](/glossary/hallucination).

**It can be wrong in an authoritative voice.** This is the most dangerous property for anyone using AI for finance, health, legal or tax questions. Verify anything that affects a real decision.

**Training data has a cutoff.** Unless a tool is explicitly searching the web, it does not know about rules, rates or events after its training data ended, which matters a great deal for Indian tax and regulatory questions that change every Budget.

**It reflects the biases in its data.** Models trained mainly on Western English text often handle Indian names, addresses, contexts and languages less reliably.

**Your inputs may be retained.** Free consumer AI tools frequently use conversations to improve their models. Do not paste Aadhaar numbers, PAN details, bank statements, salary slips, client contracts or anything covered by confidentiality obligations. India's Digital Personal Data Protection Act places real obligations on organisations handling personal data, and pasting customer information into a public chatbot can breach them.

**It is a drafting tool, not an authority.** The reliable pattern is to use AI to produce a first version quickly and then apply your own judgement, rather than to outsource the judgement.

Explore practical tools in our [AI tools directory](/ai-tools) and see [prompt engineering](/glossary/prompt-engineering) for how to get better output.`,
    faq: [
      {
        q: "Is AI safe to use for financial decisions?",
        a: "Use it for explanation and drafting, not for decisions. AI tools produce confident text that may be outdated or simply wrong, and Indian tax rules, rates and limits change with every Budget. Treat AI output as a starting point and verify anything affecting real money against official sources or a qualified adviser.",
      },
    ],
    related: ["machine-learning", "large-language-model", "generative-ai", "neural-network"],
    relatedHref: "/ai-tools",
    relatedLabel: "AI Tools Directory",
  },
  {
    slug: "machine-learning",
    term: "Machine Learning",
    category: "AI",
    short:
      "Machine learning is a type of AI that learns from examples instead of fixed rules. Banks use it to spot card fraud and to judge loan risk.",
    bodyMarkdown: `Machine learning is the branch of [artificial intelligence](/glossary/artificial-intelligence) where a computer learns to make predictions from examples rather than following rules a human wrote out.

The distinction is worth making concrete. In traditional programming, a developer writes the logic: if the transaction is above ₹50,000 and from a new device and outside the usual city, flag it. In machine learning, you instead show the system a few million past transactions labelled fraudulent or genuine, and it works out the patterns itself, including patterns no analyst would have thought to write down.

## The three main styles

**Supervised learning** uses labelled examples. Each training case comes with the right answer, and the model learns to map inputs to outputs. This covers most practical business use: predicting loan default from applicant history, classifying an email as spam, estimating a house price from its features, reading the amount on a cheque.

**Unsupervised learning** has no labels. The model finds structure on its own, typically by grouping similar things together. A bank might use it to discover natural customer segments it had not defined in advance, or to spot transactions that look unlike anything else and therefore deserve a look.

**Reinforcement learning** learns by trial and feedback. The system takes actions, receives a reward or penalty, and adjusts. This is how systems learn to play games, route delivery fleets, or manage warehouse robots.

## How training actually works

Take a model predicting whether a loan applicant will default.

1. **Gather data.** Thousands of past applicants with their income, existing obligations, credit history, employment type, and crucially whether they actually defaulted.
2. **Split it.** Most of the data trains the model. A held-back portion tests it on cases it has never seen.
3. **Train.** The model makes predictions, compares them with the true outcomes, and adjusts its internal parameters to reduce the error. It repeats this many times.
4. **Test.** Accuracy is measured on the held-back data. Only this number means anything.
5. **Deploy and monitor.** Real-world performance drifts as behaviour changes, so models are retrained periodically.

## Overfitting, in one image

A model that memorises the training data rather than learning the underlying pattern is **overfitted**. It scores brilliantly on data it has seen and poorly on anything new.

The everyday analogy: a student who memorises the answers to last year's paper and is lost when the questions change. This is why the held-back test set exists, and why any claim of very high accuracy should be met with the question "on data the model had never seen?"

## Garbage in, garbage out

A machine learning model can only learn what its data contains, including the data's mistakes.

If a lender's historical decisions were biased against applicants from certain areas, a model trained on those decisions learns to reproduce that bias, and it does so with an air of mathematical objectivity that makes it harder to challenge. If the training data covers only metro customers, performance on rural applicants will be worse without anyone noticing.

For Indian applications specifically, models trained mostly on Western data often handle Indian names, addresses, transliteration, regional languages and local income patterns poorly. This is a data problem, not a technology problem, and it is fixed with better local data rather than a bigger model.

## Where you meet it in India

- **Credit scoring** at banks and NBFCs, increasingly using alternative data alongside bureau scores
- **UPI and card fraud detection**, which must decide in milliseconds
- **Insurance claim triage** and premium pricing
- **Crop yield and price prediction** in agri-tech
- **Demand forecasting** for quick commerce and logistics
- **Speech recognition** across Indian languages
- **Recommendations** on every content and shopping app you use

## Practical implications if you are using AI tools

Machine learning is the engine underneath [large language models](/glossary/large-language-model), which are trained on enormous text datasets using [neural networks](/glossary/neural-network). That inheritance explains their behaviour:

- **They generalise from patterns, so they can be confidently wrong** on anything underrepresented in training data.
- **They have a training cutoff.** A model does not know a rule changed in the last Budget unless it can search.
- **They reflect their data's skew,** which is why output about Indian contexts is sometimes noticeably weaker than about American ones.
- **Accuracy claims need context.** "95% accurate" is meaningless without knowing on what data and against what baseline.

If you are evaluating an AI product for a business, the questions that matter are what data it was trained on, how it performs on cases like yours, and what happens when it is wrong.`,
    faq: [
      {
        q: "What is the difference between machine learning and deep learning?",
        a: "Deep learning is a subset of machine learning that uses neural networks with many layers. Traditional machine learning often needs humans to specify which features matter; deep learning learns those features itself from raw data, which is why it transformed image recognition, speech and language but requires far more data and computing power.",
      },
      {
        q: "Do I need to know coding to understand machine learning?",
        a: "Not to understand the concepts, which are largely about learning patterns from examples rather than following written rules. To build models you would typically need Python and libraries such as scikit-learn or PyTorch. Many business roles now involve evaluating machine learning systems without writing any code at all.",
      },
      {
        q: "How much data does machine learning need?",
        a: "It depends entirely on the problem. A simple classification task might work with a few thousand well-labelled examples, while deep learning for images or language typically needs millions. Data quality usually matters more than quantity: a smaller, accurately labelled and representative dataset often beats a larger messy one.",
      },
    ],
    related: ["artificial-intelligence", "neural-network", "large-language-model", "generative-ai"],
    relatedHref: "/ai-tools",
    relatedLabel: "AI Tools Directory",
  },
  {
    slug: "large-language-model",
    term: "Large Language Model (LLM)",
    category: "AI",
    short:
      "A large language model (LLM) is an AI trained on huge amounts of text to read and write language. ChatGPT, Claude and Gemini are built on LLMs.",
    bodyMarkdown: `A Large Language Model is an AI system trained on an enormous quantity of text so that it can understand and generate human-like language. ChatGPT, Claude, Gemini and Llama are all LLMs. So are the Indian language models being built by domestic research groups and startups.

"Large" refers to two things: the volume of text it was trained on, measured in trillions of words, and the number of internal parameters it adjusts during training, often in the hundreds of billions.

## How it actually produces a sentence

An LLM does one thing repeatedly: it predicts the next [token](/glossary/token).

You type a [prompt](/glossary/prompt). The model reads it, and calculates a probability distribution over what should come next. It picks a token, appends it, then reads everything including that new token and predicts the next one. Again and again, until it produces a stop signal.

That is the whole mechanism. There is no plan drafted in advance, no lookup in a database of facts, no internal record of what is true. A fluent answer about Section 80C is a statistically likely continuation of your question, assembled one fragment at a time.

Understanding this explains almost every strange behaviour you will encounter with these tools.

## How they are trained

**Pre-training** is the expensive part. The model reads a vast corpus of text from books, websites, code repositories and articles, learning grammar, facts, reasoning patterns and style purely by predicting missing text. This takes months and enormous computing resources.

**Fine-tuning** then shapes the raw model into something useful and safe, teaching it to follow instructions, refuse harmful requests and answer in a helpful format. Techniques such as reinforcement learning from human feedback are used here, where human raters compare responses and the model learns which style of answer people prefer.

An important consequence: the model is optimised to produce answers people **rate highly**, which correlates with being correct but is not the same thing. A confident wrong answer often rates better than an honest "I do not know".

## The three limits that matter in practice

**Training cutoff.** The model's knowledge stops when its training data stops. Unless it can search the web, it will not know about the latest Budget, a rate change, or anything from the last several months. For Indian tax and regulatory questions this is a serious limitation, because the answer changes annually.

**Context window.** The model can only consider a limited number of tokens at once, covering your prompt, any documents you paste, and its own reply. Large context windows now run to hundreds of thousands of tokens, but in a long conversation, early messages can fall out of view.

**[Hallucination](/glossary/hallucination).** Because it generates plausible text rather than retrieving verified facts, it will invent citations, statistics, section numbers and case names, in the same confident tone it uses for correct information. There is no built-in signal distinguishing the two.

## What LLMs are good at

- Drafting and rewriting: emails, summaries, job descriptions, first versions of anything
- Explaining a concept at whatever level you ask for
- Translating and switching register between languages, including Hindi and other Indian languages, with quality varying by language
- Summarising a long document you supply
- Structuring messy notes into an organised form
- Writing and debugging code
- Being a patient tutor that never gets bored of your third clarifying question

## What they are unreliable at

- Precise arithmetic, unless connected to a calculator tool
- Current facts, rates, prices and law
- Citations, which they will fabricate convincingly
- Anything requiring certainty about a specific number that affects money
- Knowing what they do not know

## Practical use in India

For everyday work, LLMs are useful for drafting client emails, summarising long PDFs, preparing study material, translating between Indian languages, and getting a plain-English explanation of a financial or legal concept before you verify it.

Two cautions worth taking seriously. First, do not paste PAN, Aadhaar, bank statements, salary slips or client contracts into free consumer tools, which often use conversations for further training and may create obligations under the Digital Personal Data Protection Act if the data belongs to someone else.

Second, treat any number the model gives you about Indian tax, interest rates or scheme limits as a hypothesis to check, not an answer. It may be a figure from two Budgets ago, delivered with complete confidence.

See [prompt engineering](/glossary/prompt-engineering) for how to get substantially better output from the same model.`,
    faq: [
      {
        q: "Is it safe to use an LLM for tax or legal advice in India?",
        a: "Use it to understand concepts, not to decide anything. Models routinely cite outdated slab rates, wrong section numbers and non-existent case law with total confidence. Treat any figure as a hypothesis, verify it against official Income Tax Department sources, and consult a qualified professional for decisions involving real money.",
      },
    ],
    related: ["token", "ai-agent", "hallucination", "generative-ai", "neural-network"],
    relatedHref: "/ai-tools",
    relatedLabel: "AI Tools Directory",
  },
  {
    slug: "generative-ai",
    term: "Generative AI",
    category: "AI",
    short:
      "Generative AI is AI that makes new content, such as text, images, audio, video or code, from a written instruction. ChatGPT is one example.",
    bodyMarkdown: `Generative AI is artificial intelligence that **creates new content** rather than only analysing existing content. Give it a [prompt](/glossary/prompt) and it produces something that did not exist before: a paragraph, an image, a voice recording, a video clip, a spreadsheet formula, working code.

The shift is easiest to see by comparison. Older AI was mostly discriminative: it looked at an input and put it in a category. Is this email spam? Is this transaction fraudulent? Is this photo a cat? Generative AI is asked the harder question: produce a new email, a new photo, a new melody.

## What it can generate

- **Text.** ChatGPT, Claude and Gemini, built on [large language models](/glossary/large-language-model)
- **Images.** Midjourney, DALL-E, Stable Diffusion and the image features inside general assistants
- **Audio and voice.** Speech synthesis good enough to clone a specific voice from a short sample, plus music generation
- **Video.** Text-to-video systems, improving quickly and still visibly imperfect
- **Code.** GitHub Copilot and similar tools that write and complete code inside an editor
- **Structured output.** Slide decks, spreadsheets, summaries and formatted documents

## How it produces something new

Two mechanisms dominate, and they work differently.

**Language models** generate text one [token](/glossary/token) at a time, each chosen as a statistically likely continuation of everything before it. The output is new because that exact sequence has probably never been written, even though every pattern in it was learned from existing text.

**Diffusion models** generate images by starting with random noise and repeatedly removing a little of it, steered by your prompt, until a coherent picture emerges. It is closer to sculpting than drawing, and it is why image models produce different results from the same prompt each time.

Neither is retrieving and pasting. Asking for a logo of a blue fox in the style of a woodcut produces an image assembled from learned patterns about foxes, blue, logos and woodcuts, which is why it can also produce a fox with five legs.

## What it is good and bad at

**Good at:** first drafts, variations on a theme, summarising, translating, restructuring messy input, explaining concepts, boilerplate code, and getting past a blank page.

**Bad at:** precise arithmetic, current facts, citations, consistent details across a long piece, hands and text inside generated images, and knowing when it is wrong. See [hallucination](/glossary/hallucination).

The reliable pattern for real work is to use it for the first 70% and apply your own judgement to the rest. Using it for the final 100% is where people get into trouble.

## Practical points for users in India

**Cost and access.** Most major tools have a usable free tier, and paid plans cost extra. Some now offer India-specific pricing or bundled access through telecom and productivity subscriptions, so it is worth checking before subscribing at list price.

**Indian language quality varies a lot.** Hindi is generally handled reasonably; Tamil, Bengali, Marathi, Telugu and others range from decent to noticeably weaker, and transliterated Hinglish input often produces better results than expected. Several Indian research groups and startups are building models specifically for Indian languages.

**Data privacy.** Free consumer tools frequently use your inputs to improve their models. Do not paste PAN, Aadhaar, bank statements, salary slips, medical records or client contracts. Under India's Digital Personal Data Protection Act, feeding someone else's personal data into a public tool can create obligations and exposure for your organisation.

**Copyright and ownership.** Indian law on the copyright status of AI-generated work is unsettled, and the terms of service of the tool you used govern what you may do commercially. If output is going into paid client work, read those terms.

**Deepfakes and fraud.** Voice cloning from a short audio sample is now cheap and convincing, and it is being used in India for fraud calls impersonating family members in distress. Agreeing a verification question with family, and refusing to act on an urgent-sounding voice call about money without independent confirmation, is a reasonable precaution.`,
    faq: [
      {
        q: "Will generative AI replace jobs in India?",
        a: "It is changing tasks more than eliminating whole roles so far, particularly drafting, first-pass analysis and routine content work. The consistent pattern is that it compresses the time from idea to rough version while leaving judgement, verification and domain expertise with people. The practical response is to learn to use it well.",
      },
    ],
    related: ["large-language-model", "artificial-intelligence", "prompt", "prompt-engineering"],
    relatedHref: "/ai-tools",
    relatedLabel: "AI Tools Directory",
  },
  {
    slug: "prompt",
    term: "Prompt",
    category: "AI",
    short:
      "A prompt is the instruction or question you type into an AI tool. A clear prompt gives the task, the background and the format you want back.",
    bodyMarkdown: `A prompt is the instruction, question or context you give an AI tool. It is the only thing the model has to work with, and it determines almost everything about the quality of what comes back.

Every interaction with ChatGPT, Claude, Gemini or an image generator starts with one. It can be three words or three paragraphs. The difference in output between those two is usually larger than the difference between two competing models.

## Why the wording matters so much

A [large language model](/glossary/large-language-model) does not infer what you meant. It continues from what you wrote. Your prompt sets the entire statistical context for what follows, so every detail you leave out is a detail the model fills in with whatever is most generic.

Ask for **write an email** and you get a bland template, because the model had nothing to narrow it down. Ask for **write a 120 word email to a client in Mumbai, politely following up on an invoice that is 20 days overdue, warm but firm, no apology at the start** and you get something you can send with light editing.

Nothing about the model changed. You simply removed the ambiguity it was going to resolve badly.

## The parts of a good prompt

Not every prompt needs all of these, but most weak prompts are missing several.

- **Role.** Who the model should act as. "You are an experienced Indian tax consultant explaining to a first-time filer."
- **Task.** The specific thing to do, stated as a verb. Summarise, rewrite, compare, draft, critique, explain.
- **Context.** Background it cannot know. Your audience, your constraints, what has already been tried.
- **Format.** Length, structure, tone. Bullet points or paragraphs. 200 words or 800.
- **Examples.** One or two samples of the output style you want. This is the most effective addition for a specific style.
- **Constraints.** What to avoid. Jargon, assumptions, or making things up.

## Weak and strong, side by side

| Weak prompt | Strong prompt |
| --- | --- |
| Summarise this | Summarise this report in three sentences for a busy manager, focusing only on the financial risks |
| Write a blog post about SIPs | Write a 700 word explainer on SIPs for a 25 year old first-time investor in India, using rupee examples, no jargon, and a short section on what people get wrong |
| Is this a good investment | Explain the main risks and trade-offs of this investment in plain English, list what information is missing before anyone could judge it, and do not give a recommendation |
| Fix my code | This Python function should return the EMI for a loan but returns a negative number for long tenures. Here is the code and a failing example. Explain what is wrong and show the corrected version |

## Techniques worth knowing

**Iterate rather than perfect.** Send a reasonable prompt, read the output, then say what to change. "Shorter." "More formal." "Use an Indian example." Conversation almost always beats trying to write the ideal prompt in one go.

**Ask it to think step by step** for reasoning tasks. It improves accuracy on multi-step problems, because the model produces intermediate reasoning it can build on rather than jumping to an answer.

**Give it the source.** Pasting the actual document and asking it to work only from that reduces invention substantially, though it does not eliminate it. See [hallucination](/glossary/hallucination).

**Ask what is missing.** "What else would you need to know to answer this well?" often surfaces assumptions you should have specified.

**Split large tasks.** One prompt for an outline, another for each section, produces better results than one prompt for an entire document.

## Practical notes for users in India

**Language.** English generally gives the strongest results, Hindi is handled reasonably, and other Indian languages vary. Writing in transliterated Hinglish often works better than people expect, and asking for the output in your preferred language while prompting in English is a useful hybrid.

**Be specific about Indian context.** Models default to American assumptions. Saying "in India", "in rupees", "under Indian tax law" or "for the Indian market" changes the output substantially and is worth doing every time.

**Do not put confidential data in the prompt.** Everything you type may be retained and used for training by free consumer tools. Keep PAN, Aadhaar, bank statements, salary details and client information out of them.

**Verify anything factual.** A well-crafted prompt improves clarity and relevance. It does not make the model's facts correct, and it will not stop it inventing a section number or a rate.

Getting consistently good at this is a learnable skill in its own right. See [prompt engineering](/glossary/prompt-engineering), and try it in our [AI assistant](/ai-assistant).`,
    faq: [
      {
        q: "Does prompt length affect the answer quality?",
        a: "Detail helps up to a point, but relevance matters more than length. A focused 60 word prompt with clear context beats a rambling 400 word one. Very long prompts also consume more tokens, which matters if you are using an API where you pay per token or working near a context limit.",
      },
      {
        q: "Can I write prompts in Hindi or other Indian languages?",
        a: "Yes. English generally produces the strongest results and Hindi is handled reasonably well, with other Indian languages varying. Transliterated Hinglish often works better than expected. A useful hybrid is to prompt in English while asking for the output in your preferred language.",
      },
      {
        q: "Why does the same prompt give different answers each time?",
        a: "Because these models sample from a probability distribution rather than picking the most likely continuation, which is what makes output feel natural rather than robotic. If you need consistency, ask for a specific format, provide an example, or run the prompt through a tool with a lower randomness setting.",
      },
    ],
    related: ["prompt-engineering", "large-language-model", "generative-ai", "token"],
    relatedHref: "/ai-assistant",
    relatedLabel: "Ask AI",
  },
  {
    slug: "token",
    term: "Token",
    category: "AI",
    short:
      "A token is a small piece of text that an AI model reads and writes. In English, one token is about four characters, so 100 tokens is about 75 words.",
    bodyMarkdown: `A token is the unit of text an AI language model actually works with. Models do not read letter by letter, and they do not read whole sentences. They break text into tokens, which are words or fragments of words, and everything they do is expressed in those units.

As a rough rule for English, **one token is about four characters**, and 100 tokens is roughly 75 words. A common word like "bank" is a single token. A longer or unusual word like "diversification" splits into several.

## Why models tokenise at all

A model needs a fixed vocabulary of symbols it can predict from. Using whole words would require a vocabulary of millions and would break on any word it had never seen. Using individual letters would work but would make sequences impossibly long and strip away meaning.

Sub-word tokens are the compromise. Common words get their own token, rare words are assembled from pieces, and the model can therefore handle a word it has never encountered by building it from fragments.

## Rough conversions worth remembering

| Text | Approximate tokens |
| --- | --- |
| One common English word | 1 |
| The phrase "AI is useful" | About 4 |
| A short paragraph, 100 words | About 130 |
| A 500 word document | About 650 to 700 |
| A 10 page PDF | Roughly 5,000 to 7,000 |
| A 300 page book | Roughly 100,000 or more |

## Why tokens cost more in Indian languages

This is a real and underappreciated issue.

Tokenisers are trained mostly on English text, so English is encoded efficiently. Hindi, Tamil, Bengali, Telugu, Marathi and other Indian languages written in their own scripts are frequently split into far more tokens for the same meaning, sometimes several times as many.

Two practical consequences follow. On a paid API, the same message in Hindi can cost noticeably more than in English. And because the context window is measured in tokens, a Tamil document fills the available space faster than an English one of the same length. Indian language models being built domestically are addressing exactly this by training tokenisers on Indian scripts.

## The two things tokens actually govern

**The context window.** A model can only hold a limited number of tokens in view at once, and this budget covers your [prompt](/glossary/prompt), any documents you paste, the conversation so far, and the reply it is generating. Modern models offer large windows, but in a long conversation or with a big document, earlier content can drop out of view. If a chatbot seems to have forgotten something you said an hour ago, this is usually why.

**The price.** Paid APIs charge per token, separately for input and output, with output usually costing more. If you are building anything on top of an AI API, token count is your cost model. A chatbot that resends the entire conversation history with every message is paying for that history repeatedly.

For ordinary users on a monthly subscription, tokens are invisible. For anyone building a product or automating a workflow, they are the main line item.

## Practical implications

- **Long documents may need splitting.** If a PDF exceeds the context window, break it into sections and summarise each, then combine the summaries.
- **Trim what you paste.** Sending only the relevant pages rather than an entire annual report reduces cost and often improves the answer, since the model has less irrelevant material to weigh.
- **Long conversations degrade.** Starting a fresh chat for a new task usually produces better results than continuing a thread that has drifted across five topics.
- **Output limits are separate.** A model may accept a very large input but cap how much it will generate in one response, which is why asking for a 10,000 word document in one go often produces something shorter.

Tokens are also the mechanism behind how a [large language model](/glossary/large-language-model) generates text: it predicts one token at a time, appends it, and repeats. That is why responses stream in gradually rather than appearing all at once.`,
    faq: [
      {
        q: "How many words is 1000 tokens?",
        a: "Roughly 750 words in English, since one token averages about four characters. The ratio varies with vocabulary: common words use one token each while rare or technical words split into several. Numbers, code and punctuation also tokenise differently, so treat any conversion as an estimate rather than an exact figure.",
      },
      {
        q: "Do I pay per token when using ChatGPT or Claude?",
        a: "Not on a consumer monthly subscription, where you pay a flat fee and tokens are invisible to you. You do pay per token when using the API to build applications, charged separately for input and output, with output usually costing more. For developers, token count is effectively the cost model.",
      },
      {
        q: "Why does the AI stop mid-answer sometimes?",
        a: "Usually because it hit the maximum output length for a single response, which is set separately from the input context window. Asking it to continue generally resumes from where it stopped. For long documents, requesting one section at a time produces more complete results than asking for everything in one go.",
      },
    ],
    related: ["large-language-model", "prompt", "hallucination", "generative-ai"],
  },
  {
    slug: "hallucination",
    term: "Hallucination",
    category: "AI",
    short:
      "An AI hallucination is an answer that sounds confident but is false or made up, such as a tax limit or a court case that does not exist.",
    bodyMarkdown: `In AI, a hallucination is output that is fluent, confident and false. The model states something that is not true, in exactly the same authoritative tone it uses for things that are true, with no signal that anything is wrong.

## Why it happens

A [large language model](/glossary/large-language-model) generates text by predicting the next [token](/glossary/token) based on statistical patterns. It is not consulting a database. It has no internal store of verified facts, and no mechanism for checking whether something it just produced corresponds to reality.

When you ask about something well represented in its training data, the most statistically likely continuation is usually also the true one. When you ask about something obscure, specific or recent, the most likely continuation is whatever **looks like** a correct answer. A plausible-sounding case citation has the same shape as a real one. So the model produces it.

Fine-tuning makes this worse in one respect. Models are trained on human ratings, and a confident answer typically rates better than "I do not know". The system is optimised to be helpful, and inventing something helpful-looking scores well.

## Where it shows up most

- **Citations and references.** Research papers, court cases and book titles that do not exist, complete with plausible authors and years. This has led to lawyers being sanctioned in more than one jurisdiction.
- **Numbers.** Statistics, percentages, interest rates, market sizes, delivered with a specificity that implies a source.
- **Legal and tax specifics.** Section numbers, exemption limits, slab rates and scheme rules. Extremely dangerous in an Indian context, where these change with every Budget.
- **Recent events.** Anything after the training cutoff, which the model may either refuse or confabulate.
- **Product and API details.** Functions, features and settings that sound right and do not exist.
- **People.** Biographical details about anyone not widely written about.
- **Arithmetic.** Multi-step calculations, unless the tool has a calculator attached.

## Why it is a particular problem for Indian finance questions

Indian tax and regulatory figures change annually. A model trained on data from two years ago will confidently tell you the Section 80C limit, the LTCG exemption threshold, the TDS threshold on FD interest or the gratuity ceiling, using a figure that was correct when it was trained and may not be now.

It will not warn you. The answer will be well structured and reassuring. This is the specific failure mode most likely to cost an Indian reader real money, which is why any figure from an AI tool about tax, rates or limits should be treated as a prompt to check the official source rather than as an answer.

## How to reduce it

You cannot eliminate hallucination, but you can substantially reduce it.

- **Give it the source.** Paste the actual document and instruct it to answer only from what you provided. This is by far the most effective single step.
- **Use tools with search or retrieval.** Systems that look up documents and cite them (a technique called retrieval augmented generation) are materially more reliable for factual questions, though the summarising step can still distort.
- **Ask for uncertainty.** "Tell me what you are unsure about" and "say if you do not know" change the output.
- **Ask twice, differently.** If two differently-worded questions produce inconsistent answers, at least one is invented.
- **Verify every citation.** If a source is named, look it up. This takes a minute and catches the most damaging errors.
- **Never trust unverified arithmetic.** Recompute anything numerical yourself or in a spreadsheet.

## How to spot one

Hallucinations rarely look uncertain. The warning signs are indirect:

- Unusual specificity without a source, such as an exact percentage for a niche statistic
- A citation you cannot find anywhere
- Confident detail about something very recent
- An answer that contradicts something the same model said two messages earlier
- Perfect fluency on a question you know is contested`,
    faq: [
      {
        q: "Can AI hallucination be fixed completely?",
        a: "No, not with current architectures. It follows directly from generating likely text rather than retrieving verified facts. Retrieval systems that supply source documents reduce it substantially, and better training helps, but no method eliminates it. Verification of anything consequential remains a human responsibility.",
      },
      {
        q: "Are some AI models less prone to hallucination than others?",
        a: "Yes, to a degree. Newer and larger models generally hallucinate less, and tools with live search or document retrieval are noticeably more reliable on factual questions. But no model is free of it, and a lower rate can be more dangerous by encouraging complacency about checking.",
      },
    ],
    related: ["large-language-model", "token", "prompt", "artificial-intelligence"],
    relatedHref: "/ai-assistant",
    relatedLabel: "Ask AI",
  },
  {
    slug: "prompt-engineering",
    term: "Prompt Engineering",
    category: "AI",
    short:
      "Prompt engineering is the skill of writing clear instructions for AI tools, with the task, background, examples and format, to get better answers.",
    bodyMarkdown: `Prompt engineering is the practice of writing and refining instructions so an AI tool produces useful output rather than generic filler. Since a model responds to exactly what you asked, the quality of your [prompt](/glossary/prompt) is usually the biggest variable you control.

## The techniques that make the most difference

**Assign a role.** Telling the model who to be shifts vocabulary, assumptions and depth. "You are a chartered accountant explaining to a first-time filer in India" produces something quite different from the same question asked cold.

**Give one or two examples.** This is called few-shot prompting and it is the most reliable way to control style. If you want emails in a particular voice, paste two you have written before. The model matches patterns far better than it follows adjectives.

**Ask it to reason step by step.** For anything with multiple stages, instructing the model to work through it in order measurably improves accuracy, because it generates intermediate reasoning it can then build on rather than jumping straight to a conclusion.

**Specify the output format.** Length, structure, tone, and what to leave out. "Six bullet points, under 20 words each, no introduction" removes an entire round of editing.

**Chain your prompts.** One prompt for an outline, then one per section, then one to tighten the whole thing. Trying to get a long, structured document from a single prompt reliably produces something shallow.

**State the negatives.** What to avoid is often more useful than what to include. "Do not use the words leverage, robust or seamless. Do not invent statistics. Do not add a summary at the end."

**Ask what is missing.** "Before answering, tell me what else you would need to know." This surfaces assumptions you should have specified and frequently improves the second attempt more than any rewording would have.

## Weak against strong

| Weak | Strong |
| --- | --- |
| Write a product description | You are a copywriter. Write a 50 word product description for a steel water bottle aimed at Indian office workers aged 25 to 35, friendly and specific, no exclamation marks, mention it fits a standard bag pocket |
| Analyse this data | Here is a CSV of monthly sales. Identify the three clearest trends, state what data would be needed to confirm each, and flag anything that looks like an error rather than a trend |
| Help me with my resume | Rewrite these three bullet points from my resume for a mid-level data analyst role in Bengaluru. Lead each with a verb, include a measurable outcome, keep each under 25 words, and do not invent numbers |

## Iteration beats perfection

The most common mistake is treating prompting as a one-shot exercise. Experienced users send a decent prompt, read the output, and then steer: shorter, more concrete, remove the third point, use an Indian example, make the tone less formal.

Three quick rounds almost always beat one carefully crafted attempt, because you are reacting to what the model actually produced rather than guessing at it.

Keep the prompts that work. Most people who use AI seriously end up with a small file of reusable prompts for the tasks they repeat.

## Practical notes for India

**Say "in India" explicitly.** Models default to American assumptions about currency, tax, regulation, salary ranges and cultural context. Adding "in India", "in rupees" or "under Indian law" changes the output substantially, and it needs saying every time.

**Language.** English generally produces the strongest results. A useful pattern is to write your prompt in English, since instructions are followed more reliably, while asking for the output in Hindi or another Indian language.

**Prompting does not fix facts.** A brilliantly structured prompt produces a well-organised answer that may still contain an outdated slab rate or an invented section number. See [hallucination](/glossary/hallucination). Verification is a separate step and it does not go away.

**Keep confidential data out.** Free consumer tools often retain inputs for training. No amount of prompt skill makes it safe to paste a client contract or a salary sheet.

## Where to learn more

Read [working faster with AI](/blog/work-faster-with-ai) for everyday examples, or the [AI prompt engineering guide](/blog/ai-prompt-engineering-guide) for a step-by-step method. For AI that takes actions as well as answering, see [AI agent](/glossary/ai-agent).`,
    faq: [
      {
        q: "Is prompt engineering a real skill worth learning?",
        a: "Yes, though less as a job title than as a component skill inside an existing role. Marketers, analysts, developers and researchers who prompt well simply get more out of the same tools than colleagues who do not. It takes hours to learn the basics rather than months, and the payoff is immediate.",
      },
    ],
    related: ["prompt", "large-language-model", "generative-ai", "ai-agent"],
    relatedHref: "/blog/work-faster-with-ai",
    relatedLabel: "Work Faster With AI",
  },
  {
    slug: "neural-network",
    term: "Neural Network",
    category: "AI",
    short:
      "A neural network is an AI system made of layers of small connected units. It learns by adjusting the strength of the links between them.",
    bodyMarkdown: `A neural network is a computing system built from many simple units, called nodes or artificial neurons, arranged in connected layers. The name comes from a loose analogy with the brain, and the analogy should be held loosely: an artificial neuron is a small piece of arithmetic, not a biological cell.

It is the architecture underneath essentially all modern AI, from face unlock on your phone to the [large language models](/glossary/large-language-model) behind ChatGPT.

## The structure

- **The input layer** receives the raw data. For an image, one node per pixel value. For text, numbers representing each [token](/glossary/token).
- **Hidden layers** sit in between and do the work. Each node takes the values from the previous layer, multiplies each by a **weight**, adds them up, and passes the result through a simple function that decides how strongly to fire.
- **The output layer** produces the answer: a probability that this is a cat, a predicted price, the next token in a sentence.

Every connection between nodes has a weight, a number expressing how much that input matters. A large network has billions of them. Those weights are the entire content of what the model has learned.

## How it learns

The training loop is conceptually simple and repeated an enormous number of times.

1. Feed in an example and let it flow forward through the layers to produce a prediction.
2. Compare that prediction with the correct answer and measure the error.
3. Work backwards through the network, calculating how much each weight contributed to the error. This is **backpropagation**.
4. Nudge every weight slightly in the direction that would have reduced the error.
5. Repeat with the next example. Millions of times.

Nobody writes the rules. The rules end up encoded in the weights, distributed across billions of numbers in a form no human can read directly. This is why neural networks are often called black boxes: you can see the output and measure the accuracy, but you cannot open it up and read the reasoning.

## What the layers actually learn

For image recognition, the progression is unusually easy to visualise and has been studied directly.

Early layers detect edges and colour gradients. Middle layers combine those into textures, corners and simple shapes. Later layers combine those into recognisable parts: an eye, a wheel, a leaf. The final layers assemble parts into whole objects.

Nobody specified this hierarchy. It emerged from training, because building simple features into complex ones is an efficient way to solve the problem.

## Deep learning, and why depth mattered

**Deep learning** just means a neural network with many hidden layers. The idea is decades old, but it only became practical when three things arrived together: very large labelled datasets, GPUs capable of the necessary parallel arithmetic, and training techniques that stopped very deep networks from failing to learn.

That combination is what produced the step change in image recognition, speech and translation from roughly 2012 onward.

## The kinds you will hear about

- **Convolutional neural networks (CNNs)** for images and video
- **Recurrent networks and LSTMs** for sequences, largely superseded for language
- **Transformers**, introduced in 2017, which handle sequences by attending to all positions at once rather than reading strictly left to right. Every major language model today is a transformer, and the attention mechanism is what made them scale.

## Practical implications for someone using AI tools

**The black box property is real.** When a bank's model declines a loan or a fraud system blocks a card, tracing exactly why is difficult. Regulators in India and elsewhere are increasingly asking for explainability in credit and insurance decisions, and this is the technical reason it is hard.

**Neural networks learn correlations, not reasons.** A model can be highly accurate and still have latched onto something irrelevant in the training data that happens to correlate with the answer.

**They need a great deal of data.** Which is why AI performs better on tasks and languages with abundant training data, and noticeably worse on underrepresented Indian languages and local contexts.

**Confidence is not accuracy.** The output layer produces a probability, and a network can assign high probability to a wrong answer. This is the mechanism underlying [hallucination](/glossary/hallucination) in language models.

Neural networks are one technique within [machine learning](/glossary/machine-learning), which sits within [artificial intelligence](/glossary/artificial-intelligence) more broadly.`,
    faq: [
      {
        q: "How is a neural network different from the human brain?",
        a: "Only superficially similar. Artificial neurons are simple arithmetic units passing numbers forward, while biological neurons are vastly more complex electrochemical cells. Neural networks also need millions of labelled examples to learn what a child learns from a handful. The analogy inspired the design; it does not describe how either actually works.",
      },
      {
        q: "How much data does a neural network need to train?",
        a: "Far more than most people expect. Image recognition typically needs hundreds of thousands to millions of labelled examples, and large language models are trained on trillions of words. This is why AI performs noticeably worse on underrepresented Indian languages and local contexts where less training data exists.",
      },
    ],
    related: ["machine-learning", "artificial-intelligence", "large-language-model", "generative-ai"],
  },
  {
    slug: "ai-agent",
    term: "AI Agent",
    category: "AI",
    short:
      "An AI agent is AI that works towards a goal by taking steps itself, such as searching the web or running code. A chatbot only answers questions.",
    bodyMarkdown: `An AI agent is an AI system that pursues a goal by taking actions, rather than answering a single question and stopping. Given an objective, it plans steps, uses tools, observes what happened, and decides what to do next, looping until the job is done or it gives up.

The difference from a chatbot is the difference between advice and action. A chatbot tells you how to book a flight. An agent opens the site, searches, and fills the form.

## The loop that makes it an agent

Almost every agent runs some version of the same cycle:

1. **Understand the goal** it was given
2. **Plan** the next step
3. **Act**, by calling a tool: a web search, a calculator, a database query, a code interpreter, an API
4. **Observe** the result
5. **Decide** whether the goal is met, and if not, return to step 2

The [large language model](/glossary/large-language-model) provides the reasoning at each step. The tools provide everything the model cannot do itself, which is a longer list than people assume: it cannot browse, cannot calculate reliably, cannot remember across sessions, and cannot affect anything in the world without being connected to something.

## A worked example

Ask an agent to research the best current fixed deposit rates for a senior citizen and produce a comparison.

A chatbot answers from training data, which may be two years out of date. An agent would search for current rates, open several bank pages, extract the relevant tenures and senior citizen premiums, notice that one page failed to load and retry, compile the figures into a table, and hand you a document with sources.

Same underlying model. The difference is the ability to act, observe and iterate.

## What agents are actually good at today

- Multi-step research where the sub-questions are not known upfront
- Writing code, running it, reading the error, and fixing it
- Extracting structured data from many documents
- Routine multi-app workflows: read a form submission, look up a record, draft a reply
- Monitoring something and acting when a condition is met

## Where they fall down

**Errors compound.** A single wrong step early can send the whole run in the wrong direction, and the agent will pursue it with the same confidence it applies to correct steps.

**Loops and stalling.** Agents get stuck repeating an action that is not working, or declare success without having achieved anything.

**Cost.** Every step consumes [tokens](/glossary/token), and a long run can consume a very large number of them.

**[Hallucination](/glossary/hallucination) does not disappear.** An agent can invent a fact, act on it, and then reason from the consequence as though it were established.

**Judgement is absent.** An agent does not know that a step is unusual, irreversible or a bad idea unless you told it.

## Guardrails, which are the whole practical question

Because an agent acts rather than suggests, the important design decisions are about limits, not capability.

- **Restrict what it can touch.** Read-only access wherever possible. An agent that can query a database is far safer than one that can modify it.
- **Require confirmation for anything irreversible.** Sending messages, spending money, deleting records, publishing anything. A human should approve each of these.
- **Cap the run.** Maximum steps, maximum spend, a hard timeout.
- **Log everything.** You need to be able to reconstruct what it did and why.
- **Sandbox it.** Give it a scratch environment rather than production access.
- **Never hand it credentials it does not need.** Financial account access in particular should not be delegated to an autonomous process.

## Practical notes for use in India

**Never let an agent transact.** Do not give an agent access to net banking, UPI, a trading account or a payment method. Even setting aside failure modes, an autonomous process moving money is a category of risk with no upside proportionate to it.

**Watch what it sends.** An agent with email or messaging access can send something on your behalf that you would not have sent. Approval before sending is the minimum sensible setting.

**Data protection applies.** An agent reading customer records and pushing them into a third-party AI service raises real obligations under the Digital Personal Data Protection Act. This is an organisational compliance question, not just a technical one.

**Verify factual output.** An agent that searched and cited sources is more reliable than one working from memory, but the summarising step can still distort. Check the sources it named.

## Where this is heading

Agents are improving quickly and are already useful for coding, research and structured data work. They remain unreliable enough that unsupervised operation on anything consequential is not yet reasonable.

The sensible current posture is to use them where the work is easy to verify and the cost of an error is low, and to keep a human approving anything that touches money, sends a message, or cannot be undone. They build on [prompt engineering](/glossary/prompt-engineering) for steering and on [generative AI](/glossary/generative-ai) for the underlying capability. Explore practical tools in our [AI tools directory](/ai-tools).`,
    faq: [
      {
        q: "Are AI agents safe to use?",
        a: "They are safe in proportion to what you let them touch. Read-only research agents carry little risk. Agents with access to email, payments, databases or production systems carry real risk, because errors compound and the agent has no judgement about what is irreversible. Require human approval for anything consequential.",
      },
      {
        q: "What tools can AI agents use?",
        a: "Typically web search and browsing, code execution, file reading and writing, database queries, calculators, and APIs for services such as email, calendars and internal systems. The tools define what the agent can actually do, since the underlying language model cannot browse, calculate reliably or affect anything on its own.",
      },
      {
        q: "Do AI agents cost more than regular chatbots?",
        a: "Usually yes, sometimes considerably. Every step in an agent's loop consumes tokens for reasoning, tool calls and observations, so a single task can involve dozens of model calls. On subscription tools this appears as usage limits; on APIs it appears directly as cost, which is worth capping.",
      },
    ],
    related: ["large-language-model", "prompt-engineering", "generative-ai", "artificial-intelligence"],
    relatedHref: "/ai-tools",
    relatedLabel: "AI Tools Directory",
  },

  // -- Credit (borrowing mechanics) ---------------------------------------
  {
    slug: "foir",
    term: "FOIR",
    category: "Credit",
    short:
      "FOIR is the share of your monthly take-home pay that goes to EMIs. With ₹80,000 pay and ₹18,000 of EMIs, it is 22.5%. Lenders use it to size loans.",
    bodyMarkdown: `FOIR, or Fixed Obligation to Income Ratio, is the share of your monthly income that goes to loan EMIs and other fixed payments. Lenders use it to decide how much they can lend you. For example, EMIs of ₹18,000 on take-home pay of ₹80,000 give a FOIR of 22.5%.

Your [credit score](/glossary/credit-score) decides whether a lender will lend to you at all and at what rate. FOIR decides how much. Both have to clear before a loan is sanctioned.

## What counts as a fixed obligation

Lenders include existing home, car, personal, education and gold loan EMIs, credit card minimum dues or a notional percentage of the outstanding card balance, and any statutory or contractual commitment such as court-ordered maintenance. Most lenders also add the proposed new EMI itself, which is the whole point of the exercise.

What they usually exclude is ordinary living cost. Groceries, school fees, utilities and rent are typically not counted, though some lenders do treat rent as an obligation for a personal loan applicant who is not buying a house. This is exactly why FOIR is a lender's affordability test rather than yours. A 50% FOIR can look comfortable on paper and still leave a household with nothing left after school fees.

## Which income figure banks use

Almost always net take-home pay, not CTC. Your PF contribution, professional tax and TDS are stripped out first. Some lenders will add back a portion of stable variable pay, rental income or spouse income if the spouse is a co-applicant, and most discount irregular income such as commissions or freelance receipts to a conservative average of the last twelve to twenty-four months.

## A worked example

Take a salaried applicant with ₹80,000 net take-home pay each month, an existing car loan EMI of ₹12,000 and a personal loan EMI of ₹6,000.

Current fixed obligations are ₹18,000, so the existing FOIR is 18,000 divided by 80,000, which is 22.5%.

If the lender works to a 50% ceiling, total permitted obligations are ₹40,000. Subtracting the ₹18,000 already committed leaves headroom of ₹22,000 a month for a new EMI.

At an interest rate of 9% over 20 years, an EMI of roughly ₹900 services about ₹1 lakh of principal, so ₹22,000 supports a home loan of approximately ₹24.5 lakh. Clearing the ₹6,000 personal loan first would lift the headroom to ₹28,000 and the eligible loan to roughly ₹31 lakh, without the applicant earning a single rupee more.

Run your own version of this with the [home loan eligibility calculator](/calculators/home-loan-eligibility) and check the EMI at different tenures with the [EMI calculator](/calculators/emi).

## What FOIR limit do lenders use?

Each lender sets its own FOIR limit, and there is no single RBI figure. Many work with a limit of around 50% of take-home pay. It can be higher for people with high incomes and lower for people with irregular income. Ask the lender for its limit before you apply, because a change from 45% to 55% can change the loan amount by several lakh rupees.

## How to improve your FOIR before applying

The fastest lever is closing or prepaying the smallest high-EMI loan, because FOIR responds to the monthly outflow rather than the outstanding balance. Paying off a ₹40,000 credit card balance can remove a notional obligation worth far more than ₹40,000 of eligibility.

The second lever is tenure. Stretching a home loan from 15 to 20 years cuts the EMI and therefore the FOIR, at the cost of considerably more total interest, so it buys eligibility rather than savings.

The third is adding an earning co-applicant, which raises the income side of the ratio. A spouse or parent with steady income can lift eligibility substantially, though they take on joint liability for the whole loan.

Finally, avoid taking any new credit in the six months before a large application. A new car loan taken two months before a home loan application reduces your eligible loan by many times the car loan's value.`,
    faq: [
      {
        q: "What is a good FOIR for a home loan in India?",
        a: "Lower is better. Many lenders work with a limit of around 50% of take-home pay, including the new EMI. If yours is already near that, closing a small loan first can raise the amount you qualify for.",
      },
      {
        q: "Is FOIR the same as debt-to-income ratio?",
        a: "They are close cousins. Debt-to-income ratio is the international term and is usually computed on gross income, while FOIR is the Indian lending term and is normally computed on net take-home pay. Both measure the same thing: how much of your income is already committed before the new loan starts.",
      },
    ],
    related: ["emi", "credit-score", "cibil-score", "amortisation"],
    relatedHref: "/calculators/home-loan-eligibility",
    relatedLabel: "Home Loan Eligibility Calculator",
  },
  {
    slug: "amortisation",
    term: "Amortisation",
    category: "Credit",
    short:
      "Amortisation means repaying a loan in equal instalments. Early EMIs are mostly interest, and later ones mostly repay the amount you borrowed.",
    bodyMarkdown: `Amortisation is the way a loan is repaid through equal instalments, or [EMIs](/glossary/emi), where the split between interest and principal changes every month. Early EMIs are mostly interest. Later ones are mostly principal. On a ₹50 lakh loan at 9% for 20 years, 83% of the first EMI is interest.

## How the split is calculated

Each month the lender charges interest on the outstanding balance at that moment. Whatever is left of your EMI after that interest is deducted goes to reducing the principal. Next month, the balance is slightly smaller, so the interest charge is slightly smaller, so slightly more of the same EMI goes to principal. The effect compounds gently in your favour, but it starts almost invisibly.

## A worked example on a ₹50 lakh home loan

Take ₹50,00,000 borrowed at 9% a year over 20 years. The EMI works out to roughly ₹44,990.

In the first month, interest is the outstanding balance times the monthly rate: ₹50,00,000 times 0.75%, which is ₹37,500. Only about ₹7,490 of that first EMI reduces the loan. Put differently, **83% of your first payment is pure interest**.

Twelve payments later you have paid roughly ₹5.4 lakh and the outstanding balance has fallen by less than ₹1 lakh. That is not a mistake and it is not a bad loan. It is simply what amortisation looks like.

The crossover, the month where principal repayment finally exceeds interest, arrives around year 12 of a 20-year loan at this rate. From there the balance falls quickly.

Over the full term you pay roughly ₹1.08 crore for a ₹50 lakh loan, so total interest is close to ₹58 lakh, more than the amount borrowed. Test the same numbers at different tenures with the [EMI calculator](/calculators/emi).

## Why early prepayment is so powerful

A prepayment goes entirely to principal. In year three of the loan above, every ₹1 lakh prepaid removes not just ₹1 lakh of debt but every future interest charge that ₹1 lakh would have generated for the remaining 17 years. In year eighteen the same ₹1 lakh saves interest for only two years.

There are two ways a lender can apply a prepayment. **Reducing the tenure keeps the EMI the same and ends the loan sooner, which saves far more interest. Reducing the EMI keeps the tenure and lowers the monthly outflow, which helps cash flow but saves much less.** Ask which one your lender is applying, because the default is not always the one you want.

Under RBI rules, floating-rate home loans taken by individuals for non-business purposes cannot carry foreclosure or prepayment penalties. Fixed-rate loans can carry a charge, so check your sanction letter.

## What an amortisation schedule shows

| Column | What it tells you |
| --- | --- |
| Opening balance | Principal outstanding at the start of the month |
| EMI | The fixed instalment, unchanged through the term |
| Interest portion | Opening balance times the monthly rate |
| Principal portion | EMI minus the interest portion |
| Closing balance | Opening balance minus the principal portion |

Ask your lender for this schedule at sanction and again after any rate change. For a home loan it is also the document you use at tax time, because the interest and principal columns map directly to the deductions you can claim.

## Where amortisation shows up beyond home loans

Car loans, personal loans, education loans and mortgages all amortise the same way. The shorter the tenure and the lower the rate, the less lopsided the early split becomes. On a five-year loan at 14%, principal is about half of the EMI from the start.

The two common loans that are **not** amortised this way are credit card revolving balances, where interest is charged daily on the full balance and a minimum payment can leave the principal untouched for years, and flat-rate loans priced on [simple interest](/glossary/simple-interest), where interest is calculated on the original amount for the whole tenure regardless of what you have repaid.`,
    faq: [
      {
        q: "Does a longer loan tenure mean I pay more interest?",
        a: "Substantially more. A longer tenure lowers the EMI, which is why lenders offer it to improve eligibility, but the balance stays high for longer and interest accrues on it every month. Moving a ₹50 lakh loan from 20 years to 15 raises the EMI but cuts total interest by many lakhs.",
      },
      {
        q: "Do car loans and personal loans amortise the same way?",
        a: "Yes, when they are reducing-balance loans, which most bank personal and car loans are. The shorter tenure just makes the front-loading less extreme. Watch out for flat-rate or simple-interest loans from some dealers and NBFCs, where interest is charged on the original amount for the entire tenure.",
      },
    ],
    related: ["emi", "compound-interest", "simple-interest", "foir"],
    relatedHref: "/calculators/emi",
    relatedLabel: "EMI Calculator",
  },
  {
    slug: "credit-utilization",
    term: "Credit Utilisation",
    category: "Credit",
    short:
      "Credit utilisation is the share of your card limit you use. A ₹60,000 balance on a ₹3,00,000 limit is 20%. Under 30% is a common target.",
    bodyMarkdown: `Credit utilisation is the percentage of your credit card limit that you are using. A balance of ₹1,20,000 on a total limit of ₹3,00,000 is 40%. High utilisation can lower your [credit score](/glossary/credit-score), even if you pay every bill on time. A common target is to stay **under 30%**.

## How to calculate credit utilisation

Credit utilisation = total card balance / total card limit x 100.

Take two cards with limits of ₹2,00,000 and ₹1,00,000. The total limit is ₹3,00,000. Balances of ₹70,000 and ₹50,000 add up to ₹1,20,000, so utilisation is 40%. One card used close to its limit can also count against you, even if the overall figure is low.

## Which balance the credit bureau sees

The bureau sees the balance your bank reports, not whether you plan to pay it in full. That is often close to the statement balance. So a person who always pays in full can still show high utilisation. Since 1 July 2026, lenders have to report every week, so a balance can also be picked up on other days of the month.

## How to lower credit utilisation

- **Pay before the statement date.** In the example, paying ₹60,000 early cuts the balance to ₹60,000 and utilisation to 20%.
- **Ask for a higher limit.** A limit of ₹4,50,000 takes the same ₹1,20,000 balance from 40% to 27%. This helps only if your spending stays the same.
- **Spread spending across cards** instead of filling one.
- **Keep old cards open.** Closing a card removes its limit and pushes utilisation up.

## How utilisation affects your score

Lower utilisation is generally better, and the effect fades once a lower balance is reported. That makes it faster to fix than a late payment. Bureaus do not publish how many points a given percentage is worth, so treat any exact points figure with care. The [CIBIL score check guide](/blog/cibil-score-check-improve-guide) shows how to see your own report.

Moving a card balance to a personal loan lowers card utilisation too. Compare the costs in [personal loan vs credit card](/blog/personal-loan-vs-credit-card).`,
    faq: [
      {
        q: "Do home loans and personal loans count in credit utilisation?",
        a: "No. It applies to credit cards and other revolving credit. Loan EMIs affect your score through payment history, and lenders count them in FOIR.",
      },
      {
        q: "Is 0% credit utilisation good?",
        a: "It does no harm in itself, but a card you never use adds little payment history. Small purchases paid in full each month are enough.",
      },
    ],
    related: ["credit-score", "credit-report", "cibil-score", "foir"],
    relatedHref: "/credit-score",
    relatedLabel: "Credit Score Hub",
  },
  {
    slug: "credit-report",
    term: "Credit Report",
    category: "Credit",
    short:
      "A credit report lists your loans, cards, monthly payment record and lender enquiries. You can get one free full report a year from each bureau.",
    bodyMarkdown: `A credit report is the full record a credit bureau keeps of your borrowing. It lists every loan and card, a month-by-month payment record and each lender that checked your file. A [credit score](/glossary/credit-score) is the three-digit number worked out from this report. You can get one free full report a year from each bureau.

Four bureaus are licensed by the RBI in India: TransUnion CIBIL, Experian, Equifax and CRIF High Mark. Each builds its own report from data that banks, NBFCs and card issuers submit, and each does so on its own schedule. That is why your four reports will not be identical.

## What is actually inside the report

**Identity section.** Name, date of birth, PAN, Aadhaar reference where linked, addresses, phone numbers and employer details as reported by your lenders. Wrong entries here can put someone else's account on your file.

**Account section.** Every loan and credit card, open or closed, with the sanctioned amount, current balance, ownership type (sole, joint or guarantor) and account status. A guarantor entry matters: if you guaranteed a relative's loan, their missed payments sit on your report.

**Payment history grid.** A month-by-month record, usually covering the last 36 months, showing whether each account was paid on time or how many days it was overdue. This grid is the single heaviest input into the score.

**Enquiry section.** Every hard enquiry from a lender who pulled your report because you applied for credit, usually for the last one to two years. Checking your own report is a soft enquiry and does not appear here.

**Adverse flags.** Written-off, settled, suit-filed and wilful defaulter markers. These are the entries that block borrowing regardless of what the score says.

## Score versus report, in practice

| What it is | Credit score | Credit report |
| --- | --- | --- |
| Format | One number, 300 to 900 | Multi-page document |
| What lenders use it for | Initial filter and pricing | Final underwriting decision |
| What you use it for | Tracking progress | Finding and fixing errors |
| Where errors are visible | Not visible at all | Fully visible |
| Free access | Widely available in bank apps | One free full report per bureau per year |

You cannot dispute a score. You can only dispute the entries in the report that produced it, which is why pulling the full report matters more than tracking the number.

## Getting yours free

Every RBI-licensed bureau must give you **one free full credit report per calendar year** on request through its own consumer portal. Because there are four bureaus, that is four free full reports a year if you stagger them, which is enough to check quarterly.

Bank apps and consumer finance apps also show a bureau score, often continuously and at no charge. Those are convenient for tracking but they usually show a summary rather than the full report, and the apps are lead-generation businesses for loan offers. Use them to monitor, and go to the bureau portal when you need the actual document.

Every one of these checks is a soft enquiry. Checking your own report can never reduce your score, no matter how often you do it.

## Disputing an error

Common mistakes to look for are a closed loan still showing as active, a late marker on a payment you made on time, an account you never opened, a duplicate entry of the same loan, and a loan settled in full but flagged as "settled" rather than "closed".

File the dispute through the bureau's online dispute portal with supporting documents such as the loan closure letter or NOC. **The bureau and lender have 30 days to resolve it. RBI rules give you ₹100 for each day of delay after that.** The bureau contacts the lender, and if the lender confirms the correction the report is updated. If the lender disputes your version, escalate to the lender's grievance officer and then to the RBI Ombudsman scheme.

Keep the NOC every time you close a loan, then verify a month later that the bureau reflects it. It is easier to fix a mistake then than years later.

## How often a credit report is updated

From 1 July 2026, RBI rules require lenders to report to the credit bureaus every week. Before that, they reported every fortnight. A payment or a closed loan should now show within a few weeks at most. If it does not, ask the lender whether it has reported the change, then raise a dispute.

## When to check your credit report

Pull all four reports at least once a year as a routine, and always **three to six months before a large loan application** so there is time for a dispute to run its 30-day course. Applying with an uncorrected error costs you either the loan or a worse rate, and both are avoidable.`,
    faq: [
      {
        q: "How long does a late payment stay on a credit report?",
        a: "The month-by-month payment record usually covers the last 36 months. Serious entries, such as a written-off or settled loan, can stay visible for longer. Correct entries cannot be removed on request.",
      },
      {
        q: "Why is my CIBIL report different from my Experian report?",
        a: "Each bureau builds its report from what lenders send it, and the data may arrive at different times. Check more than one report before a large loan, because a mistake may sit in only one of them.",
      },
    ],
    related: ["credit-score", "cibil-score", "credit-utilization", "loan-default"],
    relatedHref: "/blog/cibil-score-check-improve-guide",
    relatedLabel: "Check and Improve Your CIBIL Score",
  },
  {
    slug: "loan-default",
    term: "Loan Default",
    category: "Credit",
    short:
      "A loan default means you have stopped repaying as agreed. In India, a loan overdue for more than 90 days is classed as a non-performing asset (NPA).",
    bodyMarkdown: `A loan default means a borrower has failed to repay a loan as agreed. One late EMI is not usually treated as a default, but it is still recorded on your [credit report](/glossary/credit-report).

Under RBI norms, a loan account is generally classified as a **non-performing asset once payment is overdue for more than 90 days**. That is the threshold most lenders work to, and it is the line between a problem you can quietly fix and one that follows you for years.

## The stages before a default

**1 to 30 days overdue.** A late fee is charged, a penal charge may apply, and the account is reported as 30 days past due in the bureau payment grid. This can lower your score. Collection calls usually begin.

**31 to 60 days.** The account is reported as 60 days past due. Contact from the lender becomes more insistent and a field visit may be arranged.

**61 to 90 days.** Reported as 90 days past due. This is the last window in which a normal payment restores the account to standard classification without a lasting flag.

**Beyond 90 days.** The account is classified as an NPA. Recovery action begins in earnest, and the report starts carrying markers that no future lender will overlook.

## What appears on your report afterwards

| Flag | What it means | How lenders read it |
| --- | --- | --- |
| Days past due | Payment late by 30, 60 or 90 days | A warning, recoverable with clean behaviour |
| Sub-standard or doubtful | Lender's internal NPA grading | Serious, unsecured credit becomes hard to get |
| Settled | You paid less than owed and the lender accepted | Severe, blocks mainstream borrowing for years |
| Written off | Lender gave up on recovery | Among the worst markers on a file |
| Suit filed | Lender has gone to court | Effectively closes mainstream credit |
| Wilful defaulter | Lender says you could pay and chose not to | The most serious classification in Indian lending |

**"Settled" is the flag people walk into by accident.** A collections agent offering to "close" a ₹5 lakh outstanding for ₹3 lakh sounds like relief. It is recorded as a settlement, which tells every future lender that you did not repay in full, and it can block borrowing for years. Where you can, negotiate a repayment plan that ends in full closure rather than a settlement, and get the closure in writing with an NOC.

## What the lender can actually do

For an **unsecured** loan or credit card, the lender has no asset to seize. It can add penal charges, report you to the bureaus, use recovery agents within the RBI's rules on conduct and calling hours, and eventually file a civil suit or a proceeding under the negotiable instruments law if a cheque bounced.

For a **secured** loan, the lender can enforce the collateral. Under the SARFAESI Act, a secured creditor can issue a 60-day demand notice on an NPA account and, if unpaid, take possession of and sell the mortgaged property without a court order for qualifying loans. A gold loan lender can auction the pledged gold after due notice. A car financier can repossess the vehicle. This is the core practical difference explained in [secured versus unsecured loans](/glossary/secured-vs-unsecured-loan).

Borrowers retain real protections. Recovery agents must identify themselves, cannot use intimidation, and are restricted on when and how they may contact you. Complaints go to the lender's grievance officer and then to the RBI Ombudsman.

## A worked example of the cost

Suppose you carry a ₹5,00,000 personal loan at 15% with an EMI of about ₹12,000 and you stop paying.

By day 90 you have missed three EMIs of ₹12,000, about ₹36,000, plus penal charges and interest on the overdue amount. The account becomes an NPA. Your score falls, and the entry stays visible for years.

The effect on later loans can cost more than the arrears. For example, if a ₹50 lakh home loan for 20 years is priced at 9.5% instead of 8.5%, the extra interest is about ₹7.7 lakh. The rates here are examples.

Since 1 April 2024, RBI rules allow lenders to add a reasonable penal charge, but not penal interest that is added to the loan rate.

## What to do if you are heading towards default

Talk to the lender before the 90-day line, not after. Restructuring, a tenure extension, an EMI moratorium or a temporary interest-only period are all things banks would rather do than write a loan off, and all of them are far less damaging than an NPA classification.

If the pressure comes from card debt, a personal loan at a lower rate can cut the monthly cost. And protect the emergency fund that exists precisely for this: see [emergency fund](/glossary/emergency-fund) for how much to keep.`,
    faq: [
      {
        q: "Can a bank seize my property if I default on a personal loan?",
        a: "Not directly, because no property is pledged for an unsecured personal loan. The lender can report the default, use recovery agents within RBI rules and file a civil case. A court can then order recovery.",
      },
      {
        q: "Can I get a loan after a default?",
        a: "Yes, but it takes time. A loan or card against a fixed deposit, or a gold loan, depends more on the security than on the score. Regular repayment on it helps rebuild your record.",
      },
    ],
    related: ["credit-report", "credit-score", "secured-vs-unsecured-loan", "emi"],
    relatedHref: "/credit-score",
    relatedLabel: "Credit Score Hub",
  },
  {
    slug: "secured-vs-unsecured-loan",
    term: "Secured vs Unsecured Loan",
    category: "Credit",
    short:
      "A secured loan is backed by an asset, such as a house or gold, that the lender can sell if you default. An unsecured loan has no such asset.",
    bodyMarkdown: `A **secured loan** is backed by collateral: a specific asset the lender has a legal charge over and can sell if you default. A **home loan**, car loan, gold loan, loan against property and loan against a fixed deposit are all secured.

An **unsecured loan** has no collateral behind it. The lender's only protection is your promise to repay, assessed through your income and your [credit report](/glossary/credit-report). Personal loans, credit cards, most education loans below a threshold, consumer durable loans and business loans without collateral sit here.

## Why the rate gap is so wide

When a lender can seize an asset, its loss on a default is limited to the shortfall after selling the asset. When it cannot, a default means losing the entire outstanding amount. That risk difference is priced directly into the interest rate, and the gap in India is large.

| Feature | Secured loan | Unsecured loan |
| --- | --- | --- |
| Interest rate | Lower. In the example below, 10% | Higher. In the example below, 15%. Card balances cost the most |
| Loan size | Driven by asset value, often ₹50 lakh and above | Usually capped, commonly ₹25 lakh or less |
| Tenure | Up to 20 to 30 years | Typically 1 to 5 years |
| Approval speed | Slower, needs valuation and title checks | Fast, sometimes within hours |
| Credit score sensitivity | Lower, the asset carries the risk | High, often the deciding factor |
| Consequence of default | Lender can enforce and sell the collateral | Recovery action, legal proceedings, no specific asset seized |
| Paperwork | Heavy, including title and valuation documents | Light, mostly income proof and KYC |

The practical implication is simple. If you have an asset to pledge, borrowing against it is nearly always cheaper. If you do not, you are paying for the lender's uncertainty about you.

## A worked example

Take a household needing ₹10,00,000 for a medical emergency, with property they could pledge.

An unsecured personal loan at 15% over 5 years carries an EMI of roughly ₹23,790 and total interest of about ₹4.27 lakh.

A loan against property at 10% over the same 5 years carries an EMI of roughly ₹21,250 and total interest of about ₹2.75 lakh. That is around **₹1.5 lakh saved on the same borrowing**.

The trade-off is not free. The property is now encumbered, the loan takes weeks rather than days to arrange, there are valuation and legal charges, and a default puts the home itself at risk rather than just the credit file. For a short-term need with a clear repayment path, many households reasonably choose the costlier unsecured loan precisely to keep the house out of the equation. Model both with the [EMI calculator](/calculators/emi).

## Where a low credit score changes the answer

Many lenders decline unsecured credit when a score is low, but secured borrowing often remains available because the collateral, not the score, carries the risk. A gold loan, a loan against a fixed deposit and a secured credit card issued against an FD are the three routes that usually stay open.

That last one is also the standard way to rebuild. A secured credit card reports to bureaus exactly like a normal card, so twelve months of low [credit utilisation](/glossary/credit-utilization) and on-time payments builds a file that mainstream lenders will look at again.

## What happens on default in each case

For secured loans, the lender enforces the collateral. Under the SARFAESI Act a secured creditor can issue a demand notice on a non-performing account and, after the statutory notice period, take possession of and sell mortgaged property for qualifying loans without going to court. A gold loan lender can auction pledged gold after due notice.

For unsecured loans the lender must pursue you rather than an asset: penal charges, bureau reporting, recovery agents operating within RBI conduct rules, and eventually a civil suit. Slower for the lender, but it does not cost you your home. Either path leaves lasting marks, as covered under [loan default](/glossary/loan-default).

## How to choose between a secured and an unsecured loan

Ask three questions. First, is the need worth the cheaper rate given the paperwork and the timeline? Second, is the repayment plan robust enough that you are comfortable putting the asset behind it? Third, does your [FOIR](/glossary/foir) leave room for the EMI at all, because neither type of loan is affordable if the monthly outflow does not fit.

For anything you can repay within a year or two, the rate difference is often smaller in rupees than it looks in percentages, and keeping the asset unencumbered has real value.`,
    faq: [
      {
        q: "Is a personal loan secured or unsecured?",
        a: "A personal loan is unsecured. No asset is pledged, so approval depends on your income and credit record, and the rate is usually higher than on a home loan.",
      },
      {
        q: "Are education loans secured or unsecured?",
        a: "It depends on the amount. Indian banks commonly lend smaller education loans without collateral against a co-applicant's income, and require tangible security above a higher threshold. The exact cut-offs vary by bank and by whether the course is in India or abroad, so confirm the current policy with the specific lender.",
      },
      {
        q: "Does a secured loan build credit the same way as an unsecured one?",
        a: "Yes. Both report to the bureaus with the same payment grid, and holding a healthy mix of secured and unsecured credit slightly helps the credit mix component of the score. A secured credit card issued against a fixed deposit reports exactly like a normal card, which is why it is the standard rebuilding tool.",
      },
    ],
    related: ["emi", "foir", "loan-default", "credit-score"],
    relatedHref: "/loans",
    relatedLabel: "Loans Hub",
  },
  {
    slug: "simple-interest",
    term: "Simple Interest",
    category: "Banking",
    short:
      "Simple interest is charged only on the original amount: principal x rate x time / 100. ₹1,00,000 at 8% for 10 years earns ₹80,000.",
    bodyMarkdown: `Simple interest is interest worked out only on the original amount, for the whole term. Interest already earned does not earn more interest. At 8% a year for 10 years, ₹1,00,000 earns ₹80,000.

The formula is:

**Simple interest = Principal times Rate times Time, divided by 100**, where rate is per year and time is in years.

Its counterpart, [compound interest](/glossary/compound-interest), adds each period's interest back to the balance so the next period's interest is charged on a larger amount. That single difference is why simple interest is a poor deal when you are saving and, deceptively, an expensive deal when you are borrowing.

## A worked example on savings

Invest ₹1,00,000 at 8% a year for 10 years.

Under simple interest you earn ₹8,000 every year without variation. Over 10 years that is ₹80,000, and the total value is ₹1,80,000.

Under annual compounding, the same ₹1,00,000 at 8% grows to roughly ₹2,15,890, so interest earned is about ₹1,15,890.

The gap is roughly **₹35,890 on the identical rate and term**, and it widens sharply with time. Over 20 years the simple interest total is ₹2,60,000 while compounding reaches about ₹4,66,000. Test this with the [compound interest calculator](/calculators/compound-interest).

## Where you actually meet simple interest in India

Savings account interest is calculated on the daily closing balance and typically **credited quarterly**, at which point it starts earning too, so it is effectively compounded quarterly rather than simple.

Most bank fixed deposits compound quarterly. However, a **non-cumulative FD**, where interest is paid out monthly or quarterly instead of being reinvested, behaves like simple interest from the depositor's point of view, because the payout never joins the principal. This is a real and reasonable choice for retirees who need the income, but it is important to know it earns less than the cumulative option over the same term.

Short-term loans of under a year, some corporate fixed deposits, certain post office instruments and many informal loans are also quoted on a simple interest basis.

## The flat rate trap on car and consumer loans

This is where simple interest costs borrowers real money. Some dealers, consumer finance companies and NBFCs quote a **flat rate**, where interest is computed on the original loan amount for the entire tenure even though your outstanding balance falls every month.

Take a ₹2,00,000 car loan quoted at "8% flat" over 5 years.

Interest is ₹2,00,000 times 8% times 5, which is ₹80,000. Total repayment is ₹2,80,000, so the EMI is ₹2,80,000 divided by 60, which is ₹4,667.

That looks cheap next to a bank quoting 14%. It is not. By the final year you owe only a fraction of the original ₹2,00,000, yet you are still being charged interest as though the full amount were outstanding. The equivalent reducing-balance rate on that EMI is roughly **14.2%, close to double the quoted flat rate**.

| Basis | Quoted rate | What interest is charged on | EMI on ₹2 lakh over 5 years |
| --- | --- | --- | --- |
| Flat or simple | 8% | The original ₹2,00,000, every month | About ₹4,667 |
| Reducing balance | 14.2% | The falling outstanding balance | About ₹4,667 |

The two rows describe the same loan. **The flat rate looks much lower than the reducing-balance rate**, so always ask for the reducing-balance or annual percentage rate before comparing offers, and check the EMI itself with the [car loan EMI calculator](/calculators/car-loan-emi) rather than trusting the headline percentage. How a reducing-balance loan works is covered under [amortisation](/glossary/amortisation).`,
    faq: [
      {
        q: "Do Indian banks use simple or compound interest on fixed deposits?",
        a: "Most bank fixed deposits compound quarterly, which is why the effective yield is slightly above the quoted rate. A non-cumulative FD that pays interest out monthly or quarterly behaves like simple interest for the depositor, since the payout never joins the principal, and therefore earns less over the same term.",
      },
      {
        q: "How do I convert a flat rate to a reducing-balance rate?",
        a: "As a rough guide, multiply the flat rate by about 1.8 to 1.9 for a typical multi-year loan. The precise figure depends on the tenure. Rather than estimating, ask the lender for the annual percentage rate or the reducing-balance rate in writing, which lenders are expected to disclose.",
      },
    ],
    related: ["compound-interest", "emi", "amortisation", "fixed-deposit"],
    relatedHref: "/calculators/simple-interest",
    relatedLabel: "Simple Interest Calculator",
  },

  // -- Gold ---------------------------------------------------------------
  {
    slug: "sovereign-gold-bond",
    term: "Sovereign Gold Bond",
    category: "Investing",
    short:
      "A Sovereign Gold Bond is a government bond priced in grams of gold. It pays 2.5% interest a year and runs for 8 years, with early exit after year 5.",
    bodyMarkdown: `A Sovereign Gold Bond, or SGB, is a government security whose value is denominated in grams of gold. You are not buying metal, you are buying a bond issued by the Reserve Bank of India on behalf of the Government of India whose redemption value moves with the gold price.

It was designed to solve a specific Indian problem: households buying physical gold as an investment and losing 8% to 25% of the value to making charges, plus storage cost and purity risk. An SGB removes all three.

## What makes it different from every other gold option

The defining feature is the **2.5% annual interest, paid half-yearly on the original issue value**. Physical gold, [gold ETFs](/glossary/gold-etf) and [digital gold](/glossary/digital-gold) all pay nothing. Gold sitting in a locker generates no income at all. An SGB pays you to hold it while still giving you the full price movement of the metal.

There are no making charges, no storage cost, no insurance to arrange and no purity question. The bond is a book entry, held in your demat account or as a certificate.

## Term, exit and how the money actually works

The tenure is **8 years**, with an option to redeem early from the end of the fifth year on an interest payment date. Bonds are also listed on the stock exchanges, so a demat-held bond can be sold before that, though secondary market liquidity has often been thin and the price can trade at a discount to the underlying gold value.

Redemption value at maturity is based on the prevailing price of gold at that time, calculated on a published average, and is paid in rupees. You never receive physical gold.

## A worked example

Suppose you subscribe to 50 grams at an example issue price of ₹6,000 per gram, so an outlay of ₹3,00,000.

The 2.5% coupon is calculated on that ₹3,00,000, giving ₹7,500 a year, paid as ₹3,750 every six months. Over the full 8 years that is ₹60,000 of interest, or 20% of the amount invested, entirely separate from what gold does.

If gold at maturity is worth ₹9,000 per gram, the 50 grams redeem at ₹4,50,000. Your total return is ₹4,50,000 plus ₹60,000 of interest against ₹3,00,000 invested.

The same 50 grams bought as jewellery would have cost noticeably more upfront because of making charges, paid nothing along the way, and been sold at a discount for those same making charges. That gap, not the gold price, is the argument for the instrument.

## Tax on Sovereign Gold Bonds

Tax on Sovereign Gold Bonds changed on 1 April 2026. The gain at redemption is tax free only if you bought the bond in the **original RBI issue** and held it until **maturity at 8 years**.

| How you exit | Tax on the gain from 1 April 2026 |
| --- | --- |
| Original subscriber, held to maturity | Tax free |
| Original subscriber, early redemption after year 5 | Taxable as capital gains |
| Bought on the stock exchange, held to maturity | Taxable as capital gains |
| Sold on the stock exchange | Taxable as capital gains |

Gains on bonds held for more than 12 months are taxed at 12.5%. Shorter holdings are taxed at your slab rate. The 2.5% interest is always taxed at your slab rate. See [capital gains](/glossary/capital-gains) for how the calculation works.

## How SGBs compare with the other ways to own gold

| Feature | SGB | Gold ETF | Digital gold | Physical gold |
| --- | --- | --- | --- | --- |
| Extra income | 2.5% a year | None | None | None |
| Upfront cost | None beyond issue price | Brokerage plus expense ratio | GST plus a buy-sell spread | Making charges of 8% to 25% |
| Storage and purity risk | None | None | Held by provider | Yours to manage |
| Exit | Maturity at 8 years, early exit from year 5, or sell on exchange | Sell on exchange any trading day | Sell back to the provider | Sell to a jeweller at a discount |
| Regulator | RBI and Government of India | SEBI | Not directly regulated | Not applicable |

## The one practical catch

New SGB tranches are announced by the RBI and there is often no tranche open at a given moment. **Check the RBI website for whether a fresh issue is available before assuming you can subscribe.** When none is open, the alternatives are buying existing bonds on the exchange, which may trade at a discount and in small volume, or using a gold ETF instead.

For how gold fits alongside equity and debt in a portfolio at all, see [asset allocation](/glossary/asset-allocation) and our [gold investment guide](/blog/gold-investment-guide-india).`,
    faq: [
      {
        q: "SGB or gold ETF, which is better?",
        a: "An SGB pays 2.5% a year on top of the gold price, but bonds bought on the exchange no longer get tax-free redemption. A gold ETF pays no interest and charges a yearly fee, but you can buy or sell it on any trading day.",
      },
    ],
    related: ["gold-etf", "digital-gold", "capital-gains", "asset-allocation", "gilt-fund"],
    relatedHref: "/gold",
    relatedLabel: "Gold Investment Hub",
  },
  {
    slug: "gold-etf",
    term: "Gold ETF",
    category: "Investing",
    short:
      "A gold ETF is a fund that holds physical gold and trades on the stock exchange like a share. Its price closely follows the domestic gold price.",
    bodyMarkdown: `A gold exchange-traded fund is a SEBI-regulated mutual fund scheme that holds physical gold and issues units that trade on the stock exchange like a share. One unit typically represents a small, fixed quantity of gold, commonly one gram or a fraction of it, and the unit price tracks the domestic gold price closely.

You get the price exposure of gold without a locker, without making charges and without any question about purity, because the gold backing the scheme is held in vaults by a custodian and is subject to periodic audit.

## How buying and selling actually works

You need a demat account and a trading account, exactly as you would for a share. During market hours you place a buy order, the units settle into your demat account, and you can sell them on any trading day at the prevailing market price.

Two costs apply. **Brokerage** on each trade, which is whatever your broker charges, and the scheme's **expense ratio**, deducted daily from the fund's assets, typically in the region of 0.4% to 0.8% a year for Indian gold ETFs. The [expense ratio](/glossary/expense-ratio) is not billed to you separately, it quietly reduces the [NAV](/glossary/nav).

There is also a small **tracking difference**. Because of expenses and cash held for redemptions, the fund's return is normally a fraction below the pure gold price. This is expected and is not a sign of a bad fund, but a fund with a persistently large tracking difference is worth avoiding.

## Gold ETF versus gold fund of funds

Many people conflate these. A **gold ETF** requires a demat account and is bought on the exchange. A **gold fund of funds** is a regular mutual fund scheme that invests in a gold ETF, needs no demat account, can be bought directly from the fund house and supports a monthly [SIP](/glossary/sip). It carries the underlying ETF's expense ratio plus its own small layer on top.

If you want to accumulate gold monthly without a broker, the fund of funds is usually the more practical route. If you want the lowest cost and already have a demat account, the ETF wins.

## A worked example

Suppose you invest ₹1,00,000 in a gold ETF where each unit represents one gram and the price per unit is ₹6,200 (an example price, not today's rate). You get roughly 16.1 units after brokerage.

If gold rises 12% over the next year, the units are worth about ₹1,12,000 before costs. Subtract an expense ratio of, say, 0.5%, and roughly ₹560 is absorbed, leaving about ₹1,11,440 before tax and exit brokerage.

Compare that with buying 16 grams of 22 carat jewellery. At a making charge of 12% you would have paid roughly ₹12,000 extra at purchase, and a jeweller buying it back would typically not return those making charges. Gold would need to rise substantially just to reach break-even. That gap is the entire practical case for holding gold in paper form.

## How it compares with the alternatives

| Feature | Gold ETF | SGB | Digital gold | Physical gold |
| --- | --- | --- | --- | --- |
| Regulator | SEBI | RBI and Government of India | Not directly regulated | Not applicable |
| Extra income | None | 2.5% a year | None | None |
| Ongoing cost | Expense ratio of roughly 0.4% to 0.8% | None | Storage free only for a limited period | Locker and insurance |
| Entry cost | Brokerage | None beyond issue price | GST plus a buy-sell spread | Making charges of 8% to 25% |
| Liquidity | Any trading day | Maturity, year 5 exit, or thin exchange market | Sell back to the provider | Sell to a jeweller at a discount |
| Needs demat | Yes, unless using a fund of funds | Optional | No | No |

## Tax on gold ETFs

A gold ETF held for more than 12 months is taxed at 12.5% on the gain, without indexation. Units sold within 12 months are taxed at your slab rate. A gold fund of funds is not listed, so its long-term period is 24 months. The ₹1.25 lakh yearly exemption for shares does not apply to gold. See [capital gains](/glossary/capital-gains) for the other asset types.

## How much gold to hold at all

Gold pays no dividend, no rent and no coupon. Its role in a portfolio is diversification rather than growth: it has historically held value when equity has fallen, which is why a modest allocation, commonly discussed in the 5% to 15% range, is a defensible position rather than a bet. See [asset allocation](/glossary/asset-allocation) for how that decision fits with everything else, and the [gold hub](/gold) for the full comparison.`,
    faq: [
      {
        q: "Gold ETF or Sovereign Gold Bond, which should I choose?",
        a: "It depends on how you would buy. An SGB pays 2.5% a year, and is tax free at maturity only for original subscribers. A gold ETF pays nothing extra but can be bought or sold on any trading day, which suits shorter or uncertain time frames.",
      },
      {
        q: "Can I convert gold ETF units into physical gold?",
        a: "Not as a normal retail investor. Redemption in physical form is generally available only in large creation-unit sizes through authorised participants, which is far beyond an ordinary holding. In practice you sell the units on the exchange for cash and buy metal separately if you actually want it.",
      },
    ],
    related: ["sovereign-gold-bond", "digital-gold", "etf", "expense-ratio", "hallmark"],
    relatedHref: "/gold",
    relatedLabel: "Gold Investment Hub",
  },
  {
    slug: "digital-gold",
    term: "Digital Gold",
    category: "Investing",
    short:
      "Digital gold is gold you buy online in small amounts, stored in a vault for you. You pay 3% GST, and neither SEBI nor the RBI regulates it directly.",
    bodyMarkdown: `Digital gold is gold you buy through an app or a payments platform in tiny amounts, with the corresponding physical metal held in an insured vault by the provider on your behalf. It is offered through partnerships with a small number of refiners and vaulting companies, and it appears inside many popular payment and broking apps.

The appeal is obvious. You can buy ₹100 of gold on a phone in under a minute, accumulate over time, and eventually take delivery as a coin or bar if you want the metal.

## The three costs, and why they matter more than the convenience

**GST of 3%** applies on purchase, exactly as it does on physical gold. Buy ₹10,000 of digital gold and roughly ₹9,700 of gold value actually reaches your holding.

**A buy-sell spread.** The provider quotes one price to buy and a lower price to sell back at the same moment. That gap has commonly run in the region of 3% to 6%.

**Storage.** Vaulting is typically free only for a limited period, often around five years, after which the provider may charge a fee, require delivery or require you to sell.

Put the first two together and the arithmetic is uncomfortable for short holdings. **After GST and a mid-range spread, the gold price needs to rise roughly 8% before you break even on a same-year exit.** For a purchase held for a few months, that is a high hurdle.

## A worked example

You buy ₹10,000 of digital gold. GST of 3% takes ₹300, so ₹9,700 of gold is credited to your account at the buy price.

Suppose the gold price rises 5% over the next year, taking that holding to about ₹10,185 at the buy price. But you sell at the sell price, and with a 5% spread the realisable value is closer to ₹9,676.

**You are marginally down despite gold having risen 5%.** Nothing has gone wrong and no one has cheated you. The costs simply consumed the gain.

Run the same 5% rise through a [gold ETF](/glossary/gold-etf) with a 0.5% expense ratio and small brokerage and you keep almost all of it, because there is no GST on the units and no dealer spread.

## The regulatory gap that matters most

**Digital gold is not directly regulated by SEBI or the RBI.** It is not a security, not a mutual fund and not a bank deposit. Your protection comes from the contract with the provider, the independent vaulting and insurance arrangements, and any trustee appointed to hold the metal.

SEBI has previously directed registered intermediaries to stop offering unregulated digital gold products, which is why some broking apps withdrew it. That is a meaningful signal about where the product sits.

This does not make it a scam. It does mean you are relying on a private company's arrangements rather than on a statutory framework, and that is a materially different risk from an SGB backed by the Government of India or a SEBI-regulated ETF.

## Where digital gold fits

| Use case | Is digital gold the right tool? |
| --- | --- |
| Buying ₹100 to ₹500 at a time as a habit | Yes, nothing else allows amounts this small |
| Accumulating towards a future jewellery purchase | Yes, delivery as coins or bars is the design intent |
| Gifting small amounts | Yes, convenient and instant |
| Building a 5% to 15% portfolio allocation to gold | No, use an SGB or a gold ETF instead |
| Holding gold for 5 years or more | No, the storage window and spread work against you |
| Short-term trading on the gold price | No, the spread alone defeats it |

## What to check before you buy digital gold

Check three things with the provider: the buy and sell price side by side, how long storage is free and what happens after that, and who holds the gold and acts as trustee. For the other ways to own gold, compare a [Sovereign Gold Bond](/glossary/sovereign-gold-bond), a [gold ETF](/glossary/gold-etf) and the [gold hub](/gold).`,
    faq: [
      {
        q: "Can I convert digital gold into physical gold?",
        a: "Yes, that is the design intent. Once your holding reaches the provider's minimum, usually equivalent to a standard coin or bar weight, you can request delivery. Making, packaging and delivery charges apply on top of what you have already paid, so factor those in before treating delivery as free.",
      },
    ],
    related: ["sovereign-gold-bond", "gold-etf", "hallmark", "gst"],
    relatedHref: "/gold",
    relatedLabel: "Gold Investment Hub",
  },
  {
    slug: "hallmark",
    term: "Hallmark",
    category: "Banking",
    short:
      "A hallmark is the BIS purity mark on gold jewellery. It has the BIS logo, the purity (such as 22K916) and a six-digit HUID code you can check online.",
    bodyMarkdown: `A hallmark is an official mark that certifies how pure a piece of gold jewellery is. In India, the Bureau of Indian Standards (BIS) runs the system. Hallmarking has been compulsory for jewellers in notified districts since 2021, and more districts have been added in stages.

The point of it is simple. Gold is sold by weight and priced by purity, and without an independent mark you have no way to verify what you are actually buying. A piece sold as 22 carat that is really 18 carat overstates the metal content by a large margin, and the difference is not visible to the eye.

## What the mark actually contains

Since the introduction of the HUID system, a hallmarked gold article carries **three marks**:

**The BIS logo**, a standard triangular mark identifying the Bureau of Indian Standards.

**The purity and fineness**, such as 22K916, 18K750 or 14K585. The number is parts of gold per thousand.

**A six-digit alphanumeric HUID**, the Hallmark Unique Identification code, which is unique to that individual article and is recorded against the jeweller who registered it.

The HUID is the part that changed the system meaningfully. It is verifiable: the BIS Care app lets you enter the six-digit code and see the registered details of that specific piece, including the jeweller and the purity it was certified at. If a code does not show up, or shows different details, do not rely on the mark.

## Reading purity by the numbers

| Carat | Fineness | Gold content | Common use |
| --- | --- | --- | --- |
| 24K | 999 | 99.9% | Coins and bars, too soft for jewellery |
| 22K | 916 | 91.6% | Traditional Indian gold jewellery |
| 18K | 750 | 75% | Diamond and studded jewellery |
| 14K | 585 | 58.5% | Lighter and more durable pieces |

Pure 24 carat gold is too soft to hold a setting, which is why jewellery is alloyed. That is legitimate. The problem is only ever a piece being sold as a higher purity than it is.

## A worked example of what purity is worth

Take 10 grams sold to you as 22 carat when it is actually 18 carat.

At 22K the metal is 91.6% gold, so 10 grams contains 9.16 grams of gold. At 18K it is 75%, so 7.5 grams.

You have paid for 9.16 grams of gold and received 7.5 grams, a shortfall of 1.66 grams. That is an overpayment of about **18% of the metal value**, on top of whatever making charges were added. On a ₹60,000 purchase that is roughly ₹11,000 gone, invisibly.

This is exactly the loss the hallmark exists to prevent, and it is why the six-digit code being verifiable matters more than the mark simply being present.

## Making charges are a separate question

Hallmarking certifies purity. It says nothing about price. **Making charges of 8% to 25% are still added on top of the metal value, and they are almost never recovered when you sell.** A jeweller buying back a piece typically pays for the gold content at the prevailing rate, minus a deduction, and returns nothing for the craftsmanship you paid for.

That is the core reason jewellery is a poor investment even when it is perfectly hallmarked, and why gold held for investment is better owned as a [Sovereign Gold Bond](/glossary/sovereign-gold-bond) or a [gold ETF](/glossary/gold-etf), which carry no making charges at all.

## What to check at the counter

Ask to see the HUID and verify it in the BIS Care app before paying, not after. Get an invoice that states the net gold weight separately from the weight of any stones, the purity in carats, the making charges as a distinct line and the applicable GST. Stones are commonly weighed as part of the gross weight and charged at the gold rate, which is a well-known way of inflating a bill.

Keep the invoice. It is what establishes your purchase cost when you eventually sell, which matters for [capital gains](/glossary/capital-gains), and it is what a jeweller will ask for during a buyback or exchange.

Complaints about a piece that does not match its hallmark can be raised with BIS through the BIS Care app, which is a genuine and usable route rather than a theoretical one. For the wider question of how much gold to hold and in what form, check today's [live 22K & 24K gold rate in India](/gold-rate) or visit the [gold hub](/gold).`,
    faq: [
      {
        q: "Can I sell old gold jewellery that has no hallmark?",
        a: "Yes. The mandate applies to sellers rather than to consumers holding older pieces. A jeweller buying it back will typically test the purity, commonly by an XRF machine or a touchstone test, and pay on the assessed gold content. Expect a deduction, and expect nothing back for the original making charges.",
      },
    ],
    related: ["digital-gold", "sovereign-gold-bond", "gold-etf", "gst"],
    relatedHref: "/gold",
    relatedLabel: "Gold Investment Hub",
  },

  // -- Portfolio and retirement -------------------------------------------
  {
    slug: "asset-allocation",
    term: "Asset Allocation",
    category: "Investing",
    short:
      "Asset allocation is how you split your money across equity, debt, gold and cash. For example, 60% equity, 30% debt and 10% gold.",
    bodyMarkdown: `Asset allocation is the decision about how much of your money sits in each broad asset class: equity, debt, gold, real estate and cash. It is made before any fund or stock is chosen, and it explains far more of what eventually happens to a portfolio than the choice of fund does.

The reason is that asset classes behave differently from one another, while funds within the same class mostly move together. Two large-cap equity funds will rise and fall in near lockstep. Equity and short-duration debt will not. So the split between them, not the choice between the two funds, is what determines how much your portfolio falls in a bad year.

## What each asset class is actually for

**Equity** is the growth engine. Over long periods it has delivered the highest returns of the main classes in India, and it is also the only one that can fall 30% or more in a year. It belongs to money you will not need for at least five to seven years.

**Debt** covers fixed deposits, debt mutual funds, PPF, EPF and bonds. Its job is stability and predictability, not returns. It is what lets you leave equity alone during a crash instead of selling it.

**Gold** is a diversifier. It pays no income at all, but it has historically held or gained value in periods when equity has fallen, which is the whole argument for a modest holding. See the [gold hub](/gold) for how to own it.

**Cash** is the emergency fund and near-term goals. It is not an investment and should not be judged as one.

## A simple worked example, including the rebalancing

Take a ₹20,00,000 portfolio at a 60% equity, 30% debt, 10% gold allocation. That is ₹12,00,000 in equity, ₹6,00,000 in debt and ₹2,00,000 in gold.

Say over a year equity returns 25%, debt returns 7% and gold returns 10%. The holdings become ₹15,00,000, ₹6,42,000 and ₹2,20,000, a total of ₹23,62,000.

Equity is now **63.5% of the portfolio rather than 60%**. Nothing was done wrong. Good performance itself pushed the portfolio into taking more risk than you chose.

Rebalancing means selling about ₹83,000 of equity and moving roughly ₹67,000 into debt and ₹16,000 into gold, restoring 60/30/10.

Notice what that mechanically does: it sells the asset that has run up and buys the ones that have lagged. It is a rule that makes you sell high and buy low without requiring you to predict anything, which is why it is one of the few reliable pieces of portfolio discipline.

## Choosing a split

There is no single correct allocation, and anyone who gives you one without asking about your horizon and your income stability is guessing. The variables that actually matter are how many years until you need the money, how much of a fall you can sit through without selling, and how stable your income is.

| Horizon and situation | A commonly discussed starting point |
| --- | --- |
| Under 3 years, goal is fixed | Mostly debt and cash, little or no equity |
| 3 to 7 years | Balanced, often around 40% to 50% equity |
| 7 years or more, stable income | Equity-heavy, often 65% to 80% |
| Approaching retirement | Reducing equity steadily, raising debt |
| Already retired, drawing income | Enough debt to cover several years of withdrawals |

These are illustrations of how the trade-off is usually framed, not recommendations. **This site does not give personalised investment advice, and an allocation is a personal decision best made with a SEBI-registered investment adviser if you want it tailored.**

The old rule of thumb of "100 minus your age in equity" is a memorable starting point and nothing more. It ignores income stability, existing assets, dependants and whether you have a pension, all of which matter more than the birthday.

## The mistakes that cost most

The commonest is **having no allocation at all**, just a collection of funds bought at different times for different reasons. If you cannot state your equity percentage, you do not have an allocation, you have an accumulation.

The second is **owning eight equity funds and calling it [diversification](/glossary/diversification)**. Eight funds holding the same fifty large-cap stocks is one bet wearing eight labels.

The third is **changing the allocation after a crash**, which converts a temporary fall into a permanent loss and usually results in returning to equity only after the recovery.

The fourth is **ignoring EPF and PPF**. For many salaried Indians these are the largest debt holdings they own, and a portfolio that looks 100% equity in a broking app may actually be closer to 60/40 once they are counted. Count everything, then decide.

Rebalance on a schedule, once a year is plenty, or when a class drifts more than five percentage points from target. Track the whole picture with the [net worth](/glossary/net-worth) view rather than fund by fund.`,
    faq: [
      {
        q: "What is a good asset allocation by age in India?",
        a: "The old rule of thumb is to hold 100 minus your age in equity, so 70% equity at 30. It is a starting point rather than an answer, because it ignores income stability, dependants, existing assets and whether you have a pension. Horizon and your ability to sit through a fall matter more than the birthday.",
      },
      {
        q: "How often should I rebalance my portfolio?",
        a: "Once a year is enough for most people, or whenever an asset class drifts more than about five percentage points from its target. Rebalancing more often adds transaction costs and tax events without improving outcomes. The discipline matters more than the frequency, because it mechanically sells what has run up and buys what has lagged.",
      },
      {
        q: "Does asset allocation include my EPF and PPF?",
        a: "It should. For many salaried Indians, EPF and PPF are the largest debt holdings they own, and leaving them out badly overstates the equity share. A portfolio that looks entirely equity in a broking app may be closer to 60/40 once these are counted, which changes what you should be buying next.",
      },
      {
        q: "How much gold should be in my portfolio?",
        a: "A modest allocation, commonly discussed in the 5% to 15% range, is the usual framing, because gold pays no income but has historically held value when equity has fallen. The right figure depends on your overall plan. Owning it as a Sovereign Gold Bond or a gold ETF avoids the making charges that make jewellery a poor holding.",
      },
      {
        q: "Is asset allocation the same as diversification?",
        a: "They are related but not identical. Asset allocation is the split between broad classes such as equity, debt and gold. Diversification is spreading risk within a class, for example across sectors and market capitalisations. Owning eight equity funds that hold the same fifty stocks is neither, it is one bet under eight labels.",
      },
      {
        q: "Should I change my asset allocation when markets fall?",
        a: "Changing the target allocation because of a fall is usually the most expensive decision an investor makes, since it converts a temporary decline into a permanent loss and typically leads to buying back only after the recovery. Rebalancing back to your existing target is the opposite action and is generally the right one.",
      },
    ],
    related: ["diversification", "mutual-fund", "sip", "net-worth", "balanced-advantage-fund"],
    relatedHref: "/investing",
    relatedLabel: "Investing Hub",
  },
  {
    slug: "annuity",
    term: "Annuity",
    category: "Banking",
    short:
      "An annuity is a contract where you pay an insurer a lump sum and get a fixed income, usually for life. NPS makes you buy one with part of the money.",
    bodyMarkdown: `An annuity is a contract with a life insurance company. You hand over a lump sum, called the purchase price, and in exchange the insurer pays you a fixed income at regular intervals, most commonly monthly, usually for the rest of your life.

It is the one retirement product that solves longevity risk, which is the risk of outliving your money. Every other retirement approach requires you to guess how long you will live. An annuity moves that guess onto the insurer's balance sheet.

That protection is real, and it is also the reason annuities feel expensive: you are buying insurance, not chasing a return.

## The main variants sold in India

**Immediate annuity** starts paying shortly after purchase. This is what almost every Indian retiree buys.

**Deferred annuity** takes the money now and begins paying at a chosen future date, accumulating in the meantime.

**Life annuity without return of purchase price** pays the highest income, and the capital is gone when you die. Nothing passes to your heirs.

**Life annuity with return of purchase price** pays a noticeably lower income, but the original lump sum is returned to your nominee on death. This is the most popular option in India for exactly that reason.

**Joint life annuity** continues paying the surviving spouse, at the same or a reduced rate, and therefore starts lower than a single life annuity.

**Annuity with a guaranteed period** pays for a minimum number of years even if the annuitant dies earlier.

Each additional protection lowers the monthly income. There is no free option in that list.

## Where an annuity is compulsory: NPS

For most people the first real encounter with an annuity is the [NPS](/glossary/nps) exit rule. At normal exit, **non-government subscribers must use at least 20% of the corpus to buy an annuity**, and government subscribers at least 40%. A lump sum of up to 60% of the corpus is tax free; anything non-government subscribers take above that is taxed at slab rates. Smaller corpuses below a threshold can be withdrawn in full, and different rules apply on early exit and on death.

Because this is compulsory rather than optional, it is worth understanding the pricing before you reach 60 rather than after.

## A worked example

Suppose you retire at 60 with an NPS corpus of ₹50,00,000.

You take 60%, which is ₹30,00,000, as a tax-free lump sum and use the remaining 40%, ₹20,00,000, to buy an annuity. The compulsory minimum for non-government subscribers is 20%, or ₹10,00,000.

Annuity rates quoted by Indian insurers have commonly sat somewhere in the region of 5.5% to 7% depending on the option chosen, the age at purchase and the insurer, so treat the following as an illustration and get live quotes rather than relying on any figure here.

At an illustrative 6% on a life annuity without return of purchase price, ₹20,00,000 produces about ₹1,20,000 a year, roughly **₹10,000 a month before tax**, for life, with nothing left for heirs.

Choosing return of purchase price instead might drop the rate to around 5%, giving roughly ₹8,300 a month, but the ₹20,00,000 goes to your nominee on death.

**The annuity income is fully taxable at your slab rate**, which is the detail most people miss when comparing it with other options.

## How it compares with a systematic withdrawal plan

| Feature | Annuity | SWP from mutual funds |
| --- | --- | --- |
| Income certainty | Guaranteed for life | Depends on markets and withdrawal rate |
| Longevity risk | Carried by the insurer | Carried by you |
| Capital access | Locked, cannot be withdrawn | Fully accessible at any time |
| Growth on remaining capital | None to you | Continues to be invested |
| Legacy to heirs | Only with return of purchase price | Whatever remains |
| Taxation | Income taxed at slab rate | Only the gain portion, under capital gains rules |
| Flexibility to change | Effectively none | Change or stop the withdrawal anytime |

A [systematic withdrawal plan](/glossary/swp) usually produces a better outcome on paper and leaves the capital accessible. An annuity produces certainty. Many retirees reasonably use both: an annuity sized to cover non-negotiable monthly costs such as food, utilities and medicines, and an SWP for everything above that. Model the SWP side with the [SWP calculator](/calculators/swp) and the corpus itself with the [retirement calculator](/calculators/retirement).

## Before you buy one

Get quotes from several empanelled insurers on the same date for the same option, because rates differ meaningfully between them and the choice is effectively irreversible. Compare like with like: a higher headline rate is often a life annuity without return of purchase price sitting next to a with-return quote.

And be clear about what the product does not do. **A fixed annuity income does not rise with inflation.** At 6% inflation, ₹10,000 a month buys roughly half as much in twelve years. That is the strongest argument for not annuitising more of the corpus than the compulsory portion, and for keeping the rest invested. This is general information and not personalised advice.`,
    faq: [
      {
        q: "Can I surrender or exit an annuity after buying it?",
        a: "Generally no. An annuity is designed to be irreversible once the free-look period ends, which is precisely why the income can be guaranteed for life. A small number of products allow surrender under specific conditions, usually at a significant cost. Treat the purchase as permanent and compare quotes carefully beforehand.",
      },
    ],
    related: ["nps", "swp", "4-percent-rule", "epf"],
    relatedHref: "/calculators/nps",
    relatedLabel: "NPS Calculator",
  },
  {
    slug: "4-percent-rule",
    term: "4% Rule",
    category: "Investing",
    short:
      "The 4% rule says to withdraw 4% of your retirement money in year one, then raise the amount with inflation. Many Indian planners use 3% to 3.5%.",
    bodyMarkdown: `The 4% rule is a rule of thumb for how much a retiree can withdraw from an investment portfolio each year without running out of money. It says: withdraw 4% of the corpus in the first year, then increase that rupee amount by inflation every year afterwards, regardless of what markets do.

The convenient corollary is the **25 times rule**: if 4% is your withdrawal rate, then the corpus you need is 25 times your first year of expenses.

It originated in American research on US market history over rolling 30-year retirement periods, most famously the Trinity Study. That origin is the whole reason it needs adjusting before being applied in India.

## The arithmetic, with Indian numbers

Suppose your annual expenses at retirement are ₹9,00,000, which is ₹75,000 a month.

At 4%, the corpus needed is 25 times that, which is **₹2.25 crore**.

At 3.5%, the multiple becomes about 28.6 times, so **₹2.57 crore**.

At 3%, it is 33.3 times, so **₹3 crore**.

Half a percentage point on the withdrawal rate changed the target by more than ₹30 lakh. This is why the number you assume matters far more than which funds you pick.

| Annual expenses at retirement | Corpus at 4% | Corpus at 3.5% | Corpus at 3% |
| --- | --- | --- | --- |
| ₹6,00,000 | ₹1.5 crore | ₹1.71 crore | ₹2 crore |
| ₹9,00,000 | ₹2.25 crore | ₹2.57 crore | ₹3 crore |
| ₹12,00,000 | ₹3 crore | ₹3.43 crore | ₹4 crore |
| ₹18,00,000 | ₹4.5 crore | ₹5.14 crore | ₹6 crore |

Work out your own figure with the [retirement calculator](/calculators/retirement), and remember to inflate today's expenses to what they will cost at your retirement date before applying any multiple.

## Why 4% is usually considered too high for India

**Inflation has historically run higher than in the US.** The rule was built around long-run US inflation. Indian retirees have generally faced higher general inflation, and medical inflation in particular has typically outpaced the headline rate. A withdrawal that rises faster in rupee terms drains a corpus faster.

**The horizon is often longer.** The original research tested 30-year retirements. Someone retiring early, which is the whole premise of the [FIRE movement in India](/blog/fire-retire-early-india), may need the money to last 40 or 50 years. The rule was never tested for that.

**Sequence of returns risk is unforgiving.** Two retirees with identical average returns can end very differently depending on when the bad years arrive. A severe fall in the first three years, while withdrawals continue, permanently reduces the capital base that the later recovery works on.

**Costs and tax reduce the real rate.** Every fund charges an [expense ratio](/glossary/expense-ratio), and withdrawals attract [capital gains](/glossary/capital-gains) tax. A 4% gross withdrawal is a smaller net amount in your hand.

For these reasons, Indian planners commonly discuss **3% to 3.5%** as a more defensible starting rate, which translates to a corpus of roughly 28 to 33 times annual expenses.

## What the rule leaves out entirely

It assumes a fixed real withdrawal forever, which no real retiree actually does. In practice people spend more in the early active years, less in the middle, and more again on healthcare later.

It ignores other income. A pension, [NPS](/glossary/nps) annuity, rental income or part-time earnings all reduce what the portfolio has to provide, and therefore reduce the corpus needed.

It assumes you hold your nerve through every crash without cutting spending, which is both unrealistic and unnecessary. A retiree who simply skips the inflation increase after a bad year materially improves the odds of the money lasting, at very little cost to their life.

And it says nothing about health cover. In India, adequate health insurance is arguably a bigger determinant of whether a retirement corpus survives than the withdrawal rate is, because a single uninsured hospitalisation can remove years of planned withdrawals at once.

## How to use it sensibly

Treat it as a sanity check, not a plan. Use 25 times expenses to know roughly what order of magnitude you are aiming at, then plan against a lower withdrawal rate, keep two to three years of expenses in [debt or cash](/glossary/asset-allocation) so you never have to sell equity into a crash, and stay flexible about the inflation increase in bad years.

This is general educational information about a widely discussed rule of thumb, not personalised financial advice. For a plan matched to your own situation, speak to a SEBI-registered investment adviser.`,
    faq: [
      {
        q: "Should my withdrawal rate change during retirement?",
        a: "In practice most retirees do vary it, and that flexibility improves the odds of the money lasting. Skipping the inflation increase after a bad market year is a small change in lifestyle with a large effect on portfolio survival. Spending also naturally shifts, higher in the early active years and again later on healthcare.",
      },
    ],
    related: ["swp", "nps", "asset-allocation", "inflation"],
    relatedHref: "/calculators/retirement",
    relatedLabel: "Retirement Calculator",
  },

  // -- Crypto ---------------------------------------------------------------
  {
    slug: "cryptocurrency",
    term: "Cryptocurrency",
    category: "Crypto",
    short:
      "A cryptocurrency is a digital currency that uses cryptography and a decentralised blockchain network to verify transactions without a central authority like a bank.",
    bodyMarkdown: `A cryptocurrency is a form of digital money that exists on a [blockchain](/glossary/blockchain), a distributed ledger maintained by thousands of computers worldwide. Unlike rupees or dollars issued by a central bank, most cryptocurrencies are not controlled by any single institution. Ownership is proved by cryptographic keys rather than by an account at a bank.

## How cryptocurrency works

Every transaction is broadcast to a peer-to-peer network, validated by nodes following agreed-upon rules, called a consensus mechanism, and recorded in a permanent block on the chain. Once confirmed, the transaction cannot be reversed. This removes the need for an intermediary to verify whether the sender actually holds the funds.

The two most common consensus mechanisms are proof of work, used by [Bitcoin](/glossary/bitcoin), where miners solve computational puzzles, and proof of stake, used by [Ethereum](/glossary/ethereum), where validators lock up coins as collateral.

## Common types

| Type | Example | Purpose |
| --- | --- | --- |
| Payment coin | [Bitcoin](/glossary/bitcoin) | Store of value, peer-to-peer payments |
| Platform coin | [Ethereum](/glossary/ethereum) | Powers [smart contracts](/glossary/smart-contract) and dApps |
| [Stablecoin](/glossary/stablecoin) | USDT, USDC | Pegged to a fiat currency for price stability |
| [Altcoin](/glossary/altcoin) | Solana, Cardano | Alternative networks with different designs |

## Cryptocurrency and Indian law

India does not ban owning or trading cryptocurrency. The Supreme Court struck down the RBI's 2018 banking ban in March 2020. However, there is no dedicated regulatory framework yet. The government classifies crypto as Virtual Digital Assets (VDA) under the Income Tax Act.

## Taxation in India

From 1 April 2022, all gains on VDAs are taxed at a flat 30% under Section 115BBH, with no deduction except the cost of acquisition. Losses from one VDA cannot be set off against gains from another VDA or any other income. A 1% TDS under Section 194S applies on every transfer above the threshold. Indian exchanges deduct this automatically.

## Risks to consider

- **Volatility**: prices can swing 20-30% in a single week.
- **Regulatory uncertainty**: future laws could restrict certain activities.
- **Irreversibility**: sending coins to a wrong address usually means permanent loss.
- **Scams**: unregulated tokens and fraudulent schemes are common; stick to well-known assets on registered exchanges.`,
    faq: [
      {
        q: "Is cryptocurrency legal in India?",
        a: "Yes. Owning and trading cryptocurrency is legal in India. The Supreme Court overturned the RBI banking ban in 2020. India taxes crypto as Virtual Digital Assets under the Income Tax Act but has not enacted a comprehensive regulatory framework for the asset class yet.",
      },
      {
        q: "How is cryptocurrency taxed in India?",
        a: "Gains from selling any Virtual Digital Asset are taxed at a flat 30% under Section 115BBH, plus applicable surcharge and cess. No deductions other than cost of acquisition are allowed. A 1% TDS under Section 194S is deducted on transfers above the prescribed threshold.",
      },
      {
        q: "Which is the best cryptocurrency to buy in India?",
        a: "There is no universally best cryptocurrency. Bitcoin and Ethereum are the largest by market capitalisation and the most widely held. Any purchase should be based on your own research, risk tolerance and investment horizon. Never invest more than you can afford to lose.",
      },
      {
        q: "Can I buy cryptocurrency with INR?",
        a: "Yes. Several Indian exchanges such as WazirX, CoinDCX and CoinSwitch allow you to buy cryptocurrency directly with Indian rupees via UPI, bank transfer or net banking. These platforms deduct the 1% TDS required by law on qualifying transactions.",
      },
      {
        q: "What is the difference between cryptocurrency and digital rupee?",
        a: "Cryptocurrency is decentralised and not backed by any government. The digital rupee, or e-RUPI / CBDC, is issued by the Reserve Bank of India and is a digital form of the official fiat currency. The digital rupee carries sovereign backing; cryptocurrency does not.",
      },
    ],
    related: ["bitcoin", "ethereum", "blockchain", "altcoin", "stablecoin", "crypto-wallet", "crypto-token"],
  },
  {
    slug: "bitcoin",
    term: "Bitcoin",
    category: "Crypto",
    short:
      "Bitcoin is the first and largest cryptocurrency, created in 2009, that operates on a decentralised blockchain using proof-of-work mining to process transactions.",
    bodyMarkdown: `Bitcoin is a decentralised digital currency introduced in a 2008 whitepaper by the pseudonymous Satoshi Nakamoto. It went live in January 2009 when the first block, called the genesis block, was mined. Unlike traditional currencies, Bitcoin operates without a central bank, relying instead on a global network of computers that validate every transaction on its [blockchain](/glossary/blockchain).

## How Bitcoin works

Bitcoin transactions are grouped into blocks and added to the chain roughly every ten minutes. Miners, participants running specialised hardware, compete to solve a cryptographic puzzle. The first to solve it earns the right to add the block and receives newly minted bitcoin plus transaction fees as a reward. This is the proof-of-work consensus mechanism.

The total supply of Bitcoin is hard-capped at 21 million coins. As of now, over 19 million have already been mined. The mining reward halves approximately every four years in an event called the halving, which gradually reduces the rate of new supply entering circulation.

## Bitcoin as a store of value

Supporters compare Bitcoin to digital gold because of its fixed supply and decentralised nature. Critics point to its extreme [volatility](/glossary/cryptocurrency) and the fact that it produces no cash flow, unlike a stock or a bond. Both perspectives have evidence behind them, and neither is settled.

## Bitcoin in India

Indian investors can buy fractions of a bitcoin, often as small as ₹100 worth, on domestic exchanges. There is no legal prohibition on holding or trading Bitcoin in India.

## Tax treatment

Under Section 115BBH of the Income Tax Act, gains from selling Bitcoin are taxed at a flat 30%, with no deductions other than the cost of acquisition. A 1% TDS under Section 194S applies to every transfer above the threshold. Losses on Bitcoin cannot be offset against any other income or even against gains from other Virtual Digital Assets.

## Risks

- **Price volatility** can be severe; drawdowns of over 50% from peak have occurred multiple times in Bitcoin's history.
- **Irreversible transactions**: there is no customer support line to reverse a wrong transfer.
- **Environmental concerns**: proof-of-work [mining](/glossary/crypto-mining) consumes significant electricity.
- **Custody risk**: losing access to your private keys means losing your coins permanently. Use a reliable [crypto wallet](/glossary/crypto-wallet) and keep backups.`,
    faq: [
      {
        q: "Is Bitcoin legal in India?",
        a: "Yes. There is no law in India that bans owning or trading Bitcoin. The Supreme Court overturned the RBI's earlier circular restricting banking services to crypto exchanges in March 2020. Bitcoin is classified as a Virtual Digital Asset for tax purposes.",
      },
      {
        q: "How is Bitcoin taxed in India?",
        a: "All gains from selling Bitcoin are taxed at a flat 30% under Section 115BBH of the Income Tax Act. A 1% TDS is deducted under Section 194S on every transfer above the threshold. No deductions other than the original cost of acquisition are permitted.",
      },
      {
        q: "Can I buy a fraction of Bitcoin?",
        a: "Yes. Bitcoin is divisible to eight decimal places. The smallest unit, called a satoshi, is 0.00000001 BTC. Indian exchanges allow purchases starting from as low as ₹100, so you do not need to buy one full coin.",
      },
      {
        q: "What is Bitcoin mining?",
        a: "Bitcoin mining is the process by which new transactions are validated and added to the blockchain. Miners use specialised hardware to solve cryptographic puzzles. The first miner to solve the puzzle adds the block and earns newly minted bitcoin plus transaction fees as a reward.",
      },
      {
        q: "How many Bitcoins are left to mine?",
        a: "Bitcoin has a fixed maximum supply of 21 million coins. Over 19 million have been mined. The remaining coins will be released through mining rewards that halve roughly every four years, with the last bitcoin expected to be mined around the year 2140.",
      },
    ],
    related: ["cryptocurrency", "blockchain", "crypto-mining", "crypto-wallet", "ethereum", "hodl"],
  },
  {
    slug: "ethereum",
    term: "Ethereum",
    category: "Crypto",
    short:
      "Ethereum is a decentralised blockchain platform that enables smart contracts and decentralised applications, with Ether (ETH) as its native cryptocurrency.",
    bodyMarkdown: `Ethereum is a programmable [blockchain](/glossary/blockchain) launched in 2015 by Vitalik Buterin and a team of co-founders. While [Bitcoin](/glossary/bitcoin) was designed primarily as digital money, Ethereum was built to be a general-purpose platform where developers can deploy [smart contracts](/glossary/smart-contract), self-executing programs that run exactly as written without any intermediary.

## How Ethereum works

Ethereum's blockchain stores not just transaction records but also the code and state of thousands of smart contracts. When a user interacts with a contract, for example swapping tokens on a [decentralised exchange](/glossary/decentralized-exchange), that interaction is broadcast to the network, validated by nodes, and recorded on-chain. Executing a contract costs [gas fees](/glossary/gas-fees), paid in Ether (ETH).

In September 2022, Ethereum moved from proof-of-work to proof-of-stake in an upgrade called The Merge. Validators now [stake](/glossary/staking) a minimum of 32 ETH as collateral rather than running power-intensive mining rigs, reducing energy consumption by over 99%.

## What is built on Ethereum

- **[DeFi](/glossary/defi)** protocols: lending, borrowing, trading without banks.
- **[NFTs](/glossary/nft)**: unique digital assets representing art, collectibles and more.
- **[Stablecoins](/glossary/stablecoin)**: USDT and USDC each run partly on the Ethereum network.
- **DAOs**: decentralised autonomous organisations governed by token holders.
- **[Web3](/glossary/web3)** applications: games, social networks and identity systems.

## Ether vs Ethereum

Ethereum is the network. Ether (ETH) is the [crypto token](/glossary/crypto-token) that fuels it. When someone says they bought Ethereum, they mean they bought ETH. The distinction matters because the network supports thousands of other tokens too.

## Tax treatment in India

Ether is treated as a Virtual Digital Asset. Gains are taxed at a flat 30% under Section 115BBH with no deductions beyond cost of acquisition. A 1% TDS applies under Section 194S on transfers above the threshold.

## Risks and considerations

- **Smart contract bugs**: code errors have led to significant losses in the past.
- **Gas fee spikes**: network congestion can make transactions expensive.
- **Regulatory uncertainty**: India has no crypto-specific regulation yet.
- **Volatility**: ETH's price can swing sharply, much like other cryptocurrencies.`,
    faq: [
      {
        q: "Is Ethereum legal in India?",
        a: "Yes. Buying, selling and holding Ether is legal in India. It is classified as a Virtual Digital Asset under the Income Tax Act. There is no specific regulation banning Ethereum, and Indian exchanges offer ETH trading pairs against INR.",
      },
      {
        q: "What is the difference between Ethereum and Bitcoin?",
        a: "Bitcoin is primarily a digital currency and store of value with a fixed 21 million supply. Ethereum is a programmable platform that supports smart contracts, DeFi, NFTs and thousands of tokens. Ethereum uses proof of stake while Bitcoin uses proof of work for consensus.",
      },
      {
        q: "What are gas fees on Ethereum?",
        a: "Gas fees are the charges paid in ETH to compensate validators for processing transactions and running smart contracts on the Ethereum network. Fees vary with network congestion; during busy periods they can spike significantly. Layer-2 solutions help reduce these costs.",
      },
      {
        q: "How is Ethereum taxed in India?",
        a: "Gains from selling ETH are taxed at a flat 30% under Section 115BBH of the Income Tax Act. A 1% TDS under Section 194S is deducted at source on transfers above the threshold. No loss set-off against other income or other VDAs is allowed.",
      },
      {
        q: "Can I stake Ethereum in India?",
        a: "Yes. Several Indian and global platforms offer Ethereum staking services. You earn staking rewards for helping validate transactions, but those rewards are also taxable as income in India. Staked ETH may have lock-up periods depending on the platform.",
      },
    ],
    related: ["cryptocurrency", "blockchain", "smart-contract", "gas-fees", "defi", "staking", "nft"],
  },
  {
    slug: "blockchain",
    term: "Blockchain",
    category: "Crypto",
    short:
      "A blockchain is a distributed digital ledger that records transactions across many computers in a tamper-resistant chain of cryptographically linked blocks.",
    bodyMarkdown: `A blockchain is a type of database, but unlike a traditional database stored on one company's server, it is replicated across thousands of computers worldwide. Each new batch of transactions is grouped into a block, timestamped, and cryptographically linked to the previous block. This creates an append-only chain where altering any past record would require re-computing every subsequent block, making tampering practically impossible.

## How a blockchain works

1. A user initiates a transaction, say sending [Bitcoin](/glossary/bitcoin) to another address.
2. The transaction is broadcast to a peer-to-peer network of nodes.
3. Nodes validate the transaction against the network's rules, for example checking that the sender actually holds the coins.
4. Valid transactions are grouped into a block by a miner or validator.
5. The block is added to the chain using a consensus mechanism, either proof of work or proof of stake.
6. The updated ledger is synchronised across all nodes.

## Public vs private blockchains

| Feature | Public blockchain | Private blockchain |
| --- | --- | --- |
| Access | Anyone can join | Invitation only |
| Examples | Bitcoin, [Ethereum](/glossary/ethereum) | Hyperledger, R3 Corda |
| Speed | Slower, higher security | Faster, centralised control |
| Use case | [Cryptocurrency](/glossary/cryptocurrency), [DeFi](/glossary/defi) | Enterprise supply chain, banking |

## Blockchain beyond crypto

While [cryptocurrency](/glossary/cryptocurrency) is the most well-known application, blockchain technology is used in supply chain tracking, voting systems, digital identity verification and land registry projects. In India, several state governments have piloted blockchain for land records and certificate verification.

## Blockchain and Indian regulation

India does not regulate blockchain technology itself. The government has been supportive of blockchain applications in governance and finance while separately taxing cryptocurrency transactions at 30% under Section 115BBH. The RBI has explored blockchain for its Central Bank Digital Currency (CBDC) pilot.

## Limitations

- **Scalability**: public blockchains process far fewer transactions per second than traditional payment networks.
- **Energy consumption**: proof-of-work chains like Bitcoin use significant electricity, though proof-of-stake alternatives are far more efficient.
- **Irreversibility**: there is no undo button; errors are permanent.
- **Storage growth**: the full ledger keeps growing and every node must store it.`,
    faq: [
      {
        q: "What is the difference between blockchain and cryptocurrency?",
        a: "Blockchain is the underlying technology, a distributed ledger that records transactions in a tamper-resistant way. Cryptocurrency is one application of blockchain, a digital currency that runs on it. You can use blockchain without cryptocurrency, for example in supply chain tracking or digital identity.",
      },
      {
        q: "Is blockchain technology legal in India?",
        a: "Yes. India has no law restricting blockchain technology. The government actively promotes blockchain for governance use cases. What is regulated is the financial use of crypto assets on blockchains, which are classified as Virtual Digital Assets and taxed accordingly.",
      },
      {
        q: "Can blockchain be hacked?",
        a: "Altering a public blockchain like Bitcoin is practically impossible because it would require controlling more than 50% of the network's computing power. However, applications built on blockchains, such as smart contracts and exchanges, can have vulnerabilities that hackers exploit.",
      },
      {
        q: "How is blockchain used in India?",
        a: "Indian state governments have piloted blockchain for land registry records, certificate verification and supply chain management. The RBI uses blockchain technology in its CBDC digital rupee pilot. Private companies use it for trade finance, insurance claims and document authentication.",
      },
      {
        q: "What is a block in blockchain?",
        a: "A block is a batch of validated transactions that is timestamped and cryptographically linked to the previous block. Each block contains a unique hash, the hash of the prior block, and the transaction data. This linking creates the chain and makes tampering evident.",
      },
    ],
    related: ["cryptocurrency", "bitcoin", "ethereum", "smart-contract", "crypto-mining", "decentralized-exchange", "web3"],
  },
  {
    slug: "altcoin",
    term: "Altcoin",
    category: "Crypto",
    short:
      "An altcoin is any cryptocurrency other than Bitcoin, including tokens like Ethereum, Solana and Cardano that offer different features or use cases.",
    bodyMarkdown: `Altcoin is short for alternative coin. It refers to every [cryptocurrency](/glossary/cryptocurrency) other than [Bitcoin](/glossary/bitcoin). The term emerged because Bitcoin was the first cryptocurrency, and everything that came after was seen as an alternative to it.

## Types of altcoins

Altcoins are not one category. They span a wide range of designs and purposes.

| Type | Examples | Purpose |
| --- | --- | --- |
| Platform coins | [Ethereum](/glossary/ethereum), Solana, Cardano | Run [smart contracts](/glossary/smart-contract) and dApps |
| [Stablecoins](/glossary/stablecoin) | USDT, USDC, DAI | Price-pegged to a fiat currency |
| Meme coins | Dogecoin, Shiba Inu | Community-driven, often speculative |
| Utility tokens | Chainlink, Filecoin | Access a specific service or network |
| Privacy coins | Monero, Zcash | Enhanced transaction privacy |
| Governance tokens | Uniswap (UNI), Aave | Vote on protocol decisions |

## Why altcoins exist

Bitcoin was designed primarily as a decentralised payment system. Many altcoins attempt to improve upon Bitcoin's limitations, such as transaction speed, energy consumption or programmability, or to serve entirely different use cases like [DeFi](/glossary/defi), [NFTs](/glossary/nft) or decentralised storage.

## Altcoins and risk

Most altcoins are significantly more volatile and less liquid than Bitcoin. Thousands of altcoins have launched and failed. Before investing, research the project's team, whitepaper, use case, tokenomics and community. Be especially cautious of projects that promise guaranteed returns.

## Tax treatment in India

All altcoins are treated as Virtual Digital Assets under Section 115BBH of the Income Tax Act. Gains are taxed at a flat 30% with no deductions beyond cost of acquisition. A 1% TDS under Section 194S applies to transfers above the threshold. Losses on one altcoin cannot be offset against gains on another.

## How to evaluate an altcoin

- **Market capitalisation**: higher [market cap](/glossary/market-cap) generally means more liquidity and stability.
- **Use case**: does the project solve a real problem?
- **Team and development**: is the code actively maintained?
- **Tokenomics**: what is the supply schedule and distribution?
- **Community and adoption**: real users matter more than social media hype.`,
    faq: [
      {
        q: "What is the difference between Bitcoin and altcoins?",
        a: "Bitcoin is the original cryptocurrency, launched in 2009, focused on being a decentralised store of value and payment system. Altcoins are every other cryptocurrency. They vary widely, from platform coins like Ethereum to stablecoins to meme coins, each with different technology and goals.",
      },
      {
        q: "Are altcoins legal in India?",
        a: "Yes. All cryptocurrencies, including altcoins, are legal to buy, sell and hold in India. They are classified as Virtual Digital Assets under the Income Tax Act and taxed at 30% on gains with a 1% TDS on transfers above the threshold.",
      },
      {
        q: "Which altcoins are available on Indian exchanges?",
        a: "Major Indian exchanges like WazirX, CoinDCX and CoinSwitch list dozens of altcoins including Ethereum, Solana, Cardano, Polygon, Polkadot and others. The exact list varies by exchange. Always verify the listing on the exchange before planning a purchase.",
      },
      {
        q: "Are altcoins riskier than Bitcoin?",
        a: "Generally yes. Most altcoins have smaller market capitalisations, lower liquidity and shorter track records than Bitcoin. Many altcoins have lost 90% or more of their value. However, some large-cap altcoins like Ethereum have established significant ecosystems and use cases.",
      },
      {
        q: "How are altcoin profits taxed in India?",
        a: "Altcoin profits are taxed identically to all other Virtual Digital Assets in India: a flat 30% tax on gains under Section 115BBH with a 1% TDS on transfers. No loss set-off is permitted against gains from other VDAs or any other income source.",
      },
    ],
    related: ["cryptocurrency", "bitcoin", "ethereum", "stablecoin", "crypto-token", "market-cap"],
  },
  {
    slug: "stablecoin",
    term: "Stablecoin",
    category: "Crypto",
    short:
      "A stablecoin is a cryptocurrency designed to maintain a stable value by pegging its price to a reserve asset like the US dollar or gold.",
    bodyMarkdown: `A stablecoin is a type of [cryptocurrency](/glossary/cryptocurrency) engineered to hold a steady price, usually pegged one-to-one to a fiat currency like the US dollar. While [Bitcoin](/glossary/bitcoin) and [Ethereum](/glossary/ethereum) can swing 10% in a day, stablecoins aim to stay within a narrow band around their peg.

## Types of stablecoins

| Type | How it maintains the peg | Examples |
| --- | --- | --- |
| Fiat-backed | Holds reserves of fiat currency or equivalents in a bank | USDT, USDC |
| Crypto-backed | Over-collateralised with other cryptocurrencies | DAI |
| Algorithmic | Uses smart contract mechanisms to expand or contract supply | FRAX |

Fiat-backed stablecoins are by far the most widely used. For every token in circulation, the issuer claims to hold an equivalent amount in dollars, treasury bills or similar assets. The reliability of the peg depends entirely on the quality and transparency of those reserves.

## Why stablecoins matter

Stablecoins serve as the bridge between traditional finance and the crypto ecosystem.

- **Trading pairs**: most [decentralised exchanges](/glossary/decentralized-exchange) and centralised exchanges use stablecoins as the base trading pair instead of fiat.
- **[DeFi](/glossary/defi)**: lending, borrowing and [yield farming](/glossary/yield-farming) protocols rely heavily on stablecoins for predictable value.
- **Remittances**: sending stablecoins across borders can be faster and cheaper than bank wires.
- **Hedging**: traders convert volatile crypto holdings into stablecoins during market downturns without exiting to fiat.

## Stablecoins in India

Indian exchanges list USDT and USDC as trading pairs. Stablecoins are treated as Virtual Digital Assets under Indian tax law, meaning the same 30% flat tax on gains and 1% TDS on transfers apply. Even though the dollar value of a stablecoin rarely changes, any rupee gain arising from exchange rate fluctuation is taxable.

## Risks

- **De-pegging**: algorithmic stablecoins have collapsed in the past, notably TerraUSD (UST) in 2022.
- **Reserve transparency**: not all fiat-backed stablecoins provide full audits of their reserves.
- **Regulatory risk**: governments worldwide are drafting stablecoin-specific regulations that could restrict issuance or usage.
- **Counterparty risk**: the issuer's financial health and governance matter significantly.`,
    faq: [
      {
        q: "Are stablecoins taxed in India?",
        a: "Yes. Stablecoins are classified as Virtual Digital Assets under Indian tax law. Any gain on sale, including gains from INR-to-USD exchange rate movement, is taxed at 30% under Section 115BBH. A 1% TDS under Section 194S applies on transfers above the threshold.",
      },
      {
        q: "What is the difference between USDT and USDC?",
        a: "Both are US dollar-pegged stablecoins. USDT is issued by Tether and is the most traded stablecoin globally. USDC is issued by Circle and is generally considered more transparent about its reserves. Both function similarly for trading and transfers on Indian exchanges.",
      },
      {
        q: "Can a stablecoin lose its peg?",
        a: "Yes. Algorithmic stablecoins are especially vulnerable, as demonstrated by the TerraUSD collapse in 2022 where billions of dollars were lost. Even fiat-backed stablecoins can briefly de-peg during periods of extreme market stress or if questions arise about their reserves.",
      },
      {
        q: "Are stablecoins legal in India?",
        a: "Yes. Stablecoins can be legally bought, sold and held in India. They are treated as Virtual Digital Assets for tax purposes. India has not yet introduced stablecoin-specific regulation, but global regulatory developments could influence future Indian policy.",
      },
      {
        q: "Can I earn interest on stablecoins?",
        a: "Some DeFi platforms and centralised exchanges offer interest or yield on deposited stablecoins through lending protocols or liquidity pools. These returns vary and carry smart contract risk, platform risk and regulatory risk. Any interest earned is taxable income in India.",
      },
    ],
    related: ["cryptocurrency", "defi", "decentralized-exchange", "yield-farming", "liquidity-pool", "crypto-token"],
  },
  {
    slug: "defi",
    term: "DeFi (Decentralised Finance)",
    category: "Crypto",
    short:
      "DeFi, or Decentralised Finance, refers to financial services like lending, borrowing and trading built on blockchain smart contracts without traditional intermediaries.",
    bodyMarkdown: `DeFi stands for Decentralised Finance. It is a collective term for financial applications built on [blockchain](/glossary/blockchain) networks, primarily [Ethereum](/glossary/ethereum), that replicate services traditionally provided by banks, brokerages and exchanges, but using [smart contracts](/glossary/smart-contract) instead of centralised intermediaries.

## How DeFi works

Instead of a bank holding your deposit and lending it out, a DeFi lending protocol uses a smart contract. You deposit [cryptocurrency](/glossary/cryptocurrency) into a [liquidity pool](/glossary/liquidity-pool), and borrowers take loans from that pool by providing collateral, typically more than the borrowed amount. Interest rates are set algorithmically based on supply and demand. Everything runs on code, on-chain, visible to anyone.

## Key DeFi applications

- **Lending and borrowing**: Aave and Compound allow users to earn interest on deposits and borrow against crypto collateral.
- **[Decentralised exchanges](/glossary/decentralized-exchange)**: Uniswap and SushiSwap let you trade tokens without an order book, using automated market makers.
- **[Yield farming](/glossary/yield-farming)**: providing liquidity to protocols in exchange for rewards, often paid in the protocol's own [token](/glossary/crypto-token).
- **[Stablecoins](/glossary/stablecoin)**: DAI is created through a DeFi protocol, MakerDAO, using crypto collateral.
- **Insurance**: DeFi protocols like Nexus Mutual offer cover against smart contract failures.

## DeFi vs traditional finance

| Feature | Traditional finance | DeFi |
| --- | --- | --- |
| Intermediary | Bank, broker | Smart contract |
| Access | KYC, account opening | A [crypto wallet](/glossary/crypto-wallet) |
| Operating hours | Business hours | 24/7, 365 days |
| Transparency | Limited | Fully open-source and auditable |
| Recourse | Legal system, deposit insurance | Code-based, limited recourse |

## DeFi and India

Indian users can access DeFi protocols using a crypto wallet, though most mainstream Indian exchanges focus on centralised trading. There is no DeFi-specific regulation in India. Gains earned through DeFi activities, whether from lending interest, liquidity provision or token appreciation, are taxable at 30% under Section 115BBH as Virtual Digital Assets.

## Risks

- **Smart contract bugs**: a vulnerability in the code can lead to loss of all deposited funds.
- **Impermanent loss**: liquidity providers can lose value compared to simply holding the tokens.
- **Rug pulls**: anonymous developers can drain liquidity pools and disappear.
- **Complexity**: DeFi protocols interact with each other, and a failure in one can cascade through connected protocols.`,
    faq: [
      {
        q: "Is DeFi legal in India?",
        a: "There is no specific law banning or regulating DeFi in India. Indian users can interact with DeFi protocols using crypto wallets. All income earned through DeFi, whether lending interest, trading profits or farming rewards, is taxable as VDA income at 30%.",
      },
      {
        q: "How is DeFi income taxed in India?",
        a: "DeFi income from lending, staking, yield farming or trading is classified as Virtual Digital Asset income and taxed at a flat 30% under Section 115BBH. TDS of 1% applies when transacting through Indian exchanges. There is no distinction between DeFi and centralised exchange income in Indian tax law.",
      },
      {
        q: "What is the difference between DeFi and CeFi?",
        a: "DeFi uses smart contracts on a blockchain for financial services without a central authority. CeFi, or Centralised Finance, uses a company like an exchange or a bank to manage your funds. CeFi offers customer support and simpler interfaces but requires trust in the company.",
      },
      {
        q: "Can I lose money in DeFi?",
        a: "Yes. Risks include smart contract vulnerabilities, impermanent loss for liquidity providers, rug pulls by dishonest developers, and general cryptocurrency price volatility. DeFi has no deposit insurance or regulatory protection. Only invest amounts you can afford to lose entirely.",
      },
      {
        q: "Do I need KYC for DeFi?",
        a: "Most DeFi protocols do not require KYC because they operate through smart contracts on public blockchains. You only need a crypto wallet to interact with them. However, converting between INR and crypto on Indian exchanges to fund your DeFi activity does require KYC.",
      },
    ],
    related: ["smart-contract", "liquidity-pool", "yield-farming", "decentralized-exchange", "stablecoin", "ethereum"],
  },
  {
    slug: "nft",
    term: "NFT (Non-Fungible Token)",
    category: "Crypto",
    short:
      "An NFT is a unique digital token on a blockchain that represents ownership of a specific item like art, music, or a collectible, and cannot be replicated.",
    bodyMarkdown: `An NFT, or Non-Fungible Token, is a unique [crypto token](/glossary/crypto-token) stored on a [blockchain](/glossary/blockchain) that certifies ownership of a specific digital or physical item. Unlike [Bitcoin](/glossary/bitcoin), where each coin is identical and interchangeable (fungible), every NFT is one-of-a-kind and cannot be swapped on a like-for-like basis.

## How NFTs work

An NFT is created, or minted, using a [smart contract](/glossary/smart-contract) on a blockchain, most commonly [Ethereum](/glossary/ethereum). The contract assigns a unique identifier and records the owner's [wallet](/glossary/crypto-wallet) address. When the NFT is sold, the smart contract transfers ownership on-chain, and some contracts automatically pay a royalty to the original creator on each resale.

The NFT itself is a token that points to the asset. The underlying file, whether an image, a video or a music file, is usually stored off-chain on services like IPFS, not on the blockchain itself.

## Common uses of NFTs

- **Digital art**: artists sell original works directly to collectors.
- **Collectibles**: trading cards, virtual avatars and limited-edition items.
- **Gaming**: in-game assets that players own and can trade outside the game.
- **Music and media**: musicians release albums or exclusive tracks as NFTs.
- **Real-world assets**: some projects experiment with tokenising property deeds, event tickets and certificates.

## NFTs in India

Several Indian artists and creators have sold NFTs on platforms like WazirX NFT, Rarible and OpenSea. Indian cricket-themed NFTs and Bollywood collectibles have also gained attention.

## Tax treatment

NFTs are classified as Virtual Digital Assets under Indian tax law. Any profit from selling an NFT is taxed at a flat 30% under Section 115BBH. The 1% TDS under Section 194S applies on transfers above the threshold. If you are a creator minting and selling NFTs, the income may be classified as business income depending on the scale and nature of the activity.

## Risks

- **Speculative value**: most NFTs lose significant value over time.
- **Illiquidity**: finding a buyer at your desired price can be difficult.
- **Copyright confusion**: owning an NFT does not automatically grant copyright or reproduction rights.
- **Scams and counterfeits**: fake collections mimicking popular projects are common.
- **Platform dependency**: if the platform or storage service goes down, the link to the underlying asset can break.`,
    faq: [
      {
        q: "Are NFTs legal in India?",
        a: "Yes. Creating, buying and selling NFTs is legal in India. They are classified as Virtual Digital Assets under the Income Tax Act. There is no specific regulation for NFTs, but the standard VDA tax rules of 30% on gains and 1% TDS on transfers apply.",
      },
      {
        q: "How are NFTs taxed in India?",
        a: "NFT profits are taxed at a flat 30% under Section 115BBH. A 1% TDS under Section 194S applies on transfers above the threshold. For creators, depending on the volume and nature of activity, NFT sales income could be treated as business income, which may allow more deductions.",
      },
      {
        q: "What is the difference between NFT and cryptocurrency?",
        a: "Cryptocurrencies like Bitcoin are fungible, meaning each unit is identical and interchangeable. NFTs are non-fungible, meaning each token is unique and represents a specific item. You can trade one Bitcoin for another Bitcoin equally, but you cannot equally swap two different NFTs.",
      },
      {
        q: "Can I create and sell NFTs in India?",
        a: "Yes. You can mint NFTs on platforms like OpenSea, Rarible or Foundation using a crypto wallet. Some Indian-focused platforms also exist. You will need ETH or another cryptocurrency to pay minting gas fees. All income from NFT sales is subject to Indian VDA tax rules.",
      },
      {
        q: "Do NFTs have real value?",
        a: "An NFT's value is determined by what someone is willing to pay for it. Some NFTs have sold for millions while most are worth very little or nothing. Value depends on the creator's reputation, rarity, utility and community demand. Treat NFTs as highly speculative.",
      },
    ],
    related: ["cryptocurrency", "ethereum", "smart-contract", "crypto-wallet", "crypto-token", "blockchain"],
  },
  {
    slug: "crypto-wallet",
    term: "Crypto Wallet",
    category: "Crypto",
    short:
      "A crypto wallet is a software application or hardware device that stores the private keys needed to send, receive and manage your cryptocurrency holdings.",
    bodyMarkdown: `A crypto wallet does not actually store your [cryptocurrency](/glossary/cryptocurrency). Your coins always live on the [blockchain](/glossary/blockchain). What the wallet stores is your private key, a cryptographic string that proves ownership and authorises transactions. If someone else obtains your private key, they control your funds. If you lose it without a backup, your funds are gone permanently.

## Types of crypto wallets

| Type | Examples | Security | Convenience |
| --- | --- | --- | --- |
| **Hot wallet** (software) | MetaMask, Trust Wallet | Moderate - connected to the internet | High - easy to use for trading |
| **Cold wallet** (hardware) | Ledger, Trezor | High - offline storage | Lower - extra steps to transact |
| **Exchange wallet** | WazirX, CoinDCX | Varies - custodial | Highest - built into the exchange |
| **Paper wallet** | Printed keys | High - fully offline | Impractical for regular use |

## Hot wallets vs cold wallets

A hot wallet is connected to the internet, making it convenient for day-to-day transactions but vulnerable to hacking. A cold wallet keeps your keys entirely offline, on a hardware device that must be physically connected to sign a transaction. For large holdings, a cold wallet is the standard recommendation.

## Custodial vs non-custodial

When you keep crypto on an Indian exchange, the exchange holds the private key on your behalf. This is a custodial wallet. It is convenient but means you are trusting the exchange's security. A non-custodial wallet, like MetaMask, gives you full control of your private key, and full responsibility for not losing it.

## Seed phrase

When you create a non-custodial wallet, you receive a seed phrase, usually 12 or 24 words. This phrase can regenerate your private key. Write it down on paper, store it securely, and never share it digitally. If someone gets your seed phrase, they have your funds.

## Crypto wallets and India

Indian exchanges provide built-in custodial wallets for trading. For [DeFi](/glossary/defi) or [NFT](/glossary/nft) interactions, Indian users commonly use MetaMask or Trust Wallet. The 1% TDS under Section 194S is deducted by the exchange when you transact through their custodial wallet.

## Security best practices

- Use a hardware wallet for long-term holdings.
- Never share your private key or seed phrase with anyone.
- Enable two-factor authentication on exchange accounts.
- Be cautious of phishing sites that mimic popular wallet interfaces.
- Keep your wallet software updated to patch security vulnerabilities.`,
    faq: [
      {
        q: "Which crypto wallet is best in India?",
        a: "For exchange trading, WazirX and CoinDCX provide built-in wallets with INR support. For DeFi and NFTs, MetaMask and Trust Wallet are widely used. For long-term secure storage, hardware wallets like Ledger and Trezor are recommended. The best choice depends on your use case.",
      },
      {
        q: "Is a crypto wallet free?",
        a: "Most software wallets like MetaMask and Trust Wallet are free to download and use. Hardware wallets like Ledger and Trezor cost money upfront but provide stronger security. Exchange wallets are free to use as part of your exchange account. Transaction fees on the blockchain are separate.",
      },
      {
        q: "What happens if I lose my crypto wallet?",
        a: "If you lose access to a non-custodial wallet but have your seed phrase, you can restore the wallet on any compatible device. If you lose both the wallet and the seed phrase, your funds are permanently inaccessible. For exchange wallets, you can recover access through the platform's support process.",
      },
      {
        q: "Can the government track crypto wallets in India?",
        a: "Public blockchain transactions are visible to anyone, and blockchain analytics firms can trace transactions between wallets. Indian exchanges share KYC-linked transaction data with tax authorities as required. Fully anonymous use of crypto is difficult when converting to or from INR.",
      },
      {
        q: "Do I need a crypto wallet to buy cryptocurrency in India?",
        a: "If you buy on an Indian exchange, the exchange provides a built-in custodial wallet automatically. You do not need a separate wallet to start. A personal wallet becomes necessary only when you want to use DeFi protocols, store NFTs, or hold crypto outside an exchange.",
      },
    ],
    related: ["cryptocurrency", "blockchain", "defi", "nft", "staking", "bitcoin"],
  },
  {
    slug: "crypto-mining",
    term: "Crypto Mining",
    category: "Crypto",
    short:
      "Crypto mining is the process of using computational power to validate blockchain transactions and earn newly minted cryptocurrency as a reward.",
    bodyMarkdown: `Crypto mining is the mechanism by which certain [blockchain](/glossary/blockchain) networks, most notably [Bitcoin](/glossary/bitcoin), validate transactions and create new coins. Miners use specialised hardware to solve complex cryptographic puzzles. The first miner to find the solution earns the right to add a new block of transactions to the chain and receives a block reward in newly minted cryptocurrency plus transaction fees.

## How mining works

1. Pending transactions are broadcast to the network.
2. Miners collect these transactions and group them into a candidate block.
3. Each miner races to find a hash, a number produced by a cryptographic function, that meets the network's difficulty target.
4. The first miner to find a valid hash broadcasts the block.
5. Other nodes verify the block and add it to their copy of the blockchain.
6. The winning miner receives the block reward.

For Bitcoin, this process repeats roughly every ten minutes, and the difficulty adjusts every 2,016 blocks to maintain this pace regardless of how much computing power joins or leaves the network.

## Mining hardware

| Generation | Hardware | Status |
| --- | --- | --- |
| Early (2009-2012) | CPUs, laptops | Obsolete for Bitcoin |
| Mid (2012-2014) | GPUs, graphics cards | Still used for some [altcoins](/glossary/altcoin) |
| Current | ASICs (Application-Specific Integrated Circuits) | Standard for Bitcoin |

ASIC miners are purpose-built machines that do nothing except mine a specific algorithm. They are expensive, generate significant heat and consume considerable electricity.

## Mining in India

Mining is not illegal in India, but high electricity costs make it less profitable compared to countries with cheaper power. Indian miners must also account for GST on mining hardware and the 30% flat tax on any mined cryptocurrency, which is treated as VDA income. The cost of acquisition for mined coins is considered zero by the Income Tax Department, meaning the entire value is taxable upon sale.

## Proof of work vs proof of stake

Mining is a feature of proof-of-work blockchains. [Ethereum](/glossary/ethereum) moved to proof of stake in 2022, replacing miners with validators who [stake](/glossary/staking) coins as collateral. Proof of stake is vastly more energy-efficient but uses a fundamentally different security model.

## Environmental concerns

Bitcoin mining's energy consumption has drawn criticism. Some mining operations use renewable energy, and the industry is gradually shifting in that direction, but the debate continues.`,
    faq: [
      {
        q: "Is crypto mining legal in India?",
        a: "Yes. There is no law in India that bans crypto mining. However, mined cryptocurrency is treated as income and taxed under VDA rules. The cost of acquisition for mined coins is considered zero, so the entire value at the time of sale is taxable at 30%.",
      },
      {
        q: "Is crypto mining profitable in India?",
        a: "Profitability depends on electricity costs, hardware efficiency, cryptocurrency prices and the 30% tax on mined coins. Indian electricity rates are relatively high compared to countries where large-scale mining is common. Most individual miners in India find it difficult to be profitable after accounting for all costs.",
      },
      {
        q: "How is mined cryptocurrency taxed in India?",
        a: "Mined cryptocurrency is treated as a Virtual Digital Asset. The cost of acquisition is considered zero by the Income Tax Department. When you sell the mined coins, the entire sale proceeds are taxable at 30% under Section 115BBH, plus applicable surcharge and cess.",
      },
      {
        q: "What is the difference between mining and staking?",
        a: "Mining uses computational power to validate transactions on proof-of-work blockchains and requires specialised hardware. Staking involves locking up cryptocurrency as collateral on proof-of-stake blockchains to validate transactions. Staking is far more energy-efficient and does not require expensive equipment.",
      },
      {
        q: "Can I mine Bitcoin on my laptop?",
        a: "Technically you can run mining software on a laptop, but it would be completely unprofitable. Bitcoin mining now requires ASIC hardware costing lakhs of rupees. A laptop's processing power is millions of times weaker than an ASIC and would earn virtually nothing while damaging the hardware.",
      },
    ],
    related: ["bitcoin", "blockchain", "cryptocurrency", "staking", "altcoin", "ethereum"],
  },
  {
    slug: "staking",
    term: "Staking",
    category: "Crypto",
    short:
      "Staking is the process of locking up cryptocurrency in a proof-of-stake blockchain to help validate transactions and earn rewards in return.",
    bodyMarkdown: `Staking is how proof-of-stake [blockchain](/glossary/blockchain) networks secure themselves. Instead of miners burning electricity to solve puzzles, validators lock up, or stake, a certain amount of [cryptocurrency](/glossary/cryptocurrency) as collateral. The network then selects validators to propose and confirm blocks of transactions. Honest validators earn staking rewards; dishonest ones risk having their staked coins slashed, partially or fully confiscated.

## How staking works

1. You hold a cryptocurrency that uses proof of stake, such as [Ethereum](/glossary/ethereum), Solana or Cardano.
2. You delegate or lock your tokens through a staking contract, either directly on-chain or through an exchange.
3. Your staked tokens help the network validate transactions and maintain security.
4. You earn staking rewards, typically paid in the same token, at rates that vary by network and demand.

## Ways to stake

| Method | Minimum | Complexity | Control |
| --- | --- | --- | --- |
| Run your own validator | 32 ETH for Ethereum | High | Full |
| Delegate to a validator | Varies by network | Medium | Partial |
| Exchange staking | Often no minimum | Low | Custodial |
| Liquid staking | Often no minimum | Medium | You get a tradeable receipt token |

Exchange staking, offered by platforms like CoinDCX and Binance, is the simplest option. You click a button and the exchange handles the technical side. The trade-off is that the exchange controls your keys.

## Staking rewards

Annual reward rates typically range from 3% to 15% depending on the network, the total amount staked network-wide and the platform you use. These rates are not fixed. As more people stake, individual rewards often decrease.

## Staking and Indian tax

Staking rewards are taxable income in India. The Income Tax Department classifies cryptocurrency as a Virtual Digital Asset. Rewards received from staking would be taxed at 30% under Section 115BBH at the time of disposal. Additionally, the 1% TDS under Section 194S applies when you sell or transfer the staked or reward tokens.

## Risks

- **Lock-up periods**: some networks or platforms require you to lock tokens for days or weeks, during which you cannot sell.
- **Slashing**: if the validator you delegate to misbehaves, a portion of your stake can be penalised.
- **Platform risk**: exchange staking means trusting the exchange with your tokens.
- **Price volatility**: even while earning 10% in staking rewards, the token's price can fall 50%.`,
    faq: [
      {
        q: "Is crypto staking legal in India?",
        a: "Yes. There is no Indian law that prohibits staking cryptocurrency. Staking is a feature of proof-of-stake blockchains. Any income earned from staking is classified as VDA income and is subject to the standard 30% tax and 1% TDS rules.",
      },
      {
        q: "How is staking income taxed in India?",
        a: "Staking rewards are treated as Virtual Digital Asset income. Upon selling or transferring the reward tokens, gains are taxed at 30% under Section 115BBH. The 1% TDS under Section 194S applies on transfers above the threshold. The exact timing of the taxable event is still being clarified.",
      },
      {
        q: "What is the difference between staking and mining?",
        a: "Mining uses computational power and specialised hardware to validate transactions on proof-of-work blockchains like Bitcoin. Staking uses locked-up cryptocurrency as collateral on proof-of-stake blockchains like Ethereum. Staking is energy-efficient and requires no expensive hardware.",
      },
      {
        q: "Can I lose money from staking?",
        a: "Yes. If the token's price drops more than the staking reward percentage, your overall value decreases. Additionally, slashing penalties can reduce your staked amount if your validator acts dishonestly. Exchange staking adds the risk of the exchange being hacked or becoming insolvent.",
      },
      {
        q: "What is liquid staking?",
        a: "Liquid staking lets you stake tokens and receive a receipt token in return, such as stETH for staked Ethereum. You can trade or use this receipt token in DeFi protocols while your original tokens remain staked and earning rewards. It removes the liquidity lock-up problem of traditional staking.",
      },
    ],
    related: ["ethereum", "cryptocurrency", "blockchain", "crypto-mining", "defi", "yield-farming"],
  },
  {
    slug: "smart-contract",
    term: "Smart Contract",
    category: "Crypto",
    short:
      "A smart contract is a self-executing program stored on a blockchain that automatically enforces the terms of an agreement when predefined conditions are met.",
    bodyMarkdown: `A smart contract is a piece of code deployed on a [blockchain](/glossary/blockchain) that executes automatically when specific conditions are satisfied. The concept was proposed by Nick Szabo in 1994, but it became practical only after [Ethereum](/glossary/ethereum) launched in 2015 with built-in support for on-chain programs.

## How smart contracts work

Think of a smart contract as a digital vending machine. You send a defined input, the code checks the conditions, and if everything matches, it delivers the output. No human needs to approve the transaction, and no one can alter the outcome once the code is deployed.

For example, a [DeFi](/glossary/defi) lending smart contract might work as follows:
1. A user deposits [stablecoin](/glossary/stablecoin) collateral.
2. The contract verifies the collateral exceeds the required ratio.
3. It automatically lends the requested amount.
4. If the collateral value drops below the threshold, the contract automatically liquidates the position.

All of this happens on-chain, transparently, without a bank or a loan officer.

## Where smart contracts are used

- **[DeFi](/glossary/defi)**: lending, borrowing, trading and insurance.
- **[NFTs](/glossary/nft)**: minting, transferring and enforcing royalties on resale.
- **[Stablecoins](/glossary/stablecoin)**: algorithmic stablecoins rely on smart contracts to maintain their peg.
- **DAOs**: governance and treasury management.
- **Supply chain**: tracking goods from manufacturer to consumer.
- **Token launches**: creating and distributing new [crypto tokens](/glossary/crypto-token).

## Smart contract platforms

Ethereum is the largest, but Solana, Cardano, Polygon, Avalanche and BNB Chain also support smart contracts. Each platform uses its own programming language and execution environment. Ethereum uses Solidity; Solana uses Rust.

## Risks and limitations

- **Bugs are expensive**: once deployed, a smart contract's code typically cannot be changed. A bug can lead to permanent loss of funds. The DAO hack of 2016 exploited a code vulnerability and drained millions of dollars.
- **Oracle dependency**: smart contracts cannot access external data directly. They rely on oracles, data feeds that bring off-chain information on-chain, which introduces a point of trust.
- **[Gas fees](/glossary/gas-fees)**: every interaction with a smart contract costs gas, and complex contracts cost more.
- **Audit necessity**: reputable projects hire independent auditors to review their contracts before deployment.

## Smart contracts and India

There is no specific Indian regulation for smart contracts. The Indian Contract Act, 1872, requires valid contracts to have free consent, lawful consideration and a lawful object. Whether smart contracts satisfy these requirements in a legal dispute remains untested in Indian courts.`,
    faq: [
      {
        q: "Are smart contracts legally enforceable in India?",
        a: "Indian law has not specifically addressed smart contracts. The Indian Contract Act of 1872 governs contracts, and whether a self-executing code on a blockchain satisfies its requirements for free consent and lawful object is an open question. No Indian court has ruled on this yet.",
      },
      {
        q: "Can a smart contract be changed after deployment?",
        a: "Standard smart contracts are immutable once deployed. However, upgradeable proxy patterns exist where the logic contract can be swapped by the deployer. This flexibility comes with a trust trade-off because the deployer retains the ability to alter the contract's behaviour.",
      },
      {
        q: "What programming language are smart contracts written in?",
        a: "On Ethereum, smart contracts are typically written in Solidity. Solana uses Rust, and other blockchains have their own languages. Learning Solidity is the most common starting point for aspiring smart contract developers given Ethereum's dominant ecosystem.",
      },
      {
        q: "How do smart contracts relate to DeFi?",
        a: "Smart contracts are the foundation of DeFi. Every lending protocol, decentralised exchange and yield farming platform runs on smart contracts that automate financial operations without intermediaries. Without smart contracts, DeFi as a concept would not exist.",
      },
      {
        q: "What is a smart contract audit?",
        a: "A smart contract audit is a professional review of the code by independent security experts before deployment. The audit checks for vulnerabilities, logic errors and potential exploits. Reputable DeFi projects publish audit reports, though an audit does not guarantee the contract is bug-free.",
      },
    ],
    related: ["ethereum", "blockchain", "defi", "gas-fees", "nft", "crypto-token"],
  },
  {
    slug: "gas-fees",
    term: "Gas Fees",
    category: "Crypto",
    short:
      "Gas fees are the transaction charges paid in cryptocurrency to compensate validators for processing and recording transactions on a blockchain network.",
    bodyMarkdown: `Gas fees are the cost of doing anything on a [blockchain](/glossary/blockchain) network. When you send [cryptocurrency](/glossary/cryptocurrency), swap tokens on a [decentralised exchange](/glossary/decentralized-exchange), mint an [NFT](/glossary/nft) or interact with any [smart contract](/glossary/smart-contract), you pay a fee to the validators who process your transaction. On [Ethereum](/glossary/ethereum), this fee is paid in ETH and is called gas.

## How gas fees work on Ethereum

Every operation on Ethereum, from a simple transfer to a complex smart contract execution, requires a certain amount of computational work, measured in units of gas. A basic ETH transfer costs 21,000 gas units. A complex DeFi interaction might cost several hundred thousand.

The total fee is calculated as: **Gas units used x Gas price per unit**

The gas price fluctuates with network demand. When many people are transacting simultaneously, gas prices spike because users bid higher to get their transactions processed faster.

## Why gas fees vary

| Factor | Effect on fees |
| --- | --- |
| Network congestion | More users = higher fees |
| Transaction complexity | Smart contract interactions cost more than simple transfers |
| Gas price you set | Higher price = faster confirmation |
| Time of day | Fees tend to be lower during off-peak hours |

## Layer-2 solutions

Because Ethereum gas fees can become prohibitively expensive during busy periods, Layer-2 networks like Polygon, Arbitrum and Optimism process transactions off the main chain and periodically settle them back on Ethereum. This can reduce fees by 10x to 100x while still inheriting Ethereum's security.

## Gas fees on other blockchains

Different blockchains have different fee structures. Solana's fees are typically fractions of a cent. BNB Chain fees are lower than Ethereum's. The trade-off is often between fee levels and the degree of decentralisation and security.

## Gas fees and India

Gas fees are paid in the blockchain's native token, not in INR. For Indian users, the effective cost in rupees depends on both the gas price and the current exchange rate. When calculating the tax basis for a transaction under Section 115BBH, gas fees paid are not deductible as a separate expense. Only the cost of acquisition of the VDA itself is allowed as a deduction.

## Tips to reduce gas fees

- Transact during off-peak hours when network usage is lower.
- Use Layer-2 networks for routine transactions.
- Set a reasonable gas limit rather than the maximum.
- Batch multiple operations into a single transaction where possible.`,
    faq: [
      {
        q: "Can I deduct gas fees from crypto profits for Indian tax?",
        a: "The Income Tax Act allows only the cost of acquisition as a deduction under Section 115BBH. Whether gas fees qualify as part of the cost of acquisition is debatable. The law does not explicitly allow deduction of gas fees as a separate expense. Consult a tax professional for your specific case.",
      },
      {
        q: "Why are Ethereum gas fees so high?",
        a: "Ethereum gas fees rise when many users compete to get their transactions processed. The network has limited throughput, so during periods of high demand, such as popular NFT drops or DeFi events, users bid up gas prices. Layer-2 solutions like Polygon and Arbitrum help reduce this problem.",
      },
      {
        q: "What happens if I set gas fees too low?",
        a: "If your gas fee is too low, your transaction may remain pending for hours or even days. Eventually it will either be processed when congestion drops or it will be dropped from the mempool. You will not lose your cryptocurrency, but the transaction will not go through until fees drop.",
      },
      {
        q: "Do all blockchains have gas fees?",
        a: "Most blockchains charge some form of transaction fee, though the terminology and amounts vary. Ethereum calls them gas fees. Bitcoin calls them transaction fees. Solana charges lamports. Some newer chains offer very low or subsidised fees, but truly free transactions are rare.",
      },
      {
        q: "How can I check current gas fees?",
        a: "For Ethereum, tools like Etherscan Gas Tracker show real-time gas prices in Gwei. Many wallet applications display estimated fees before you confirm a transaction. For other blockchains, their respective block explorers show current fee levels.",
      },
    ],
    related: ["ethereum", "smart-contract", "decentralized-exchange", "defi", "nft", "blockchain"],
  },
  {
    slug: "decentralized-exchange",
    term: "Decentralised Exchange (DEX)",
    category: "Crypto",
    short:
      "A decentralised exchange (DEX) is a peer-to-peer crypto trading platform that uses smart contracts instead of a central authority to match and settle trades.",
    bodyMarkdown: `A decentralised exchange, or DEX, is a [cryptocurrency](/glossary/cryptocurrency) trading platform that operates without a central company managing order books, holding funds or requiring user accounts. Instead, trades are executed by [smart contracts](/glossary/smart-contract) on a [blockchain](/glossary/blockchain), and users trade directly from their own [crypto wallets](/glossary/crypto-wallet).

## How a DEX works

Most modern DEXs use an automated market maker (AMM) model. Instead of matching buyers with sellers through an order book, an AMM uses [liquidity pools](/glossary/liquidity-pool), collections of tokens locked in smart contracts by liquidity providers.

When you trade on a DEX like Uniswap, you are swapping tokens with a pool rather than with another person. The pool's smart contract uses a mathematical formula to determine the exchange rate based on the ratio of tokens in the pool.

## DEX vs centralised exchange

| Feature | DEX | Centralised exchange |
| --- | --- | --- |
| Custody of funds | You hold your keys | Exchange holds your funds |
| KYC required | Usually no | Yes, in India |
| Available tokens | Any token on the blockchain | Curated list |
| Trading speed | Depends on blockchain | Usually faster |
| Customer support | None | Available |
| Regulation | Largely unregulated | Regulated in most jurisdictions |

## Popular DEXs

- **Uniswap**: the largest DEX on [Ethereum](/glossary/ethereum).
- **PancakeSwap**: runs on BNB Chain with lower fees.
- **SushiSwap**: multi-chain DEX with additional [DeFi](/glossary/defi) features.
- **Jupiter**: leading DEX aggregator on Solana.

## DEXs and India

Indian users can access DEXs using a non-custodial wallet like MetaMask. No Indian exchange directly integrates with DEXs, so users typically buy crypto on a centralised Indian exchange, transfer to a personal wallet, and then use a DEX. All gains from DEX trading are taxable at 30% under Section 115BBH.

## Risks

- **Smart contract risk**: a bug in the DEX's code can result in loss of funds.
- **Impermanent loss**: liquidity providers can lose value compared to simply holding the tokens.
- **Front-running**: bots can detect your pending transaction and trade ahead of you to profit at your expense.
- **Fake tokens**: anyone can create a token on a DEX, so scam tokens are common. Always verify contract addresses.
- **No recourse**: there is no customer support or undo button if something goes wrong.`,
    faq: [
      {
        q: "Are decentralised exchanges legal in India?",
        a: "There is no specific law banning DEX usage in India. Indian users can interact with DEXs through their own crypto wallets. However, gains from DEX trading are treated as VDA income and taxed at 30%. The 1% TDS applies only on Indian exchange transactions, not directly on DEX trades.",
      },
      {
        q: "Do I need KYC to use a DEX?",
        a: "Most DEXs do not require KYC because they are smart contract-based protocols, not registered companies. You only need a crypto wallet. However, the on-ramp from INR to crypto through an Indian exchange does require KYC, and blockchain transactions are publicly traceable.",
      },
      {
        q: "What is an automated market maker?",
        a: "An automated market maker is the mechanism most DEXs use to set token prices. Instead of matching buy and sell orders, it uses a liquidity pool and a mathematical formula. The price adjusts automatically based on the ratio of tokens in the pool as trades change the balance.",
      },
      {
        q: "How do I report DEX trades for Indian tax?",
        a: "You must track and report all DEX trading profits as VDA gains in your income tax return, taxed at 30% under Section 115BBH. Since DEXs do not issue tax certificates, maintaining your own records of every trade, including dates, amounts and wallet addresses, is essential.",
      },
      {
        q: "What is the difference between a DEX and an exchange like WazirX?",
        a: "WazirX is a centralised exchange that holds your funds, requires KYC and offers customer support. A DEX is a smart contract protocol where you trade from your own wallet without creating an account. DEXs offer more token variety but less convenience and no customer support.",
      },
    ],
    related: ["smart-contract", "liquidity-pool", "defi", "crypto-wallet", "cryptocurrency", "ethereum"],
  },
  {
    slug: "market-cap",
    term: "Market Cap (Crypto)",
    category: "Crypto",
    short:
      "Market cap, or market capitalisation, is the total value of a cryptocurrency calculated by multiplying its current price by the total number of coins in circulation.",
    bodyMarkdown: `Market capitalisation, commonly called market cap, is the standard metric for measuring the relative size of a [cryptocurrency](/glossary/cryptocurrency). The formula is simple: **Current price per coin x Total circulating supply = Market cap**.

If a [crypto token](/glossary/crypto-token) is trading at ₹1,000 and there are 10 million coins in circulation, its market cap is ₹1,000 crore.

## Why market cap matters

Price alone tells you nothing about a cryptocurrency's size. A coin priced at ₹50,000 with 1 million supply has a smaller market cap than a coin priced at ₹10 with 100 billion supply. Market cap gives a comparable measure of total value that price alone cannot.

## Market cap categories

| Category | Market cap range | Examples | Risk profile |
| --- | --- | --- | --- |
| Large cap | Above $10 billion | [Bitcoin](/glossary/bitcoin), [Ethereum](/glossary/ethereum) | Relatively lower volatility |
| Mid cap | $1 billion to $10 billion | Polygon, Avalanche | Moderate risk |
| Small cap | Below $1 billion | Newer projects | Higher risk, higher potential swings |

Large-cap cryptocurrencies tend to be more liquid, more widely available on exchanges and less prone to extreme manipulation. Small-cap tokens can move dramatically on relatively small trading volumes.

## Circulating supply vs total supply vs max supply

- **Circulating supply**: coins currently available and in public hands.
- **Total supply**: all coins that exist, including locked or reserved tokens.
- **Max supply**: the hard cap, if any. Bitcoin's max supply is 21 million. Some tokens have no max supply.

Market cap is calculated using circulating supply, not total supply. The fully diluted valuation (FDV) uses max supply and represents what the market cap would be if all possible tokens were in circulation.

## Limitations of market cap

- **Does not measure liquidity**: a token can have a high market cap but very thin trading volume, making it hard to sell large amounts without moving the price.
- **Can be inflated**: if a large portion of supply is held by insiders, the circulating supply figure may not reflect true market activity.
- **Not a valuation method**: unlike stocks where market cap relates to earnings and assets, crypto market cap has no underlying cash flow reference.

## Using market cap for investment decisions

Market cap is useful for ranking and comparing cryptocurrencies but should not be the sole factor in an investment decision. Consider trading volume, use case, team, technology, and how the token compares to alternatives. A low market cap does not automatically mean the coin is undervalued. It might simply reflect limited adoption.`,
    faq: [
      {
        q: "What does market cap mean in cryptocurrency?",
        a: "Market cap is the total value of a cryptocurrency's circulating supply at the current price, calculated as price multiplied by the number of coins in circulation. It is the primary measure used to compare the relative size of different cryptocurrencies.",
      },
      {
        q: "Is a higher market cap better?",
        a: "A higher market cap generally indicates a more established, more liquid and potentially less volatile cryptocurrency. However, it does not guarantee future returns or safety. Large-cap cryptocurrencies still carry significant risk, including price volatility and regulatory uncertainty.",
      },
      {
        q: "How is crypto market cap different from stock market cap?",
        a: "Stock market cap represents a claim on a company's earnings and assets. Crypto market cap reflects the total trading value of a token's circulating supply. Most crypto tokens do not generate revenue or have underlying assets, making market cap a size measure rather than a valuation metric.",
      },
      {
        q: "What is fully diluted valuation in crypto?",
        a: "Fully diluted valuation, or FDV, is calculated by multiplying the current price by the maximum possible supply of a token rather than just the circulating supply. It shows what the market cap would be if all tokens that could ever exist were already in circulation.",
      },
      {
        q: "Can market cap be manipulated?",
        a: "Yes, especially for small-cap tokens. If a token's circulating supply is small and most is held by insiders, even modest trading can inflate the price and therefore the market cap. Always check trading volume alongside market cap to assess genuine market activity.",
      },
    ],
    related: ["cryptocurrency", "bitcoin", "ethereum", "altcoin", "crypto-token", "liquidity-pool"],
  },
  {
    slug: "crypto-token",
    term: "Crypto Token",
    category: "Crypto",
    short:
      "A crypto token is a digital asset created on an existing blockchain, unlike a coin which has its own native blockchain, and can represent anything from utility to ownership.",
    bodyMarkdown: `A crypto token is a digital asset built and deployed on an existing [blockchain](/glossary/blockchain) rather than running its own. For example, [Ethereum](/glossary/ethereum) has its native coin, Ether (ETH), but thousands of tokens like USDT, UNI and LINK also run on the Ethereum network using its ERC-20 token standard.

## Coin vs token

| Feature | Coin | Token |
| --- | --- | --- |
| Has its own blockchain | Yes | No |
| Examples | BTC, ETH, SOL | USDT, UNI, LINK |
| Primary use | Payments, transaction fees | Utility, governance, representation |
| Created by | Launching a new blockchain | Deploying a [smart contract](/glossary/smart-contract) on an existing chain |

The distinction matters technically but both are classified as Virtual Digital Assets under Indian tax law and treated identically for tax purposes.

## Types of tokens

- **Utility tokens**: grant access to a specific product or service within a platform. For example, Filecoin tokens pay for decentralised file storage.
- **Governance tokens**: allow holders to vote on protocol decisions. UNI holders vote on Uniswap's development.
- **[Stablecoins](/glossary/stablecoin)**: tokens pegged to a fiat currency like the US dollar.
- **Security tokens**: represent ownership in a real-world asset like equity or property. These may be subject to securities regulation.
- **[NFTs](/glossary/nft)**: non-fungible tokens representing unique digital items.
- **Wrapped tokens**: represent a coin from one blockchain on another, for example Wrapped Bitcoin (WBTC) is a token on Ethereum that represents [Bitcoin](/glossary/bitcoin).

## Token standards

The most common token standards are:
- **ERC-20**: the standard for fungible tokens on Ethereum.
- **ERC-721**: the standard for [NFTs](/glossary/nft) on Ethereum.
- **BEP-20**: fungible tokens on BNB Chain.
- **SPL**: tokens on Solana.

These standards define a common interface so that wallets, exchanges and [DeFi](/glossary/defi) protocols can interact with any compliant token.

## Tax treatment in India

All crypto tokens, whether utility, governance, stablecoin or NFT, are classified as Virtual Digital Assets under Section 2(47A) of the Income Tax Act. Gains are taxed at 30% under Section 115BBH. The 1% TDS under Section 194S applies on transfers above the threshold.

## Risks

- **Low-quality tokens**: anyone can create a token, and thousands have no real use case.
- **Rug pulls**: developers can drain liquidity from a token's trading pool.
- **Regulatory classification**: security tokens may face additional legal requirements.
- **Smart contract risk**: tokens depend on the underlying blockchain and their own smart contract code.`,
    faq: [
      {
        q: "What is the difference between a crypto coin and a token?",
        a: "A coin like Bitcoin or Ethereum operates on its own native blockchain. A token is built on an existing blockchain using a smart contract, like USDT running on Ethereum. Both are digital assets, but coins power their own network while tokens ride on another network's infrastructure.",
      },
      {
        q: "How are crypto tokens taxed in India?",
        a: "All crypto tokens, including utility tokens, governance tokens, stablecoins and NFTs, are treated as Virtual Digital Assets. Gains are taxed at a flat 30% under Section 115BBH. A 1% TDS is deducted under Section 194S on transfers above the prescribed threshold.",
      },
      {
        q: "Can anyone create a crypto token?",
        a: "Yes. Creating a token requires writing and deploying a smart contract on a blockchain like Ethereum. The process can be done in minutes with basic coding knowledge. This low barrier to entry is why thousands of tokens exist, and why many are scams or have no real value.",
      },
      {
        q: "How do I identify a fake or scam token?",
        a: "Check the token's contract address against official project sources. Look for verified contracts on blockchain explorers. Research the team, audit reports and community. Be wary of tokens promising guaranteed returns, those with anonymous developers, and tokens you receive unsolicited in your wallet.",
      },
      {
        q: "What is an ERC-20 token?",
        a: "ERC-20 is a technical standard on the Ethereum blockchain that defines how fungible tokens work. It specifies functions like transfer, balance and approval so that all compliant tokens are compatible with Ethereum wallets, exchanges and DeFi protocols. Most tokens on Ethereum follow this standard.",
      },
    ],
    related: ["cryptocurrency", "ethereum", "smart-contract", "stablecoin", "nft", "blockchain"],
  },
  {
    slug: "web3",
    term: "Web3",
    category: "Crypto",
    short:
      "Web3 is the vision of a decentralised internet built on blockchain technology, where users own their data, identity and digital assets instead of relying on centralised platforms.",
    bodyMarkdown: `Web3 is a broad term describing the next evolution of the internet, one where [blockchain](/glossary/blockchain) technology shifts control from centralised companies to individual users. While Web1 was read-only (static websites) and Web2 is read-write (social media, user-generated content controlled by platforms), Web3 aims to be read-write-own, where users truly own their data, digital identity and assets.

## How Web3 is different

| Feature | Web2 | Web3 |
| --- | --- | --- |
| Data ownership | Platforms own your data | You own your data |
| Identity | Login with email/password | Login with [crypto wallet](/glossary/crypto-wallet) |
| Payments | Banks, payment processors | [Cryptocurrency](/glossary/cryptocurrency), peer-to-peer |
| Applications | Run on company servers | Run on [smart contracts](/glossary/smart-contract) |
| Governance | Company decides | Community decides via tokens |

## Key building blocks of Web3

- **[Blockchain](/glossary/blockchain)**: the decentralised database layer.
- **[Smart contracts](/glossary/smart-contract)**: self-executing code that powers applications.
- **[Crypto wallets](/glossary/crypto-wallet)**: your identity and access key in Web3.
- **[Crypto tokens](/glossary/crypto-token)**: enable ownership, governance and value transfer.
- **[DeFi](/glossary/defi)**: financial services without banks.
- **[NFTs](/glossary/nft)**: verifiable digital ownership.
- **DAOs**: community-governed organisations.
- **Decentralised storage**: IPFS, Arweave and Filecoin replace centralised cloud storage.

## Web3 use cases

- **Decentralised social media**: platforms where users control their content and data.
- **Play-to-earn gaming**: games where in-game assets are NFTs owned by players.
- **Creator economy**: artists and musicians monetise directly without platform intermediaries.
- **Decentralised identity**: a single wallet-based identity across multiple applications.
- **Supply chain transparency**: verifiable product tracking on public blockchains.

## Web3 in India

India has a growing Web3 developer community. Events, hackathons and accelerators focused on blockchain and Web3 are common in cities like Bangalore, Mumbai and Delhi. Indian startups in the Web3 space work on DeFi protocols, NFT platforms, blockchain gaming and infrastructure tools.

## Limitations and criticism

- **Usability**: Web3 applications are still difficult for non-technical users.
- **Scalability**: blockchains process far fewer transactions per second than centralised systems.
- **Scams**: the unregulated space attracts fraudulent projects.
- **Environmental concerns**: some blockchains consume significant energy, though proof of stake has addressed this for many networks.
- **Centralisation in practice**: despite the vision, much of Web3 infrastructure still relies on centralised cloud providers and a few dominant protocols.`,
    faq: [
      {
        q: "Is Web3 the same as cryptocurrency?",
        a: "No. Cryptocurrency is one component of Web3, serving as the native payment and incentive layer. Web3 is the broader vision of a decentralised internet built on blockchain technology. It encompasses DeFi, NFTs, decentralised apps, digital identity and more, with cryptocurrency enabling these systems.",
      },
      {
        q: "How can I get started with Web3 in India?",
        a: "Start by creating a crypto wallet like MetaMask. Learn about blockchain basics, smart contracts and DeFi through free resources. Explore decentralised applications on Ethereum or Solana. Join Indian Web3 communities and hackathons to build connections and practical knowledge.",
      },
      {
        q: "Are there Web3 jobs in India?",
        a: "Yes. India has a growing Web3 job market with roles in smart contract development, blockchain engineering, community management, tokenomics design and product management. Companies and DAOs hire remotely, and many Indian developers work for global Web3 projects. Solidity and Rust skills are in high demand.",
      },
      {
        q: "What skills do I need for Web3?",
        a: "For development, learn Solidity for Ethereum smart contracts or Rust for Solana. Understanding blockchain architecture, cryptography basics and DeFi protocols is essential. Non-technical roles value community building, content creation, token economics knowledge and understanding of decentralised governance models.",
      },
      {
        q: "Is Web3 regulated in India?",
        a: "India has no specific regulation for Web3 as a concept. The financial components, cryptocurrency and tokens, are taxed as Virtual Digital Assets at 30%. Blockchain technology itself is actively encouraged by the government for governance applications. Comprehensive crypto regulation is still being developed.",
      },
    ],
    related: ["blockchain", "cryptocurrency", "smart-contract", "defi", "nft", "crypto-wallet", "crypto-token"],
  },
  {
    slug: "yield-farming",
    term: "Yield Farming",
    category: "Crypto",
    short:
      "Yield farming is a DeFi strategy where users provide liquidity or lend cryptocurrency to protocols in exchange for interest, fees and token rewards.",
    bodyMarkdown: `Yield farming is the practice of deploying [cryptocurrency](/glossary/cryptocurrency) across various [DeFi](/glossary/defi) protocols to maximise returns. At its simplest, it means putting your tokens to work rather than letting them sit idle in a [wallet](/glossary/crypto-wallet). The returns, or yield, come from a combination of trading fees, lending interest and protocol token rewards.

## How yield farming works

1. You deposit tokens into a [liquidity pool](/glossary/liquidity-pool) or lending protocol.
2. The protocol uses your tokens, for example to facilitate trades on a [decentralised exchange](/glossary/decentralized-exchange) or to fund borrower loans.
3. You earn rewards in the form of trading fees, interest or newly minted governance [tokens](/glossary/crypto-token).
4. Some farmers reinvest (compound) their rewards into the same or different protocols to earn additional yield.

## Common yield farming strategies

| Strategy | How it works | Risk level |
| --- | --- | --- |
| Liquidity provision | Deposit token pairs into a DEX pool | Medium to high |
| Lending | Deposit tokens into a lending protocol like Aave | Low to medium |
| [Staking](/glossary/staking) | Lock tokens to secure a network | Low to medium |
| Leveraged farming | Borrow additional tokens to farm with more capital | Very high |

## Annual Percentage Yield (APY) vs APR

DeFi protocols display returns as APR (annual percentage rate) or APY (annual percentage yield). APY accounts for compounding; APR does not. A 100% APR compounded daily results in an APY of about 171%. High displayed APYs often include unsustainable token incentives that decrease as more farmers join.

## Risks of yield farming

- **Impermanent loss**: when the price ratio of your deposited token pair changes, you can end up with less value than if you had simply held the tokens.
- **Smart contract risk**: bugs in protocol code can lead to total loss of deposited funds.
- **Token depreciation**: farming rewards paid in a protocol's own token can lose value rapidly if selling pressure is high.
- **Rug pulls**: unaudited or anonymous protocols can steal deposited funds.
- **Complexity**: strategies involving multiple protocols multiply the risks.

## Yield farming and Indian tax

All income from yield farming, whether from trading fees, lending interest or token rewards, is classified as VDA income in India. Gains are taxed at 30% under Section 115BBH. Each swap, deposit, and claim of rewards may constitute a separate taxable event. Record-keeping is essential because DeFi protocols do not issue tax certificates.

## Is yield farming worth it?

For most retail investors, the risks of yield farming significantly outweigh the potential rewards. The highest advertised APYs are usually the most dangerous, often involving new, unaudited protocols with rapidly depreciating reward tokens. If you explore yield farming, start small, use only well-audited protocols, and never invest more than you can afford to lose entirely.`,
    faq: [
      {
        q: "Is yield farming legal in India?",
        a: "There is no law in India that specifically bans yield farming. It is a DeFi activity conducted through smart contracts on a blockchain. All income earned from yield farming is taxable as Virtual Digital Asset income at 30% under Section 115BBH. Maintaining detailed records is essential for tax compliance.",
      },
      {
        q: "How is yield farming income taxed in India?",
        a: "Yield farming income, whether from trading fees, lending interest or token rewards, is treated as VDA income and taxed at 30% under Section 115BBH. Each token swap or reward claim may be a separate taxable event. No deductions other than cost of acquisition are permitted.",
      },
      {
        q: "What is impermanent loss?",
        a: "Impermanent loss occurs when the price ratio of tokens in your liquidity pool changes after you deposit. The pool rebalances, and if you withdraw, you may have less total value than if you had simply held the tokens. It is called impermanent because the loss is realised only when you withdraw.",
      },
      {
        q: "Is yield farming safe?",
        a: "Yield farming carries significant risks including smart contract vulnerabilities, impermanent loss, rug pulls and token depreciation. Even well-known protocols have been exploited. Never invest more than you can afford to lose, and prefer audited protocols with established track records.",
      },
      {
        q: "How much can I earn from yield farming?",
        a: "Returns vary widely from under 5% to several hundred percent APY, but high advertised yields are often temporary and come with proportionally high risk. Sustainable yields on major protocols typically range from 3% to 15% for stablecoin pools, while riskier strategies offer more but with greater loss potential.",
      },
    ],
    related: ["defi", "liquidity-pool", "staking", "decentralized-exchange", "smart-contract", "stablecoin"],
  },
  {
    slug: "liquidity-pool",
    term: "Liquidity Pool",
    category: "Crypto",
    short:
      "A liquidity pool is a collection of cryptocurrency tokens locked in a smart contract that enables decentralised trading, lending and other DeFi activities.",
    bodyMarkdown: `A liquidity pool is a reserve of [cryptocurrency](/glossary/cryptocurrency) tokens deposited into a [smart contract](/glossary/smart-contract) on a [blockchain](/glossary/blockchain). These pools are the engine behind [decentralised exchanges](/glossary/decentralized-exchange), lending protocols and other [DeFi](/glossary/defi) applications. Instead of relying on a traditional order book to match buyers and sellers, a DEX uses liquidity pools and a mathematical formula to determine prices and execute trades.

## How a liquidity pool works

Most DEX liquidity pools require two tokens in equal value. For example, an ETH/USDT pool on Uniswap might hold ₹10 crore worth of [Ethereum](/glossary/ethereum) and ₹10 crore worth of USDT. When a trader swaps ETH for USDT, they add ETH to the pool and remove USDT. The ratio changes, and the price adjusts accordingly.

The pricing formula commonly used is x × y = k, where x and y are the quantities of each token and k is a constant. As one token is removed, the other must increase to keep k the same, which is what makes the price move.

## Liquidity providers

Anyone can become a liquidity provider (LP) by depositing tokens into a pool. In return, they receive LP tokens representing their share of the pool. LPs earn a portion of the trading fees generated whenever someone trades against the pool. They can withdraw their share at any time by returning their LP tokens.

## Earning from liquidity pools

| Income source | Description |
| --- | --- |
| Trading fees | A percentage of each trade, split among all LPs |
| Farming rewards | Additional [tokens](/glossary/crypto-token) from [yield farming](/glossary/yield-farming) incentives |
| Protocol incentives | Some protocols distribute governance tokens to LPs |

## Impermanent loss

This is the primary risk for liquidity providers. When the price ratio of the two tokens changes significantly from when you deposited, the pool rebalances, and your holdings shift toward the token that has fallen in value. If you withdraw at this point, you end up with less value than if you had simply held the tokens. The loss is called impermanent because it reverses if prices return to the original ratio.

## Liquidity pools and Indian tax

Depositing into and withdrawing from a liquidity pool may each constitute a taxable event under Indian VDA tax rules. Trading fees and farming rewards earned are treated as VDA income and taxed at 30% under Section 115BBH. The complexity of tracking every interaction makes record-keeping critical.

## Risks

- **Impermanent loss**: the core risk for all LPs.
- **Smart contract bugs**: a vulnerability can drain the entire pool.
- **Rug pulls**: a malicious project can withdraw liquidity without warning.
- **Low liquidity pools**: smaller pools have higher slippage, making large trades expensive.`,
    faq: [
      {
        q: "How do liquidity pools make money?",
        a: "Liquidity pools generate income through trading fees. Each trade in the pool pays a small fee, typically 0.3%, which is distributed proportionally among all liquidity providers based on their share of the pool. Additional income can come from yield farming rewards and protocol incentives.",
      },
      {
        q: "What is impermanent loss in liquidity pools?",
        a: "Impermanent loss is the difference between holding tokens in a liquidity pool and simply holding them in your wallet. When token prices diverge, the pool rebalances and you end up with more of the cheaper token and less of the expensive one. The loss is realised when you withdraw.",
      },
      {
        q: "Are liquidity pool earnings taxable in India?",
        a: "Yes. All income from liquidity pools, including trading fees and token rewards, is treated as Virtual Digital Asset income and taxed at 30% under Section 115BBH. Each deposit, withdrawal and reward claim may be a separate taxable event. Detailed record-keeping is essential.",
      },
      {
        q: "How much money do I need to provide liquidity?",
        a: "There is no fixed minimum for most liquidity pools. You can provide liquidity with small amounts. However, the trading fees you earn are proportional to your share of the pool, so very small deposits generate negligible returns. Gas fees for depositing and withdrawing also need to be factored in.",
      },
      {
        q: "Can I withdraw from a liquidity pool anytime?",
        a: "In most cases, yes. Standard DeFi liquidity pools allow withdrawal at any time by returning your LP tokens. However, some protocols have lock-up periods for bonus rewards. You receive the current proportional share of the pool's tokens, which may differ from what you originally deposited.",
      },
    ],
    related: ["decentralized-exchange", "defi", "yield-farming", "smart-contract", "stablecoin", "ethereum"],
  },
  {
    slug: "hodl",
    term: "HODL",
    category: "Crypto",
    short:
      "HODL is crypto slang for holding cryptocurrency long-term instead of selling during price drops, originating from a misspelling of 'hold' in a 2013 Bitcoin forum post.",
    bodyMarkdown: `HODL is a term in the [cryptocurrency](/glossary/cryptocurrency) community that means holding your investment through market volatility rather than panic-selling during downturns. It originated from a misspelled forum post on BitcoinTalk in December 2013, where a user wrote "I AM HODLING" instead of "holding" while [Bitcoin](/glossary/bitcoin) prices were crashing. The typo stuck and evolved into a widely used strategy name, sometimes retroactively read as "Hold On for Dear Life."

## The HODL philosophy

The idea behind HODLing is simple: rather than trying to time the market, buying low and selling high, which is notoriously difficult, you buy and hold through the ups and downs. This approach is based on the belief that quality cryptocurrencies will appreciate significantly over the long term, even if they experience severe drops along the way.

## HODL vs active trading

| Approach | HODL | Active trading |
| --- | --- | --- |
| Time commitment | Minimal | Significant |
| Stress level | Lower (in theory) | Higher |
| Transaction costs | Low | Higher due to frequent trades |
| Tax events (India) | One taxable event on sale | Each trade is a taxable event |
| Skill required | Patience | Technical analysis, experience |

## HODLing and Indian tax implications

From a tax perspective in India, HODLing has a practical advantage: fewer transactions mean fewer taxable events. Each time you sell, swap or transfer [cryptocurrency](/glossary/cryptocurrency), it may trigger a 30% tax under Section 115BBH. Additionally, each transaction on an Indian exchange incurs a 1% TDS under Section 194S. Holding long-term minimises these friction costs.

However, unlike [equity mutual funds](/glossary/mutual-fund) or [stocks](/glossary/capital-gains), there is no reduced long-term capital gains rate for cryptocurrency in India. Whether you hold for one day or ten years, the tax rate remains a flat 30%.

## When HODLing makes sense

- When you believe in the fundamental value of a specific cryptocurrency like Bitcoin or [Ethereum](/glossary/ethereum).
- When you cannot dedicate time to active trading.
- When you want to avoid the complexity of tracking every trade for tax purposes.
- When you have a long time horizon and can absorb significant interim losses.

## When HODLing does not make sense

- Holding a token with no genuine use case or development activity is not HODLing; it is wishful thinking.
- HODLing a cryptocurrency whose fundamental thesis has changed, such as a depegged [stablecoin](/glossary/stablecoin) or a compromised project, is stubbornness, not strategy.
- If you need the money in the short term, HODLing volatile assets is inappropriate.

## Risks

- **Opportunity cost**: money locked in a losing position cannot be deployed elsewhere.
- **Project failure**: not every cryptocurrency survives long-term. Many [altcoins](/glossary/altcoin) have gone to zero.
- **No guaranteed recovery**: past price recoveries do not guarantee future ones.
- **Psychological difficulty**: watching your portfolio drop 50% or more and doing nothing requires genuine conviction, not just a meme.`,
    faq: [
      {
        q: "What does HODL mean in crypto?",
        a: "HODL means holding your cryptocurrency for the long term instead of selling during price drops. It originated from a misspelled forum post in 2013 and has become a widely used term and strategy in the crypto community. It is sometimes interpreted as Hold On for Dear Life.",
      },
      {
        q: "Is HODLing a good strategy for crypto in India?",
        a: "HODLing can reduce transaction costs, trading fees and the number of taxable events. However, India's flat 30% VDA tax applies regardless of holding period, unlike equities which have lower long-term rates. It works best for strong conviction investments in established cryptocurrencies with a multi-year horizon.",
      },
      {
        q: "How long should I HODL cryptocurrency?",
        a: "There is no fixed optimal period. HODLers typically think in years, not months. The strategy is based on a belief in long-term appreciation. Your holding period should be tied to your personal financial goals, risk tolerance and continued confidence in the specific cryptocurrency's fundamentals.",
      },
      {
        q: "Does HODLing crypto reduce my tax in India?",
        a: "HODLing reduces the number of taxable events because each sale or swap triggers a 30% tax. However, the tax rate itself does not decrease with holding period. There is no long-term capital gains benefit for cryptocurrency in India, unlike equities. The advantage is fewer transactions, not a lower rate.",
      },
      {
        q: "What is the difference between HODLing and investing?",
        a: "HODLing is a form of investing, specifically a buy-and-hold strategy. The difference from active investing is that HODLers deliberately avoid reacting to short-term price movements and do not attempt to time the market. It is a passive approach that requires patience but minimal ongoing decision-making.",
      },
    ],
    related: ["cryptocurrency", "bitcoin", "ethereum", "altcoin", "crypto-wallet", "capital-gains"],
  },

  // -- Indian Finance (batch 2) ------------------------------------------
  {
    slug: "form-16",
    term: "Form 16",
    category: "Tax",
    short:
      "Form 16 is the TDS certificate an employer gives a salaried employee each year. Part A shows tax deducted; Part B shows salary, deductions and tax.",
    bodyMarkdown: `Form 16 is the TDS certificate an employer gives a salaried employee after the financial year ends. **Part A** shows how much tax was deducted and deposited. **Part B** shows how your salary, deductions and tax were worked out. The employer must issue it by 15 June, and you use it to file your [income tax return](/glossary/itr).

**Name change:** the certificate for FY 2025-26, issued by 15 June 2026, is Form 16. For tax year 2026-27 the same certificate is called **Form 130** under the Income-tax Rules, 2026. The first Form 130 is due by 15 June 2027.

## Form 16 sample: Part A with example figures

Part A of Form 16 is generated on the TRACES portal and proves the tax reached the government. The sample below uses made-up names and numbers for an employee with a gross salary of ₹15,00,000 in the new tax regime.

| Field in Part A | Sample entry (made up) | What to check |
| --- | --- | --- |
| Certificate number | ABCDEFG | A TRACES-generated number, not typed by the employer |
| Employer name, address | Example Textiles Pvt Ltd, Pune | Matches your payslip |
| Employer TAN and PAN | PNEX00000X / AAAAA0000A | TAN is needed when you file |
| Employee PAN | BBBPB0000B | Must be your correct PAN, or you lose the credit |
| Assessment year | 2026-27 | This is the year after FY 2025-26 |
| Period with employer | 01-Apr-2025 to 31-Mar-2026 | Shorter if you joined or left mid-year |
| Tax deducted, Q1 to Q4 | ₹24,375 in each quarter | Add up your payslips for the quarter |
| Total tax deducted and deposited | ₹97,500 | The two totals must be equal |

## Form 16 sample: Part B line by line

Part B of Form 16 is the salary and tax working. This is the same made-up employee, in the new tax regime, for FY 2025-26.

| Line in Part B | Sample amount | What it means |
| --- | --- | --- |
| Salary under section 17(1) | ₹15,00,000 | Basic, HRA, allowances and bonus |
| Perquisites under section 17(2) | ₹0 | Taxable benefits such as a company car |
| Profits in lieu of salary, 17(3) | ₹0 | For example, taxable severance pay |
| Exempt allowances under section 10 | ₹0 | [HRA](/glossary/hra) and LTA appear here in the old regime |
| Standard deduction, section 16(ia) | ₹75,000 | ₹50,000 in the old regime |
| Professional tax, section 16(iii) | ₹0 | Deductible in the old regime only |
| Income chargeable under Salaries | ₹14,25,000 | ₹15,00,000 minus ₹75,000 |
| Other income you reported | ₹0 | Bank interest or a house property loss |
| Chapter VI-A deductions | ₹0 | [80C](/glossary/section-80c), [80D](/glossary/section-80d) and others |
| Total taxable income | ₹14,25,000 | The figure the slabs apply to |
| Tax on total income | ₹93,750 | ₹20,000 + ₹40,000 + ₹33,750 |
| Rebate under section 87A | ₹0 | Applies up to ₹12 lakh taxable income |
| Health and education cess, 4% | ₹3,750 | 4% of ₹93,750 |
| Net tax payable | ₹97,500 | Equals the TDS total in Part A |

Because net tax equals tax deducted, this person has nothing more to pay and no refund, unless they have other income. You can repeat the working for your own salary in the [income tax calculator](/calculators/income-tax).

## How to check your Form 16 before you file

Form 16 errors are easier to fix before you file than after. Compare four things:

1. Your PAN and the employer's TAN are correct.
2. Total TDS in Part A matches your payslips and [Form 26AS](/glossary/form-26as).
3. The tax regime shown is the one you chose.
4. Deductions you declared, such as HRA or 80C, appear in Part B if you are in the old regime.

If something is wrong, ask payroll for a corrected certificate. The employer has to file a correction TDS statement first.

## Form 16, Form 16A and Form 26AS

Form 16 covers tax on salary. Form 16A covers tax on other payments, such as bank interest, rent and professional fees. Form 26AS is the government's own record of all TDS against your PAN. The new names from tax year 2026-27 are Form 130, Form 131 and Form 168.

## If you changed jobs during the year

Each employer issues its own Form 16 for the months you worked there. Add the salary from both, but claim the [standard deduction](/glossary/standard-deduction) once. If both employers gave you the full deduction and slab benefit, you will owe the difference when you file.`,
    faq: [
      {
        q: "How can I download my Form 16?",
        a: "You cannot download Form 16 yourself from the income tax portal or TRACES. Only the employer can generate it. Ask your HR or payroll team, or look in your company's payroll app. Your Form 26AS and AIS are available on the e-filing portal in the meantime.",
      },
      {
        q: "Can I file my ITR without Form 16?",
        a: "Yes. Use your payslips for salary and deductions, and Form 26AS and the AIS for the tax already deducted. Check that your salary total and TDS agree before you submit the return.",
      },
      {
        q: "Will I get Form 16 if no tax was deducted?",
        a: "The certificate is compulsory only when the employer deducted tax. If your salary was below the taxable limit and no TDS was deducted, many employers still issue Part B as a salary statement when asked.",
      },
      {
        q: "Do freelancers get Form 16?",
        a: "No. Form 16 is for salary only. A client who deducts tax from a freelancer's fee issues Form 16A, called Form 131 from tax year 2026-27.",
      },
    ],
    related: ["tds", "itr", "form-26as", "standard-deduction", "new-tax-regime", "hra"],
    relatedHref: "/calculators/income-tax",
    relatedLabel: "Income Tax Calculator",
  },
  {
    slug: "section-80d",
    term: "Section 80D",
    category: "Tax",
    short:
      "Section 80D of the Income Tax Act allows a deduction for health insurance premiums paid for self, spouse, children and parents, up to defined limits.",
    bodyMarkdown: `Section 80D is the income tax deduction for health insurance premiums and preventive health check-ups. You can claim up to ₹25,000 for your own family and another ₹25,000 for your parents, with each limit rising to ₹50,000 where the insured is 60 or older. It is available only in the **old tax regime**. In the Income-tax Act, 2025, which applies from 1 April 2026, the same deduction is Section 126.

## Deduction limits

| Who is covered | Maximum deduction | If the insured is a senior citizen (60+) |
| --- | --- | --- |
| Self, spouse and dependent children | ₹25,000 | ₹50,000 |
| Parents | ₹25,000 | ₹50,000 |

If both you and your parents are below 60, the combined ceiling is ₹50,000. If your parents are senior citizens and you are not, you can claim up to ₹75,000. If all of you are senior citizens, the ceiling stretches to ₹1,00,000.

An additional ₹5,000 for preventive health check-ups is included within, not on top of, the above limits.

## What qualifies

- Premiums on a health insurance policy for self, spouse, dependent children and parents.
- Contribution to the Central Government Health Scheme or similar notified scheme.
- Preventive health check-up expenses up to ₹5,000.
- Expenditure on medical treatment of a senior citizen who does not have health insurance, up to ₹50,000.

## What does not qualify

- Premiums paid in cash do not qualify. Payment must be by cheque, online transfer, UPI or card. The one exception is preventive health check-up, which can be paid in cash.
- Employer-paid group health insurance does not earn you a personal deduction. Only the amount you pay from your own pocket counts.

## Section 80D and the new tax regime

If you have opted for the [new tax regime](/glossary/new-tax-regime), Section 80D deduction is **not available**. This is one of the key trade-offs: the new regime offers lower slab rates but removes most deductions including 80C and 80D. Run both scenarios in our [Income Tax calculator](/calculators/income-tax) to see which regime gives you a lower liability.

## Worked example

Ravi is 38 and pays ₹22,000 for his family's health policy and ₹46,000 for his parents, who are both above 60. He can claim ₹22,000 + ₹46,000 = **₹68,000** under Section 80D. In the 30% slab that saves ₹20,400 of tax, or ₹21,216 with 4% cess. In the new regime he saves nothing.

Section 80D is separate from [Section 80C](/glossary/section-80c), so you can use both limits in full in the same year.`,
    faq: [
      {
        q: "Can I claim Section 80D if I pay my parents' health insurance?",
        a: "Yes. You can claim a separate deduction of up to ₹25,000, or ₹50,000 if your parents are senior citizens, for premiums paid on their health insurance. This is in addition to the deduction you claim on your own policy for self, spouse and children.",
      },
      {
        q: "Can I claim Section 80D for health check-ups?",
        a: "Yes. Preventive health check-up expenses up to ₹5,000 qualify under Section 80D. This amount is included within the overall ceiling of ₹25,000 or ₹50,000, not added on top of it. It is the only 80D expense that can be paid in cash.",
      },
    ],
    related: ["section-80c", "standard-deduction", "new-tax-regime", "itr", "hra"],
    relatedHref: "/calculators/income-tax",
    relatedLabel: "Income Tax Calculator",
  },
  {
    slug: "standard-deduction",
    term: "Standard Deduction",
    category: "Tax",
    short:
      "Standard deduction is a flat cut from salary or pension income before tax: ₹75,000 in the new regime and ₹50,000 in the old. No proof is needed.",
    bodyMarkdown: `The standard deduction is a flat amount that salaried employees and pensioners subtract from gross income before tax is worked out. For FY 2026-27 it is ₹75,000 in the new tax regime and ₹50,000 in the old one. Unlike itemised deductions such as [Section 80C](/glossary/section-80c) or [Section 80D](/glossary/section-80d), it requires no investment, no bills and no proof. It is automatically available just because you earn a salary.

## Current limits

| Regime | Standard deduction |
| --- | --- |
| Old tax regime | ₹50,000 |
| New tax regime (from FY 2024-25) | ₹75,000 |

The new regime amount was raised from ₹50,000 to ₹75,000 in the July 2024 Budget. This makes the new regime marginally more attractive for salaried taxpayers who do not have large [Section 80C](/glossary/section-80c) or [80D](/glossary/section-80d) deductions.

## How it works in practice

Your employer includes the standard deduction when calculating monthly [TDS](/glossary/tds). If your gross salary is ₹15,00,000 in the new regime, the employer subtracts ₹75,000 and works out tax on ₹14,25,000. The tax is ₹97,500 including cess. Without the deduction it would be ₹1,09,200, so the deduction saves ₹11,700.

When you file your [ITR](/glossary/itr), the standard deduction is claimed in the income computation itself. There is no separate form or declaration needed.

## History and context

Before 2018, salaried employees could claim a transport allowance exemption and a medical reimbursement exemption, both of which required bills and paperwork. The standard deduction replaced those two benefits in Budget 2018 with a single, no-proof amount of ₹40,000, raised to ₹50,000 in 2019 and ₹75,000 under the new regime in 2024.

## Who can claim it

- **Salaried employees** receiving salary income under Section 17(1).
- **Pensioners** receiving pension from a former employer, because it is taxed under the head Salaries. Family pension has a separate deduction of one-third of the pension, up to ₹25,000 in the new regime and ₹15,000 in the old.

Self-employed individuals and freelancers cannot claim the standard deduction. They deduct actual business expenses from professional income instead.

## Standard deduction and your [Form 16](/glossary/form-16)

Your [Form 16](/glossary/form-16) Part B will show the standard deduction as a line item under Deductions. If you switched employers during the year, each Form 16 may show the deduction separately, but you can claim it only once in your ITR.

## Practical tip

In the new regime, the ₹75,000 deduction and the Section 87A rebate together make a salary of up to ₹12,75,000 tax free. The old regime only works out cheaper when your other deductions are large. Compare both in the [income tax calculator](/calculators/income-tax).`,
    faq: [
      {
        q: "Is standard deduction available under the new tax regime?",
        a: "Yes. The new regime has allowed it since FY 2023-24, first at ₹50,000 and at ₹75,000 from FY 2024-25. The amount is unchanged for FY 2026-27.",
      },
      {
        q: "Can I claim standard deduction along with HRA and 80C?",
        a: "Yes, under the old tax regime, the standard deduction of ₹50,000 is available alongside HRA exemption, Section 80C, Section 80D and all other deductions. They operate independently. Under the new regime, standard deduction is available but HRA and most other deductions are not.",
      },
    ],
    related: ["section-80c", "section-80d", "hra", "form-16", "new-tax-regime", "itr"],
    relatedHref: "/calculators/income-tax",
    relatedLabel: "Income Tax Calculator",
  },
  {
    slug: "advance-tax",
    term: "Advance Tax",
    category: "Tax",
    short:
      "Advance tax is income tax paid in four instalments during the year. You must pay it if the tax left after TDS is ₹10,000 or more in a year.",
    bodyMarkdown: `Advance tax is the system by which the Income Tax Department collects tax from taxpayers as income is earned, rather than waiting until after the year ends. If the tax left after TDS is ₹10,000 or more for the year, you must pay it in instalments by 15 June, 15 September, 15 December and 15 March.

## Who must pay advance tax

- **Salaried employees** whose employer deducts [TDS](/glossary/tds) on salary usually meet their liability through TDS. But if you have significant income from other sources, such as freelancing, [capital gains](/glossary/capital-gains), rental income or interest, and the net tax due after TDS is ₹10,000 or more, you are liable.
- **Self-employed professionals and business owners** are almost always liable because no employer deducts TDS for them.
- **People using presumptive taxation** (Sections 44AD and 44ADA) can pay the whole amount in one instalment by 15 March.
- **Senior citizens (60+)** with no business or professional income are exempt from advance tax.

## Due dates and payment schedule

| Instalment | Due date | Cumulative % of estimated annual tax |
| --- | --- | --- |
| First | 15 June | 15% |
| Second | 15 September | 45% |
| Third | 15 December | 75% |
| Fourth | 15 March | 100% |

If your income is mainly from [capital gains](/glossary/capital-gains) or unexpected windfalls, you can pay the entire tax in the instalment immediately following the event, rather than spreading it across all four.

## How to calculate and pay

1. Estimate your total income for the year: salary, business, capital gains, interest, rental.
2. Compute tax using the applicable slab rates under the regime you have chosen.
3. Subtract TDS already deducted by employers, banks and others.
4. If the balance is ₹10,000 or more, pay it through **e-Pay Tax** on the income tax e-filing portal and choose advance tax as the payment type.

Our [Income Tax calculator](/calculators/income-tax) helps you estimate the liability.

## Interest penalties for non-payment

- **Section 234B**: if you pay less than 90% of the assessed tax as advance tax by 31 March, simple interest at 1% per month is charged on the shortfall from April until the date of assessment.
- **Section 234C**: if you miss or short-pay any of the four quarterly instalments, interest at 1% per month is charged on the deficit for three months per instalment.

For example, if you should have paid ₹40,000 by 15 December and paid nothing, Section 234C interest for that instalment is ₹40,000 x 1% x 3 months = ₹1,200. These section numbers are from the 1961 Act; the Income-tax Act, 2025 carries the same charges under new numbers.

## Common mistakes

- **Ignoring capital gains mid-year.** A large stock sale in October can trigger an advance tax obligation by 15 December that many people miss.
- **Relying entirely on TDS.** If your interest income, freelance receipts or rental income are substantial, TDS alone may not cover your total liability.
- **Paying the wrong assessment year.** Payments for April 2026 to March 2027 belong to tax year 2026-27. If you pick the wrong year on the challan, the credit goes to the wrong return.

Track your advance tax payments against [Form 26AS](/glossary/form-26as) to ensure every challan has been credited before you file your [ITR](/glossary/itr).`,
    faq: [
      {
        q: "How do I pay advance tax online?",
        a: "Open e-Pay Tax on the income tax e-filing portal, enter your PAN, choose income tax and then advance tax, and pay by net banking, UPI or debit card. Keep the challan receipt and check that the payment appears in your AIS.",
      },
      {
        q: "Is advance tax required under the new tax regime?",
        a: "Yes. The ₹10,000 limit and the four due dates are the same in both regimes. Only the tax calculation differs.",
      },
    ],
    related: ["tds", "capital-gains", "itr", "form-26as", "section-80c"],
    relatedHref: "/calculators/income-tax",
    relatedLabel: "Income Tax Calculator",
  },
  {
    slug: "liquid-fund",
    term: "Liquid Fund",
    category: "Investing",
    short:
      "A liquid fund is a debt mutual fund that invests in securities maturing within 91 days. You usually get your money back the next working day.",
    bodyMarkdown: `A liquid fund is a type of [debt fund](/glossary/debt-fund) that invests only in money-market and debt securities with a residual maturity of up to 91 days. Treasury bills, commercial paper, certificates of deposit and short-term government securities are the typical holdings. The short maturity keeps interest-rate sensitivity very low, and the credit quality is usually high.

## Why liquid funds exist

A [fixed deposit](/glossary/fixed-deposit) charges a penalty if you break it early, and a savings account usually pays less. A liquid fund sits between the two. It often earns more than a savings account and lets you withdraw within one working day, sometimes the same day for small amounts.

This makes it useful for three things:
- Parking money you will need within a few weeks or months.
- Building or holding an [emergency fund](/glossary/emergency-fund).
- A staging area before deploying into equity via an [STP](/glossary/stp).

## How redemption works

SEBI mandates that liquid fund redemption requests submitted before the cut-off time are processed the next working day (T+1). Several fund houses offer instant redemption of up to ₹50,000 per day per fund through IMPS, credited within minutes, even on holidays.

There is no exit load on most liquid funds after seven days. Some funds levy a graded exit load for the first seven days to discourage overnight parking.

## Risks, despite the low profile

Liquid funds are low-risk, not no-risk.

- **Credit risk.** If a commercial paper issuer defaults, the [NAV](/glossary/nav) can drop. This happened in 2019 with a few liquid funds holding papers from troubled NBFCs.
- **Interest-rate risk.** It is minimal because of the 91-day cap, but not zero.
- **Not capital-guaranteed.** Unlike a bank deposit, there is no deposit insurance. SEBI regulation and portfolio quality are the safeguards, not a guarantee.

## Taxation

Gains from liquid funds are added to your income and taxed at your income tax slab rate, regardless of the holding period. There is no indexation benefit for debt funds purchased from 1 April 2023 onwards. This narrows the post-tax advantage over a savings account, so compare net returns before parking large sums.

## Liquid fund vs savings account

| Feature | Liquid fund | Savings account |
| --- | --- | --- |
| Return | Moves with short-term interest rates, not fixed | Set by the bank |
| Liquidity | T+1 or instant up to ₹50,000 | Instant |
| Risk | Very low, but NAV can dip | Deposit insurance up to ₹5 lakh |
| Tax | Slab rate on gains | Slab rate; in the old regime, up to ₹10,000 a year is deductible under 80TTA |

For an emergency fund, many advisers suggest keeping one to two months of expenses in a savings account and the rest in a liquid fund for the marginal return pickup. Use our [FD calculator](/calculators/fd) to compare fixed-deposit alternatives.`,
    faq: [
      {
        q: "Are liquid funds better than fixed deposits?",
        a: "For money you might need at short notice, liquid funds are more flexible because there is no premature withdrawal penalty after the initial seven days. However, an FD offers a guaranteed return and deposit insurance up to ₹5 lakh. The choice depends on your need for flexibility versus certainty.",
      },
    ],
    related: ["debt-fund", "emergency-fund", "fixed-deposit", "mutual-fund", "stp", "nav", "gilt-fund"],
    relatedHref: "/calculators/fd",
    relatedLabel: "FD Calculator",
  },
  {
    slug: "debt-fund",
    term: "Debt Fund",
    category: "Investing",
    short:
      "A debt fund is a mutual fund that invests in bonds and other fixed-income securities. It usually moves less than an equity fund, but can lose value.",
    bodyMarkdown: `A debt fund is a [mutual fund](/glossary/mutual-fund) that invests primarily in fixed-income instruments: government securities, corporate bonds, treasury bills, commercial paper and debentures. Returns come from two sources: the interest (coupon) earned on the holdings and changes in the market price of the bonds themselves.

## Why people invest in debt funds

- **Lower volatility than equity.** A debt fund usually moves far less in a month than an equity fund.
- **Better liquidity than a fixed deposit.** You can redeem most debt funds within one to two working days, without the premature withdrawal penalty of an [FD](/glossary/fixed-deposit).
- **Variety of risk-return profiles.** From overnight funds that hold one-day papers to long-duration funds that bet on falling interest rates, debt funds cover a wide range.

## Types of debt funds

| Category | Typical holding maturity | Risk level |
| --- | --- | --- |
| Overnight fund | 1 day | Very low |
| [Liquid fund](/glossary/liquid-fund) | Up to 91 days | Low |
| Ultra-short / low-duration | 3-12 months | Low to moderate |
| Short-duration | 1-3 years | Moderate |
| Medium / long-duration | 3-7+ years | Higher |
| [Gilt fund](/glossary/gilt-fund) | Government securities, various | Interest-rate sensitive |
| Credit-risk fund | Lower-rated corporate bonds | Higher credit risk |

## How interest rates affect debt funds

Bond prices move inversely to interest rates. When the RBI cuts rates, existing bonds with higher coupons become more valuable, and the fund's [NAV](/glossary/nav) rises. When rates rise, bond prices fall and the NAV dips. Longer-duration funds are more sensitive to this effect than short-duration ones.

If you park money in a long-duration fund just before a rate-hiking cycle, you can suffer meaningful losses, even though the fund holds "safe" bonds.

## Credit risk: the other dimension

A corporate bond fund yielding more than a government bond fund is not offering a gift. The extra yield compensates for the risk that the issuer might default. When an NBFC or a corporate issuer is downgraded, the bonds it issued lose market value instantly, and every fund holding those bonds sees its NAV drop.

The safest debt funds hold only government securities or the highest-rated corporate papers. Higher-yield credit-risk funds can fall sharply and should not be treated as FD substitutes.

## Taxation from FY 2023-24

Gains on debt funds held for any duration are now taxed at your income tax slab rate. The earlier distinction between short-term and long-term capital gains, with indexation benefit for holdings beyond three years, was removed for most debt funds purchased from 1 April 2023 onwards. Tax on a debt fund is now close to tax on an FD, except that you pay it only when you sell.

## When to use debt funds

- As part of [asset allocation](/glossary/asset-allocation), to provide stability alongside equity holdings.
- For goals one to three years away where equity is too volatile.
- To hold surplus cash through a [liquid fund](/glossary/liquid-fund) or [STP](/glossary/stp).
- For [emergency fund](/glossary/emergency-fund) parking.

Compare potential returns against guaranteed FD rates using our [FD calculator](/calculators/fd).`,
    faq: [
      {
        q: "What is the difference between a debt fund and a fixed deposit?",
        a: "An FD guarantees a fixed return and comes with deposit insurance up to ₹5 lakh. A debt fund offers market-linked returns that can be higher or lower than an FD, with better liquidity and no premature withdrawal penalty. Debt funds carry both interest-rate and credit risk that FDs do not.",
      },
    ],
    related: ["liquid-fund", "gilt-fund", "fixed-deposit", "mutual-fund", "asset-allocation", "nav"],
    relatedHref: "/calculators/fd",
    relatedLabel: "FD Calculator",
  },
  {
    slug: "sukanya-samriddhi",
    term: "Sukanya Samriddhi Yojana",
    category: "Investing",
    short:
      "Sukanya Samriddhi Yojana is a government savings account for a girl below 10. It pays 8.2% tax-free interest and matures 21 years after opening.",
    bodyMarkdown: `Sukanya Samriddhi Yojana (SSY) is a government savings account that a parent or guardian opens for a girl below 10. It pays **8.2% a year** for October to December 2026. You can deposit ₹250 to ₹1.5 lakh a year for 15 years, and the account matures 21 years after opening, free of tax.

## Eligibility and rules

- The account can be opened for a girl child below 10 years of age.
- Only one account per girl child; maximum two accounts per family (exception for twins/triplets).
- Minimum annual deposit: ₹250. Maximum: ₹1.5 lakh per financial year.
- Deposit period: first 15 years from the date of opening. The account continues to earn interest for the remaining 6 years even without deposits.
- Maturity: 21 years from the date of opening, or on the marriage of the girl after she turns 18, whichever is earlier.

## Interest rate

The rate is notified quarterly by the Ministry of Finance, like [PPF](/glossary/ppf). It is 8.2% for October to December 2026, against 7.1% for PPF. The rate can change every quarter, and the new rate then applies to your whole balance.

## Tax treatment: EEE

Like PPF, Sukanya Samriddhi enjoys Exempt-Exempt-Exempt status:
- **Deposit**: qualifies for [Section 80C](/glossary/section-80c) deduction up to ₹1.5 lakh per year under the old regime.
- **Interest**: not taxable during the holding period.
- **Maturity**: the entire withdrawal is tax-free.

## Partial withdrawal

From the year the girl turns 18, or after she passes the 10th standard, a partial withdrawal of up to 50% of the balance at the end of the preceding financial year is allowed for higher education expenses. Only one withdrawal is permitted for this purpose.

## Premature closure

Premature closure is allowed in limited circumstances:
- Death of the account holder (the girl child).
- Extreme compassionate grounds such as life-threatening illness.
- Change in the residency status of the girl child.

The account **cannot** be closed early simply because the parent needs the money. This illiquidity is by design, the same logic that makes [PPF](/glossary/ppf) effective for long-term saving.

## Sukanya Samriddhi example

Depositing ₹1,50,000 at the start of each year for 15 years puts in ₹22.5 lakh. If the rate stayed at 8.2% for all 21 years, the account would grow to about **₹71.8 lakh**, tax free. A lower rate in later years would give less. Try your own deposit in the [Sukanya Samriddhi calculator](/calculators/sukanya-samriddhi), or read the [Sukanya Samriddhi guide](/blog/sukanya-samriddhi-yojana-guide) for how to open the account.`,
    faq: [
      {
        q: "What happens if I do not deposit the minimum amount in a year?",
        a: "If the ₹250 minimum is not deposited in any financial year, the account is treated as a default account. It can be revived by paying the minimum deposit for each defaulted year along with a penalty of ₹50 per year. The account continues to earn interest even during the default period.",
      },
      {
        q: "Can the girl child operate the Sukanya Samriddhi account herself?",
        a: "Yes. Once the girl turns 18, she can operate the account herself. Until then, the account is managed by the parent or legal guardian who opened it. Partial withdrawal for higher education is also available from the year she turns 18.",
      },
      {
        q: "Is Sukanya Samriddhi better than PPF?",
        a: "For a daughter below 10, SSY pays more: 8.2% against 7.1% for PPF in October to December 2026. Both are tax free. PPF is open to anyone and matures in 15 years, while SSY runs for 21 years.",
      },
    ],
    related: ["ppf", "section-80c", "elss", "sip", "fixed-deposit"],
    relatedHref: "/calculators/sukanya-samriddhi",
    relatedLabel: "Sukanya Samriddhi Calculator",
  },
  {
    slug: "atal-pension",
    term: "Atal Pension Yojana",
    category: "Investing",
    short:
      "Atal Pension Yojana (APY) is a government pension scheme that guarantees ₹1,000 to ₹5,000 a month from age 60. You can join between 18 and 40.",
    bodyMarkdown: `Atal Pension Yojana (APY) is a government pension scheme that guarantees ₹1,000 to ₹5,000 a month from age 60 for life. Any Indian citizen aged 18 to 40 with a savings account can join, unless they pay income tax. It was launched in 2015 mainly for workers without a pension from an employer.

## How it works

You choose a guaranteed monthly pension of ₹1,000, ₹2,000, ₹3,000, ₹4,000 or ₹5,000, payable from age 60 until death. The monthly contribution depends on your age at entry and the pension amount you choose.

| Entry age | Monthly contribution for ₹5,000 pension |
| --- | --- |
| 18 years | ₹210 |
| 25 years | ₹376 |
| 30 years | ₹577 |
| 35 years | ₹902 |
| 40 years | ₹1,454 |

The younger you start, the less you pay each month. Contributions are auto-debited from your bank account monthly, quarterly or half-yearly.

## Eligibility

- Indian citizen between 18 and 40 years of age.
- Must have a savings bank account and a linked mobile number.
- Not an income tax payer (from October 2022, existing income tax payers at the time of application are ineligible to join).

## The pension guarantee

The pension amount is guaranteed by the Government of India. If the accumulated corpus generates returns higher than the guaranteed pension, the subscriber gets a higher pension. If returns fall short, the government makes up the difference. This guarantee is what distinguishes APY from market-linked products like NPS.

## What happens after 60

- The subscriber receives the chosen pension amount every month.
- On the subscriber's death, the spouse receives the same pension for life.
- On the death of both, the nominee receives the accumulated corpus.

## Premature exit

You can close APY before 60. You get back your own contributions with the net income earned on them, after account charges. Any government co-contribution is not paid out. On death or a listed terminal illness, the full accumulated amount is paid.

## Tax benefit

Contributions to APY qualify for deduction under [Section 80CCD(1B)](/glossary/section-80c), which provides an additional ₹50,000 deduction over and above the ₹1.5 lakh limit of Section 80C. This benefit is available under the old tax regime.

## APY example

A 25-year-old who picks the ₹5,000 pension pays ₹376 a month for 35 years, or ₹1,57,920 in total. From 60, the pension is ₹60,000 a year for life. The pension does not rise with inflation, so ₹5,000 will buy much less in 35 years than it does today. People who pay income tax cannot join, and can look at [NPS](/glossary/nps) instead. The [NPS calculator](/calculators/nps) shows how a market-linked pension might grow. The [Atal Pension Yojana guide](/blog/atal-pension-yojana-guide) covers how to apply.`,
    faq: [
      {
        q: "Is APY better than NPS?",
        a: "APY guarantees a small pension of up to ₹5,000 a month. NPS has no guarantee and no upper limit on contributions. Income tax payers can join NPS but not APY.",
      },
    ],
    related: ["nps", "epf", "section-80c", "gratuity", "annuity"],
    relatedHref: "/calculators/nps",
    relatedLabel: "NPS Calculator",
  },
  {
    slug: "senior-citizen-savings",
    term: "Senior Citizens Savings Scheme",
    category: "Investing",
    short:
      "SCSS is a government deposit scheme for people aged 60 and above. It pays 8.2% a year every quarter, on up to ₹30 lakh, for five years.",
    bodyMarkdown: `The Senior Citizens Savings Scheme (SCSS) is a government deposit for people aged 60 and above, sold at post offices and banks. It pays **8.2% a year** for deposits made in October to December 2026, with interest paid every quarter. One person can deposit up to ₹30 lakh for five years, and the rate stays fixed for that term.

## Eligibility

- Indian residents aged 60 years or above.
- Retired defence personnel aged 50 or above, and retired civilians aged 55 or above who open the account within three months of receiving retirement benefits, can also subscribe.
- Individuals who have taken VRS at 55 or above are eligible subject to conditions.
- NRIs and HUFs are not eligible.

## Key features

| Feature | Detail |
| --- | --- |
| Minimum deposit | ₹1,000 |
| Maximum deposit | ₹30 lakh (raised from ₹15 lakh in Budget 2023) |
| Tenure | 5 years, extendable in blocks of 3 years |
| Interest rate | 8.2% for October to December 2026 |
| Interest payout | Quarterly, credited to bank account |
| Tax deduction | Up to ₹1.5 lakh under Section 80C (old regime) |

## Interest and taxation

The interest is paid quarterly and is fully taxable. If your interest from one bank or post office is more than ₹1,00,000 in a year, [TDS](/glossary/tds) at 10% is deducted. The limit for people below 60 is ₹50,000.

If your total tax for the year will be nil, you can give the bank a declaration so that no TDS is cut. This was Form 15H and is Form 121 from 1 April 2026.

The deposit itself qualifies for [Section 80C](/glossary/section-80c) deduction, but only under the old tax regime.

## Premature withdrawal

Withdrawal is permitted after one year, with the following penalties:
- Before 2 years: 1.5% of the deposit is deducted.
- After 2 years but before 5 years: 1% of the deposit is deducted.

These are relatively mild penalties compared to the benefit of the higher rate, but the scheme is most effective when held to maturity.

## Extension

After five years, you can extend in blocks of three years. Apply within one year of maturity. The extended deposit earns the rate prevailing at the time of extension. If you do not extend, the maturity amount earns the post-office savings account rate, which is much lower.

## SCSS interest example

A deposit of ₹30,00,000 at 8.2% earns ₹2,46,000 a year, paid as **₹61,500 every quarter**. A couple who are both 60 or older can each deposit ₹30 lakh. SCSS interest is not compounded, because it is paid out. Use the [SCSS calculator](/calculators/scss) for other amounts, and read the [SCSS guide](/blog/senior-citizen-savings-scheme-2026) for how to open an account.`,
    faq: [
      {
        q: "Is SCSS better than a bank fixed deposit for senior citizens?",
        a: "Compare the rates on the day. SCSS pays 8.2% for October to December 2026, backed by the government, but only up to ₹30 lakh and for five years. A bank FD lets you choose the term and has deposit insurance of up to ₹5 lakh per bank.",
      },
    ],
    related: ["fixed-deposit", "ppf", "section-80c", "annuity", "debt-fund", "tds"],
    relatedHref: "/calculators/scss",
    relatedLabel: "SCSS Calculator",
  },
  {
    slug: "itr",
    term: "Income Tax Return (ITR)",
    category: "Tax",
    short:
      "An income tax return (ITR) is the form you file each year to report income, deductions and tax paid. For most salaried people it is due by 31 July.",
    bodyMarkdown: `An income tax return (ITR) is the form you file with the Income Tax Department after each financial year. It reports your income, the deductions you claim and the tax you have already paid through [TDS](/glossary/tds), [advance tax](/glossary/advance-tax) or self-assessment tax. The Department uses it to assess whether you owe more tax or are due a refund.

## Who must file an ITR

Filing is mandatory if any of these apply:
- Your gross total income before deductions exceeds the basic exemption limit: ₹4,00,000 in the new regime, or ₹2,50,000 in the old regime for people below 60. This applies even if the Section 87A rebate brings your tax to zero.
- You want to claim a tax refund.
- You have assets or financial interests outside India.
- You have deposited more than ₹1 crore in a current account, spent more than ₹2 lakh on foreign travel, or paid more than ₹1 lakh in electricity bills during the year.
- Your TDS/TCS credit exceeds ₹25,000 in a year.

Even if not mandatory, filing a nil return creates a clean record and is often needed for visa applications, loan approvals and address proof.

## ITR forms

| Form | Who files it |
| --- | --- |
| ITR-1 (Sahaj) | Residents with income up to ₹50 lakh from salary, house property and other sources such as interest |
| ITR-2 | Individuals with capital gains, income above ₹50 lakh, or foreign income or assets |
| ITR-3 | Individuals with business or professional income |
| ITR-4 (Sugam) | Individuals opting for presumptive taxation under Sections 44AD/44ADA |

Most salaried employees with straightforward finances file ITR-1 or ITR-2.

## Key documents you need

- [Form 16](/glossary/form-16) from your employer.
- [Form 26AS](/glossary/form-26as) and Annual Information Statement (AIS) from the Income Tax portal.
- Bank interest certificates and [TDS](/glossary/tds) certificates (Form 16A).
- Proof of investments for [Section 80C](/glossary/section-80c), [80D](/glossary/section-80d) and other deductions.
- [Capital gains](/glossary/capital-gains) statements from brokers and mutual fund houses.

## ITR due dates

ITR due dates depend on the form you file. These are the dates for income of FY 2025-26 (assessment year 2026-27):

| Return | Due date |
| --- | --- |
| ITR-1 and ITR-2 | 31 July 2026 |
| ITR-3 and ITR-4, no audit | 31 August 2026 |
| Belated return | 31 December 2026 |
| Revised return | 31 March 2027 |

Filing late costs a fee of up to ₹5,000, or up to ₹1,000 if your total income is ₹5 lakh or less, plus 1% a month interest on unpaid tax. For tax year 2026-27, the ITR-1 and ITR-2 due date is 31 July 2027 unless it is extended.

## The filing process

1. Log in to the Income Tax e-filing portal.
2. Select the correct ITR form and assessment year.
3. Pre-filled data from Form 26AS, AIS and TIS will auto-populate many fields. Verify each item.
4. Add income, deductions and tax payments not captured in the pre-fill.
5. Compute and pay any remaining tax via self-assessment challan.
6. Submit and e-verify using Aadhaar OTP, net banking or a signed ITR-V.

## Common mistakes

- **Not reconciling Form 26AS.** If your return shows different TDS figures than what is on the portal, you will get a demand notice.
- **Forgetting to report all bank interest.** The AIS lists every interest credit across all your accounts, and the Department sees it.
- **Not disclosing capital gains from equity or mutual fund redemptions.** Brokers report these separately and the Department cross-matches.

Use our [Income Tax calculator](/calculators/income-tax) to estimate your liability before filing.`,
    faq: [
      {
        q: "What happens if I file ITR late?",
        a: "You can file a belated return up to 31 December. You pay a late fee of up to ₹5,000, or ₹1,000 if total income is ₹5 lakh or less, and interest at 1% a month on unpaid tax. You also cannot carry forward capital or business losses, and you can no longer choose the old tax regime for that year.",
      },
      {
        q: "How do I e-verify my income tax return?",
        a: "The easiest method is Aadhaar OTP: the portal sends an OTP to your Aadhaar-linked mobile number. You can also verify via net banking, bank account EVC, demat account EVC or by sending a signed physical ITR-V to CPC Bengaluru within 30 days. E-verification completes the filing process.",
      },
    ],
    related: ["form-16", "tds", "form-26as", "advance-tax", "pan-card", "tax-loss-harvesting"],
    relatedHref: "/calculators/income-tax",
    relatedLabel: "Income Tax Calculator",
  },
  {
    slug: "pan-card",
    term: "PAN Card",
    category: "Tax",
    short:
      "PAN is a ten-character Permanent Account Number issued by the Income Tax Department. You need it to file returns, open a demat account or invest.",
    bodyMarkdown: `PAN, or Permanent Account Number, is a unique ten-character code issued by the Income Tax Department of India. Every individual, company, partnership, trust or entity that pays or receives taxable income needs one. The physical laminated card, commonly called the PAN card, carries your name, date of birth, photograph and PAN, and doubles as a widely accepted identity document.

## Structure of a PAN

A PAN follows the format ABCDE1234F:
- Characters 1-3: alphabetic series.
- Character 4: holder type (P for individual, C for company, H for HUF, F for firm, etc.).
- Character 5: first letter of the holder's surname.
- Characters 6-9: sequential four-digit number.
- Character 10: check letter.

## Why PAN is essential

PAN is mandatory for:
- Filing an [income tax return](/glossary/itr).
- Opening a bank account or demat account.
- Large transactions, such as buying property above the notified limit. From 1 April 2026, PAN is needed for cash deposits totalling ₹10 lakh or more in a year; the earlier rule was ₹50,000 in a day.
- [TDS](/glossary/tds) deduction and [Form 26AS](/glossary/form-26as) credit matching.
- Starting a [SIP](/glossary/sip) or investing in [mutual funds](/glossary/mutual-fund).
- Applying for a credit card or loan.

Without quoting your PAN, TDS is deducted at the higher rate of 20% instead of the applicable rate. PAN is also the key that links all your financial transactions across banks, brokerages and the tax department.

## PAN and Aadhaar linkage

The government has mandated linking PAN with Aadhaar for most individual taxpayers. An unlinked PAN becomes inoperative: TDS is deducted at the higher rate, refunds are not processed, and the card cannot be used for financial transactions. Check and complete the linkage on the Income Tax e-filing portal.

## How to apply

- **New PAN**: apply online through the Protean (formerly NSDL) or UTIITSL portal. Indian individuals use Form 93, which replaced Form 49A from 1 April 2026.
- **Correction or reprint**: apply for changes in name, address or other details using the same portals. An e-PAN with updated details can be downloaded in minutes.
- **Instant e-PAN**: available free on the Income Tax e-filing portal for individuals with a valid Aadhaar. The digital PAN is legally equivalent to the physical card.

## PAN for NRIs

PAN is required for NRIs who earn taxable income in India, such as rental income, [capital gains](/glossary/capital-gains) from Indian investments or interest from an NRO [fixed deposit](/glossary/fixed-deposit).

## Common issues

- **Duplicate PAN**: holding more than one PAN is illegal and attracts a penalty of ₹10,000 under Section 272B. If you have duplicates, surrender the extra one through the Protean or UTIITSL portal.
- **PAN not linked with Aadhaar**: results in the PAN becoming inoperative. Complete the linkage online and pay the applicable fee if the deadline has passed.
- **Incorrect details on PAN card**: apply for a correction before filing your ITR, because mismatched names between PAN and Aadhaar cause processing delays.`,
    faq: [
      {
        q: "How do I apply for a PAN card online?",
        a: "If you have Aadhaar, use Instant e-PAN on the income tax e-filing portal. It is free and takes a few minutes. For a printed card, apply on the Protean or UTIITSL website and pay the fee shown there.",
      },
    ],
    related: ["itr", "tds", "form-26as", "form-16", "cibil-score"],
    relatedHref: "/calculators/income-tax",
    relatedLabel: "Income Tax Calculator",
  },
  // -- Replacements for already-existing requested terms --------------------
  {
    slug: "ulip",
    term: "ULIP",
    category: "Investing",
    short:
      "A ULIP is a life insurance policy that also invests part of your premium in equity or debt funds. It has a five-year lock-in and several charges.",
    bodyMarkdown: `A ULIP, or Unit Linked Insurance Plan, is a life insurance policy that also invests part of your premium in equity or debt funds. It has a five-year lock-in. Part of your premium pays for life cover, part covers charges, and the rest is invested in equity, debt or balanced fund options of your choosing. The policy value fluctuates with market performance, unlike a traditional endowment plan that guarantees a sum.

## How a ULIP works

When you pay a premium, the insurer deducts charges, including mortality charge for the life cover, fund management charge, policy administration charge and premium allocation charge, and invests the remainder in the fund option you selected. You can usually switch between fund options a few times a year without charge.

The policy has a minimum lock-in of **5 years**, during which you cannot surrender or withdraw fully. After the lock-in you can make partial withdrawals or surrender the policy and receive the fund value.

## Charges to understand

| Charge | What it is |
| --- | --- |
| Premium allocation | Deducted upfront from each premium, often 2-5% in year one, lower later |
| Fund management | Annual charge on the fund value, capped at 1.35% by IRDAI |
| Mortality | Cost of the life cover, deducted monthly by cancelling units |
| Policy administration | Flat monthly fee |
| Switching | Free for a few switches per year; fee thereafter |

The cumulative impact of these charges, especially in the early years, is the primary reason ULIPs have drawn criticism. A significant portion of premiums in the first few years goes to charges rather than investment.

## ULIP vs mutual fund plus term insurance

The standard advice is that buying a pure [term insurance](/glossary/term-insurance) policy for life cover and investing separately in a [mutual fund](/glossary/mutual-fund) via [SIP](/glossary/sip) is cheaper and more flexible than a ULIP. The reasons:
- Term insurance premiums are a fraction of ULIP premiums for the same cover.
- Mutual fund [expense ratios](/glossary/expense-ratio) are typically lower than ULIP fund management charges, especially for [index funds](/glossary/index-fund).
- Mutual funds offer unrestricted liquidity after any exit-load period, versus a 5-year lock-in.

## Tax treatment

- **Premiums** qualify for [Section 80C](/glossary/section-80c) deduction up to ₹1.5 lakh under the old regime.
- **Maturity proceeds** are tax-free under Section 10(10D) if the annual premium does not exceed ₹2.5 lakh (for policies issued after 1 February 2021).
- **Death benefit** is always tax-free.
- For high-premium ULIPs (above ₹2.5 lakh), maturity gains are taxed as [capital gains](/glossary/capital-gains).

## When a ULIP might make sense

If you are a disciplined investor with a 10+ year horizon, want tax-free maturity and will stay under ₹2.5 lakh of premium a year, a low-charge ULIP can compare well. Ask the insurer for the benefit illustration, which shows the return after charges.

For most people, the simpler approach of [term insurance](/glossary/term-insurance) plus a [SIP](/glossary/sip) in an equity mutual fund remains more transparent and cost-effective. Use our [SIP calculator](/calculators/sip) to model the investment component separately.`,
    faq: [
      {
        q: "Are ULIP returns guaranteed?",
        a: "No. ULIP returns are market-linked and depend on the performance of the fund option you choose. The investment value can go up or down. Only the death benefit has a guaranteed minimum sum assured. Do not confuse a ULIP with a traditional endowment plan that offers guaranteed maturity value.",
      },
      {
        q: "Can I switch funds within a ULIP?",
        a: "Yes. Most ULIPs allow a certain number of free fund switches per year, typically four to six, between equity, debt and balanced options. Additional switches may attract a fee. This flexibility to shift between asset classes within the policy is one advantage ULIPs have over fixed traditional plans.",
      },
    ],
    related: ["term-insurance", "mutual-fund", "elss", "section-80c", "expense-ratio"],
    relatedHref: "/calculators/sip",
    relatedLabel: "SIP Calculator",
  },
  {
    slug: "nsc",
    term: "NSC",
    category: "Investing",
    short:
      "NSC is a five-year government savings certificate sold at post offices. It pays 7.7% a year, compounded yearly, with the full amount paid at the end.",
    bodyMarkdown: `The National Savings Certificate (NSC) is a five-year government savings certificate sold at post offices. It pays **7.7% a year** for October to December 2026, and the rate is locked on the day you buy. Interest compounds yearly and is paid with your money at the end. The investment counts towards the [Section 80C](/glossary/section-80c) limit in the old regime.

## Key features

| Feature | Detail |
| --- | --- |
| Minimum investment | ₹1,000 (multiples of ₹100) |
| Maximum investment | No upper limit |
| Tenure | 5 years |
| Interest rate | 7.7% for October to December 2026, fixed at purchase |
| Compounding | Annual, but paid at maturity |
| Tax deduction | Section 80C up to ₹1.5 lakh (old regime) |

## How interest works

Interest is compounded annually but is not paid out each year. Instead, it accumulates and is paid along with the principal at the end of 5 years. This means you do not receive any cash flow during the holding period.

For example, ₹1,00,000 invested at 7.7% for 5 years grows to ₹1,44,903 at maturity. The [NSC calculator](/calculators/nsc) works this out for any amount.

## How NSC interest is taxed

The interest that accrues each year is taxable as income in that year, but the accrued interest for years 1 through 4 is also eligible for re-investment as a fresh Section 80C deduction. Only the interest accruing in the final year is purely taxable without any 80C offset.

This creates a partial loop: you claim 80C on the original investment, then claim 80C again on the interest deemed reinvested in subsequent years, up to the ₹1.5 lakh ceiling each year.

## NSC vs PPF vs FD

| Feature | NSC | [PPF](/glossary/ppf) | [FD](/glossary/fixed-deposit) |
| --- | --- | --- | --- |
| Lock-in | 5 years | 15 years | Flexible |
| Interest rate | ~7.7% | ~7.1% | 6-7% (varies) |
| Tax on interest | Slab rate (with 80C offset) | Exempt | Slab rate |
| Maturity taxation | Taxable | Exempt | N/A |
| Section 80C | Yes | Yes | Yes (5-yr tax-saver FD) |

NSC offers a higher rate than PPF with a much shorter lock-in, but PPF's tax-free interest makes its after-tax return competitive for those in higher tax brackets. An [FD](/glossary/fixed-deposit) offers liquidity but no special tax advantage.

## Who NSC suits

- Taxpayers in lower tax brackets who benefit more from the higher pre-tax rate than the tax-free status of PPF.
- Investors who want a defined 5-year savings commitment with a government guarantee.
- Those who have exhausted their PPF contribution limit and want additional Section 80C instruments.

NSC can be bought at any India Post branch or through internet banking with select banks. No demat account is required.

In the new tax regime there is no 80C deduction, so NSC interest is simply taxed at your slab rate.`,
    faq: [
      {
        q: "Can I withdraw NSC before 5 years?",
        a: "Premature encashment is allowed only in exceptional circumstances such as death of the holder, forfeiture by a court order, or a pledge by a gazetted officer. You cannot withdraw simply because you need the money. Plan for the full 5-year lock-in before investing.",
      },
      {
        q: "Is NSC better than a tax-saver fixed deposit?",
        a: "NSC typically offers a slightly higher interest rate than most 5-year tax-saver FDs and carries a government guarantee. However, a tax-saver FD at a bank offers deposit insurance up to ₹5 lakh. NSC also has the reinvestment 80C angle on accrued interest. Both have the same 5-year lock-in.",
      },
    ],
    related: ["ppf", "fixed-deposit", "section-80c", "recurring-deposit", "senior-citizen-savings"],
    relatedHref: "/calculators/nsc",
    relatedLabel: "NSC Calculator",
  },
  {
    slug: "new-tax-regime",
    term: "New Tax Regime",
    category: "Tax",
    short:
      "The new tax regime is India's default income tax system. For FY 2026-27, taxable income up to ₹12 lakh, or salary up to ₹12.75 lakh, has no tax.",
    bodyMarkdown: `The new tax regime is India's **default** income tax system, with lower slab rates and fewer deductions than the old one. For FY 2026-27 a resident with taxable income up to **₹12 lakh** pays no tax, because of the Section 87A rebate. For a salaried person that is a salary of **₹12.75 lakh**. In return you give up most deductions, such as [Section 80C](/glossary/section-80c), [Section 80D](/glossary/section-80d), [HRA](/glossary/hra), and home loan interest on self-occupied property.

## New tax regime slab rates for FY 2026-27

| Taxable income | Tax rate |
| --- | --- |
| Up to ₹4,00,000 | Nil |
| ₹4,00,001 to ₹8,00,000 | 5% |
| ₹8,00,001 to ₹12,00,000 | 10% |
| ₹12,00,001 to ₹16,00,000 | 15% |
| ₹16,00,001 to ₹20,00,000 | 20% |
| ₹20,00,001 to ₹24,00,000 | 25% |
| Above ₹24,00,000 | 30% |

A 4% cess is added to the tax. The Section 87A rebate cancels the tax on taxable income up to ₹12,00,000. Just above that, marginal relief limits your tax to the amount by which income exceeds ₹12 lakh. The rebate does not cover tax on income taxed at special rates, such as [capital gains](/glossary/capital-gains) on shares.

## What you keep in the new regime

- [Standard deduction](/glossary/standard-deduction) of ₹75,000 for salaried employees and pensioners.
- Employer's contribution to [NPS](/glossary/nps) under Section 80CCD(2) (up to 14% of Basic + DA).
- Employer's contribution to [EPF](/glossary/epf), within the ₹7.5 lakh combined yearly limit for EPF, NPS and superannuation.
- Family pension deduction up to ₹25,000.
- Interest on home loan for a let-out property (not self-occupied).
- Exemption for voluntary retirement under Section 10(10C) and leave encashment under Section 10(10AA).

## What you lose

The deductions removed compared to the old regime:
- [Section 80C](/glossary/section-80c): [PPF](/glossary/ppf), [ELSS](/glossary/elss), [EPF](/glossary/epf), [NSC](/glossary/nsc), life insurance, tuition fees.
- [Section 80D](/glossary/section-80d): health insurance premiums.
- [HRA](/glossary/hra) exemption and LTA exemption.
- Home loan interest on self-occupied property (Section 24).
- Deductions under 80E (education loan interest), 80G (donations), 80TTA (savings interest).

## When the new regime is cheaper

The new regime is cheaper unless your old-regime deductions are large. This table shows the deductions you would need in the old regime, on top of its ₹50,000 standard deduction, to pay the same tax. It is for a salaried person below 60.

| Gross salary | New regime tax, with cess | Old-regime deductions needed to match |
| --- | --- | --- |
| ₹12,75,000 or less | ₹0 | Taxable income must fall to ₹5 lakh |
| ₹15,00,000 | ₹97,500 | About ₹5.44 lakh |
| ₹18,00,000 | ₹1,50,800 | About ₹6.42 lakh |
| ₹20,00,000 | ₹1,92,400 | About ₹7.09 lakh |
| ₹24,00,000 | ₹2,92,500 | About ₹7.88 lakh |

These deductions include [HRA](/glossary/hra), 80C, 80D, home loan interest and your own NPS contribution. Check your own figures in the [income tax calculator](/calculators/income-tax) or the [tax regime break-even table](/tax-regime-break-even).

## How to choose

- **Salaried employees** must declare their choice to the employer at the start of the financial year for TDS purposes. You can switch between regimes each year.
- **Business/professional income** taxpayers who opt for the new regime can switch back to the old regime only once in a lifetime.

## Important: the new regime is the default

If you do not explicitly opt for the old regime when filing your [ITR](/glossary/itr), you are automatically placed under the new regime. If you prefer the old regime, you must actively choose it when filing your return or inform your employer.`,
    faq: [
      {
        q: "Which regime is better for someone earning ₹15 lakh?",
        a: "On a ₹15 lakh salary, new-regime tax is ₹97,500 including cess. The old regime matches that only if your deductions, apart from the standard deduction, reach about ₹5.44 lakh. With less than that, the new regime costs less.",
      },
    ],
    related: ["standard-deduction", "section-80c", "section-80d", "hra", "itr", "form-16"],
    relatedHref: "/calculators/income-tax",
    relatedLabel: "Income Tax Calculator",
  },
  {
    slug: "form-26as",
    term: "Form 26AS",
    category: "Tax",
    short:
      "Form 26AS is a yearly statement of the TDS and TCS credited against your PAN. Check it against Form 16 before you file your income tax return.",
    bodyMarkdown: `Form 26AS is the Income Tax Department's yearly statement of tax credited against your [PAN](/glossary/pan-card). It lists the [TDS](/glossary/tds) deducted by employers, banks, tenants and clients, and tax collected at source (TCS). From tax year 2026-27 the statement is called **Form 168** under the Income-tax Rules, 2026. For FY 2025-26 and earlier it is still Form 26AS.

## What Form 26AS contains

Form 26AS shows, for each deductor, the name and TAN, the amount paid to you, the tax deducted and the tax deposited. It covers:

- TDS on salary, interest, rent, dividends and professional fees.
- TDS on a property sale or on rent paid by an individual.
- Tax collected at source (TCS), for example on foreign remittances.

[Advance tax](/glossary/advance-tax), self-assessment tax and refunds are now shown in the Annual Information Statement (AIS), so open both. For example, if [Form 16](/glossary/form-16) shows ₹97,500 of TDS but Form 26AS shows ₹73,125, one quarter of ₹24,375 has not been reported. Ask the employer to correct it before you file.

## Why it matters

When you file your [ITR](/glossary/itr), the Income Tax Department cross-verifies your claimed TDS and tax payments against Form 26AS. If the figures do not match, your return is flagged and you receive a demand notice. Reconciling your Form 26AS before filing is one of the most important pre-filing steps.

## Form 26AS vs AIS vs TIS

The government has progressively expanded tax information disclosure:
- **Form 26AS**: the tax credit statement, covering TDS and TCS.
- **AIS (Annual Information Statement)**: introduced in 2021, it adds details of mutual fund transactions, share trading, interest received, dividends, property purchases, foreign remittances and more.
- **TIS (Taxpayer Information Summary)**: a simplified, aggregated version of AIS showing derived figures like total interest income, total dividend income, etc.

For ITR filing, check all three. Form 26AS ensures your tax credits are correct. AIS ensures you have not missed reporting any income the Department already knows about.

## How to access Form 26AS

1. Log in to the Income Tax e-filing portal at incometax.gov.in.
2. Navigate to e-File > Income Tax Returns > View Form 26AS.
3. You are redirected to the TRACES portal where you can view or download the statement.

Many banks also link to Form 26AS from net banking.

## Common issues

- **TDS not reflecting**: if your employer or bank deducted TDS but it does not appear in 26AS, the deductor has not filed the TDS return. Follow up with them.
- **Mismatch in amounts**: could be due to a correction return by the deductor, or a timing difference. Wait for the deductor to file the revised return.
- **Old entries**: Form 26AS is available for multiple past years, useful when filing belated or revised returns.

Always download Form 26AS for the relevant financial year before you file. If there is a discrepancy between your [Form 16](/glossary/form-16) and Form 26AS, resolve it with your employer before submitting the return.`,
    faq: [
      {
        q: "Is Form 26AS available for previous years?",
        a: "Yes. Form 26AS is available on TRACES for multiple past financial years. This is useful when filing revised returns, responding to notices for earlier years, or verifying historical TDS credits. Access it through the Income Tax portal or your bank's net banking facility.",
      },
      {
        q: "Can Form 26AS be used as proof of TDS?",
        a: "Yes. Form 26AS is the official record of TDS credits against your PAN and is accepted as proof by the Income Tax Department. If there is a discrepancy between your Form 16 or Form 16A and Form 26AS, the Department relies on Form 26AS for processing your return.",
      },
    ],
    related: ["form-16", "tds", "itr", "pan-card", "advance-tax"],
    relatedHref: "/calculators/income-tax",
    relatedLabel: "Income Tax Calculator",
  },
  {
    slug: "stp",
    term: "STP (Systematic Transfer Plan)",
    category: "Investing",
    short:
      "An STP, or Systematic Transfer Plan, moves a fixed amount at regular intervals from one mutual fund to another in the same fund house.",
    bodyMarkdown: `A Systematic Transfer Plan is a facility offered by [mutual fund](/glossary/mutual-fund) houses that lets you move a fixed amount at regular intervals, typically monthly, from one scheme to another within the same fund house. The most common use case is parking a lump sum in a [liquid fund](/glossary/liquid-fund) and systematically transferring it into an equity fund.

## Why an STP exists

If you receive a large lump sum, say ₹10 lakh from a bonus, maturity or inheritance, investing it all into equity on one day exposes you to the risk of entering at a market high. An STP lets you:

1. Park the ₹10 lakh in a liquid or ultra-short fund.
2. Set up a monthly transfer of, say, ₹1 lakh into an equity fund.
3. Over 10 months, the money moves from safe to growth-oriented.

The money waiting in the liquid fund keeps earning a return, which is not fixed.

## STP vs SIP

Both invest fixed amounts into equity at regular intervals. The difference is the source of money:
- A [SIP](/glossary/sip) debits your bank account.
- An STP debits another mutual fund scheme.

An STP is essentially a SIP funded by a mutual fund instead of a bank account.

| Feature | SIP | STP |
| --- | --- | --- |
| Source of money | Bank account | Mutual fund (usually liquid/debt) |
| Interim return on waiting money | Savings account rate | Liquid/debt fund return |
| Use case | Regular income investing | Deploying a lump sum gradually |

## Tax implications

Each STP transfer is a redemption from the source scheme and a fresh purchase in the target scheme. If the source is a [debt fund](/glossary/debt-fund) or liquid fund, the redemption is a taxable event:
- Gains on debt funds are taxed at your slab rate (post April 2023 rules).
- If the source is an equity fund, short-term or long-term [capital gains](/glossary/capital-gains) tax applies depending on the holding period.

This is the one downside of STPs versus SIPs. Each transfer triggers a tax calculation on the source fund's gains, which adds complexity to your tax filing.

## How to set up an STP

1. Invest the lump sum in a liquid or debt fund at the fund house.
2. Set up an STP specifying the target equity fund, transfer amount, frequency (weekly, monthly, etc.) and duration.
3. The fund house executes the transfers automatically until the source fund is exhausted or the STP is cancelled.

## When an STP makes sense

- You have a windfall and want equity exposure but not all at once.
- You want the waiting money to earn more than a savings account.
- You are comfortable with the tax complexity on interim redemptions.

For regular monthly investing from salary, a plain [SIP](/glossary/sip) from your bank account is simpler and has no interim tax events. Use our [SIP calculator](/calculators/sip) to model the equity portion of your STP.`,
    faq: [
      {
        q: "How long should I run an STP?",
        a: "A common approach is 6 to 12 months to deploy a lump sum into equity. Longer STPs reduce timing risk further but leave more money earning the lower liquid-fund return. There is no perfect duration; match it to your comfort with market volatility and the size of the lump sum.",
      },
    ],
    related: ["sip", "liquid-fund", "mutual-fund", "lumpsum", "capital-gains", "debt-fund"],
    relatedHref: "/calculators/sip",
    relatedLabel: "SIP Calculator",
  },
  {
    slug: "tax-loss-harvesting",
    term: "Tax Loss Harvesting",
    category: "Investing",
    short:
      "Tax loss harvesting is the strategy of selling investments at a loss to offset capital gains and reduce your tax liability in India.",
    bodyMarkdown: `Tax loss harvesting means selling an investment that is at a loss so that the loss can be set off against [capital gains](/glossary/capital-gains) from other investments, reducing your overall tax liability. It is not about accepting permanent losses; you typically reinvest the proceeds in a similar but not identical asset to maintain your market exposure.

## How it works in India

Under the Income Tax Act, capital losses can be set off against capital gains in the same financial year, subject to these rules:

- **Short-term capital loss** can be set off against both short-term and long-term capital gains from any asset class.
- **Long-term capital loss** can be set off only against long-term capital gains.
- Unabsorbed capital losses can be **carried forward for up to 8 assessment years** and set off in future years, provided you file your [ITR](/glossary/itr) by the due date.

## A practical example

You hold two equity [mutual funds](/glossary/mutual-fund). Fund A has an unrealised gain of ₹2,00,000 and Fund B has an unrealised loss of ₹80,000. If you redeem both:
- Total long-term capital gains: ₹2,00,000.
- Set off with loss: ₹80,000.
- Net taxable LTCG: ₹1,20,000.
- After the ₹1,25,000 annual exemption for equity LTCG, taxable gain: nil.

Without the loss, you would pay 12.5% on ₹75,000 (₹2,00,000 minus the ₹1,25,000 exemption). That is ₹9,375, or **₹9,750 with 4% cess**, and it is what the harvest saves.

## The equity LTCG exemption angle

Equity mutual fund and stock gains up to ₹1,25,000 per year are exempt from long-term capital gains tax. A common year-end strategy is:

1. If you have equity holdings with gains above ₹1,25,000 that you plan to book, look for holdings with unrealised losses.
2. Sell the loss-making holdings before 31 March.
3. Set off the losses against the gains.
4. Reinvest the proceeds in a similar fund after a reasonable gap to avoid the transaction being treated as a sham.

## Watch out for wash sales

India does not have an explicit wash-sale rule like the US, but the [Income Tax Department](/glossary/itr) can disallow a loss if the same asset is sold and repurchased in a manner that suggests the transaction had no commercial substance other than generating a tax loss. To be safe:
- Wait a few days before reinvesting.
- Consider switching to a similar but different fund, such as moving from one [index fund](/glossary/index-fund) to another that tracks a different index.

## When harvesting makes sense

- At financial year-end when you can see your full capital gains picture.
- When you hold a poorly performing fund you were planning to exit anyway.
- When the tax saved exceeds the transaction costs (exit loads, [expense ratios](/glossary/expense-ratio), brokerage).

Tax loss harvesting is a tax management technique, not an investment strategy. It should never lead you to sell a good investment purely for the loss. Use our [Income Tax calculator](/calculators/income-tax) to estimate how much tax a harvested loss would actually save.`,
    faq: [
      {
        q: "Is tax loss harvesting legal in India?",
        a: "Yes. Selling an investment at a loss to offset capital gains is entirely legal under the Income Tax Act. The Act explicitly provides for set-off and carry-forward of capital losses. However, artificial transactions with no commercial substance other than generating losses can be questioned by the tax authorities.",
      },
      {
        q: "When is the best time for tax loss harvesting?",
        a: "Financial year-end, particularly February and March, is the most common period because you can see your full-year capital gains picture. However, you can harvest losses at any time during the year if a holding is in loss and you have realised or expect to realise gains in the same year.",
      },
    ],
    related: ["capital-gains", "mutual-fund", "index-fund", "itr", "elss"],
    relatedHref: "/calculators/capital-gains",
    relatedLabel: "Capital Gains Calculator",
  },
  {
    slug: "balanced-advantage-fund",
    term: "Balanced Advantage Fund",
    category: "Investing",
    short:
      "A balanced advantage fund is a mutual fund that raises or cuts its share of equity as the market changes. The rest is held in debt and arbitrage.",
    bodyMarkdown: `A Balanced Advantage Fund, also called a Dynamic Asset Allocation Fund, is a [mutual fund](/glossary/mutual-fund) that adjusts its mix of equity and debt holdings based on a predefined model, usually tied to market valuations. When equity markets look expensive by the fund's metric, it shifts more money into debt. When valuations look cheap, it increases equity exposure.

## How the dynamic allocation works

Each fund house uses its own model. Common approaches include:
- **Price-to-earnings (PE) ratio**: when the broad market PE exceeds a threshold, equity is reduced.
- **Price-to-book (PB) ratio**: similar logic using book values.
- **Composite models**: combinations of PE, PB, dividend yield and earnings growth.

The rebalancing happens at the fund manager's discretion, sometimes monthly, sometimes more frequently. You as the investor make no allocation decisions. The fund automates the buy-low-sell-high discipline that most investors struggle with.

## Typical allocation range

Most BAFs operate in a band of roughly 30% to 80% equity, with the remainder in debt and arbitrage positions. The arbitrage component, which is equity for tax purposes but carries almost no market risk, lets the fund maintain equity taxation even when its net equity exposure is reduced.

This is important: because of the arbitrage overlay, many BAFs are classified as equity-oriented for tax purposes, even when their actual market risk is moderate. This means:
- Gains held over one year qualify as long-term [capital gains](/glossary/capital-gains), taxed at 12.5% above the ₹1,25,000 exemption.
- Gains within one year are taxed at 20%.

## BAF vs pure equity vs debt

| Feature | BAF | Equity fund | [Debt fund](/glossary/debt-fund) |
| --- | --- | --- | --- |
| Equity exposure | 30-80% (dynamic) | 65-100% | 0-10% |
| Volatility | Moderate | High | Low |
| Tax treatment | Usually equity-oriented | Equity | Slab rate |
| Ideal horizon | 3-5+ years | 5-10+ years | 1-3 years |

## Who should consider a BAF

- **First-time equity investors** who are nervous about putting everything into a pure equity fund.
- **Retirees or near-retirees** who want some equity upside with built-in downside management.
- **Investors who tend to panic-sell** during market falls: the fund does the rebalancing for them.
- **People with a 3-5 year horizon** where pure equity is too risky and pure debt is too low-return.

## What a BAF does not do

It does not guarantee capital protection. In a broad-based crash, the equity component will fall, and the debt component can also lose value if interest rates spike. The allocation model reduces drawdowns compared to a pure equity fund, but it does not eliminate them.

It also does not generate spectacular returns in a roaring bull market, because the model trims equity when valuations rise. You trade peak-to-peak returns for a smoother ride.

## Expense ratio and selection

BAFs tend to have slightly higher [expense ratios](/glossary/expense-ratio) than pure [index funds](/glossary/index-fund) because active allocation management is involved. Choose a fund with a proven model, a long track record through at least one full market cycle, and reasonable charges. The direct plan is usually 0.5-1% cheaper than the regular plan.

Use our [SIP calculator](/calculators/sip) to model systematic investments into a BAF with conservative return assumptions.`,
    faq: [
      {
        q: "What is the difference between a balanced fund and a balanced advantage fund?",
        a: "A balanced fund, also called an aggressive hybrid fund, maintains a relatively fixed equity allocation of 65-80%. A balanced advantage fund dynamically changes its equity allocation between roughly 30% and 80% based on market valuations. The BAF actively reduces equity in expensive markets and increases it in cheaper ones.",
      },
    ],
    related: ["mutual-fund", "asset-allocation", "debt-fund", "index-fund", "sip", "capital-gains"],
    relatedHref: "/calculators/sip",
    relatedLabel: "SIP Calculator",
  },
  {
    slug: "direct-plan",
    term: "Direct Plan",
    category: "Investing",
    short:
      "A direct plan is a mutual fund bought straight from the fund house, with no distributor commission. It costs less each year than the regular plan.",
    bodyMarkdown: `A direct plan is the version of a [mutual fund](/glossary/mutual-fund) you buy straight from the fund house, without a distributor. It holds the same portfolio as the regular plan and has the same fund manager. The only difference is cost: the direct plan has no commission built in, so its yearly charge is lower.

## The cost difference

A regular plan pays a trailing commission to the distributor or agent who sold it to you. This commission is built into the fund's [expense ratio](/glossary/expense-ratio), so the regular plan has a higher annual charge than the direct plan by roughly 0.5% to 1%.

| | Direct plan | Regular plan |
| --- | --- | --- |
| Bought from | Fund house website, direct platform | Distributor, bank, agent |
| Commission to intermediary | None | 0.5-1% per year |
| Expense ratio | Lower | Higher |
| [NAV](/glossary/nav) | Slightly higher | Slightly lower |
| Portfolio | Identical | Identical |

## Why the gap matters

Take ₹10 lakh growing at 12% a year in the direct plan and 11.25% in the regular plan. The gap is about ₹2 lakh after 10 years and about ₹12.1 lakh after 20 years. You receive less not because the fund performed worse, but because a larger slice of the return went to the distributor each year.

For a [SIP](/glossary/sip) of ₹10,000 a month over 20 years, the same two rates give about ₹99.9 lakh and ₹90.3 lakh, a gap of about ₹9.6 lakh. Returns are assumed, but the cost gap is real.

## How to buy direct plans

1. **Fund house website**: create an account on the AMC's own portal, complete KYC, and invest. Each fund house has its own site.
2. **Direct mutual fund platforms**: aggregators like MF Central, Kuvera, Groww and others let you buy direct plans from multiple AMCs in one place. Ensure the platform is SEBI-registered and actually sells direct plans, not regular plans disguised with low commissions.
3. **MF Central**: a joint initiative by CAMS and KFintech registrars, offering a single portal for direct transactions.

You need a [PAN card](/glossary/pan-card), a bank account and completed KYC to start.

## When a regular plan might still make sense

If you are unsure about which fund to choose, an asset-allocation decision, or how to handle taxation, a good distributor or advisor can add value that exceeds the 0.5-1% cost. The problem is not the regular plan itself but buying one without receiving any advice in return.

If you are already researching funds and making decisions yourself, paying the regular-plan commission serves no purpose. You are the advisor; you should not also be paying one.

## Switching from regular to direct

You cannot convert existing regular plan units to direct. You need to:
1. Redeem units from the regular plan (this may trigger [capital gains](/glossary/capital-gains) tax and exit load).
2. Invest the proceeds in the direct plan of the same scheme.

If exit load applies or the tax impact is significant, a gradual switch via [STP](/glossary/stp) or by directing all new investments to the direct plan while leaving existing regular units untouched is often more practical.

Use our [SIP calculator](/calculators/sip) to see how even a small expense-ratio difference compounds over decades.`,
    faq: [
      {
        q: "How do I know if my mutual fund is direct or regular?",
        a: "Check your statement or the fund name. Direct plans carry the suffix Direct in their scheme name, for example Axis Bluechip Fund Direct Growth. If the name does not include Direct, it is a regular plan. You can verify on the AMC website or through your CAS statement from CAMS or KFintech.",
      },
      {
        q: "Is the NAV different for direct and regular plans?",
        a: "Yes. The direct plan NAV is slightly higher than the regular plan NAV because its lower expense ratio means less is deducted from the fund's assets each day. Over time, the direct plan NAV pulls further ahead. Both reflect the same underlying portfolio performance.",
      },
    ],
    related: ["mutual-fund", "expense-ratio", "nav", "sip", "stp", "index-fund"],
    relatedHref: "/calculators/sip",
    relatedLabel: "SIP Calculator",
  },
  {
    slug: "gilt-fund",
    term: "Gilt Fund",
    category: "Investing",
    short:
      "A gilt fund is a debt mutual fund that keeps at least 80% of its money in government bonds. It has almost no default risk, but its value can fall.",
    bodyMarkdown: `A gilt fund is a type of [debt fund](/glossary/debt-fund) that keeps at least 80% of its money in government securities (G-Secs). The risk of default is close to nil because the government is the borrower. The main risk is interest rates: when they rise, bond prices and the fund's value fall.

## How gilt funds work

The fund manager buys government bonds of varying maturities, from short-term treasury bills to 30-year dated securities. The fund's [NAV](/glossary/nav) moves based on bond prices, which are driven by interest-rate expectations, RBI policy actions and market demand for government paper.

When interest rates fall, bond prices rise, and gilt fund NAVs shoot up. When rates rise, bond prices fall, and gilt funds can deliver negative returns. The longer the average maturity of the fund's holdings, the more dramatic this effect.

## Types of gilt funds

SEBI defines two sub-categories:
- **Gilt fund**: invests across maturities, giving the manager flexibility to shift between short and long bonds.
- **Gilt fund with 10-year constant duration**: maintains a portfolio with a Macaulay duration of around 10 years, making it a more predictable play on long-term rates.

## How much a gilt fund can move

A gilt fund's sensitivity is measured by its modified duration. As a rough rule, the value changes by the duration multiplied by the change in rates, in the opposite direction.

For example, a fund with a duration of 8 falls by about 8% if yields rise by one percentage point, and gains about 8% if they fall by one point. On ₹1,00,000, that is a swing of about ₹8,000 either way, before interest earned. This is why a gilt fund does not replace a [fixed deposit](/glossary/fixed-deposit) for money you need on a set date.

## Taxation

Like other [debt funds](/glossary/debt-fund), gilt fund gains are taxed at your income tax slab rate regardless of holding period for units purchased from 1 April 2023 onwards. The earlier indexation benefit for debt funds held over three years has been removed.

## When gilt funds make sense

- **In an anticipated rate-cutting cycle.** If the RBI is expected to reduce the repo rate over the coming quarters, long-duration gilt funds can deliver strong capital gains.
- **As the safe core of a fixed-income allocation.** Because there is zero credit risk, a gilt fund is the purest way to hold government bonds within a [mutual fund](/glossary/mutual-fund) structure.
- **For tactical allocation.** Some investors use gilt funds to bet on rate movements, moving in before expected rate cuts and moving out before expected hikes.

## When gilt funds do not make sense

- **If you want capital protection.** A rising-rate environment will erode your NAV, and a gilt fund can and will show negative returns.
- **For short-term parking.** Use a [liquid fund](/glossary/liquid-fund) instead.
- **If you do not understand duration risk.** Buying a long-duration gilt fund because it is "government-guaranteed" and then seeing it fall 5% because rates rose is a common and painful mistake.

Compare gilt fund suitability with other fixed-income options using our [FD calculator](/calculators/fd).`,
    faq: [
      {
        q: "What is the difference between a gilt fund and a liquid fund?",
        a: "A liquid fund invests in very short-term instruments maturing within 91 days and has minimal NAV fluctuation. A gilt fund invests in government securities of various maturities, often long-term, and its NAV can swing significantly with interest-rate changes. They serve very different purposes in a portfolio.",
      },
    ],
    related: ["debt-fund", "liquid-fund", "fixed-deposit", "mutual-fund", "nav", "asset-allocation"],
    relatedHref: "/calculators/fd",
    relatedLabel: "FD Calculator",
  },
  {
    slug: "sip-full-form",
    term: "SIP Full Form",
    category: "Investing",
    short:
      "SIP full form is Systematic Investment Plan: investing a fixed amount in a mutual fund at regular intervals, usually every month, by auto-debit.",
    bodyMarkdown: `The full form of SIP is **Systematic Investment Plan**. It means investing a fixed amount in a mutual fund at regular intervals, usually every month, through an automatic debit from your bank account. In a bank app or on a mutual fund statement, SIP has the same meaning.

## SIP full form in banking and mutual funds

SIP stands for Systematic Investment Plan in both banking and mutual funds. The bank only moves the money. The investment itself is held with the mutual fund, so it is not a bank deposit and has no deposit insurance.

## Other full forms you will see with SIP

| Short form | Full form | Meaning |
|---|---|---|
| NAV | [Net Asset Value](/glossary/nav) | Price of one mutual fund unit |
| AMC | Asset Management Company | The company that runs the fund |
| STP | [Systematic Transfer Plan](/glossary/stp) | Moves money from one fund to another |
| SWP | [Systematic Withdrawal Plan](/glossary/swp) | Pays you a fixed amount from a fund |
| ELSS | [Equity Linked Savings Scheme](/glossary/elss) | Tax-saving equity fund with a 3-year lock-in |

## SIP example

A SIP of ₹5,000 a month for 10 years puts in ₹6 lakh. At an assumed 12% a year it would grow to about ₹11.6 lakh. Actual returns can be higher or lower, and can be negative. Use the [SIP calculator](/calculators/sip) to try other amounts, or read [how a SIP works](/glossary/sip) for costs, tax and stopping rules.`,
    faq: [
      {
        q: "What is the full form of SIP in share market?",
        a: "It is the same: Systematic Investment Plan. Some brokers also offer a stock SIP, which buys a chosen share or ETF at fixed intervals instead of a mutual fund.",
      },
      {
        q: "What is a step-up SIP?",
        a: "A step-up SIP raises your monthly amount by a fixed percentage or sum each year. For example, ₹5,000 a month with a 10% step-up becomes ₹5,500 a month in the second year.",
      },
    ],
    related: ["sip", "nav", "stp", "swp", "elss"],
    relatedHref: "/calculators/sip",
    relatedLabel: "SIP Calculator",
  },
  {
    slug: "demat-account",
    term: "Demat Account",
    category: "Banking",
    short:
      "A demat account is an account that holds your shares, ETFs and bonds in electronic form. It is kept with NSDL or CDSL and opened through a broker.",
    bodyMarkdown: `## What is a demat account?

A **demat account** (short for *dematerialised account*) holds your shares, [mutual funds](/glossary/mutual-fund), [ETFs](/glossary/etf), bonds and government securities in electronic form, the way a bank account holds your money. Before demat, shares were physical paper certificates that could be lost, torn or forged. Today SEBI requires securities to be held electronically, so you need a demat account to invest in the Indian stock market, buy an [IPO](/glossary/ipo) or hold most ETFs.

## Demat account vs trading account

A **demat account** is a holding account. It sits with a depository, either **NSDL** or **CDSL**, and its only job is to record what you own. Nothing happens inside it until securities are credited or debited.

A **trading account** is an order account. It sits with your broker, connects to the NSE and BSE, and is what actually sends a buy or sell instruction to the exchange.

| Compare | Demat account | Trading account |
|---|---|---|
| Job | **Holds** the securities you own | **Places** buy and sell orders |
| Held with | A depository (NSDL or CDSL), through a DP | Your broker |
| Needed for | Holding shares, receiving IPO allotment | Transacting on the exchange |
| Identifier | BO ID (demat account number) | Client or trading code |
| Recurring cost | AMC, plus a DP charge on each debit | Brokerage, plus statutory charges per trade |

Buying a share uses both: the trading account places the order, and the shares are credited to your demat account on settlement. Selling runs the same path in reverse. See [trading account](/glossary/trading-account) for the order side in detail.

## What a demat account number looks like

Your demat account number, also called the **BO (beneficiary owner) ID**, is 16 characters, and its format tells you which depository holds your securities.

- **CDSL:** 16 digits, all numeric.
- **NSDL:** the letters **IN** followed by 14 digits.

The first half identifies your DP and the second half identifies you. You need this number to transfer shares in from another account, to link an IPO application, and whenever a company's registrar asks where to credit a corporate action.

## Depository, DP and you

Three parties, and the names get used loosely.

- A **depository** is the central electronic registry of securities. India has two, **NSDL** and **CDSL**, both SEBI-regulated.
- A **depository participant (DP)** is the agent you actually deal with: a broker, bank or other SEBI-registered intermediary that opens and services the account on the depository's behalf.
- You are the **beneficial owner**. The securities are yours, not the broker's, even though the broker opened the account.

That separation is the point of the structure. If your DP shuts down, your holdings still sit with the depository and can be moved to another DP.

## How to open a demat account online

1. Pick a SEBI-registered broker or depository participant (DP).
2. Fill the online application with your PAN, Aadhaar and bank details.
3. Complete KYC and in-person verification (IPV), usually a short video.
4. Record a nominee, or an explicit opt-out, which SEBI requires one way or the other.
5. E-sign the form with an Aadhaar OTP.
6. The account opens in one to two working days and you get a BO ID.

Most brokers now let you open a demat account **online, paperless and often free** in a few minutes, without visiting a branch.

## Documents required

- **PAN card** (mandatory)
- **Aadhaar** (for KYC and e-sign)
- **Bank proof** - a cancelled cheque or recent statement
- Photograph and signature
- Income proof (only if you want to trade in futures and options)

## The charges that actually recur

Opening is usually free. The charges worth comparing are the ones that keep arriving.

**Annual Maintenance Charge (AMC).** A flat fee for keeping the account open, payable whether or not you trade. It varies widely between DPs, from nil to several hundred rupees a year, and some bill it monthly or collect several years upfront.

**DP transaction charge.** A fee every time securities are **debited** from the account, which in practice means every time you sell. It is normally a flat amount per scrip per day rather than a percentage, so selling a tiny holding can cost the same as selling a large one. It is charged on top of brokerage, and part of it goes to the depository and part to your DP.

**Occasional charges.** Converting physical certificates to demat form, rematerialisation, pledging securities, physical statements and courier charges.

Nothing is charged when securities are credited, so buying and holding is cheap, and it is frequent selling of small lots where the charges bite. Rates are set by each DP and revised from time to time, so ask yours for its current tariff sheet rather than trusting a figure quoted elsewhere.

## BSDA: the cheaper account for a small portfolio

If your holdings are small, SEBI's **Basic Services Demat Account (BSDA)** exists so that the AMC does not quietly eat your returns. A BSDA is an ordinary demat account with a nil or reduced AMC, available as long as the value of your holdings stays below a ceiling SEBI prescribes.

The conditions:

- You may hold **only one** demat account across both depositories, and you must be its sole or first holder.
- AMC is nil for holdings up to ₹4 lakh, and at most ₹100 a year for holdings above ₹4 lakh and up to ₹10 lakh.
- If your portfolio grows past the ceiling, nothing is lost: the account simply converts to a regular demat account and the normal AMC applies.

If you qualify and are still paying the normal AMC, ask your DP to convert the account.

## Can you hold more than one demat account?

Yes. You can hold accounts with several DPs and there is no limit, though all of them are linked to your PAN. People separate long-term holdings from active trading this way. The costs are an AMC on each account, no BSDA on any of them, and more statements to reconcile at tax time.

Follow our step-by-step guide on [how to open a demat account online](/blog/how-to-open-demat-account), then start a [SIP](/calculators/sip), buy ETFs, or check [IPO GMP today](/ipos/ipo-gmp-today). See the [Investing Hub](/investing) to decide what to buy first.`,
    faq: [
      {
        q: "What is the full form of demat?",
        a: "Demat is short for dematerialised. A demat account, in full a dematerialised account, holds your shares, ETFs, bonds and mutual fund units in electronic form instead of as physical paper certificates. Dematerialisation is the process of converting those paper certificates into the electronic holdings the account records.",
      },
      {
        q: "Do I need a demat account to invest in mutual funds?",
        a: "No. Regular mutual fund units are held in a statement of account with the registrar, so a PAN, a bank account and completed KYC are enough. You need a demat account only to hold units in demat form, or to buy ETFs and listed shares, which trade on an exchange.",
      },
      {
        q: "What is the difference between NSDL and CDSL?",
        a: "They are India's two SEBI-regulated depositories, the central registries where electronic securities are recorded. Functionally they do the same job; which one holds your securities depends on your DP. The practical difference you see is the format of your demat account number.",
      },
    ],
    related: ["trading-account", "mutual-fund", "ipo", "etf", "nav"],
    relatedHref: "/investing",
    relatedLabel: "Investing Hub",
  },
  {
    slug: "trading-account",
    term: "Trading Account",
    category: "Banking",
    short:
      "A trading account is the account you use to buy and sell shares on the NSE or BSE. A demat account is separate and stores the shares you own.",
    bodyMarkdown: `## What is a trading account?

A **trading account** is the account that lets you **place buy and sell orders** for [shares](/glossary/ipo), [ETFs](/glossary/etf), sovereign gold bonds, and other securities on a stock exchange like the **NSE** or **BSE**. It acts as the transacting layer of investing: when you tap "Buy" or "Sell" in a SEBI-registered broker app (such as Zerodha, Groww, Angel One, or ICICI Direct), the order is routed to the exchange through your trading account and settled via clearing corporations.

Your trading account almost always works alongside a [demat account](/glossary/demat-account) and your linked bank account. Think of it as a three-way pipeline: cash moves from your bank account, orders execute through your trading account, and the purchased shares are safely stored electronically in your demat account.

## Trading account vs demat account

| Feature | Trading Account | Demat Account |
|---|---|---|
| Primary role | **Places** buy and sell orders on NSE/BSE | **Stores** shares, ETFs & bonds electronically |
| Held with | A SEBI-registered stockbroker | A depository (NSDL or CDSL) via a DP |
| Needed for equity delivery? | Yes, to execute the order | Yes, to receive and hold the shares |
| Needed for F&O / Intraday? | Yes, mandatory for placing orders | Optional for pure intraday/F&O settled in cash |
| Typical fee | Brokerage per order + statutory taxes | Annual Maintenance Charge (AMC) |

## How a trade settles in India (T+1 Cycle)

India follows the **T+1 settlement cycle** (Trade Day + 1 working day) across equities. When you buy shares using your trading account on Monday (T), funds are debited from your trading ledger immediately, and the shares are credited to your demat account by Tuesday (T+1). When you sell, shares leave your demat account via e-DIS (TPIN/OTP) or DDPI authorisation, and cash returns to your trading ledger ready for withdrawal to your bank account.

## How to open a trading account in India

1. **Pick a SEBI-registered broker:** Compare discount brokers (flat ₹0–₹20 per order) and full-service bank brokers depending on whether you need research or zero-cost delivery investing.
2. **Submit KYC details online:** Keep your PAN card, Aadhaar card (linked to your mobile number), a cancelled cheque or bank statement, and a signature photo ready.
3. **Complete In-Person Verification (IPV):** Record a quick 10-second live selfie/video check mandated by SEBI.
4. **E-sign via Aadhaar OTP:** Digitally sign the account opening form. Most brokers activate your combined trading + demat account within 24 to 48 hours.

## Charges and taxes to check before opening

- **Account opening & AMC:** Many brokers charge ₹0 opening fee, while the yearly maintenance charge (AMC) varies by broker. It is nil on a Basic Services Demat Account with holdings up to ₹4 lakh.
- **Brokerage:** Usually ₹0 for equity delivery or flat ₹20 per executed order for intraday and F&O.
- **Statutory charges:** Every trade attracts **Securities Transaction Tax (STT)**, SEBI turnover fees, NSE/BSE transaction charges, stamp duty (on buy orders), and 18% GST on brokerage + exchange fees.
- **Tax on profits:** Gains from selling shares via your trading account are taxed as [Short-Term Capital Gains (STCG)](/calculators/capital-gains) at 20% (held ≤ 12 months) or Long-Term Capital Gains (LTCG) at 12.5% above ₹1.25 lakh/year (held > 12 months).

Once your trading and demat accounts are active, you can buy stocks, invest in low-cost index ETFs, apply for an [IPO](/glossary/ipo), or compare returns using our [Mutual Fund vs Stocks guide](/comparisons/mutual-fund-vs-stocks) and [SIP Calculator](/calculators/sip). Visit the [Investing Hub](/investing) to plan your asset allocation.`,
    faq: [
      {
        q: "Can I have a trading account without a demat account?",
        a: "For buying and selling shares you need both: the trading account to place the order and the demat account to hold the delivered shares. You can trade some segments like futures and options with only a trading account, but equity delivery needs a demat account too.",
      },
    ],
    related: ["demat-account", "ipo", "etf", "mutual-fund", "nav"],
    relatedHref: "/investing",
    relatedLabel: "Investing Hub",
  },
];

/** Slugs for every generated glossary page, consumed by the sitemap and route. */
export const GLOSSARY_SLUGS: string[] = GLOSSARY.map((t) => t.slug);

/** Look up a single term by slug. */
export function getGlossaryTerm(slug: string): GlossaryTerm | undefined {
  return GLOSSARY.find((t) => t.slug === slug);
}
