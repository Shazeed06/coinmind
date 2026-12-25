import type { Metadata } from "next";
import { site } from "@/lib/site";
import { formatPct, formatShare, getLiveIpos } from "@/lib/ipo-live";
import IpoDetailPage, { type IpoPageConfig } from "@/components/IpoDetailPage";

const KFINTECH_STATUS_URL = "https://ipostatus.kfintech.com/";

const TITLE = "NTPC Green Energy IPO GMP vs Listing Price";
const DESCRIPTION =
  "NTPC Green Energy IPO GMP was between ₹0 and ₹2.50 before it listed at ₹111.50 on 27 Nov 2024. See the latest share price against the ₹108 issue price.";

export const metadata: Metadata = {
  title: { absolute: `${TITLE} | CoinMind` },
  description: DESCRIPTION,
  keywords: [
    "NTPC Green Energy IPO GMP",
    "NTPC Green Energy IPO",
    "NTPC Green share price",
    "NTPC Green Energy IPO listing price",
    "NTPCGREEN",
  ],
  alternates: { canonical: `${site.url}/ipos/ntpc-green-energy-ipo` },
  openGraph: {
    locale: "en_IN",
    title: TITLE,
    description: DESCRIPTION,
    url: `${site.url}/ipos/ntpc-green-energy-ipo`,
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/opengraph-image.png"],
  },
};

const DATA: IpoPageConfig = {
  companyName: "NTPC Green Energy",
  slug: "ntpc-green-energy-ipo",
  category: "Mainboard",
  status: "Listed",
  statusLabel: "Listed 27 Nov 2024",
  lastUpdated: "24 December 2026",
  h1: "NTPC Green Energy IPO: GMP, Listing Price and Share Price",
  subtitle:
    "NTPC Green Energy, the renewable power arm of NTPC, trades on NSE as NTPCGREEN and on BSE under code 544289.",
  quickAnswer:
    "NTPC Green Energy IPO has no GMP now because the shares listed on 27 November 2024. Before listing, the reported GMP was between ₹0 and ₹2.50. The shares opened at ₹111.50, 3.24% above the ₹108 issue price.",
  heroMetrics: [
    { label: "Issue price", value: "₹108", hint: "Band ₹102 – ₹108" },
    { label: "GMP before listing", value: "₹0 – ₹2.50", hint: "Reported 19 – 26 Nov 2024" },
    { label: "Listing price", value: "₹111.50", hint: "+3.24% on 27 Nov 2024" },
    { label: "First-day close", value: "₹121.65", hint: "NSE, 27 Nov 2024", highlight: true },
  ],
  details: [
    { label: "Company", value: "NTPC Green Energy Limited" },
    { label: "Parent company", value: "NTPC Limited, a government-owned power company" },
    { label: "Issue size", value: "₹10,000 crore, all new shares" },
    { label: "Price band", value: "₹102 – ₹108 (issued at ₹108)" },
    { label: "Lot size", value: "138 shares (₹14,904)" },
    { label: "Employee discount", value: "₹5 a share" },
    { label: "Bidding dates", value: "19 – 22 November 2024" },
    { label: "Allotment", value: "25 November 2024" },
    { label: "Listing", value: "27 November 2024 at ₹111.50 on NSE and ₹111.60 on BSE" },
    { label: "Listing gain on one lot", value: "₹483 (138 shares × ₹3.50)" },
    { label: "NSE symbol / BSE code", value: "NTPCGREEN / 544289" },
    { label: "ISIN", value: "INE0ONG01011" },
    { label: "Subscription on the last day", value: "2.42x (retail 3.44x, QIB 3.32x, NII 0.81x)" },
    { label: "Registrar", value: "KFin Technologies (KFintech)" },
  ],
  timeline: [
    { stage: "Bidding opened", date: "19 Nov 2024" },
    { stage: "Bidding closed", date: "22 Nov 2024" },
    { stage: "Allotment", date: "25 Nov 2024" },
    { stage: "Refunds and demat credit", date: "26 Nov 2024" },
    { stage: "Listing", date: "27 Nov 2024", note: "Opened at ₹111.50 on NSE" },
  ],
  lots: [
    { category: "Retail (minimum)", lots: "1", shares: "138", amount: "₹14,904" },
    { category: "Retail (maximum)", lots: "13", shares: "1,794", amount: "₹1,93,752" },
    { category: "Small HNI (minimum)", lots: "14", shares: "1,932", amount: "₹2,08,656" },
    { category: "Big HNI (minimum)", lots: "68", shares: "9,384", amount: "₹10,13,472" },
  ],
  financials: [
    { metric: "Total income (₹ crore)", fy24: "2,038", fy25: "2,466", fy26: "3,035" },
    { metric: "Revenue from operations (₹ crore)", fy25: "2,210", fy26: "2,858" },
  ],
  aboutTitle: "What NTPC Green Energy does",
  aboutParagraphs: [
    "NTPC Green Energy builds and runs solar and wind plants and sells the power, mostly to state power companies on long contracts. Its working capacity reached 10,076 MW on 31 March 2026, up from 5,902 MW a year earlier.",
    "NTPC Green Energy raised ₹10,000 crore in its IPO. Of this, ₹7,500 crore was set aside for its subsidiary NTPC Renewable Energy to repay loans.",
    "NTPC Green Energy reported a consolidated profit of about ₹521 crore for FY26, against ₹344.72 crore in FY24.",
  ],
  strengths: [
    "NTPC Green's working capacity rose about 71% in FY26 to 10,076 MW.",
    "Its parent NTPC is a large government-owned power company.",
    "Long contracts fix the price for much of the power it sells.",
  ],
  risks: [
    "NTPC Green shares were trading well below the ₹108 issue price in December 2026.",
    "Solar and wind plants need heavy borrowing, so higher interest rates hurt profit.",
    "Delays in power lines, land or payments by state power companies can hold back income.",
  ],
  registrar: {
    name: "KFintech",
    url: KFINTECH_STATUS_URL,
    steps: [
      "NTPC Green Energy IPO allotment was finalised on 25 November 2024, so status pages may no longer show it.",
      "To check old allotment, look for NTPC Green Energy shares in your demat statement for November 2024.",
      "For any other question about your shares, contact KFintech with your PAN and demat account number.",
    ],
  },
  faqs: [
    {
      q: "Is the NTPC Green Energy IPO open now?",
      a: "No. The NTPC Green Energy IPO closed on 22 November 2024. You can buy the shares on NSE or BSE through a broker, starting from one share.",
    },
    {
      q: "Does owning NTPC shares give me NTPC Green shares?",
      a: "No. NTPC and NTPC Green Energy are separate listed companies. NTPC shareholders had a reserved quota in the IPO, but they still had to apply and pay.",
    },
    {
      q: "I got NTPC Green shares in the IPO. How is a sale taxed now?",
      a: "Shares allotted in November 2024 have been held for more than 12 months, so a sale on the exchange is long-term. Gains above ₹1.25 lakh a year are taxed at 12.5% plus cess. If you sell below ₹108, the loss can be set off only against long-term gains.",
    },
  ],
  sources: [
    { label: "Chittorgarh: NTPC Green Energy IPO", href: "https://www.chittorgarh.com/ipo/ntpc-green-energy-ipo/1902/" },
    { label: "Mercom: NTPC Green FY26 results", href: "https://mercomindia.com/ntpc-green-energys-q4-revenue-rises-47-yoy-but-profit-slips" },
  ],
  relatedLinks: [
    { label: "What IPO GMP means", href: "/ipos/ipo-gmp-today" },
    { label: "Jio IPO and share price", href: "/ipos/reliance-jio-ipo" },
    { label: "NSE IPO and share price", href: "/ipos/nse-ipo" },
    { label: "IPO calendar", href: "/ipos" },
    { label: "Capital gains tax calculator", href: "/calculators/capital-gains" },
  ],
  datePublished: "2024-11-27",
  dateModified: "2026-12-24",
  headline: "NTPC Green Energy IPO: GMP, Listing Price and Share Price",
  articleDescription: DESCRIPTION,
};

/** Grey market premium as reported in dated news articles, against the ₹108 issue price. */
const REPORTED_GMP = [
  { date: "19 Nov 2024", gmp: "₹0.80", implied: "₹108.80", source: "Business Standard", href: "https://www.business-standard.com/markets/news/ntpc-green-energy-ipo-closes-today-subscription-zooms-100-gmp-turns-flat-124112200329_1.html" },
  { date: "22 Nov 2024", gmp: "₹0 (flat)", implied: "₹108", source: "Business Standard", href: "https://www.business-standard.com/markets/news/ntpc-green-energy-ipo-closes-today-subscription-zooms-100-gmp-turns-flat-124112200329_1.html" },
  { date: "23 Nov 2024", gmp: "₹2.50", implied: "₹110.50", source: "Goodreturns", href: "https://www.goodreturns.in/news/ntpc-green-energy-ipo-allotment-next-week-subscription-status-latest-gmp-listing-date-all-details-1389843.html" },
  { date: "26 Nov 2024", gmp: "₹1–₹2", implied: "₹109–₹110", source: "Business Today", href: "https://www.businesstoday.in/markets/ipo-corner/story/ntpc-green-energy-ipo-gmp-corrects-after-allotment-heres-what-to-expect-455171-2024-11-26" },
];

/** Adds the latest price when the feed answers, in place of the first-day close. */
async function withLivePrice(): Promise<IpoPageConfig> {
  const live = (await getLiveIpos()).find((i) => i.slug === DATA.slug)?.live;
  if (!live) return DATA;
  const price = formatShare(live.price);
  const change = live.changePct === null ? "" : `${formatPct(live.changePct)} against the ₹108 issue price`;
  return {
    ...DATA,
    quickAnswer: `${DATA.quickAnswer} The latest price is ${price} on ${live.date}${change && `, ${change}`}.`,
    heroMetrics: [
      ...DATA.heroMetrics.slice(0, 3),
      { label: "Latest share price", value: price, hint: change ? `${change} · ${live.date}` : live.date, highlight: true },
    ],
    details: [...DATA.details, { label: "Latest share price", value: `${price} on ${live.date}` }],
  };
}

export default async function NtpcGreenEnergyIpoPage() {
  return (
    <IpoDetailPage
      data={await withLivePrice()}
      extraSection={
        <div className="rounded-[24px] bg-white border border-line overflow-hidden">
          <div className="p-6 sm:p-7 space-y-3">
            <h2 className="font-display text-xl font-semibold text-ink">NTPC Green Energy IPO GMP against the actual listing</h2>
            <p className="text-sm sm:text-[15px] text-ink-soft leading-relaxed">
              The day before listing, NTPC Green Energy GMP was reported at ₹1 to ₹2, which pointed to a listing price of ₹109 to ₹110. The shares opened at ₹111.50 on NSE on 27 November 2024, slightly higher.
            </p>
          </div>
          <div className="overflow-x-auto border-t border-line">
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="border-b border-line text-[11px] uppercase tracking-wider text-ink-faint bg-paper-2/40">
                  <th className="px-6 py-3">Date</th>
                  <th className="px-4 py-3">Reported GMP</th>
                  <th className="px-4 py-3">Price it pointed to</th>
                  <th className="px-6 py-3">Reported by</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {REPORTED_GMP.map((row) => (
                  <tr key={row.date}>
                    <th scope="row" className="px-6 py-3 font-medium text-ink whitespace-nowrap">{row.date}</th>
                    <td className="px-4 py-3 text-ink-soft">{row.gmp}</td>
                    <td className="px-4 py-3 text-ink-soft">{row.implied}</td>
                    <td className="px-6 py-3">
                      <a href={row.href} target="_blank" rel="noopener noreferrer" className="text-ink underline underline-offset-2">{row.source}</a>
                    </td>
                  </tr>
                ))}
                <tr className="bg-gold-soft/40 font-semibold text-ink">
                  <th scope="row" className="px-6 py-3 whitespace-nowrap">27 Nov 2024</th>
                  <td className="px-4 py-3">Listed</td>
                  <td className="px-4 py-3">₹111.50 (actual)</td>
                  <td className="px-6 py-3">NSE opening price</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="px-6 sm:px-7 py-5 text-sm text-ink-soft leading-relaxed border-t border-line">
            GMP is an unofficial quote that no exchange checks. On 16 December 2026 SEBI{" "}
            <a href="https://www.sebi.gov.in/sebi_data/attachdocs/dec-2026/1797420314167.pdf" target="_blank" rel="noopener noreferrer" className="text-ink underline underline-offset-2">
              told exchanges, brokers and other regulated firms not to publish it
            </a>
            . The figures above are history, kept only to compare with the real listing price.
          </p>
        </div>
      }
    />
  );
}
