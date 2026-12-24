import ComparePage, { compareMetadata, CompareSection, InlineLink, type CompareMeta } from "@/components/compare/ComparePage";

const META: CompareMeta = {
  path: "/comparisons/term-vs-ulip-vs-endowment",
  title: "Term Insurance vs ULIP vs Endowment Plan Compared",
  desc: "Term insurance vs ULIP vs endowment: ₹1 lakh a year for 20 years worked out for each, with life cover, charges, tax on maturity and exit rules.",
  keywords: ["term vs ulip vs endowment", "term insurance vs ulip", "ulip vs term plan and mutual fund", "endowment plan vs term insurance"],
};

export const metadata = compareMetadata(META);

const FAQS = [
  {
    q: "Is the death benefit from life insurance taxable?",
    a: "No. The amount paid to the nominee on death is tax-free for term, ULIP and endowment policies, whatever the premium was.",
  },
  {
    q: "Is there GST on life insurance premiums?",
    a: "No GST is charged on individual life insurance policies since 22 September 2025. Group policies still carry 18% GST.",
  },
];

export default function TermVsUlipVsEndowmentPage() {
  return (
    <ComparePage
      meta={META}
      crumb="Term vs ULIP vs Endowment"
      h1="Term insurance vs ULIP vs endowment: which one do you need?"
      lead="Term insurance pays only if you die during the policy, so it gives the largest cover for the lowest premium. A ULIP puts part of your premium into market funds. An endowment plan pays a fixed or bonus-based sum at the end. If your family depends on your income, cover matters first, and only term insurance gives a large cover cheaply."
      sides={["Term", "ULIP", "Endowment"]}
      sources="Income Tax Department, IRDAI product rules"
      verdict={
        <>
          <strong>Term insurance</strong> suits anyone with dependants or a home loan. A <strong>ULIP</strong> can suit a long-term investor who checks the charges and stays 15 years or more. An <strong>endowment plan</strong> suits someone who wants a known sum and accepts a low return. ULIPs and endowments usually give a cover of about 10 times the yearly premium.
        </>
      }
      example={{
        heading: "₹1 lakh a year for 20 years: what each option gives",
        intro: "You pay ₹20 lakh in total. The term row assumes a ₹15,000 premium for ₹1 crore of cover, with the other ₹85,000 a year in an equity fund. Your own premium depends on age, health and smoking.",
        head: ["Option", "Life cover", "Value after 20 years, after tax"],
        rows: [
          ["Term + fund earning 8%", "₹1 crore, plus the fund", "₹38.92 lakh"],
          ["Term + fund earning 10%", "₹1 crore, plus the fund", "₹48.96 lakh"],
          ["ULIP earning 6% after charges", "About ₹10 lakh", "₹38.99 lakh"],
          ["ULIP earning 8% after charges", "About ₹10 lakh", "₹49.42 lakh"],
          ["Endowment returning 4%", "About ₹10 lakh", "₹30.97 lakh"],
          ["Endowment returning 5%", "About ₹10 lakh", "₹34.72 lakh"],
        ],
        note: (
          <>
            The money values of a term plan with a fund and of a ULIP can be close, because ULIP maturity can be tax-free. The large difference is the cover: ₹1 crore against about ₹10 lakh. All returns here are examples. Test yours in the <InlineLink href="/calculators/sip">SIP calculator</InlineLink>.
          </>
        ),
      }}
      table={{
        heading: "Term vs ULIP vs endowment: main differences",
        head: ["Point", "Term plan", "ULIP", "Endowment plan"],
        rows: [
          ["What it is", "Life cover only", "Life cover plus market funds", "Life cover plus savings"],
          ["If you die", "Full cover is paid", "Cover or fund value, whichever is higher, in most plans", "Cover plus any bonus"],
          ["If you live to the end", "Nothing, unless you bought return of premium", "Fund value", "Agreed sum plus any bonus"],
          ["Can the value fall?", "Not applicable", "Yes", "Guaranteed part cannot; bonuses are not promised"],
          ["Charges", "Included in the premium", "Fund management, mortality and policy charges", "Built into the return, not shown separately"],
          ["Leaving early", "Stop paying; the cover ends", "Money is locked for 5 years", "A surrender value applies, often well below what you paid in the first years"],
          ["Tax at maturity", "Not applicable", "Tax-free if yearly premiums are ₹2.5 lakh or less", "Tax-free if yearly premiums are ₹5 lakh or less"],
          ["80C deduction (old regime only)", "Yes", "Yes", "Yes"],
        ],
        note: "The ₹2.5 lakh limit covers ULIPs issued from 1 February 2021. The ₹5 lakh limit covers other policies issued from 1 April 2023. In both cases the cover must also be at least 10 times the yearly premium.",
      }}
      chooseHeading="When term insurance fits and when the others do"
      choose={[
        { title: "Term insurance fits when", items: ["someone depends on your income", "you have a home loan or other large debt", "you want to choose your investments separately", "your budget is small and the cover needed is large"] },
        { title: "A ULIP or endowment may fit when", items: ["you already have enough term cover", "you will pay for the full term without a break", "you have read the charges or the guaranteed return in the benefit illustration", "you want insurance and savings in one contract and accept its limits"] },
      ]}
      faqHeading="Term vs ULIP vs endowment: common questions"
      faqs={FAQS}
      links={[
        { label: "Term insurance guide", href: "/blog/term-insurance-guide-india" },
        { label: "Term vs whole life insurance", href: "/blog/term-insurance-vs-life-insurance" },
        { label: "Floater vs individual health insurance", href: "/comparisons/floater-vs-individual-health-insurance" },
        { label: "Mutual fund vs stocks", href: "/comparisons/mutual-fund-vs-stocks" },
        { label: "Lumpsum calculator", href: "/calculators/lumpsum" },
      ]}
      note="ULIPs and mutual funds are subject to market risk."
    >
      <CompareSection heading="How much life cover does a family need?">
        <p>Add up what your family would have to pay without your income: living costs for the years they depend on you, loans still owed, and goals such as education. Then subtract savings they could use.</p>
        <p>For example, ₹50,000 a month for 15 years is ₹90 lakh, before inflation. Add a ₹30 lakh loan and subtract ₹20 lakh of savings, and the need is about ₹1 crore. A policy with ₹10 lakh of cover would leave most of that open.</p>
      </CompareSection>
      <CompareSection heading="What if you already have an endowment plan or ULIP?">
        <p>Ask the insurer for three numbers: the surrender value today, the paid-up value if you stop paying, and the maturity value if you continue. For policies sold since 1 October 2024, insurers must offer a surrender value after the first full year&apos;s premium.</p>
        <p>Buy any term cover you need before you stop an old policy. Compare the return on future premiums only, because the money already paid cannot be undone.</p>
      </CompareSection>
    </ComparePage>
  );
}
