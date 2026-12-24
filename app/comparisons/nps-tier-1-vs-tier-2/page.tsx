import ComparePage, { compareMetadata, CompareSection, InlineLink, type CompareMeta } from "@/components/compare/ComparePage";

const META: CompareMeta = {
  path: "/comparisons/nps-tier-1-vs-tier-2",
  title: "NPS Tier 1 vs Tier 2: Difference, Tax, Withdrawal",
  desc: "NPS Tier 1 is a locked pension account with tax benefits. Tier 2 lets you withdraw any time but gives no deduction. Rules and a worked example for 2026.",
  keywords: ["nps tier 1 vs tier 2", "difference between nps tier 1 and tier 2", "nps tier 2 tax benefits", "nps tier 2 withdrawal"],
};

export const metadata = compareMetadata(META);

const FAQS = [
  {
    q: "Can I open NPS Tier 2 without Tier 1?",
    a: "No. You need an active Tier 1 account first. If you close Tier 1, Tier 2 is closed too.",
  },
  {
    q: "Can I move money from Tier 2 to Tier 1?",
    a: "Yes. You can transfer money from Tier 2 to Tier 1 at any time. It then follows Tier 1 rules, including the lock-in. You cannot move money from Tier 1 to Tier 2.",
  },
];

export default function NpsTier1VsTier2Page() {
  return (
    <ComparePage
      meta={META}
      crumb="NPS Tier 1 vs Tier 2"
      h1="NPS Tier 1 vs Tier 2: what is the difference?"
      lead="NPS Tier 1 is the pension account. It gives tax benefits and is locked until 60 for most people. NPS Tier 2 is an optional add-on with the same fund managers. You can withdraw from it on any day, but it gives no tax deduction, except to central government staff who choose a 3-year lock-in."
      sides={["Tier 1", "Tier 2"]}
      sources="PFRDA exit rules amended 16 December 2025, Income Tax Department"
      verdict={
        <>
          <strong>Tier 1</strong> suits retirement savings and employer contributions. <strong>Tier 2</strong> suits someone who already has Tier 1 and wants its low-cost funds without a lock-in. For a tax benefit, only Tier 1 helps most people.
        </>
      }
      example={{
        heading: "₹50,000 a year for 20 years in Tier 1 and in Tier 2",
        intro: "Both accounts earn 10% a year in this example and grow to ₹31.50 lakh. The difference is tax and access. The tax rate used is 30% plus cess.",
        head: ["Point", "Tier 1", "Tier 2"],
        rows: [
          ["Tax saved while investing (old regime)", "₹15,600 a year, ₹3.12 lakh in all", "Nil"],
          ["Tax-free lump sum", "₹18.90 lakh (60%)", "Nil; your gain is taxed"],
          ["Taxed lump sum", "₹6.30 lakh (20%)", "₹31.50 lakh, or about ₹24.79 lakh after tax"],
          ["Must buy a pension", "₹6.30 lakh (20%)", "Nil"],
        ],
        note: (
          <>
            In the new regime your own Tier 1 deposit saves no tax, so the first row becomes nil. Try other amounts in the <InlineLink href="/calculators/nps">NPS calculator</InlineLink>.
          </>
        ),
      }}
      table={{
        heading: "NPS Tier 1 vs Tier 2: main differences",
        head: ["Point", "Tier 1", "Tier 2"],
        rows: [
          ["Purpose", "Retirement pension", "Flexible investment"],
          ["Who can open it", "Citizens aged 18 or above", "Only someone with an active Tier 1"],
          ["Yearly minimum", "₹1,000", "None"],
          ["Withdrawal", "Up to 25% of your own contributions, at most 4 times before 60, at least 4 years apart", "Any amount on any working day"],
          ["Your own deduction (old regime)", "Within the 80C limit, plus ₹50,000 under 80CCD(1B)", "None, except the central government 3-year option"],
          ["Employer deduction", "Up to 14% of basic pay in the new regime; 10% in the old regime for private staff", "None"],
          ["At exit (non-government)", "Up to 80% lump sum, 60% of it tax-free; at least 20% for a pension", "Full amount"],
          ["At exit (government)", "Up to 60% lump sum; at least 40% for a pension", "Full amount"],
          ["Tax on gains", "None while invested", "Commonly taxed at your slab rate when you withdraw"],
        ],
      }}
      chooseHeading="When to use Tier 1 and when to use Tier 2"
      choose={[
        { title: "Tier 1 fits when", items: ["you are saving for life after 60", "your employer contributes to NPS", "you file under the old regime and want the extra ₹50,000 deduction"] },
        { title: "Tier 2 fits when", items: ["you may need the money before 60", "you already run Tier 1 and like its funds", "you are a central government employee using the 3-year tax-saver option"] },
      ]}
      faqHeading="NPS Tier 1 vs Tier 2: common questions"
      faqs={FAQS}
      links={[
        { label: "NPS vs EPF", href: "/comparisons/nps-vs-epf" },
        { label: "PPF vs NPS", href: "/comparisons/ppf-vs-nps" },
        { label: "NPS explained", href: "/blog/nps-explained" },
        { label: "Retirement calculator", href: "/calculators/retirement" },
      ]}
      note="The 10% return is an example, not a forecast. The Income-tax Act has no separate rule for Tier 2 gains, so confirm the treatment with a tax adviser."
    >
      <CompareSection heading="How much tax can NPS Tier 1 save?">
        <p>Tier 1 has three separate deductions. The first is up to 10% of salary inside the ₹1.5 lakh 80C limit. The second is ₹50,000 more under 80CCD(1B). Both need the old regime. The third is the employer&apos;s contribution under 80CCD(2), which works in both regimes.</p>
        <p>On a basic salary of ₹1 lakh a month in the new regime, a 14% employer contribution is ₹1.68 lakh a year. It saves about ₹52,400 in the 30% slab.</p>
      </CompareSection>
      <CompareSection heading="Can you leave Tier 1 before 60?">
        <p>Yes, with limits. A non-government member who joined on their own can take a normal exit after 15 years of membership. If you leave before that, at least 80% must buy a pension, unless the balance is ₹5 lakh or less, when you can take it all.</p>
        <p>If your NPS came through an employer, the 15-year route does not apply in the same way. Ask your employer or the record-keeping agency before planning around it.</p>
      </CompareSection>
    </ComparePage>
  );
}
