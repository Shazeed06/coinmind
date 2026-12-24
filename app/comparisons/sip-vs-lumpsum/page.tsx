import ComparePage, { compareMetadata, CompareSection, InlineLink, type CompareMeta } from "@/components/compare/ComparePage";

const META: CompareMeta = {
  path: "/comparisons/sip-vs-lumpsum",
  title: "SIP vs Lumpsum: Which Gives a Better Return?",
  desc: "SIP vs lumpsum with ₹12 lakh worked out both ways: lumpsum wins when markets rise steadily, and spreading the money wins when they fall first.",
  keywords: ["sip vs lumpsum", "sip vs lumpsum investment", "which is better sip or lumpsum", "rupee cost averaging sip"],
};

export const metadata = compareMetadata(META);

const FAQS = [
  {
    q: "Can I do a SIP and a lumpsum in the same fund?",
    a: "Yes. Most funds let you run a monthly SIP and add a lumpsum to the same folio at any time. Each purchase has its own holding period for tax and exit load.",
  },
  {
    q: "Is a SIP taxed differently from a lumpsum?",
    a: "The tax rates are the same, but each SIP instalment has its own purchase date. If you sell after 12 months, only the units held for more than a year get the 12.5% long-term rate. The rest are taxed at 20%.",
  },
];

export default function SipVsLumpsumPage() {
  return (
    <ComparePage
      meta={META}
      crumb="SIP vs Lumpsum"
      h1="SIP vs lumpsum: which is better?"
      lead="If you invest from your salary, a SIP is the natural choice, because you do not have a large sum to put in. If you already have the money, a lumpsum does better when the market rises steadily, and spreading it does better when the market falls soon after you start. Nobody can know which will happen."
      sides={["SIP", "Lumpsum"]}
      sources="CoinMind calculations, Income Tax Department"
      verdict={
        <>
          A <strong>SIP</strong> suits people investing monthly income. A <strong>lumpsum</strong> suits people with a bonus or sale money, a long horizon and the nerve to see it fall. Spreading a large sum over 6 to 12 months costs a little if markets rise and helps if they fall.
        </>
      }
      example={{
        heading: "₹12 lakh both ways: all at once or over 12 months",
        intro: "One investor puts in ₹12 lakh on day one. The other invests ₹1 lakh a month for 12 months and keeps the waiting money in a savings account at 2.5%. Both hold for 10 years.",
        head: ["What the market does", "All at once", "Spread over 12 months"],
        rows: [
          ["Rises 12% a year throughout", "₹37.27 lakh", "₹35.79 lakh"],
          ["Falls 20% in year 1, then rises 12% a year", "₹26.62 lakh", "₹29.81 lakh"],
        ],
        note: (
          <>
            Values are before tax. After 12.5% long-term tax and cess, the first lumpsum figure becomes ₹34.15 lakh. Test your own amount in the <InlineLink href="/calculators/lumpsum">lumpsum calculator</InlineLink>.
          </>
        ),
      }}
      table={{
        heading: "SIP vs lumpsum: main differences",
        head: ["Point", "SIP", "Lumpsum"],
        rows: [
          ["How it works", "A fixed amount every month", "One large amount at once"],
          ["Does better when", "Markets fall or move sideways first", "Markets rise from the day you invest"],
          ["Timing risk", "Lower, because you buy at many prices", "Higher, because one price decides your cost"],
          ["Money at work", "Grows as instalments go in", "All of it from day one"],
          ["Smallest amount", "₹100 to ₹500 a month in most funds", "₹100 to ₹5,000, depending on the fund"],
          ["Tax", "Each instalment has its own holding period", "One holding period"],
          ["Usual source of money", "Salary", "Bonus, property sale, matured FD"],
        ],
      }}
      chooseHeading="When to choose a SIP and when to choose a lumpsum"
      choose={[
        { title: "A SIP fits when", items: ["you invest out of monthly income", "a sudden fall would make you sell", "you want the investment to run without a decision each month"] },
        { title: "A lumpsum fits when", items: ["the money is already in your bank account", "you will not need it for seven years or more", "you can accept that it may be worth 20% to 30% less for a while"] },
      ]}
      faqHeading="SIP vs lumpsum: common questions"
      faqs={FAQS}
      links={[
        { label: "SIP calculator", href: "/calculators/sip" },
        { label: "Lumpsum calculator", href: "/calculators/lumpsum" },
        { label: "Step-up SIP calculator", href: "/calculators/step-up-sip" },
        { label: "SIP vs FD", href: "/comparisons/sip-vs-fd" },
        { label: "Mutual fund vs stocks", href: "/comparisons/mutual-fund-vs-stocks" },
      ]}
      note="Mutual funds are subject to market risk. The market paths above are examples, not forecasts."
    >
      <CompareSection heading="How rupee cost averaging works">
        <p>Rupee cost averaging means a fixed monthly amount buys more units when the price is low and fewer when it is high. Say you invest ₹10,000 a month for three months and the unit price is ₹100, then ₹80, then ₹110.</p>
        <p>You get 100, 125 and 90.91 units, or 315.91 in all. Your average cost is ₹94.96 a unit, while the average price was ₹96.67. Averaging lowers your cost in an uneven market. It does not remove the risk of loss, and it lowers your return if prices only go up.</p>
      </CompareSection>
      <CompareSection heading="How to spread a large amount">
        <p>A systematic transfer plan (STP) moves money from a liquid fund to an equity fund in fixed steps. It does the same job as the 12-month example above. Each transfer counts as a sale of liquid fund units, so its small gain is taxed at your slab rate.</p>
      </CompareSection>
    </ComparePage>
  );
}
