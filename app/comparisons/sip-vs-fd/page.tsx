import ComparePage, { compareMetadata, CompareSection, InlineLink, type CompareMeta } from "@/components/compare/ComparePage";

const META: CompareMeta = {
  path: "/comparisons/sip-vs-fd",
  title: "SIP vs FD: Which Is Better After Tax? (2026)",
  desc: "SIP vs FD compared after tax: ₹10,000 a month for 10 years in an equity fund and in a 6.5% FD, the risks, and when an FD is the better choice.",
  keywords: ["sip vs fd", "mutual fund sip vs fixed deposit", "sip vs fd 2026", "which is better sip or fd"],
};

export const metadata = compareMetadata(META);

const FAQS = [
  {
    q: "Can I lose money in a SIP?",
    a: "Yes. A SIP in an equity fund follows the stock market, so its value can fall below what you paid in, especially in the first few years. An FD does not fall in value, and bank deposits are insured up to ₹5 lakh per person per bank.",
  },
  {
    q: "Is a recurring deposit the closer comparison to a SIP?",
    a: "Yes. A recurring deposit takes a fixed amount every month, just like a SIP, and pays a fixed rate. Its interest is taxed the same way as FD interest.",
  },
];

export default function SipVsFdPage() {
  return (
    <ComparePage
      meta={META}
      crumb="SIP vs FD"
      h1="SIP vs FD: which is better after tax?"
      lead="An FD is better for money you need within about three years, because its value cannot fall. An equity SIP suits goals five or more years away, because it can grow faster than inflation. On ₹10,000 a month for 10 years, a SIP earning 10% leaves about ₹19.69 lakh after tax. An FD at 6.5% leaves ₹15.08 lakh in the 30% slab."
      sides={["SIP", "FD"]}
      sources="bank FD rate pages, RBI, Income Tax Department"
      verdict={
        <>
          An <strong>FD</strong> suits an emergency fund, a house deposit or any date you cannot move. An <strong>equity SIP</strong> suits long goals where you can wait out a fall. The gap is not guaranteed: if the fund earns only 4% a year, the SIP ends below the FD.
        </>
      }
      example={{
        heading: "₹10,000 a month for 10 years, after tax",
        intro: "You put in ₹12 lakh in both cases. The FD column assumes 6.5% a year, with tax paid on the interest every year.",
        head: ["Option", "Value before tax", "Value after tax"],
        rows: [
          ["SIP, fund earns 4% a year", "₹14.77 lakh", "₹14.58 lakh"],
          ["SIP, fund earns 8% a year", "₹18.42 lakh", "₹17.74 lakh"],
          ["SIP, fund earns 10% a year", "₹20.66 lakh", "₹19.69 lakh"],
          ["SIP, fund earns 12% a year", "₹23.23 lakh", "₹21.94 lakh"],
          ["FD at 6.5%, no tax payable", "₹16.76 lakh", "₹16.76 lakh"],
          ["FD at 6.5%, 20% slab", "₹16.76 lakh", "₹15.62 lakh"],
          ["FD at 6.5%, 30% slab", "₹16.76 lakh", "₹15.08 lakh"],
        ],
        note: (
          <>
            SIP tax assumes you sell everything in one year: 12.5% on gains above ₹1.25 lakh, plus 4% cess. The SIP rates are examples, not forecasts. Try your own amount in the <InlineLink href="/calculators/sip">SIP calculator</InlineLink> and the <InlineLink href="/calculators/fd">FD calculator</InlineLink>.
          </>
        ),
      }}
      table={{
        heading: "SIP vs FD: main differences",
        head: ["Point", "SIP (equity fund)", "Fixed deposit"],
        rows: [
          ["Return", "Depends on the market; not promised", "Fixed when you book. SBI 6.50%, HDFC Bank 6.60%, ICICI Bank 6.25% for 1 year"],
          ["Can the value fall?", "Yes", "No"],
          ["Protection", "None against market falls", "Insured up to ₹5 lakh per person per bank"],
          ["Tax", "12.5% on yearly gains above ₹1.25 lakh if held over 1 year; 20% if sold earlier", "Interest is taxed at your slab rate every year"],
          ["TDS", "None for residents", "10% once a bank pays you over ₹50,000 a year (₹1 lakh for seniors)"],
          ["Getting money out", "Any working day; many funds charge 1% if sold within a year", "Any time; banks usually cut the rate by 0.5% to 1%"],
          ["Smallest amount", "₹100 to ₹500 a month in most funds", "₹1,000 in most banks"],
          ["Old-regime 80C option", "ELSS fund, 3-year lock-in", "Tax-saving FD, 5-year lock-in"],
        ],
        note: "A 4% cess is added to the tax rates above, plus surcharge on income over ₹50 lakh.",
      }}
      chooseHeading="When to choose a SIP and when to choose an FD"
      choose={[
        { title: "A SIP fits when", items: ["the goal is five or more years away", "you can leave the money alone when markets fall", "you are in the 20% or 30% slab, where FD interest is taxed heavily", "you want growth above inflation, which was 6.17% in November 2026"] },
        { title: "An FD fits when", items: ["you need the money within three years", "the amount cannot be allowed to shrink", "you pay little or no income tax", "you want interest paid out every month or quarter"] },
      ]}
      faqHeading="SIP vs FD: common questions"
      faqs={FAQS}
      links={[
        { label: "SIP vs lumpsum", href: "/comparisons/sip-vs-lumpsum" },
        { label: "PPF vs FD", href: "/comparisons/ppf-vs-fd" },
        { label: "FD vs debt mutual fund", href: "/comparisons/fd-vs-debt-mutual-fund" },
        { label: "Recurring deposit calculator", href: "/calculators/rd" },
        { label: "Current FD and savings rates", href: "/finance-today" },
      ]}
      note="Mutual funds are subject to market risk. FD rates are for people under 60 and deposits below ₹3 crore."
    >
      <CompareSection heading="Why FD returns shrink after tax">
        <p>FD interest is added to your income and taxed at your slab rate every year. A 6.5% FD therefore gives about 5.15% after tax in the 20% slab and 4.47% in the 30% slab. With inflation at 6.17% in November 2026, both lose buying power.</p>
        <p>An equity fund is taxed only when you sell. If you sell in parts, up to ₹1.25 lakh of long-term gains each year is free of tax.</p>
      </CompareSection>
    </ComparePage>
  );
}
