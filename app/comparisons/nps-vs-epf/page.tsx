import ComparePage, { compareMetadata, CompareSection, InlineLink, type CompareMeta } from "@/components/compare/ComparePage";

const META: CompareMeta = {
  path: "/comparisons/nps-vs-epf",
  title: "NPS vs EPF: Which Is Better for Salaried People?",
  desc: "NPS vs EPF for salaried people: 8.25% EPF against market-linked NPS, the new ₹25,000 PF wage limit, tax at withdrawal and a 25-year worked example.",
  keywords: ["nps vs epf", "epf vs nps which is better", "epf or nps for salaried", "employer nps contribution new tax regime"],
};

export const metadata = compareMetadata(META);

const FAQS = [
  {
    q: "Can I have both EPF and NPS?",
    a: "Yes. EPF is part of your job if your employer is covered. You can open an NPS account on your own, and your employer can also contribute to it as part of your salary.",
  },
  {
    q: "Can I stop EPF and move the money to NPS?",
    a: "Usually not while you are employed and already an EPF member. Someone joining a first job with PF wages above ₹25,000 a month can ask to stay out of EPF, if the employer agrees.",
  },
];

export default function NpsVsEpfPage() {
  return (
    <ComparePage
      meta={META}
      crumb="NPS vs EPF"
      h1="NPS vs EPF: which is better for salaried people?"
      lead="EPF is safer and simpler: it paid 8.25% for FY 2025-26, and withdrawals are tax-free after five years of service. NPS can grow more because part of it is in shares, but the result is not fixed. EPF is compulsory if your PF wage is ₹25,000 a month or less, so for most people the real question is whether to add NPS."
      sides={["NPS", "EPF"]}
      sources="labour ministry notification S.O. 5109(E) of 17 September 2026, PFRDA exit rules, Income Tax Department"
      verdict={
        <>
          <strong>EPF</strong> suits people who want a declared rate and tax-free money. <strong>NPS</strong> suits people with 15 or more working years left, and anyone whose employer will pay into it, because that contribution cuts tax even in the new regime.
        </>
      }
      example={{
        heading: "₹10,000 a month for 25 years in EPF and in NPS",
        intro: "You put in ₹30 lakh either way. The NPS rows assume you take 80% as a lump sum at 60, pay 30% tax and cess on the part above 60%, and use 20% to buy a pension.",
        head: ["Option", "Total at the end", "In hand after tax", "Used for pension"],
        rows: [
          ["EPF at 8.25%", "₹95.06 lakh", "₹95.06 lakh", "Nil"],
          ["NPS earns 8%", "₹95.74 lakh", "₹70.61 lakh", "₹19.15 lakh"],
          ["NPS earns 10%", "₹133.79 lakh", "₹98.68 lakh", "₹26.76 lakh"],
          ["NPS earns 12%", "₹189.76 lakh", "₹139.97 lakh", "₹37.95 lakh"],
        ],
        note: (
          <>
            The EPF row assumes 8.25% every year, but the rate is declared one year at a time. Work out your own balance in the <InlineLink href="/calculators/epf">EPF calculator</InlineLink>.
          </>
        ),
      }}
      table={{
        heading: "NPS vs EPF: main differences",
        head: ["Point", "NPS", "EPF"],
        rows: [
          ["Who can join", "Citizens aged 18 or above", "Employees of covered employers; compulsory up to ₹25,000 PF wages a month"],
          ["Return", "Depends on the market and your fund mix", "Declared each year; 8.25% for FY 2025-26"],
          ["Your contribution", "Any amount, at least ₹1,000 a year", "12% of PF wages"],
          ["Employer contribution", "Optional", "12% of PF wages, part of which can go to the pension scheme (EPS)"],
          ["Deduction on your own money", "Old regime: 80C limit plus ₹50,000", "Old regime: within the ₹1.5 lakh 80C limit"],
          ["Tax on employer money", "Deductible up to 14% of basic pay in the new regime, 10% in the old regime for private staff", "Not taxed up to 12% of salary"],
          ["Joint limit", "Employer money in EPF, NPS and superannuation above ₹7.5 lakh a year is taxed", "Same limit"],
          ["Tax at the end", "60% is tax-free; the rest of the lump sum and the pension are taxed", "Tax-free after 5 years of continuous service"],
          ["Withdrawal while working", "Up to 25% of your own contributions, at most 4 times before 60", "Up to 75% of the balance after 12 months of membership"],
          ["Changing jobs", "Same account number", "Same UAN; move the old balance to the new employer"],
        ],
      }}
      chooseHeading="When to add NPS and when EPF is enough"
      choose={[
        { title: "Adding NPS fits when", items: ["your employer offers NPS as part of your salary", "you are in the 20% or 30% slab under the new regime", "you have 15 or more years to retirement", "almost all your savings are in fixed-rate products"] },
        { title: "Staying with EPF fits when", items: ["you want a known rate and no market risk", "you retire within about 10 years", "you do not want to buy a pension with part of the money", "you may need the money for a house or an emergency"] },
      ]}
      faqHeading="NPS vs EPF: common questions"
      faqs={FAQS}
      links={[
        { label: "NPS calculator", href: "/calculators/nps" },
        { label: "EPF interest rate history", href: "/research/epf-rate-history" },
        { label: "PPF vs NPS", href: "/comparisons/ppf-vs-nps" },
        { label: "Old vs new tax regime", href: "/comparisons/old-vs-new-tax-regime" },
        { label: "How to withdraw EPF online", href: "/blog/epf-withdrawal-online-2026" },
      ]}
      note="NPS returns are examples, not forecasts. EPF withdrawal limits follow the EPF Scheme, 2026."
    >
      <CompareSection heading="How employer NPS cuts tax in the new regime">
        <p>Employer NPS is one of the few deductions left in the new regime. The employer&apos;s contribution is deductible up to 14% of basic pay plus dearness allowance, under Section 80CCD(2), now Section 124 of the Income-tax Act, 2025.</p>
        <p>Take a basic salary of ₹60,000 a month. A 10% employer contribution is ₹72,000 a year and saves ₹22,464 in the 30% slab. At 14%, it is ₹1,00,800 a year and saves ₹31,450. The money comes out of your CTC, so your monthly pay goes down while your NPS balance goes up.</p>
      </CompareSection>
      <CompareSection heading="What the ₹25,000 PF wage limit changed">
        <p>From 17 September 2026 the EPF wage ceiling went up from ₹15,000 to ₹25,000 a month. At the ceiling, you pay ₹3,000 a month. Your employer also pays ₹3,000, split into ₹2,083 for the pension scheme and ₹917 for EPF.</p>
        <p>Many employers deduct 12% of full basic pay instead of stopping at the ceiling. If your own contributions go above ₹2.5 lakh a year, the interest on the extra part is taxed each year.</p>
      </CompareSection>
    </ComparePage>
  );
}
