import ComparePage, { compareMetadata, CompareSection, InlineLink, type CompareMeta } from "@/components/compare/ComparePage";

const META: CompareMeta = {
  path: "/comparisons/mutual-fund-vs-stocks",
  title: "Mutual Fund vs Stocks: Which Is Better for You?",
  desc: "Mutual fund vs stocks: a fund spreads your money for you, while stocks need your time and skill. Compare risk, cost, tax and ₹10,000 a month for 20 years.",
  keywords: ["mutual fund vs stocks", "direct stocks vs mutual fund india", "index fund vs direct equity", "should beginners buy stocks or mutual funds"],
};

export const metadata = compareMetadata(META);

const FAQS = [
  {
    q: "Do I need a demat account for mutual funds?",
    a: "No. You can buy fund units directly from the fund house or through an app without a demat account. You need a demat account to buy shares and exchange-traded funds.",
  },
  {
    q: "How many stocks make a spread-out portfolio?",
    a: "There is no fixed number. A Nifty 50 index fund holds 50 large companies across many sectors. If you own five shares, one bad company can cut a fifth of your money.",
  },
];

export default function MutualFundVsStocksPage() {
  return (
    <ComparePage
      meta={META}
      crumb="Mutual Fund vs Stocks"
      h1="Mutual fund vs stocks: which is better for you?"
      lead="Mutual funds suit most beginners and busy people, because one purchase spreads your money over many companies and needs little time. Direct stocks suit people who enjoy studying companies and can accept that one bad pick may cost a lot. Tax rates are the same for both, so skill, time and spread decide the result."
      sides={["Mutual fund", "Stocks"]}
      sources="Income Tax Department, SEBI"
      verdict={
        <>
          A <strong>mutual fund</strong> suits someone saving for a goal with a few hours a year to spare. <strong>Stocks</strong> suit someone with the time to read company results and a horizon of 10 years or more. Many people hold funds as the main part and a small amount in shares.
        </>
      }
      example={{
        heading: "₹10,000 a month for 20 years at different returns",
        intro: "You invest ₹24 lakh. The maths is the same for a fund and for shares: what matters is the return you actually earn after costs. Tax assumes you sell everything in one year.",
        head: ["Yearly return after costs", "Value before tax", "Value after tax"],
        rows: [
          ["8%", "₹59.29 lakh", "₹54.87 lakh"],
          ["10%", "₹76.57 lakh", "₹69.90 lakh"],
          ["12%", "₹99.91 lakh", "₹90.21 lakh"],
          ["14%", "₹131.63 lakh", "₹117.80 lakh"],
        ],
        note: (
          <>
            A stock picker who trails an index fund by 2% a year, 10% instead of 12%, ends with about ₹20 lakh less. One who beats it by 2% ends with about ₹28 lakh more. Try other rates in the <InlineLink href="/calculators/sip">SIP calculator</InlineLink>.
          </>
        ),
      }}
      table={{
        heading: "Mutual fund vs stocks: main differences",
        head: ["Point", "Mutual fund", "Direct stocks"],
        rows: [
          ["Who decides what to buy", "A fund manager, or an index", "You"],
          ["Spread", "Often 30 to 100 or more companies", "Only what you buy"],
          ["Time needed", "A review once or twice a year", "Regular reading of results and news"],
          ["Smallest amount", "₹100 to ₹500 a month in most funds", "The price of one share"],
          ["Running cost", "Expense ratio, lowest in index funds and direct plans", "Brokerage, securities transaction tax, stamp duty and demat charges"],
          ["Tax on gains", "20% if sold within a year; 12.5% above ₹1.25 lakh a year after that", "Same"],
          ["Tax on dividends", "Slab rate", "Slab rate"],
          ["Money in your bank", "Usually 2 to 3 working days after you sell", "Next working day after you sell"],
          ["Demat account", "Not needed", "Needed"],
        ],
        note: "Fund tax rates are for equity funds, which hold at least 65% in Indian shares.",
      }}
      chooseHeading="When to choose funds and when to choose stocks"
      choose={[
        { title: "Mutual funds fit when", items: ["you are new to investing", "you want a monthly SIP that runs on its own", "you are saving for a fixed goal", "you do not want one company to decide your result"] },
        { title: "Stocks fit when", items: ["you like reading annual reports and results", "you already have a spread-out core", "you can hold through a 50% fall in one share", "you will compare your result with an index each year"] },
      ]}
      faqHeading="Mutual fund vs stocks: common questions"
      faqs={FAQS}
      links={[
        { label: "SIP vs lumpsum", href: "/comparisons/sip-vs-lumpsum" },
        { label: "Index funds guide", href: "/blog/index-funds-india-guide" },
        { label: "Stock market for beginners", href: "/blog/stock-market-beginners-india" },
        { label: "Capital gains tax calculator", href: "/calculators/capital-gains" },
        { label: "Investing guide", href: "/investing" },
      ]}
      note="Shares and mutual funds are subject to market risk. The returns above are examples."
    >
      <CompareSection heading="Why cost and skill matter more than the product">
        <p>A mutual fund that buys shares and a person who buys shares earn from the same market. The fund charges an expense ratio every year. The person pays in time, trading costs and mistakes.</p>
        <p>Many paid fund managers also trail their benchmark over long periods. That is why an index fund, which copies the market at a low cost, is a fair yardstick for both active funds and your own picks.</p>
      </CompareSection>
      <CompareSection heading="How to hold both without extra risk">
        <p>Decide the share of your money that can go into direct stocks before you buy, for example 10%. If those shares lose half their value, your total falls by 5%. Write down why you bought each share and check it once a year.</p>
      </CompareSection>
    </ComparePage>
  );
}
