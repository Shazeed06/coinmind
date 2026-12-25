import type { Metadata } from "next";
import { site } from "@/lib/site";
import { OFFICIAL_REGISTRARS } from "@/lib/ipo-data";
import IpoDetailPage, { type IpoPageConfig } from "@/components/IpoDetailPage";

export const metadata: Metadata = {
  title: { absolute: "Transline Technologies IPO: Date, Price & Lot | CoinMind" },
  description: "Transline Technologies IPO: 28–30 Dec 2026, ₹252–₹265, lot of 56 shares (₹14,840). All ₹429.07 crore goes to sellers. Dates, June-quarter loss and risks.",
  keywords: [
    "Transline Technologies IPO",
    "Transline Technologies IPO date",
    "Transline Technologies IPO price band",
    "Transline Technologies IPO lot size",
    "Transline Technologies IPO allotment status",
  ],
  alternates: { canonical: `${site.url}/ipos/transline-technologies-ipo` },
  openGraph: {
    locale: "en_IN",
    title: "Transline Technologies IPO: Date, Price & Lot",
    description: "Transline Technologies IPO: 28–30 Dec 2026, ₹252–₹265, lot of 56 shares (₹14,840). All ₹429.07 crore goes to sellers. Dates, June-quarter loss and risks.",
    url: `${site.url}/ipos/transline-technologies-ipo`,
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Transline Technologies IPO: Date, Price & Lot",
    description: "Transline Technologies IPO: 28–30 Dec 2026, ₹252–₹265, lot of 56 shares (₹14,840). All ₹429.07 crore goes to sellers. Dates, June-quarter loss and risks.",
    images: ["/opengraph-image.png"],
  },
};

const DATA: IpoPageConfig = {
  slug: "transline-technologies-ipo",
  category: "Mainboard",
  status: "Upcoming",
  lastUpdated: "24 December 2026",
  datePublished: "2026-12-24",
  dateModified: "2026-12-24",
  headline: "Transline Technologies IPO: Date, Price & Lot",
  articleDescription: "Transline Technologies IPO: 28–30 Dec 2026, ₹252–₹265, lot of 56 shares (₹14,840). All ₹429.07 crore goes to sellers. Dates, June-quarter loss and risks.",
  companyName: "Transline Technologies",
  statusLabel: "28–30 Dec 2026",
  dates: { open: "2026-12-28", close: "2026-12-30", allot: "2026-12-31", list: "2027-01-04" },
  h1: "Transline Technologies IPO: dates, price band and lot size",
  subtitle: "The video surveillance and biometrics company has a ₹429.07 crore issue with bidding from 28 to 30 December 2026. All of the money goes to existing shareholders. The company made a loss in the June 2026 quarter.",
  quickAnswer: "The Transline Technologies IPO bidding window is 28 to 30 December 2026, with a price band of ₹252 to ₹265. One lot is 56 shares, or ₹14,840. The ₹429.07 crore issue is entirely an offer for sale. Profit was ₹70.28 crore in FY26, but the June 2026 quarter showed a ₹2.27 crore loss. Listing is due on 4 January 2027.",
  heroMetrics: [
    { label: "Price band", value: "₹252 – ₹265", hint: "Face value ₹2" },
    { label: "One lot", value: "56 shares", hint: "₹14,840 at ₹265" },
    { label: "Issue size", value: "₹429.07 Cr", hint: "100% offer for sale" },
    { label: "June 2026 quarter", value: "₹2.27 Cr loss", hint: "FY26 profit: ₹70.28 Cr", highlight: true },
  ],
  details: [
    { label: "Bidding dates", value: "28 to 30 December 2026" },
    { label: "Price band", value: "₹252 to ₹265 per share" },
    { label: "Lot size", value: "56 shares" },
    { label: "Issue size", value: "₹429.07 crore (1,61,91,500 shares)" },
    { label: "Fresh issue", value: "None" },
    { label: "Market value at ₹265", value: "₹2,376.39 crore" },
    { label: "Price to FY26 earnings at ₹265", value: "33.8 times" },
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
    { metric: "Total income", fy24: "₹226.34 Cr", fy25: "₹371.91 Cr", fy26: "₹489.80 Cr", h1fy27: "₹47.30 Cr" },
    { metric: "EBITDA", fy24: "₹52.27 Cr", fy25: "₹79.37 Cr", fy26: "₹109.23 Cr" },
    { metric: "Profit after tax", fy24: "₹35.47 Cr", fy25: "₹48.33 Cr", fy26: "₹70.28 Cr", h1fy27: "−₹2.27 Cr" },
    { metric: "Net worth", fy24: "₹83.70 Cr", fy25: "₹178.56 Cr", fy26: "₹249.09 Cr", h1fy27: "₹246.84 Cr" },
    { metric: "Borrowings", fy24: "₹41.43 Cr", fy25: "₹86.08 Cr", fy26: "₹110.71 Cr", h1fy27: "₹113.72 Cr" },
  ],
  aboutTitle: "What Transline Technologies does",
  interimLabel: "Q1 FY27",
  aboutParagraphs: [
    "Transline Technologies, incorporated in February 2001, sells and installs security systems: camera networks, biometric identification and software that analyses video. Its own software products include StorePulse, CamStore, CheckCam, IDOne and CamPulse. One of its projects covers 151 railway stations.",
    "The company made a loss of ₹2.27 crore in the three months to June 2026 on total income of ₹47.30 crore. The prospectus says fewer projects were carried out while fixed and finance costs continued. For comparison, FY26 income was ₹489.80 crore for the full year.",
    "Orders in hand were ₹140.02 crore on 30 September 2026, less than four months of FY26 income. One customer accounts for 33.23% of that order book, so new contracts matter a great deal.",
    "Income more than doubled between FY24 and FY26, and profit almost doubled. Free cash flow was still negative in FY25 (−₹85.29 crore) and FY26 (−₹13.99 crore), because customers take time to pay.",
  ],
  strengths: [
    "Profit rose from ₹35.47 crore in FY24 to ₹70.28 crore in FY26.",
    "Return on equity was 32.87% and return on capital employed 46.99% in FY26.",
    "It sells its own video analytics software along with hardware and installation.",
  ],
  risks: [
    "The June 2026 quarter was loss-making: ₹2.27 crore on income of ₹47.30 crore.",
    "No money reaches the company. The whole ₹429.07 crore goes to selling shareholders.",
    "Government customers made up 93.34% of the order book on 30 June 2026, which brings tender risk and slow payments.",
    "Free cash flow was negative in FY25 and FY26, and borrowings reached ₹113.72 crore by June 2026.",
    "A State Bank of India loan was classed as non-performing and settled for ₹9.60 crore against ₹13.29 crore owed. The bank’s no objection certificate is dated July 2017.",
    "Equipment bought in foreign currency is not hedged.",
  ],
  registrar: {
    name: "Bigshare Services",
    url: OFFICIAL_REGISTRARS.bigshare.url,
    steps: [
      "Open the Bigshare Services allotment page. The offer timetable sets allotment for 31 December 2026, and the company appears in the list once results are loaded.",
      "Choose Transline Technologies Limited from the company list.",
      "Enter your PAN, application number or DP/Client ID.",
      "Money blocked for shares you did not get is released automatically. Contact your bank if it is still blocked after listing.",
    ],
  },
  faqs: [
    {
      q: "When does the Transline Technologies IPO open and close?",
      a: "The bidding window is 28 to 30 December 2026. The offer timetable sets allotment for 31 December 2026 and listing on BSE and NSE for 4 January 2027.",
    },
    {
      q: "What is the minimum investment in the Transline Technologies IPO?",
      a: "₹14,840, which is one lot of 56 shares at the upper price of ₹265. Retail investors can apply for up to 13 lots, or ₹1,92,920.",
    },
    {
      q: "Is Transline Technologies profitable?",
      a: "It made ₹70.28 crore in FY26 but lost ₹2.27 crore in the June 2026 quarter. The prospectus blames lower project execution while fixed costs continued.",
    },
    {
      q: "How is the Transline Technologies IPO valued?",
      a: "At ₹265 the shares are priced at 33.8 times FY26 earnings. The prospectus names Nelco, Orient Technologies and Allied Digital as listed peers. The FY26 figure does not include the June 2026 loss.",
    },
    {
      q: "What is the Transline Technologies IPO GMP?",
      a: "We do not publish a grey market premium for Transline Technologies. The quotes come from unregulated dealers and cannot be checked, and on 16 December 2026 SEBI told stock exchanges, brokers and other regulated entities not to publish them. The official figures are the ₹265 upper price, the subscription data on BSE and NSE, and the listing price.",
    },
  ],
  sources: [
    { label: "Transline Technologies red herring prospectus", href: "https://translineindia.com/documents/ipo-documents/rhp.pdf" },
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
