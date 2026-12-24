import type { Metadata } from "next";
import { site } from "@/lib/site";
import { OFFICIAL_REGISTRARS } from "@/lib/ipo-data";
import IpoDetailPage, { type IpoPageConfig } from "@/components/IpoDetailPage";

export const metadata: Metadata = {
  title: { absolute: "Transline Technologies IPO: Date, Price Band, Lot Size & Review | CoinMind" },
  description:
    "Transline Technologies IPO runs 28–30 Dec 2026 at ₹252–₹265. Lot 56 shares (₹14,840), ₹429.07 crore offer for sale, listing 4 Jan 2027. Financials and risks.",
  keywords: ["Transline Technologies IPO", "Transline Technologies IPO date", "Transline Technologies IPO price band", "Transline Technologies IPO lot size", "Transline Technologies IPO GMP", "Transline Technologies IPO allotment status"],
  alternates: { canonical: `${site.url}/ipos/transline-technologies-ipo` },
  openGraph: {
    locale: "en_IN",
    title: "Transline Technologies IPO: Date, Price Band, Lot Size & Review",
    description:
      "Transline Technologies IPO runs 28–30 Dec 2026 at ₹252–₹265. Lot 56 shares (₹14,840), ₹429.07 crore offer for sale, listing 4 Jan 2027. Financials and risks.",
    url: `${site.url}/ipos/transline-technologies-ipo`,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Transline Technologies IPO: Date, Price Band, Lot Size & Review",
    description:
      "Transline Technologies IPO runs 28–30 Dec 2026 at ₹252–₹265. Lot 56 shares (₹14,840), ₹429.07 crore offer for sale, listing 4 Jan 2027. Financials and risks.",
    images: ["/opengraph-image"],
  },
};

const DATA: IpoPageConfig = {
  slug: "transline-technologies-ipo",
  category: "Mainboard",
  status: "Upcoming",
  lastUpdated: "24 December 2026",
  datePublished: "2026-12-24",
  dateModified: "2026-12-24",
  headline: "Transline Technologies IPO: Date, Price Band, Lot Size & Review",
  articleDescription: "Transline Technologies IPO runs 28–30 Dec 2026 at ₹252–₹265. Lot 56 shares (₹14,840), ₹429.07 crore offer for sale, listing 4 Jan 2027. Financials and risks.",
  companyName: "Transline Technologies",
  statusLabel: "28–30 Dec 2026",
  dates: { open: "2026-12-28", close: "2026-12-30", allot: "2026-12-31", list: "2027-01-04" },
  h1: "Transline Technologies IPO: Date, Price Band, Lot Size and Review",
  subtitle: "The video surveillance and biometrics company is raising ₹429.07 crore from 28 to 30 December 2026. Every rupee goes to existing shareholders, not the company.",
  quickAnswer: "The Transline Technologies IPO is open for bids from 28 to 30 December 2026 at ₹252–₹265 per share. One lot is 56 shares, or ₹14,840 at the upper price. The ₹429.07 crore issue is entirely an offer for sale. Allotment is expected on 31 December through Bigshare, and listing on BSE and NSE on 4 January 2027. FY26 profit was ₹70.28 crore, up 45%.",
  heroMetrics: [
    { label: "Price band", value: "₹252 – ₹265", hint: "Face value ₹2" },
    { label: "One lot", value: "56 shares", hint: "₹14,840 at ₹265" },
    { label: "Issue size", value: "₹429.07 Cr", hint: "100% offer for sale" },
    { label: "P/E at ₹265", value: "33.8x", hint: "On FY26 earnings", highlight: true },
  ],
  details: [
    { label: "Bidding dates", value: "28 to 30 December 2026" },
    { label: "Price band", value: "₹252 to ₹265 per share" },
    { label: "Lot size", value: "56 shares" },
    { label: "Issue size", value: "₹429.07 crore (1,61,91,500 shares)" },
    { label: "Fresh issue", value: "None" },
    { label: "Market value at ₹265", value: "₹2,376.39 crore" },
    { label: "Anchor investors", value: "₹128.72 crore raised on 24 December 2026" },
    { label: "Promoter holding", value: "70.81% before, 52.81% after" },
    { label: "Lead manager", value: "Motilal Oswal Investment Advisors" },
    { label: "Registrar", value: "Bigshare Services" },
  ],
  timeline: [
    { stage: "Anchor allotment", date: "24 Dec 2026" },
    { stage: "IPO opens", date: "28 Dec 2026", note: "Bidding from 10:00 AM" },
    { stage: "IPO closes", date: "30 Dec 2026", note: "Approve the UPI mandate by 5:00 PM" },
    { stage: "Allotment", date: "31 Dec 2026", note: "Tentative" },
    { stage: "Refunds and share credit", date: "1 Jan 2027", note: "Tentative" },
    { stage: "Listing on BSE and NSE", date: "4 Jan 2027", note: "Tentative" },
  ],
  lots: [
    { category: "Retail (min)", lots: "1", shares: "56", amount: "₹14,840" },
    { category: "Retail (max)", lots: "13", shares: "728", amount: "₹1,92,920" },
    { category: "Small HNI (min)", lots: "14", shares: "784", amount: "₹2,07,760" },
    { category: "Big HNI (min)", lots: "68", shares: "3,808", amount: "₹10,09,120" },
  ],
  financials: [
    { metric: "Total income", fy24: "₹226.34 Cr", fy25: "₹371.91 Cr", fy26: "₹489.80 Cr" },
    { metric: "EBITDA", fy24: "₹52.27 Cr", fy25: "₹79.37 Cr", fy26: "₹109.23 Cr" },
    { metric: "Profit after tax", fy24: "₹35.47 Cr", fy25: "₹48.33 Cr", fy26: "₹70.28 Cr" },
    { metric: "Net worth", fy24: "₹83.70 Cr", fy25: "₹178.56 Cr", fy26: "₹249.09 Cr" },
    { metric: "Borrowings", fy24: "₹41.43 Cr", fy25: "₹86.08 Cr", fy26: "₹110.71 Cr" },
  ],
  aboutTitle: "What Transline Technologies does",
  aboutParagraphs: [
    "Transline Technologies, incorporated in February 2001, sells and installs security systems: camera networks, biometric identification and software that analyses video. Its own software products include StorePulse, CamStore, CheckCam, IDOne and CamPulse. One of its projects covers 151 railway stations.",
    "It had 464 employees and orders worth about ₹140 crore on 30 September 2026. That is less than four months of FY26 income, so the company has to keep winning new contracts to keep growing.",
    "Income more than doubled between FY24 and FY26, and profit almost doubled. Return on equity was 32.87% in FY26. Cash tells a weaker story: free cash flow was negative in both FY25 (−₹85.29 crore) and FY26 (−₹13.99 crore), because customers take time to pay.",
  ],
  strengths: [
    "Profit rose from ₹35.47 crore in FY24 to ₹70.28 crore in FY26.",
    "High returns: 32.87% on equity and 46.99% on capital employed in FY26.",
    "Sells its own video analytics software along with hardware and installation.",
    "Mutual funds, foreign funds and alternative funds took part in the ₹128.72 crore anchor round.",
  ],
  risks: [
    "No money reaches the company. The whole ₹429.07 crore goes to selling shareholders.",
    "Government customers account for 93.34% of the order book, which brings tender risk and slow payments.",
    "Free cash flow was negative in FY25 and FY26 while borrowings rose to ₹110.71 crore.",
    "The offer document discloses past loan defaults and one-time settlements with lenders.",
    "Equipment bought in foreign currency is not hedged.",
  ],
  registrar: {
    name: "Bigshare Services",
    url: OFFICIAL_REGISTRARS.bigshare.url,
    steps: [
      "Open the Bigshare Services allotment page after allotment is finalised, expected on 31 December 2026.",
      "Choose Transline Technologies Limited from the company list.",
      "Enter your PAN, application number or DP/Client ID.",
      "If you were not allotted shares, the blocked money is released automatically. Contact your bank if it is still blocked after listing.",
    ],
  },
  faqs: [
    {
      q: "When does the Transline Technologies IPO open and close?",
      a: "It opens on 28 December 2026 and closes on 30 December 2026. Allotment is expected on 31 December and listing on 4 January 2027.",
    },
    {
      q: "What is the minimum investment in the Transline Technologies IPO?",
      a: "₹14,840, which buys one lot of 56 shares at the upper price of ₹265. Retail investors can apply for up to 13 lots, or ₹1,92,920.",
    },
    { q: "Is the Transline Technologies IPO a fresh issue?", a: "No. It is entirely an offer for sale of 1,61,91,500 shares, so the company itself receives nothing." },
    {
      q: "Is the Transline Technologies IPO expensive?",
      a: "At ₹265 the shares are priced at 33.8 times FY26 earnings. The listed companies named as peers are Nelco, Orient Technologies and Allied Digital. Compare their valuations on the day you apply, since share prices move.",
    },
    {
      q: "What is the Transline Technologies IPO GMP today?",
      a: "We do not publish a grey market premium for Transline Technologies, because the quotes come from unregulated dealers and cannot be checked. If you see a figure elsewhere, add it to the ₹265 upper band to get the implied listing price, and treat it as a rumour rather than a forecast.",
    },
    {
      q: "How do I check Transline Technologies IPO allotment?",
      a: "Go to the Bigshare IPO allotment page after 31 December 2026, select the company, and enter your PAN or application number.",
    },
  ],
  sources: [
    { label: "Chittorgarh: Transline Technologies IPO", href: "https://www.chittorgarh.com/ipo/transline-technologies-ipo/2575/" },
  ],
  relatedLinks: [
    { label: "Oswal Cables IPO", href: "/ipos/oswal-cables-ipo" },
    { label: "Shriram Food Industry IPO", href: "/ipos/shriram-food-industry-ipo" },
    { label: "Upcoming IPOs this week", href: "/ipos/upcoming-ipo" },
    { label: "Upcoming IPO 2027 list", href: "/ipos/upcoming-ipo-2027" },
    { label: "IPO allotment status check", href: "/ipos/ipo-allotment-status" },
    { label: "How IPO GMP works", href: "/ipos/ipo-gmp-today" },
    { label: "Capital gains tax calculator", href: "/calculators/capital-gains" },
  ],
};

export default function TranslineTechnologiesIpoPage() {
  return <IpoDetailPage data={DATA} />;
}
