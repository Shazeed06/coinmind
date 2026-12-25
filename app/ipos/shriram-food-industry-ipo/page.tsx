import type { Metadata } from "next";
import { site } from "@/lib/site";
import { OFFICIAL_REGISTRARS } from "@/lib/ipo-data";
import IpoDetailPage, { type IpoPageConfig } from "@/components/IpoDetailPage";

export const metadata: Metadata = {
  title: { absolute: "Shriram Food Industry IPO: Date, Price & Lot | CoinMind" },
  description: "Shriram Food Industry IPO: 28–30 Dec 2026, ₹52–₹57, lot of 260 shares (₹14,820). ₹150.43 crore issue. Dates, falling profit, debt and the China suspension.",
  keywords: [
    "Shriram Food Industry IPO",
    "Shriram Food IPO",
    "Shriram Food Industry IPO date",
    "Shriram Food Industry IPO price band",
    "Shriram Food Industry IPO lot size",
  ],
  alternates: { canonical: `${site.url}/ipos/shriram-food-industry-ipo` },
  openGraph: {
    locale: "en_IN",
    title: "Shriram Food Industry IPO: Date, Price & Lot",
    description: "Shriram Food Industry IPO: 28–30 Dec 2026, ₹52–₹57, lot of 260 shares (₹14,820). ₹150.43 crore issue. Dates, falling profit, debt and the China suspension.",
    url: `${site.url}/ipos/shriram-food-industry-ipo`,
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shriram Food Industry IPO: Date, Price & Lot",
    description: "Shriram Food Industry IPO: 28–30 Dec 2026, ₹52–₹57, lot of 260 shares (₹14,820). ₹150.43 crore issue. Dates, falling profit, debt and the China suspension.",
    images: ["/opengraph-image.png"],
  },
};

const DATA: IpoPageConfig = {
  slug: "shriram-food-industry-ipo",
  category: "Mainboard",
  status: "Upcoming",
  lastUpdated: "24 December 2026",
  datePublished: "2026-12-24",
  dateModified: "2026-12-24",
  headline: "Shriram Food Industry IPO: Date, Price & Lot",
  articleDescription: "Shriram Food Industry IPO: 28–30 Dec 2026, ₹52–₹57, lot of 260 shares (₹14,820). ₹150.43 crore issue. Dates, falling profit, debt and the China suspension.",
  companyName: "Shriram Food Industry",
  statusLabel: "28–30 Dec 2026",
  dates: { open: "2026-12-28", close: "2026-12-30", allot: "2026-12-31", list: "2027-01-04" },
  h1: "Shriram Food Industry IPO: dates, price band and lot size",
  subtitle: "The Nagpur rice exporter has a ₹150.43 crore issue with bidding from 28 to 30 December 2026. Repaying debt is the largest stated use of the new money.",
  quickAnswer: "The Shriram Food Industry IPO bidding window is 28 to 30 December 2026, with a price band of ₹52 to ₹57. One lot is 260 shares, or ₹14,820. The ₹150.43 crore issue is ₹120.79 crore fresh and ₹29.64 crore offer for sale. China, 16.59% of FY26 revenue, has suspended the company’s rice registration. Listing is due on 4 January 2027.",
  heroMetrics: [
    { label: "Price band", value: "₹52 – ₹57", hint: "Face value ₹10" },
    { label: "One lot", value: "260 shares", hint: "₹14,820 at ₹57" },
    { label: "Issue size", value: "₹150.43 Cr", hint: "₹120.79 Cr fresh + ₹29.64 Cr OFS" },
    { label: "Retail quota", value: "At least 70%", hint: "Of the net offer", highlight: true },
  ],
  details: [
    { label: "Bidding dates", value: "28 to 30 December 2026" },
    { label: "Price band", value: "₹52 to ₹57 per share" },
    { label: "Lot size", value: "260 shares" },
    { label: "Fresh issue", value: "₹120.79 crore (2.12 crore shares)" },
    { label: "Offer for sale", value: "₹29.64 crore (52 lakh shares)" },
    { label: "Employee discount", value: "₹5 per share" },
    { label: "Investor quota", value: "Retail at least 70%, NII at least 29%, QIB up to 1%" },
    { label: "Market value at ₹57", value: "₹599.64 crore" },
    { label: "Use of fresh money", value: "Debt repayment ₹70 crore, balance for general purposes and issue costs" },
    { label: "Promoter holding", value: "100% before, 74.90% after" },
    { label: "Lead manager", value: "Choice Capital Advisors" },
    { label: "Registrar", value: "MUFG Intime India" },
  ],
  timeline: [
    { stage: "IPO opens", date: "28 Dec 2026", note: "Bidding from 10:00 AM" },
    { stage: "IPO closes", date: "30 Dec 2026", note: "Approve the UPI mandate by 5:00 PM" },
    { stage: "Allotment", date: "31 Dec 2026", note: "Tentative" },
    { stage: "Refunds and share credit", date: "1 Jan 2027", note: "Tentative" },
    { stage: "Listing on BSE and NSE", date: "4 Jan 2027", note: "Tentative" },
  ],
  lots: [
    { category: "Retail (min)", lots: "1", shares: "260", amount: "₹14,820" },
    { category: "Retail (max)", lots: "13", shares: "3,380", amount: "₹1,92,660" },
    { category: "Small HNI (min)", lots: "14", shares: "3,640", amount: "₹2,07,480" },
    { category: "Big HNI (min)", lots: "68", shares: "17,680", amount: "₹10,07,760" },
  ],
  interimLabel: "Q1 FY27",
  financials: [
    { metric: "Total income", fy24: "₹674.07 Cr", fy25: "₹1,370.71 Cr", fy26: "₹1,375.62 Cr", h1fy27: "₹508.22 Cr" },
    { metric: "EBITDA", fy24: "₹27.82 Cr", fy25: "₹73.55 Cr", fy26: "₹57.18 Cr", h1fy27: "₹22.68 Cr" },
    { metric: "Profit after tax", fy24: "₹14.48 Cr", fy25: "₹42.76 Cr", fy26: "₹32.35 Cr", h1fy27: "₹13.76 Cr" },
    { metric: "Net worth", fy24: "₹102.96 Cr", fy25: "₹145.69 Cr", fy26: "₹177.45 Cr", h1fy27: "₹191.36 Cr" },
    { metric: "Borrowings", fy24: "₹24.03 Cr", fy25: "₹222.36 Cr", fy26: "₹162.83 Cr", h1fy27: "₹254.51 Cr" },
  ],
  aboutTitle: "What Shriram Food Industry does",
  aboutParagraphs: [
    "Shriram Food Industry, incorporated in 2014, processes and exports non-basmati rice. It has two sites: Nagpur, with capacity for 1,63,200 tonnes a year, and Kachchh, close to the ports, with 1,80,000 tonnes. Kachchh used 48.30% of its capacity in FY26 and 35.07% in the June 2026 quarter.",
    "The company has sold to more than 37 countries since it began, but to 21 in FY26. China was one of its largest markets at ₹223.36 crore, or 16.59% of FY26 revenue. In March 2026 Chinese customs rejected some broken rice shipments and suspended the company’s registration pending review. That registration was valid only until 30 November 2026.",
    "This is a large-volume, thin-margin business. In FY26 it kept about ₹2.35 of every ₹100 of income as profit. Income was flat that year and profit fell 24%, to ₹32.35 crore.",
    "At ₹57 the company is worth about 18.5 times FY26 profit after the issue. Trackers also quote 10.9 times, which assumes the profit of the June 2026 quarter repeats all year.",
  ],
  strengths: [
    "Income doubled between FY24 and FY25 and held at that level in FY26.",
    "₹70 crore of the fresh issue is set aside to cut debt.",
    "The June 2026 quarter brought ₹13.76 crore of profit, even with goods returned from China.",
    "It holds 3-Star Export House status.",
  ],
  risks: [
    "China has suspended the company’s rice export registration. China brought in 16.59% of FY26 revenue, and the figure turned negative in the June 2026 quarter because of returns.",
    "Fund-based borrowings were ₹325.80 crore on 31 October 2026, up from total borrowings of ₹162.83 crore in March 2026.",
    "The ten largest customers made up 76.87% of revenue in the June 2026 quarter.",
    "Two products, parboiled and 100% broken rice, brought in 72.99% of revenue.",
    "Indian export curbs or duties on rice can hit sales with little notice, as they have before.",
    "Operating cash flow was negative in FY25 and in the June 2026 quarter.",
    "Institutions get at most 1% of the net offer and there is no anchor portion, so there is little professional demand to judge the price by.",
  ],
  registrar: {
    name: "MUFG Intime",
    url: OFFICIAL_REGISTRARS.linkintime.url,
    steps: [
      "Open the MUFG Intime allotment page. The offer timetable sets allotment for 31 December 2026, and the company appears in the list once results are loaded.",
      "Choose Shriram Food Industry Limited from the company list.",
      "Enter your PAN, application number or DP/Client ID.",
      "Money blocked for shares you did not get is released automatically. Contact your bank if it is still blocked after listing.",
    ],
  },
  faqs: [
    {
      q: "When does the Shriram Food Industry IPO open and close?",
      a: "The bidding window is 28 to 30 December 2026. The offer timetable sets allotment for 31 December 2026 and listing on BSE and NSE for 4 January 2027.",
    },
    {
      q: "What is the minimum investment in the Shriram Food Industry IPO?",
      a: "₹14,820, which is one lot of 260 shares at the upper price of ₹57. Retail investors can apply for up to 13 lots, or ₹1,92,660.",
    },
    {
      q: "What happened with Shriram Food Industry and China?",
      a: "In March 2026 Chinese customs rejected some shipments of broken rice and suspended the company’s registration pending review. China had brought in ₹223.36 crore of FY26 revenue. The prospectus does not give a date for sales to restart.",
    },
    {
      q: "Why is the retail quota so high in this IPO?",
      a: "At least 70% of the net offer is set aside for retail investors and at most 1% for institutions. Your chance of an allotment still depends on how many retail investors apply.",
    },
    {
      q: "What is the Shriram Food Industry IPO GMP?",
      a: "We do not publish a grey market premium for Shriram Food Industry. The quotes come from unregulated dealers and cannot be checked, and on 16 December 2026 SEBI told stock exchanges, brokers and other regulated entities not to publish them. The official figures are the ₹57 upper price, the subscription data on BSE and NSE, and the listing price.",
    },
  ],
  sources: [
    {
      label: "SEBI: Shriram Food Industry red herring prospectus",
      href: "https://www.sebi.gov.in/filings/public-issues/dec-2026/shriram-food-industry-limited-red-herring-prospectus_106436.html",
    },
    { label: "Chittorgarh: Shriram Food Industry IPO", href: "https://www.chittorgarh.com/ipo/shriram-food-industry-ipo/2613/" },
  ],
  relatedLinks: [
    { label: "Transline Technologies IPO", href: "/ipos/transline-technologies-ipo" },
    { label: "Oswal Cables IPO", href: "/ipos/oswal-cables-ipo" },
    { label: "Upcoming IPOs this week", href: "/ipos/upcoming-ipo" },
    { label: "Upcoming IPO 2027 list", href: "/ipos/upcoming-ipo-2027" },
    { label: "IPO allotment status check", href: "/ipos/ipo-allotment-status" },
    { label: "How IPO GMP works", href: "/ipos/ipo-gmp-today" },
    { label: "Capital gains tax calculator", href: "/calculators/capital-gains" },
  ],
};

export default function ShriramFoodIndustryIpoPage() {
  return <IpoDetailPage data={DATA} />;
}
