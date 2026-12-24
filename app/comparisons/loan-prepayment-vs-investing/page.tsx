import ComparePage, { compareMetadata, CompareSection, InlineLink, type CompareMeta } from "@/components/compare/ComparePage";

const META: CompareMeta = {
  path: "/comparisons/loan-prepayment-vs-investing",
  title: "Prepay Home Loan or Invest? ₹5 Lakh Compared",
  desc: "Should you prepay your home loan or invest? With an 8.5% loan, ₹5 lakh must earn about 9.6% a year before tax to beat prepayment. See the full maths.",
  keywords: ["prepay home loan or invest", "home loan prepayment vs investing", "prepay home loan or invest in sip", "loan prepayment vs mutual fund india"],
};

export const metadata = compareMetadata(META);

const FAQS = [
  {
    q: "Is there a penalty for prepaying a home loan?",
    a: "Not on a floating-rate home loan taken by an individual for personal use. RBI does not allow banks and housing finance companies to charge for it. A fixed-rate loan can carry a charge, so read the loan agreement.",
  },
  {
    q: "Should I reduce the EMI or the loan term after prepaying?",
    a: "Reducing the term saves more interest, because you keep paying the same EMI on a smaller loan. Reducing the EMI helps if you need more money each month.",
  },
];

export default function LoanPrepaymentVsInvestingPage() {
  return (
    <ComparePage
      meta={META}
      crumb="Loan Prepayment vs Investing"
      h1="Should you prepay your home loan or invest?"
      lead="Prepaying a loan gives you a certain return equal to the loan rate. If your home loan costs 8.5%, an equity investment must earn about 9.6% a year for 10 years to match it after tax. An FD cannot match it. Prepaying is the safer choice, and investing pays only if markets do well."
      sides={["Prepay", "Invest"]}
      sources="RBI, SBI home loan page, Income Tax Department"
      verdict={
        <>
          <strong>Prepaying</strong> suits people in the new regime, people with loans above 9%, and anyone who wants certainty. <strong>Investing</strong> suits people with 10 or more years ahead who can accept a loss in some years. Keep six months of expenses aside before you do either.
        </>
      }
      example={{
        heading: "₹5 lakh used both ways, after 10 years",
        intro: "The loan costs 8.5% with no tax deduction. The first row shows what the interest you avoid is worth after 10 years. The equity rows are after 12.5% long-term tax and cess.",
        head: ["What you do with ₹5 lakh", "Worth after 10 years", "Certain?"],
        rows: [
          ["Prepay the 8.5% home loan", "₹11.66 lakh", "Yes, if the rate stays the same"],
          ["FD at 6.5%, 30% slab", "₹7.74 lakh", "Yes"],
          ["Equity fund earns 6% a year", "₹8.60 lakh", "No"],
          ["Equity fund earns 8% a year", "₹10.20 lakh", "No"],
          ["Equity fund earns 10% a year", "₹12.10 lakh", "No"],
          ["Equity fund earns 12% a year", "₹14.32 lakh", "No"],
        ],
        note: (
          <>
            At a loan rate of 8%, the equity fund needs about 9% a year to match prepayment. Check your loan in the <InlineLink href="/calculators/emi">EMI calculator</InlineLink> and an investment in the <InlineLink href="/calculators/lumpsum">lumpsum calculator</InlineLink>.
          </>
        ),
      }}
      table={{
        heading: "Prepaying vs investing: main differences",
        head: ["Point", "Prepay the loan", "Invest in an equity fund"],
        rows: [
          ["Return", "Equal to your loan rate", "Depends on the market"],
          ["Risk", "None", "Value can fall, even over several years"],
          ["Tax on the benefit", "None", "12.5% on yearly gains above ₹1.25 lakh"],
          ["Getting the money back", "Hard; you would need a new loan or top-up", "Any working day"],
          ["Effect on the household", "Loan ends sooner or the EMI falls", "Loan continues, with an investment beside it"],
          ["Charges", "None on floating-rate home loans to individuals", "Fund expense ratio"],
        ],
      }}
      chooseHeading="When to prepay and when to invest"
      choose={[
        { title: "Prepaying fits when", items: ["your loan rate is above 9%, as with most personal loans", "you are in the new regime and claim no interest deduction", "you are in the first half of the loan, when interest is highest", "the debt worries you"] },
        { title: "Investing fits when", items: ["you will not need the money for 10 years or more", "your interest is fully deductible in the old regime", "you have an employer NPS option you have not used", "you would keep the investment through a fall"] },
      ]}
      faqHeading="Prepay or invest: common questions"
      faqs={FAQS}
      links={[
        { label: "Home loan tax benefit", href: "/blog/home-loan-tax-benefit" },
        { label: "Loans guide", href: "/loans" },
        { label: "Rent vs buy calculator", href: "/calculators/rent-vs-buy" },
        { label: "Old vs new tax regime", href: "/comparisons/old-vs-new-tax-regime" },
        { label: "RBI repo rate history", href: "/research/rbi-repo-rate-history" },
      ]}
      note="Equity returns are examples, not forecasts."
    >
      <CompareSection heading="How much a ₹5 lakh prepayment saves">
        <p>Take a ₹50 lakh loan at 8.5% for 20 years, with an EMI of ₹43,391. If you prepay ₹5 lakh at the start and keep the same EMI, the loan ends in about 15 years and 8 months. You save about ₹17.6 lakh in interest.</p>
        <p>The saving is smaller if you prepay later, because less interest is left to avoid.</p>
      </CompareSection>
      <CompareSection heading="When the home loan tax deduction changes the answer">
        <p>In the new regime there is no interest deduction on a home you live in, so the full 8.5% counts. In the old regime you can deduct up to ₹2 lakh of interest a year under Section 24(b), now Section 22.</p>
        <p>The cap matters more than most guides say. A ₹50 lakh loan at 8.5% costs about ₹4.2 lakh in interest in the first year, so a prepayment cuts interest you were not deducting anyway. Only when yearly interest is ₹2 lakh or less, on a loan of about ₹23.5 lakh, does the real cost fall to about 5.85% in the 30% slab.</p>
      </CompareSection>
    </ComparePage>
  );
}
