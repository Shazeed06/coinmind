import ComparePage, { compareMetadata, CompareSection, InlineLink, type CompareMeta } from "@/components/compare/ComparePage";

const META: CompareMeta = {
  path: "/comparisons/fd-vs-debt-mutual-fund",
  title: "FD vs Debt Mutual Fund: Tax and Return Compared",
  desc: "FD vs debt mutual fund: both are taxed at your slab rate now. See ₹10 lakh for 3 years worked out after tax, plus safety, TDS and withdrawal rules.",
  keywords: ["fd vs debt mutual fund", "debt mutual fund taxation after 2023", "fd vs liquid fund", "post tax return fd vs debt fund"],
};

export const metadata = compareMetadata(META);

const FAQS = [
  {
    q: "Is a liquid fund as safe as a savings account?",
    a: "No. A liquid fund holds very short-term debt and rarely falls, but it is not insured. A savings account is insured up to ₹5 lakh per person per bank, together with your other deposits there.",
  },
  {
    q: "Can I set off a loss against debt fund gains?",
    a: "Yes. A debt fund gain is a capital gain, so a short-term capital loss from shares or funds can reduce it. FD interest is income from other sources and cannot be reduced this way.",
  },
];

export default function FdVsDebtMutualFundPage() {
  return (
    <ComparePage
      meta={META}
      crumb="FD vs Debt Mutual Fund"
      h1="FD vs debt mutual fund: which is better after tax?"
      lead="After tax, an FD and a debt fund with the same return give almost the same result, because both are now taxed at your slab rate. An FD is better when you need a fixed amount and deposit insurance. A debt fund is better when you want to choose the year in which you pay tax, or take money out in parts."
      sides={["FD", "Debt fund"]}
      sources="Income Tax Department, ICICI Prudential AMC tax table for FY 2026-27, bank FD rate pages"
      verdict={
        <>
          An <strong>FD</strong> suits most people who want certainty, and seniors who get about 0.50% more. A <strong>debt fund</strong> suits higher-slab investors who expect to be in a lower slab later, because tax is due only when they sell.
        </>
      }
      example={{
        heading: "₹10 lakh for 3 years at 6.5% in an FD and in a debt fund",
        intro: "Tax is 30% plus cess. FD tax is paid every year. Debt fund tax is paid once, at the end.",
        head: ["Option", "Value before tax", "Value after tax"],
        rows: [
          ["FD at 6.5%", "₹12,07,950", "₹11,40,249"],
          ["Debt fund earns 6.5% after costs", "₹12,07,950", "₹11,43,069"],
          ["Debt fund earns 6.1% after costs", "₹11,94,390", "₹11,33,740"],
        ],
        note: (
          <>
            Paying tax later adds only ₹2,820 over three years. A fund cost of 0.4% a year wipes that out. Check any deposit in the <InlineLink href="/calculators/fd">FD calculator</InlineLink>.
          </>
        ),
      }}
      table={{
        heading: "FD vs debt mutual fund: main differences",
        head: ["Point", "Fixed deposit", "Debt mutual fund"],
        rows: [
          ["Return", "Fixed when you book", "Changes with interest rates and the bonds held"],
          ["Can the value fall?", "No", "Yes, if interest rates rise or a borrower defaults"],
          ["Protection", "Insured up to ₹5 lakh per person per bank", "Not insured"],
          ["Tax", "Slab rate, every year", "Slab rate, only when you sell (units bought from 1 April 2023)"],
          ["TDS", "10% above ₹50,000 of interest a year per bank (₹1 lakh for seniors)", "None for residents"],
          ["Taking money out", "Rate is usually cut by 0.5% to 1%", "Usually 1 to 3 working days; some funds charge an exit load"],
          ["Taking out part", "Often means breaking the deposit", "Sell only the units you need"],
          ["Running cost", "None", "Expense ratio, taken from the return"],
        ],
      }}
      chooseHeading="When to choose an FD and when to choose a debt fund"
      choose={[
        { title: "An FD fits when", items: ["you know the date you need the money", "you are a senior citizen getting a higher rate", "you want interest paid into your account", "a small loss would be a problem"] },
        { title: "A debt fund fits when", items: ["you expect a lower tax slab in a later year", "you want to withdraw in parts", "you have capital losses to set off", "you understand that its price can fall when rates rise"] },
      ]}
      faqHeading="FD vs debt mutual fund: common questions"
      faqs={FAQS}
      links={[
        { label: "SIP vs FD", href: "/comparisons/sip-vs-fd" },
        { label: "PPF vs FD", href: "/comparisons/ppf-vs-fd" },
        { label: "Current FD rates", href: "/finance-today" },
        { label: "Capital gains tax calculator", href: "/calculators/capital-gains" },
        { label: "Savings guide", href: "/savings" },
      ]}
      note="Debt funds are subject to market risk."
    >
      <CompareSection heading="How debt funds are taxed now">
        <p>Units of a debt fund bought on or after 1 April 2023 are taxed at your slab rate, however long you hold them. This applies to funds with more than 65% in debt and money market instruments.</p>
        <p>Older units follow a different rule. If you bought them before 1 April 2023 and held them for more than 24 months, the gain is taxed at 12.5% without indexation. If you still hold such units, check the purchase date before you sell.</p>
      </CompareSection>
      <CompareSection heading="What rising interest rates do to debt funds">
        <p>When interest rates go up, the price of existing bonds goes down. RBI raised the repo rate from 5.25% to 6.00% between October and December 2026, which hurts long-duration and gilt funds most. Liquid and overnight funds are affected far less, because their bonds mature within weeks.</p>
        <p>Many liquid funds offer instant withdrawal of up to ₹50,000 a day or 90% of your balance, whichever is lower. Larger amounts usually arrive the next working day.</p>
      </CompareSection>
    </ComparePage>
  );
}
