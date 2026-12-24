import ComparePage, { compareMetadata, CompareSection, InlineLink, type CompareMeta } from "@/components/compare/ComparePage";

const META: CompareMeta = {
  path: "/comparisons/ppf-vs-nps",
  title: "PPF vs NPS: Which Is Better for Retirement?",
  desc: "PPF vs NPS for retirement: 7.1% tax-free against market returns, the new 80% NPS lump sum rule, and ₹1.5 lakh a year for 25 years worked out with tax.",
  keywords: ["ppf vs nps", "nps vs ppf which is better", "ppf or nps for retirement", "nps 80 percent withdrawal"],
};

export const metadata = compareMetadata(META);

const FAQS = [
  {
    q: "Can I invest in both PPF and NPS?",
    a: "Yes. Under the old regime, PPF counts towards the ₹1.5 lakh limit of Section 80C, and NPS can use a separate ₹50,000 limit under Section 80CCD(1B).",
  },
  {
    q: "What happens to NPS and PPF if I die early?",
    a: "Your nominee receives the full PPF balance. For NPS subscribers outside the government sector, the nominee can take the full amount as a lump sum or choose regular payouts.",
  },
];

export default function PpfVsNpsPage() {
  return (
    <ComparePage
      meta={META}
      crumb="PPF vs NPS"
      h1="PPF vs NPS: which is better for retirement?"
      lead="PPF gives a set 7.1% and the full amount comes back tax-free. NPS invests partly in shares, so it may grow more, but it is not guaranteed. At 60, a non-government NPS member can take up to 80% as a lump sum, of which only 60% is tax-free, and must buy a pension with at least 20%."
      sides={["PPF", "NPS"]}
      sources="National Savings Institute, PFRDA exit rules amended 16 December 2025, Income Tax Department"
      verdict={
        <>
          <strong>PPF</strong> suits people who want a known, tax-free result and full control at the end. <strong>NPS</strong> suits people who are 15 or more years from retirement, can accept market swings, or have an employer who pays into NPS. Holding some of each is allowed.
        </>
      }
      example={{
        heading: "₹1.5 lakh a year for 25 years in PPF and in NPS",
        intro: "You put in ₹37.5 lakh, starting at 35. The NPS rows assume you take the full 80% out at 60 and use 20% to buy a pension.",
        head: ["Option", "Total at 60", "Tax-free lump sum", "Taxed lump sum", "Used for pension"],
        rows: [
          ["PPF at 7.1%", "₹103.08 lakh", "₹103.08 lakh", "Nil", "Nil"],
          ["NPS earns 8%", "₹118.43 lakh", "₹71.06 lakh", "₹23.69 lakh", "₹23.69 lakh"],
          ["NPS earns 10%", "₹162.27 lakh", "₹97.36 lakh", "₹32.45 lakh", "₹32.45 lakh"],
          ["NPS earns 12%", "₹224.00 lakh", "₹134.40 lakh", "₹44.80 lakh", "₹44.80 lakh"],
        ],
        note: (
          <>
            At a 10% return, the taxed lump sum of ₹32.45 lakh leaves about ₹22.33 lakh at the 30% rate. PPF matures after 15 years, so this example uses two 5-year extensions. Check your own figures in the <InlineLink href="/calculators/nps">NPS calculator</InlineLink>.
          </>
        ),
      }}
      table={{
        heading: "PPF vs NPS: main differences",
        head: ["Point", "PPF", "NPS Tier 1"],
        rows: [
          ["Return", "7.1% until 31 December 2026, set every quarter", "Depends on the market and your fund mix"],
          ["Can the value fall?", "No", "Yes"],
          ["Yearly deposit", "₹500 to ₹1.5 lakh", "₹1,000 or more, no upper limit"],
          ["Lock-in", "15 financial years", "Until 60, or 15 years of membership for non-government members who joined on their own"],
          ["Part withdrawal", "From the 7th year, once a year", "Up to 25% of your own contributions, at most 4 times before 60, at least 4 years apart"],
          ["Leaving early", "After 5 years, for listed reasons only", "At most 20% in cash and at least 80% for a pension, unless the balance is ₹5 lakh or less"],
          ["At the end", "Full balance, tax-free", "Up to 80% lump sum (60% tax-free); at least 20% buys a pension, which is taxed"],
          ["Deduction, old regime", "Up to ₹1.5 lakh under 80C", "80C limit plus ₹50,000 under 80CCD(1B)"],
          ["Deduction, new regime", "None", "Employer contribution only, up to 14% of basic pay"],
        ],
        note: "Government employees follow different NPS exit rules: at most 60% as a lump sum and at least 40% for a pension.",
      }}
      chooseHeading="When to choose PPF and when to choose NPS"
      choose={[
        { title: "PPF fits when", items: ["you want no risk of loss", "you want all the money back without buying a pension", "you may need part of it after the 7th year", "you are in the new regime and your employer offers no NPS"] },
        { title: "NPS fits when", items: ["retirement is 15 or more years away", "your employer contributes to NPS", "you file under the old regime and have used the ₹1.5 lakh limit", "you want part of your savings in shares at a low cost"] },
      ]}
      faqHeading="PPF vs NPS: common questions"
      faqs={FAQS}
      links={[
        { label: "NPS vs EPF", href: "/comparisons/nps-vs-epf" },
        { label: "NPS Tier 1 vs Tier 2", href: "/comparisons/nps-tier-1-vs-tier-2" },
        { label: "PPF calculator", href: "/calculators/ppf" },
        { label: "Retirement calculator", href: "/calculators/retirement" },
        { label: "Retirement planning guide", href: "/retirement" },
      ]}
      note="NPS returns are examples, not forecasts. The PPF rate can change every quarter."
    >
      <CompareSection heading="How the NPS pension part works">
        <p>At exit, at least 20% of a non-government member&apos;s NPS money must buy an annuity, which is a pension from an insurance company. The pension is added to your income and taxed at your slab rate.</p>
        <p>In the 10% example above, ₹32.45 lakh goes into the annuity. If it pays 6% a year, that is about ₹1.95 lakh a year, or ₹16,200 a month before tax. Annuity rates vary by insurer and plan, so compare quotes when you retire.</p>
        <p>Smaller balances have easier rules. Up to ₹8 lakh can be taken out in full. Between ₹8 lakh and ₹12 lakh, you can take up to ₹6 lakh at once and draw the rest over at least six years.</p>
      </CompareSection>
    </ComparePage>
  );
}
