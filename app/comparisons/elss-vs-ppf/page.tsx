import ComparePage, { compareMetadata, CompareSection, InlineLink, type CompareMeta } from "@/components/compare/ComparePage";

const META: CompareMeta = {
  path: "/comparisons/elss-vs-ppf",
  title: "ELSS vs PPF: Which Is Better for 80C?",
  desc: "ELSS vs PPF for Section 80C: 3-year lock-in against 15 years, market returns against 7.1% tax-free, and ₹1.5 lakh a year worked out after tax.",
  keywords: ["elss vs ppf", "elss vs ppf for 80c", "ppf vs elss returns 2026", "which is better elss or ppf"],
};

export const metadata = compareMetadata(META);

const FAQS = [
  {
    q: "Can I split ₹1.5 lakh between ELSS and PPF?",
    a: "Yes. The ₹1.5 lakh limit covers both together, along with EPF, life insurance premiums and home loan principal. Check how much of it your EPF already uses.",
  },
  {
    q: "Does an ELSS SIP unlock all at once after three years?",
    a: "No. Each instalment is locked for three years from its own date. An instalment paid in March 2027 can be sold from March 2030.",
  },
];

export default function ElssVsPpfPage() {
  return (
    <ComparePage
      meta={META}
      crumb="ELSS vs PPF"
      h1="ELSS vs PPF: which is better for 80C?"
      lead="ELSS is an equity mutual fund with a 3-year lock-in, so it can grow faster but can also fall. PPF pays 7.1% tax-free with a 15-year term and no risk of loss. ELSS needs to earn about 8% a year to match PPF after tax. Both save tax under Section 80C only in the old regime."
      sides={["ELSS", "PPF"]}
      sources="National Savings Institute, Income Tax Department"
      verdict={
        <>
          <strong>ELSS</strong> suits people with seven or more years who can sit through a market fall. <strong>PPF</strong> suits people who want a known, tax-free result. In the <strong>new regime</strong> neither one cuts your tax, so choose on return, risk and lock-in alone.
        </>
      }
      example={{
        heading: "₹1.5 lakh a year for 15 years in ELSS and in PPF",
        intro: "You invest ₹22.5 lakh in both. The ELSS column assumes you sell everything in one year at the end.",
        head: ["Option", "Value before tax", "Value after tax"],
        rows: [
          ["PPF at 7.1%", "₹40.68 lakh", "₹40.68 lakh"],
          ["ELSS earns 6% a year", "₹37.01 lakh", "₹35.29 lakh"],
          ["ELSS earns 8% a year", "₹43.99 lakh", "₹41.36 lakh"],
          ["ELSS earns 10% a year", "₹52.42 lakh", "₹48.70 lakh"],
          ["ELSS earns 12% a year", "₹62.63 lakh", "₹57.58 lakh"],
        ],
        note: (
          <>
            ELSS tax is 12.5% on gains above ₹1.25 lakh a year, plus 4% cess. The ELSS returns are examples. Work out your own with the <InlineLink href="/calculators/ppf">PPF calculator</InlineLink> and the <InlineLink href="/calculators/sip">SIP calculator</InlineLink>.
          </>
        ),
      }}
      table={{
        heading: "ELSS vs PPF: main differences",
        head: ["Point", "ELSS", "PPF"],
        rows: [
          ["What it is", "Equity Linked Savings Scheme, a mutual fund that buys shares", "Public Provident Fund, a government savings scheme"],
          ["Return", "Depends on the market", "7.1% until 31 December 2026, set every quarter"],
          ["Can the value fall?", "Yes", "No"],
          ["Lock-in", "3 years from each purchase", "15 financial years"],
          ["Early access", "None before 3 years", "Part withdrawal from the 7th year; loan from the 3rd to the 6th year"],
          ["Tax on gains", "12.5% on yearly gains above ₹1.25 lakh", "None"],
          ["Yearly limit", "No upper limit; ₹1.5 lakh counts for 80C", "₹1.5 lakh"],
          ["80C deduction", "Old regime only", "Old regime only"],
        ],
      }}
      chooseHeading="When to choose ELSS and when to choose PPF"
      choose={[
        { title: "ELSS fits when", items: ["you can leave the money for seven years or more", "a fall of 30% would not make you sell", "you want the shortest lock-in under 80C", "most of your other savings are in EPF or FDs"] },
        { title: "PPF fits when", items: ["you want to know the money cannot shrink", "you want tax-free interest in any regime", "the goal is 15 or more years away", "you have no EPF and need a safe long-term part"] },
      ]}
      faqHeading="ELSS vs PPF: common questions"
      faqs={FAQS}
      links={[
        { label: "PPF vs NPS", href: "/comparisons/ppf-vs-nps" },
        { label: "ELSS vs PPF vs NPS", href: "/blog/elss-vs-ppf-vs-nps" },
        { label: "Old vs new tax regime", href: "/comparisons/old-vs-new-tax-regime" },
        { label: "PPF interest rate history", href: "/research/ppf-rate-history" },
        { label: "Lumpsum calculator", href: "/calculators/lumpsum" },
      ]}
      note="ELSS funds are subject to market risk."
    >
      <CompareSection heading="How much tax do ELSS and PPF save?">
        <p>ELSS and PPF save the same tax. A full ₹1.5 lakh investment cuts old-regime tax by ₹46,800 in the 30% slab, ₹31,200 in the 20% slab and ₹7,800 in the 5% slab, including cess.</p>
        <p>The saving applies only if the old regime suits you overall. Section 80C is Section 123 in the Income-tax Act, 2025, which has applied since 1 April 2026. The limit is still ₹1.5 lakh.</p>
      </CompareSection>
    </ComparePage>
  );
}
