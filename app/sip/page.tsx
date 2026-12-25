import type { Metadata } from "next";
import HubPage from "@/components/HubPage";
import { site } from "@/lib/site";
import { sipFutureValue, sipSlug } from "@/lib/pseo-sip";

const TITLE = "SIP Returns: What a Monthly SIP Grows to in 5 to 30 Years";
const DESCRIPTION =
  "A ₹5,000 monthly SIP grows to about ₹50 lakh in 20 years at 12% a year. See other amounts and periods, the SIP needed for ₹1 crore, and how SIP gains are taxed.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: `${site.url}/sip` },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: `${site.url}/sip`,
    siteName: "CoinMind",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "CoinMind" }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/opengraph-image.png"],
  },
};

const lakh = (v: number) =>
  v >= 1e7 ? `₹${(v / 1e7).toFixed(2)} crore` : `₹${(v / 1e5).toFixed(2)} lakh`;

// Built from the same function as the /sip/[slug] pages, so the hub table and
// the pages it links to always agree.
const returnsTable = [1000, 2000, 5000, 10000, 25000]
  .map(
    (m) =>
      `| [₹${m.toLocaleString("en-IN")}](/sip/${sipSlug(m)}) | ${[10, 15, 20, 30]
        .map((y) => lakh(sipFutureValue(m, 12, y)))
        .join(" | ")} |`
  )
  .join("\n");

const bodyMarkdown = `
## SIP returns by monthly amount at 12% a year

| Monthly SIP | 10 years | 15 years | 20 years | 30 years |
|---|---|---|---|---|
${returnsTable}

These figures assume the same 12% return every year. That is an assumption, not a promise. Equity funds can lose money in any single year.

## Monthly SIP needed for ₹1 crore

At 12% a year, ₹1 crore takes about ₹43,040 a month for 10 years, ₹19,820 for 15 years, ₹10,010 for 20 years or ₹2,830 for 30 years. The [goal SIP calculator](/calculators/goal-sip) works this out for any target and return.

## How SIP gains are taxed

Tax applies when you sell, and only on the gain. For equity funds, units held for more than 12 months are taxed at 12.5% on gains above ₹1.25 lakh a year. Units held for 12 months or less are taxed at 20%. Cess of 4% is added. Every instalment has its own 12-month count.

## What a yearly step-up adds

A ₹5,000 SIP that never changes reaches about ₹50 lakh in 20 years at 12%. Raise the instalment by 10% every year and it reaches about ₹99 lakh. You also pay in more: about ₹34 lakh instead of ₹12 lakh. The [step-up SIP calculator](/calculators/step-up-sip) compares the two.
`;

const SIP_FAQS = [
  { q: "What is the full form of SIP?", a: "SIP stands for Systematic Investment Plan. You invest a fixed amount in a mutual fund at regular intervals, usually every month, instead of paying in one lump sum." },
  { q: "Can I lose money in a SIP?", a: "Yes. A SIP is only a way of paying into a fund. If the fund falls, your units are worth less, and an equity fund can fall sharply in a bad year. Spreading the purchases over time changes your average price but does not remove that risk." },
  { q: "Can I stop a SIP midway?", a: "Yes. A SIP is not a locked contract, apart from tax-saving ELSS funds, where each instalment is locked for three years. You can pause, reduce or cancel it through the fund house or the app you used. Units you already hold stay invested." },
  { q: "What is the minimum amount for a SIP?", a: "It depends on the fund. Many funds accept ₹500 a month and some accept ₹100. The scheme information document gives the minimum for each fund." },
];

export default function Page() {
  return (
    <HubPage
      title="SIP returns by amount and period"
      description="A ₹5,000 monthly SIP grows to about ₹50 lakh in 20 years if it earns 12% a year, on ₹12 lakh invested. At 10% it is about ₹38 lakh. Pick an amount below for its own table, or enter your numbers in the SIP calculator."
      badge="SIP"
      bodyMarkdown={bodyMarkdown}
      kind="sip"
      sections={[
        {
          title: "SIP Calculators",
          columns: 3,
          links: [
            { title: "SIP Calculator", href: "/calculators/sip", desc: "Returns for any amount, period and rate" },
            { title: "Goal SIP Calculator", href: "/calculators/goal-sip", desc: "The monthly SIP you need for a target amount" },
            { title: "Step-Up SIP Calculator", href: "/calculators/step-up-sip", desc: "A fixed SIP and a rising one, side by side" },
            { title: "Lumpsum Calculator", href: "/calculators/lumpsum", desc: "What a one-time investment grows to" },
            { title: "SWP Calculator", href: "/calculators/swp", desc: "How long your money lasts with monthly withdrawals" },
            { title: "Mutual Fund Returns Calculator", href: "/calculators/mutual-fund-returns", desc: "What a fund investment is worth at a given yearly return" },
          ],
        },
        {
          title: "SIP guides",
          columns: 2,
          links: [
            { title: "SIP vs Lumpsum: Which is Better?", href: "/blog/sip-vs-lumpsum", desc: "The two compared with worked numbers" },
            { title: "How Much SIP for ₹1 Crore?", href: "/blog/sip-to-become-crorepati", desc: "The monthly amount for 10, 15, 20 and 30 years" },
            { title: "Mutual Funds for Beginners", href: "/blog/mutual-funds-beginners-india", desc: "How to start your first SIP" },
            { title: "How to Start Investing in India", href: "/blog/how-to-start-investing-in-india", desc: "KYC, choosing a fund and setting up the payment" },
            { title: "Capital Gains Tax on Mutual Funds", href: "/blog/capital-gains-tax-mutual-funds-shares", desc: "Long-term and short-term tax with examples" },
          ],
        },
        {
          // Slugs are generated by lib/pseo-sip.ts (amount axis) and
          // lib/pseo-sip-years.ts (amount × duration). Both now live under
          // /sip/[slug]; only amounts present in SIP_AMOUNTS resolve.
          title: "SIP by amount",
          columns: 4,
          links: [
            { title: "₹1,000 SIP Monthly", href: "/sip/1000-per-month", desc: "Returns from ₹1,000 monthly SIP" },
            { title: "₹2,000 SIP Monthly", href: "/sip/2000-per-month", desc: "Returns from ₹2,000 monthly SIP" },
            { title: "₹3,000 SIP Monthly", href: "/sip/3000-per-month", desc: "Returns from ₹3,000 monthly SIP" },
            { title: "₹5,000 SIP Monthly", href: "/sip/5000-per-month", desc: "Returns from ₹5,000 monthly SIP" },
            { title: "₹7,000 SIP Monthly", href: "/sip/7000-per-month", desc: "Returns from ₹7,000 monthly SIP" },
            { title: "₹10,000 SIP Monthly", href: "/sip/10000-per-month", desc: "Returns from ₹10,000 monthly SIP" },
            { title: "₹15,000 SIP Monthly", href: "/sip/15000-per-month", desc: "Returns from ₹15,000 monthly SIP" },
            { title: "₹20,000 SIP Monthly", href: "/sip/20000-per-month", desc: "Returns from ₹20,000 monthly SIP" },
            { title: "₹25,000 SIP Monthly", href: "/sip/25000-per-month", desc: "Returns from ₹25,000 monthly SIP" },
            { title: "₹50,000 SIP Monthly", href: "/sip/50000-per-month", desc: "Returns from ₹50,000 monthly SIP" },
          ],
        },
        {
          title: "₹5,000 SIP by period",
          columns: 3,
          links: [
            { title: "₹5,000 SIP for 3 Years", href: "/sip/5000-per-month-for-3-years", desc: "SIP returns over a 3 year horizon" },
            { title: "₹5,000 SIP for 5 Years", href: "/sip/5000-per-month-for-5-years", desc: "SIP returns over a 5 year horizon" },
            { title: "₹5,000 SIP for 10 Years", href: "/sip/5000-per-month-for-10-years", desc: "SIP returns over a 10 year horizon" },
            { title: "₹5,000 SIP for 15 Years", href: "/sip/5000-per-month-for-15-years", desc: "SIP returns over a 15 year horizon" },
            { title: "₹5,000 SIP for 20 Years", href: "/sip/5000-per-month-for-20-years", desc: "SIP returns over a 20 year horizon" },
            { title: "₹5,000 SIP for 25 Years", href: "/sip/5000-per-month-for-25-years", desc: "SIP returns over a 25 year horizon" },
          ],
        },
        {
          title: "Related calculators",
          columns: 3,
          links: [
            { title: "CAGR Calculator", href: "/calculators/cagr", desc: "Yearly growth rate between two values" },
            { title: "Compound Interest Calculator", href: "/calculators/compound-interest", desc: "Daily, monthly or yearly compounding" },
            { title: "Retirement Calculator", href: "/calculators/retirement", desc: "The savings and monthly SIP you need to retire" },
            { title: "FD Calculator", href: "/calculators/fd", desc: "Fixed deposit maturity value" },
            { title: "PPF Calculator", href: "/calculators/ppf", desc: "PPF balance after 15 years or more" },
            { title: "NPS Calculator", href: "/calculators/nps", desc: "NPS balance and pension at 60" },
          ],
        },
        {
          title: "SIP and mutual fund terms",
          columns: 4,
          links: [
            { title: "SIP Definition", href: "/glossary/sip", desc: "What is a Systematic Investment Plan" },
            { title: "Mutual Fund", href: "/glossary/mutual-fund", desc: "How mutual funds work" },
            { title: "NAV", href: "/glossary/nav", desc: "Net Asset Value explained" },
            { title: "Rupee Cost Averaging", href: "/glossary/rupee-cost-averaging", desc: "Why a fixed amount buys more units when prices fall" },
            { title: "CAGR", href: "/glossary/cagr", desc: "Compound Annual Growth Rate" },
            { title: "Expense Ratio", href: "/glossary/expense-ratio", desc: "The yearly cost of a fund" },
            { title: "ELSS", href: "/glossary/elss", desc: "Tax-saving mutual funds" },
            { title: "LTCG Tax", href: "/glossary/capital-gains", desc: "Long-term capital gains tax on mutual funds" },
          ],
        },
      ]}
      relatedHubs={[
        { title: "Investing", href: "/investing" },
        { title: "Savings", href: "/savings" },
        { title: "Retirement", href: "/retirement" },
        { title: "Tax", href: "/income-tax" },
      ]}
      faqs={SIP_FAQS}
    />
  );
}
