import ComparePage, { compareMetadata, CompareSection, InlineLink, type CompareMeta } from "@/components/compare/ComparePage";

const META: CompareMeta = {
  path: "/comparisons/old-vs-new-tax-regime",
  title: "Old vs New Tax Regime FY 2026-27: Which Is Better?",
  desc: "Old vs new tax regime for FY 2026-27: tax at ₹8 lakh to ₹50 lakh salary in both, slabs side by side, and the deductions needed for the old regime to win.",
  keywords: ["old vs new tax regime", "old vs new tax regime which is better", "new tax regime vs old tax regime fy 2026-27", "old regime vs new regime for salaried"],
};

export const metadata = compareMetadata(META);

const FAQS = [
  {
    q: "Can I switch between the old and new regime every year?",
    a: "Yes, if you have no business or professional income. You choose when you file your return, whatever you told your employer. If you have business income, you can return to the new regime only once after leaving it.",
  },
  {
    q: "What happens if I file my return late?",
    a: "The old regime is available only if you file by the due date. A late return is taxed under the new regime.",
  },
  {
    q: "Is the old regime better for senior citizens?",
    a: "Not usually. In the old regime the tax-free slab is ₹3 lakh from age 60 and ₹5 lakh from age 80, but the new regime still charges nothing up to ₹12 lakh of taxable income at any age.",
  },
];

export default function OldVsNewTaxRegimePage() {
  return (
    <ComparePage
      meta={META}
      crumb="Old vs New Tax Regime"
      h1="Old vs new tax regime: which is better in FY 2026-27?"
      lead="The new regime is better for most salaried people. It charges no tax up to a salary of ₹12.75 lakh and has lower slab rates above that. The old regime is better only if you have large deductions. At a ₹15 lakh salary you need more than ₹5.44 lakh of them, and above about ₹24 lakh you need more than ₹8 lakh."
      sides={["Old regime", "New regime"]}
      sources="Income Tax Department, Finance Act 2026"
      verdict={
        <>
          The <strong>new regime</strong> suits people without a home loan or a large rent claim, and anyone earning up to ₹12.75 lakh. The <strong>old regime</strong> suits people who pay high rent, or who have a home loan and also use the 80C, NPS and health insurance limits.
        </>
      }
      example={{
        heading: "Tax at each salary: new regime vs old regime",
        intro: "All figures are for a salaried person below 60 and include the standard deduction, rebate and 4% cess. The last old-regime column uses 80C (₹1.5 lakh), NPS (₹50,000), health insurance (₹25,000) and home loan interest (₹2 lakh).",
        head: ["Salary", "New regime tax", "Old regime, ₹1.5 lakh of deductions", "Old regime, ₹4.25 lakh of deductions", "Deductions needed to match the new regime"],
        rows: [
          ["₹8 lakh", "Nil", "₹33,800", "Nil", "₹2.50 lakh"],
          ["₹10 lakh", "Nil", "₹75,400", "₹18,200", "₹4.50 lakh"],
          ["₹12 lakh", "Nil", "₹1,17,000", "₹59,800", "₹6.50 lakh"],
          ["₹12.75 lakh", "Nil", "₹1,40,400", "₹75,400", "₹7.25 lakh"],
          ["₹15 lakh", "₹97,500", "₹2,10,600", "₹1,24,800", "₹5.44 lakh"],
          ["₹20 lakh", "₹1,92,400", "₹3,66,600", "₹2,80,800", "₹7.09 lakh"],
          ["₹25 lakh", "₹3,19,800", "₹5,22,600", "₹4,36,800", "₹8.00 lakh"],
          ["₹30 lakh", "₹4,75,800", "₹6,78,600", "₹5,92,800", "₹8.00 lakh"],
          ["₹50 lakh", "₹10,99,800", "₹13,02,600", "₹12,16,800", "₹8.00 lakh"],
        ],
        note: (
          <>
            The last column does not count the ₹50,000 standard deduction. See more salaries on the <InlineLink href="/tax-regime-break-even">break-even deduction page</InlineLink>, or enter your own figures in the <InlineLink href="/calculators/income-tax">income tax calculator</InlineLink>.
          </>
        ),
      }}
      table={{
        heading: "Tax slabs side by side for FY 2026-27",
        intro: "Budget 2026 did not change the slabs in either regime. The old regime slabs below are for people under 60.",
        head: ["Taxable income", "Old regime", "New regime"],
        rows: [
          ["Up to ₹2.5 lakh", "Nil", "Nil"],
          ["₹2.5 lakh to ₹4 lakh", "5%", "Nil"],
          ["₹4 lakh to ₹5 lakh", "5%", "5%"],
          ["₹5 lakh to ₹8 lakh", "20%", "5%"],
          ["₹8 lakh to ₹10 lakh", "20%", "10%"],
          ["₹10 lakh to ₹12 lakh", "30%", "10%"],
          ["₹12 lakh to ₹16 lakh", "30%", "15%"],
          ["₹16 lakh to ₹20 lakh", "30%", "20%"],
          ["₹20 lakh to ₹24 lakh", "30%", "25%"],
          ["Above ₹24 lakh", "30%", "30%"],
          ["Standard deduction (salary, pension)", "₹50,000", "₹75,000"],
          ["Tax rebate", "Up to ₹12,500, for taxable income up to ₹5 lakh", "Up to ₹60,000, for taxable income up to ₹12 lakh"],
          ["Highest surcharge", "37%", "25%"],
        ],
        note: "The rebate does not cover special-rate income, such as gains on shares.",
      }}
      chooseHeading="When the old regime wins and when the new regime wins"
      choose={[
        { title: "The old regime wins when", items: ["your deductions are above the matching figure in the table", "you pay high rent and get HRA", "you have home loan interest and also use the full 80C and NPS limits"] },
        { title: "The new regime wins when", items: ["your salary is ₹12.75 lakh or less", "80C is your only large deduction", "you live in your own home without a loan", "you want fewer proofs to submit"] },
      ]}
      faqHeading="Old vs new tax regime: common questions"
      faqs={FAQS}
      links={[
        { label: "Income tax calculator", href: "/calculators/income-tax" },
        { label: "HRA calculator", href: "/calculators/hra" },
        { label: "Income tax slab history", href: "/research/income-tax-slabs-history" },
        { label: "ELSS vs PPF", href: "/comparisons/elss-vs-ppf" },
        { label: "Take-home salary calculator", href: "/calculators/take-home-salary" },
      ]}
      note="Tax rules for FY 2026-27, called tax year 2026-27 in the Income-tax Act, 2025."
    >
      <CompareSection heading="Example: when the old regime saves money at ₹15 lakh">
        <p>Take a salary of ₹15 lakh with ₹6.5 lakh of deductions: 80C ₹1.5 lakh, NPS ₹50,000, health insurance ₹25,000, home loan interest ₹2 lakh and HRA ₹2.25 lakh. Taxable income in the old regime is ₹8 lakh and the tax is ₹75,400.</p>
        <p>The new regime tax on the same salary is ₹97,500. The old regime saves ₹22,100. Without the HRA claim, deductions fall to ₹4.25 lakh and the new regime wins by ₹27,300.</p>
        <p>You can usually claim both HRA and home loan interest only if you rent one home and own another, for example because you work in a different city.</p>
      </CompareSection>
      <CompareSection heading="Deductions you keep and lose in the new regime">
        <p>The new regime keeps the ₹75,000 standard deduction and the employer&apos;s NPS contribution, up to 14% of basic pay. It removes 80C, 80D, your own NPS deduction, the HRA exemption, leave travel allowance and interest on a loan for the home you live in.</p>
        <p>The old regime allows all of these. The main limits are ₹1.5 lakh under 80C, ₹50,000 for your own NPS, ₹25,000 to ₹1 lakh for health insurance and ₹2 lakh for home loan interest.</p>
      </CompareSection>
      <CompareSection heading="How to choose your regime">
        <p>The new regime is the default. Tell your employer at the start of the year if you want tax deducted under the old one. You can still change your choice when you file, as long as you file by the due date.</p>
      </CompareSection>
    </ComparePage>
  );
}
