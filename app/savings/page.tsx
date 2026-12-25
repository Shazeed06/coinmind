import type { Metadata } from "next";
import HubPage from "@/components/HubPage";
import { site } from "@/lib/site";
import { FD_AMOUNTS, fdLabel, fdSlug } from "@/lib/pseo-fd";

// The FD landing pages are generated per deposit amount, not per bank, so the
// links below are built from the same source the routes are (FD_AMOUNTS +
// fdSlug). The filter keeps this honest: an amount that ever leaves
// FD_AMOUNTS silently drops out instead of becoming a 404.
const FD_FEATURED = [100000, 500000, 1000000, 10000000].filter((a) =>
  FD_AMOUNTS.includes(a),
);

const FD_AMOUNT_LINKS = FD_FEATURED.map((amount) => ({
  title: `FD of ${fdLabel(amount)}`,
  href: `/calculators/fd/${fdSlug(amount)}`,
  desc: `Maturity and interest on a ${fdLabel(amount)} deposit across common rates and tenures`,
}));

export const metadata: Metadata = {
  title: { absolute: "Savings Schemes in India: Rates, Tax and Lock-in (2026)" },
  description: "Compare PPF, FD, NSC, SCSS, Sukanya Samriddhi and post office rates for October to December 2026, with lock-in, tax and what you keep after tax.",
  alternates: { canonical: `${site.url}/savings` },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: `${site.url}/savings`,
    siteName: "CoinMind",
    title: "Savings Schemes in India: Rates, Tax and Lock-in (2026)",
    description: "Compare PPF, FD, NSC, SCSS, Sukanya Samriddhi and post office rates for October to December 2026, with lock-in, tax and what you keep after tax.",
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "CoinMind" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Savings Schemes in India: Rates, Tax and Lock-in (2026)",
    description: "Compare PPF, FD, NSC, SCSS, Sukanya Samriddhi and post office rates for October to December 2026, with lock-in, tax and what you keep after tax.",
    images: ["/opengraph-image.png"],
  },
};

const SAVINGS_BODY = `
## Savings scheme interest rates, October to December 2026

The government sets small savings rates every quarter. The rates below run until 31 December 2026. Bank FD rates are from the banks' own rate cards, checked on 24 December 2026, for deposits under ₹3 crore by people under 60.

| Scheme | Rate a year | Lock-in | Early exit | Tax on interest |
| --- | --- | --- | --- | --- |
| Savings account (SBI, HDFC) | 2.50% | None | Any time | Taxed at your slab |
| FD, 1 year | SBI 6.50%, HDFC 6.60%, ICICI 6.25% | 1 year | Allowed, usually with a penalty | Taxed at your slab |
| FD, 5 years | SBI 6.05%, HDFC 6.75%, ICICI 6.50% | 5 years | Allowed with a penalty, except tax-saver FDs | Taxed at your slab |
| Post office time deposit, 5 years | 7.5% | 5 years | Limited | Taxed at your slab |
| PPF | 7.1% | 15 years | Partial from the seventh year | Tax-free |
| NSC | 7.7% | 5 years | Not allowed, except in cases such as death | Taxed at your slab |
| Kisan Vikas Patra | 7.5% | Doubles in 115 months | Limited | Taxed at your slab |
| Senior Citizens Savings Scheme (SCSS) | 8.2% | 5 years | Allowed with a deduction | Taxed at your slab |
| Sukanya Samriddhi (SSY) | 8.2% | 21 years from opening | Partly after the girl turns 18 | Tax-free |
| Post office monthly income scheme | 7.4% | 5 years | After 1 year, with a deduction | Taxed at your slab |

The rate on an NSC, SCSS, monthly income or fixed deposit stays the same until it matures. PPF and SSY rates can change every quarter for the whole balance. PPF has paid 7.1% since April 2020, as the [PPF rate history](/research/ppf-rate-history) shows.

## What you keep after tax

Tax changes the order of the table. In the 30% slab, tax with cess is 31.2% of the interest, so only 68.8% is yours.

| Scheme | Rate | No tax due | 20% slab | 30% slab |
| --- | --- | --- | --- | --- |
| SBI FD, 1 year | 6.50% | 6.50% | 5.15% | 4.47% |
| PPF | 7.1% | 7.1% | 7.1% | 7.1% |
| NSC | 7.7% | 7.7% | 6.10% | 5.30% |
| SCSS | 8.2% | 8.2% | 6.49% | 5.64% |

- **In the 20% or 30% slab,** PPF at 7.1% leaves more than any taxable scheme in this table.
- **If your income is within the new regime's ₹12 lakh rebate limit,** you pay no tax on interest, so a 7.7% NSC leaves more than PPF.
- **Prices rose 6.17% in the year to November 2026.** After tax, a 30% slab saver's FD grew more slowly than prices.

## Which scheme fits which goal

- **Money you may need any day:** savings account, sweep-in FD or liquid fund. Three to six months of essential costs is a common target. The [emergency fund calculator](/calculators/goal-emergency-fund) works out yours.
- **A bill with a known date in one to three years:** an FD that matures just before it, or an [RD](/calculators/rd) if you are saving monthly.
- **Tax-free saving for 15 years or more:** [PPF](/calculators/ppf). Up to ₹1.5 lakh a year. The full amount paid on 1 April each year grows to ₹40.68 lakh in 15 years at 7.1%.
- **A daughter under 10:** [Sukanya Samriddhi](/calculators/sukanya-samriddhi). You deposit for 15 years and the account matures 21 years after opening. Up to half can be taken out for education after she turns 18.
- **Income after 60:** [SCSS](/calculators/scss) pays every quarter. The limit is ₹30 lakh, which gives ₹61,500 a quarter at 8.2%.
- **Monthly income at any age:** the [post office monthly income scheme](/calculators/post-office-mis). ₹9 lakh, the limit for one person, pays ₹5,550 a month at 7.4%.
- **Goals more than seven years away:** safe schemes may only just keep up with prices. The [investing hub](/investing) covers equity funds, and the [lumpsum calculator](/calculators/lumpsum) shows what a one-time amount could grow to. The [gold hub](/gold) covers gold.

## Tax rules on savings interest in FY 2026-27

- **TDS on FDs:** the bank deducts 10% once your interest from that bank passes ₹50,000 in a year, or ₹1 lakh for senior citizens. TDS is only an advance. In the 30% slab you still owe the rest when you file.
- **Form 121** stops TDS if your total tax for the year is nil. It replaced Forms 15G and 15H on 1 April 2026.
- **Old regime only:** up to ₹10,000 of savings account interest is deductible. Senior citizens get up to ₹50,000 on savings and deposit interest.
- **Deposits that count towards the ₹1.5 lakh deduction** (old Section 80C, now Section 123): PPF, SSY, NSC, SCSS and five-year tax-saver FDs. The deduction is available only in the old regime. PPF and SSY interest stays tax-free in both regimes.

The [old vs new regime comparison](/comparisons/old-vs-new-tax-regime) shows whether the deduction is worth anything to you.

## How safe is each option

Post office schemes and PPF are backed by the central government. Bank deposits are insured by DICGC up to ₹5 lakh per person per bank, including interest. If you hold more than that, splitting it across banks keeps each part insured. This matters most with small finance banks, which often advertise higher rates. Liquid funds are market products: low risk, but not insured or guaranteed.

## Ways to earn more without more risk

1. **Stagger your FDs.** Five ₹1 lakh FDs maturing a year apart give you access every year, and you are not tied to one rate.
2. **Deposit in PPF by the 5th.** Interest is worked out on the lowest balance between the 5th and the end of the month. A yearly deposit made by 5 April earns for the full year.
3. **Use the senior citizen rate.** SBI adds 0.50 percentage points on most tenures for people aged 60 and over.
4. **Compare a loan against the FD with breaking it.** For a short gap, the loan may cost less than the penalty and lost interest.
5. **Add a nominee** to every account, so the family can claim the money without a legal process.
`;

const SAVINGS_FAQS = [
  {
    q: "Can I have more than one PPF account?",
    a: "No. One person can hold only one PPF account in their own name. You can also open one for a minor child, but your deposits across both accounts together cannot exceed ₹1.5 lakh in a year.",
  },
  {
    q: "What happens to my FD rate when the RBI changes the repo rate?",
    a: "Nothing, until your deposit matures. An FD keeps the rate it was opened at. The new rate applies only to new or renewed deposits, so check the renewal rate before an auto-renewal goes through.",
  },
  {
    q: "Is a five-year tax-saver FD the same as a normal FD?",
    a: "No. A tax-saver FD cannot be closed before five years, and you cannot borrow against it. In return the deposit counts towards the ₹1.5 lakh deduction in the old tax regime. Its interest is taxed like any other FD.",
  },
  {
    q: "Can NRIs invest in PPF or NSC?",
    a: "NRIs cannot open a new PPF account or buy NSC. A PPF account opened while you were a resident can usually run until its 15-year maturity, but it cannot be extended after that.",
  },
  {
    q: "When will the next small savings rates be announced?",
    a: "Rates for January to March 2027 are due around 31 December 2026. A new rate applies to PPF and Sukanya Samriddhi balances from 1 January, and to NSC, SCSS and monthly income accounts opened from that date.",
  },
];

export default function Page() {
  return (
    <HubPage
      title="Savings schemes in India"
      description="PPF pays 7.1% tax-free. NSC pays 7.7%, and SCSS and Sukanya Samriddhi pay 8.2%, all until 31 December 2026. A one-year SBI fixed deposit pays 6.50%. The right scheme depends on when you need the money and on your tax slab, because tax can cut an FD return by almost a third."
      badge="Savings Hub"
      kind="savings"
      sections={[
        {
          title: "Savings calculators",
          columns: 3,
          links: [
            { title: "FD Calculator", href: "/calculators/fd", desc: "Fixed deposit maturity with quarterly compounding" },
            { title: "PPF Calculator", href: "/calculators/ppf", desc: "Tax-free maturity after 15 years or more" },
            { title: "RD Calculator", href: "/calculators/rd", desc: "What a fixed monthly deposit grows to" },
            { title: "NSC Calculator", href: "/calculators/nsc", desc: "Five-year National Savings Certificate maturity" },
            { title: "SCSS Calculator", href: "/calculators/scss", desc: "Quarterly payout for senior citizens" },
            { title: "Sukanya Samriddhi Calculator", href: "/calculators/sukanya-samriddhi", desc: "Tax-free corpus for a daughter" },
            { title: "Post Office MIS Calculator", href: "/calculators/post-office-mis", desc: "Fixed monthly income for five years" },
            { title: "EPF Calculator", href: "/calculators/epf", desc: "Provident fund balance at retirement" },
            { title: "Emergency Fund Calculator", href: "/calculators/goal-emergency-fund", desc: "How much to keep ready, and how fast to build it" },
          ],
        },
        {
          title: "FD by deposit amount",
          columns: 4,
          links: FD_AMOUNT_LINKS,
        },
        {
          title: "Compare two options",
          columns: 3,
          links: [
            { title: "PPF vs FD", href: "/comparisons/ppf-vs-fd", desc: "Which one leaves more after tax, slab by slab" },
            { title: "PPF vs NPS", href: "/comparisons/ppf-vs-nps", desc: "Fixed tax-free return against a market-linked pension" },
            { title: "SIP vs FD", href: "/comparisons/sip-vs-fd", desc: "Growth against certainty on the same monthly amount" },
            { title: "FD vs debt fund", href: "/comparisons/fd-vs-debt-mutual-fund", desc: "Tax timing, access and risk compared" },
            { title: "NPS vs EPF", href: "/comparisons/nps-vs-epf", desc: "For salaried savers choosing where extra money goes" },
            { title: "Current interest rates", href: "/finance-today", desc: "Repo rate, PPF, EPF, FD and home loan rates in one place" },
          ],
        },
        {
          title: "Savings guides",
          columns: 2,
          links: [
            { title: "FD vs RD vs PPF", href: "/blog/fd-vs-rd-vs-ppf", desc: "Lump sum, monthly deposit or 15-year lock-in" },
            { title: "Savings accounts compared", href: "/blog/best-savings-account-india-2026", desc: "Interest rates, balances and features" },
            { title: "Senior citizen FD rates", href: "/blog/fd-rates-senior-citizens-2026", desc: "What banks add for depositors aged 60 and over" },
            { title: "How to open a PPF account online", href: "/blog/how-to-open-ppf-account-online", desc: "Steps, documents and deposit rules" },
          ],
        },
      ]}
      intro="Pick a calculator below to see your maturity amount, or read on for the rate table, the after-tax comparison and the withdrawal rules."
      bodyMarkdown={SAVINGS_BODY}
      faqs={SAVINGS_FAQS}
      relatedHubs={[
        { title: "Retirement", href: "/retirement" },
        { title: "Investing", href: "/investing" },
        { title: "Gold", href: "/gold" },
        { title: "Tax", href: "/income-tax" },
        { title: "Budgeting", href: "/budgeting" },
      ]}
    />
  );
}
