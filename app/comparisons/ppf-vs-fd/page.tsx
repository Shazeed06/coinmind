import ComparePage, { compareMetadata, CompareSection, InlineLink, type CompareMeta } from "@/components/compare/ComparePage";

const META: CompareMeta = {
  path: "/comparisons/ppf-vs-fd",
  title: "PPF vs FD: Which Is Better After Tax in 2026?",
  desc: "PPF vs FD compared after tax: 7.1% tax-free against a 6.5% FD, ₹1.5 lakh a year for 15 years worked out by tax slab, plus lock-in and withdrawal rules.",
  keywords: ["ppf vs fd", "ppf or fd which is better", "ppf vs fixed deposit", "ppf vs fd 2026"],
};

export const metadata = compareMetadata(META);

const FAQS = [
  {
    q: "Can I open a PPF account and an FD together?",
    a: "Yes. There is no rule against holding both. One person can hold only one PPF account, but any number of FDs.",
  },
  {
    q: "Is the PPF rate fixed for all 15 years?",
    a: "No. The Ministry of Finance reviews the PPF rate every quarter, and the new rate applies to your whole balance. It has stayed at 7.1% since April 2020. An FD keeps the rate you booked until it matures.",
  },
];

export default function PpfVsFdPage() {
  return (
    <ComparePage
      meta={META}
      crumb="PPF vs FD"
      h1="PPF vs FD: which is better in 2026?"
      lead="PPF is better for money you can lock away for 15 years, because it pays 7.1% and the interest is tax-free. An FD is better for shorter goals and regular income. In the 30% slab, an FD would have to pay 10.32% to match PPF. SBI, HDFC Bank and ICICI Bank pay 6.05% to 6.90% on FDs of one year or more."
      sides={["PPF", "FD"]}
      sources="National Savings Institute, bank FD rate pages, Income Tax Department"
      verdict={
        <>
          <strong>PPF</strong> suits long-term savers who pay tax and do not need the money for 15 years. An <strong>FD</strong> suits anyone with a goal inside five years, a need for monthly interest, or more than ₹1.5 lakh a year to deposit.
        </>
      }
      example={{
        heading: "₹1.5 lakh a year for 15 years in PPF and in an FD",
        intro: "You deposit ₹22.5 lakh in total. The FD column assumes 6.5% throughout, renewed each time it matures, with tax paid every year.",
        head: ["Option", "Return after tax", "Value after 15 years"],
        rows: [
          ["PPF at 7.1%", "7.10%", "₹40.68 lakh"],
          ["FD at 6.5%, no tax payable", "6.50%", "₹38.63 lakh"],
          ["FD at 6.5%, 5% slab", "6.16%", "₹37.53 lakh"],
          ["FD at 6.5%, 20% slab", "5.15%", "₹34.42 lakh"],
          ["FD at 6.5%, 30% slab", "4.47%", "₹32.50 lakh"],
        ],
        note: (
          <>
            Tax includes the 4% cess. The result will change if the PPF rate or FD rates change. Use the <InlineLink href="/calculators/ppf">PPF calculator</InlineLink> for your own yearly amount.
          </>
        ),
      }}
      table={{
        heading: "PPF vs FD: main differences",
        head: ["Point", "PPF", "Fixed deposit"],
        rows: [
          ["Interest rate", "7.1% until 31 December 2026, reviewed every quarter", "SBI 6.50%, HDFC Bank 6.60%, ICICI Bank 6.25% for 1 year"],
          ["Tax on interest", "None", "Your slab rate, every year"],
          ["Safety", "Backed by the Government of India", "Insured up to ₹5 lakh per person per bank"],
          ["Lock-in", "15 financial years, then blocks of 5 years", "You choose, from 7 days to 10 years"],
          ["Early access", "Part withdrawal from the 7th year; early closure after 5 years for illness, higher education or a move abroad", "Any time, usually with a rate cut of 0.5% to 1%"],
          ["Loan", "Up to 25% of the balance, from the 3rd to the 6th year", "Often up to 90% of the deposit"],
          ["Yearly limit", "₹500 to ₹1.5 lakh", "No upper limit"],
          ["Regular income", "No", "Monthly or quarterly payout available"],
          ["Extra rate for seniors", "No", "Usually 0.50% more"],
          ["80C deduction (old regime only)", "Yes, up to ₹1.5 lakh", "Only on 5-year tax-saving FDs"],
        ],
      }}
      chooseHeading="When to choose PPF and when to choose an FD"
      choose={[
        { title: "PPF fits when", items: ["the money can stay for 15 years", "you are in the 20% or 30% slab", "you want tax-free interest in the new regime as well", "you want a debt part in a retirement plan"] },
        { title: "An FD fits when", items: ["you need the money within five years", "you want interest paid out as income", "you pay no tax and are a senior getting 7% or more", "you have already used the ₹1.5 lakh PPF limit"] },
      ]}
      faqHeading="PPF vs FD: common questions"
      faqs={FAQS}
      links={[
        { label: "PPF interest rate history", href: "/research/ppf-rate-history" },
        { label: "PPF vs NPS", href: "/comparisons/ppf-vs-nps" },
        { label: "ELSS vs PPF", href: "/comparisons/elss-vs-ppf" },
        { label: "FD calculator", href: "/calculators/fd" },
        { label: "PPF vs FD vs NPS explained", href: "/blog/ppf-vs-fd-vs-nps" },
      ]}
      note="FD rates are for people under 60 and deposits below ₹3 crore."
    >
      <CompareSection heading="What FD rate would match PPF?">
        <p>Because PPF interest is tax-free, an FD must pay more than 7.1% to match it. The matching rate is 7.49% in the 5% slab, 8.96% in the 20% slab and 10.32% in the 30% slab, cess included.</p>
        <p>If you pay no tax, compare the two rates directly. HDFC Bank pays people aged 60 and above 7.50% on a 3-year FD, which is more than PPF for those three years.</p>
      </CompareSection>
    </ComparePage>
  );
}
