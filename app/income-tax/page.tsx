import type { Metadata } from "next";
import HubPage from "@/components/HubPage";
import { site } from "@/lib/site";
import { TAX_SALARIES, salarySlug, salaryLabel } from "@/lib/pseo-tax";

// Driven straight off TAX_SALARIES so the hub can never link a subset of the
// generated pages again. Every slug in generateStaticParams gets a card here.
const salaryLinks = TAX_SALARIES.map((s) => {
  const label = salaryLabel(s);
  // ₹12L sits inside the full Section 87A rebate, so it gets a description that
  // answers the query rather than a template.
  const desc =
    s === 1200000
      ? "Zero tax in the new regime, and how the Section 87A rebate gets there"
      : s > 5000000
        ? `Tax on a ₹${label} salary with surcharge, cess and the slab working`
        : `Tax on a ₹${label} salary in both regimes, with the slab working`;
  return {
    title: `₹${label} Salary Tax`,
    href: `/income-tax/${salarySlug(s)}`,
    desc,
  };
});

const TITLE = "Income Tax in India FY 2026-27: Slabs, Rebate, Tax by Salary";
const DESCRIPTION =
  "New regime tax is zero up to a ₹12.75 lakh salary in FY 2026-27. See the slabs, tax on salaries from ₹6 lakh to ₹1 crore, and calculators for HRA, TDS and gains.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: `${site.url}/income-tax` },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: `${site.url}/income-tax`,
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

const bodyMarkdown = `
## New regime tax slabs for FY 2026-27

| Taxable income | Rate |
|---|---|
| Up to ₹4 lakh | Nil |
| ₹4 lakh to ₹8 lakh | 5% |
| ₹8 lakh to ₹12 lakh | 10% |
| ₹12 lakh to ₹16 lakh | 15% |
| ₹16 lakh to ₹20 lakh | 20% |
| ₹20 lakh to ₹24 lakh | 25% |
| Above ₹24 lakh | 30% |

Taxable income is your salary after the ₹75,000 standard deduction. A 4% health and education cess is added to the tax. Surcharge applies above ₹50 lakh of taxable income.

## Why salary up to ₹12.75 lakh has no tax

The Section 87A rebate cancels new regime tax when taxable income is ₹12 lakh or less. Add the ₹75,000 standard deduction and a salary of ₹12.75 lakh pays nothing. Just above that, marginal relief limits the tax to the income above ₹12 lakh, plus cess. The rebate does not cover tax charged at special rates, such as capital gains on shares.

## Section numbers changed on 1 April 2026

The Income-tax Act, 2025 replaced the 1961 Act from 1 April 2026. The rebate that everyone calls 87A is now section 156, and the new regime, earlier section 115BAC, is now section 202. The slabs and limits on this page are the ones that apply under the new Act.

## When the old regime can still cost less

The old regime has higher rates but allows deductions such as 80C (up to ₹1.5 lakh), 80D, HRA and home-loan interest. It is cheaper only when those add up to enough. The [break-even calculator](/tax-regime-break-even) gives the amount for your salary.
`;

export default function Page() {
  return (
    <HubPage
      title="Income tax in India, FY 2026-27"
      description="In the new tax regime you pay no income tax on a salary up to ₹12.75 lakh in FY 2026-27. Above that, slab rates run from 5% to 30%. Pick your salary below to see the tax, or use a calculator for your own numbers."
      badge="Income tax"
      bodyMarkdown={bodyMarkdown}
      kind="income-tax"
      sections={[
        {
          title: "Tax Calculators",
          columns: 2,
          links: [
            { title: "Income Tax Calculator", href: "/calculators/income-tax", desc: "Tax on your salary in the new and old regimes, side by side" },
            { title: "In-Hand Salary Calculator", href: "/calculators/take-home-salary", desc: "Monthly in-hand pay from CTC after PF, professional tax and income tax" },
            { title: "HRA Exemption Calculator", href: "/calculators/hra", desc: "The part of HRA that is tax-free in the old regime" },
            { title: "TDS Calculator", href: "/calculators/tds", desc: "TDS on salary, interest, rent and professional fees" },
            { title: "Capital Gains Tax Calculator", href: "/calculators/capital-gains", desc: "Tax on gains from shares, mutual funds, property and gold" },
            { title: "GST Calculator", href: "/calculators/gst", desc: "Add GST to a price or take it out" },
          ],
        },
        {
          title: "Tax Regime Comparison",
          columns: 2,
          links: [
            { title: "Old vs New Tax Regime", href: "/tax-regime-break-even", desc: "The deductions you need before the old regime costs less" },
          ],
        },
        {
          title: "Income Tax by Salary",
          columns: 3,
          links: salaryLinks,
        },
        {
          title: "Deductions in the old regime",
          columns: 3,
          links: [
            { title: "Best Tax-Saving Investments", href: "/blog/best-tax-saving-investments-india", desc: "PPF, ELSS, EPF, life insurance and other 80C options" },
            { title: "NPS Tax Benefits", href: "/calculators/nps", desc: "Extra ₹50,000 deduction under Section 80CCD(1B), old regime" },
            { title: "ELSS Tax-Saving Funds", href: "/calculators/sip", desc: "Equity funds with a 3-year lock-in that count under 80C" },
            { title: "PPF Calculator", href: "/calculators/ppf", desc: "Tax-free interest, with an 80C deduction" },
            { title: "EPF Calculator", href: "/calculators/epf", desc: "Your EPF balance at retirement" },
            { title: "NSC Calculator", href: "/calculators/nsc", desc: "5-year post office certificate that counts under 80C" },
          ],
        },
        {
          title: "Tax terms and guides",
          columns: 4,
          links: [
            { title: "Section 80C", href: "/glossary/section-80c", desc: "Tax deductions up to ₹1.5 lakh" },
            { title: "HRA", href: "/glossary/hra", desc: "House Rent Allowance exemption" },
            { title: "TDS", href: "/glossary/tds", desc: "Tax Deducted at Source explained" },
            { title: "Which ITR Form to File", href: "/blog/which-itr-form-should-i-file", desc: "Pick the right ITR form for your income" },
            { title: "LTCG Tax", href: "/glossary/capital-gains", desc: "Tax on profit from selling investments" },
            { title: "New Tax Regime", href: "/blog/new-tax-regime-fy-2026-27", desc: "What changed and who it suits" },
            { title: "Old vs New Regime", href: "/blog/income-tax-old-vs-new-regime-2026", desc: "The two regimes compared" },
            { title: "How to Save Income Tax", href: "/blog/how-to-save-income-tax", desc: "Practical ways to cut your tax bill" },
          ],
        },
      ]}
      relatedHubs={[
        { title: "SIP & Mutual Funds", href: "/sip" },
        { title: "Investing", href: "/investing" },
        { title: "Savings", href: "/savings" },
        { title: "Retirement", href: "/retirement" },
      ]}
    />
  );
}
