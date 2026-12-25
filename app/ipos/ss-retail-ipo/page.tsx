import type { Metadata } from "next";
import { site } from "@/lib/site";
import { formatPct, formatShare, getLiveIpos } from "@/lib/ipo-live";
import IpoDetailPage, { type IpoPageConfig } from "@/components/IpoDetailPage";

const KFINTECH_STATUS_URL = "https://ipostatus.kfintech.com/";

const TITLE = "SS Retail IPO: Share Price and Listing Price";
const DESCRIPTION =
  "SS Retail listed on 23 Sep 2026 at ₹624 on NSE and ₹639.10 on BSE, against a ₹424 issue price. See the latest share price, subscription and results.";

export const metadata: Metadata = {
  title: { absolute: `${TITLE} | CoinMind` },
  description: DESCRIPTION,
  keywords: [
    "SS Retail IPO",
    "SS Retail share price",
    "SS Retail IPO listing price",
    "SS Retail IPO subscription",
    "SSRETAIL",
  ],
  alternates: { canonical: `${site.url}/ipos/ss-retail-ipo` },
  openGraph: {
    locale: "en_IN",
    title: TITLE,
    description: DESCRIPTION,
    url: `${site.url}/ipos/ss-retail-ipo`,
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
  companyName: "SS Retail",
  slug: "ss-retail-ipo",
  category: "Mainboard",
  status: "Listed",
  statusLabel: "Listed 23 Sep 2026",
  lastUpdated: "24 December 2026",
  h1: "SS Retail IPO: Share Price, Listing Price and Details",
  subtitle:
    "SS Retail runs the SS Mobile chain of phone shops. It trades on NSE as SSRETAIL and on BSE under code 544934.",
  quickAnswer:
    "SS Retail shares listed on 23 September 2026 at ₹624 on NSE and ₹639.10 on BSE, against a ₹424 issue price. That is 47.2% and 50.7% higher. The first day closed at ₹748.80 on NSE. SS Retail is a mainboard company, not an SME listing.",
  heroMetrics: [
    { label: "Issue price", value: "₹424", hint: "Band ₹403 – ₹424" },
    { label: "Listing price", value: "₹624 / ₹639.10", hint: "NSE / BSE, 23 Sep 2026" },
    { label: "Subscription", value: "107.41x", hint: "Retail 35.81x" },
    { label: "First-day close", value: "₹748.80", hint: "NSE, 23 Sep 2026", highlight: true },
  ],
  liveBanner: {
    badge: "Listed",
    title: "The price has moved a long way since listing",
    summary:
      "SS Retail closed its first day 76.6% above the issue price and later touched ₹888 on NSE. By December 2026 it had given up much of that rise. A strong listing day does not tell you where the price goes next.",
  },
  details: [
    { label: "Company", value: "SS Retail Limited" },
    { label: "Issue size", value: "₹500 crore (₹360.16 crore new shares, ₹139.84 crore offer for sale)" },
    { label: "Price band", value: "₹403 – ₹424 (issued at ₹424)" },
    { label: "Lot size", value: "35 shares (₹14,840)" },
    { label: "Bidding dates", value: "16 – 18 September 2026" },
    { label: "Allotment", value: "21 September 2026" },
    { label: "Listing", value: "23 September 2026 on NSE and BSE mainboard" },
    { label: "NSE symbol / BSE code", value: "SSRETAIL / 544934" },
    { label: "ISIN", value: "INE1EQW01028" },
    { label: "Subscription on the last day", value: "107.41x (QIB 214.22x, NII 150.33x, retail 35.81x)" },
    { label: "Registrar", value: "KFin Technologies (KFintech)" },
  ],
  timeline: [
    { stage: "Bidding opened", date: "16 Sep 2026" },
    { stage: "Bidding closed", date: "18 Sep 2026" },
    { stage: "Allotment", date: "21 Sep 2026" },
    { stage: "Refunds and demat credit", date: "22 Sep 2026" },
    { stage: "Listing", date: "23 Sep 2026", note: "₹624 on NSE, ₹639.10 on BSE" },
  ],
  lots: [
    { category: "Retail (minimum)", lots: "1", shares: "35", amount: "₹14,840" },
    { category: "Retail (maximum)", lots: "13", shares: "455", amount: "₹1,92,920" },
    { category: "Small HNI (minimum)", lots: "14", shares: "490", amount: "₹2,07,760" },
    { category: "Big HNI (minimum)", lots: "68", shares: "2,380", amount: "₹10,09,120" },
  ],
  financials: [
    { metric: "Total income (₹ crore)", fy24: "1,208.04", fy25: "1,599.96", fy26: "2,352.85" },
    { metric: "Profit after tax (₹ crore)", fy24: "26.65", fy25: "39.86", fy26: "59.28" },
    { metric: "EBITDA (₹ crore)", fy24: "56.50", fy25: "80.44", fy26: "125.15" },
  ],
  aboutTitle: "What SS Retail does",
  aboutParagraphs: [
    "SS Retail sells mobile phones, used phones, accessories, TVs and laptops through shops named SS Mobile, Mobile Exchange Wala and The Mobile Space. It had 536 stores on 31 July 2026 in Maharashtra, Karnataka, Madhya Pradesh, Goa and Gujarat, mostly in smaller cities.",
    "SS Retail planned to use ₹241.35 crore of the IPO money for day-to-day working capital and ₹12.45 crore to fit out new stores. The offer-for-sale part went to the selling shareholders.",
    "The SS Retail IPO drew 40.26 lakh applications, and only 1,19,875 applicants got shares. That is about 1 in 34.",
  ],
  strengths: [
    "SS Retail's total income almost doubled from ₹1,208 crore in FY24 to ₹2,353 crore in FY26.",
    "SS Retail's profit after tax rose from ₹26.65 crore to ₹59.28 crore over the same two years.",
    "Most of the IPO was new shares, so the larger part of the money went into the business.",
  ],
  risks: [
    "SS Retail keeps only about ₹2.52 as profit from every ₹100 of sales, so a small rise in costs matters.",
    "Phone buyers can switch to online stores and brand-owned shops.",
    "The business needs a lot of working capital to stock phones across more than 500 stores.",
  ],
  registrar: {
    name: "KFintech",
    url: KFINTECH_STATUS_URL,
    steps: [
      "SS Retail IPO allotment was finalised on 21 September 2026 by KFintech.",
      "Open ipostatus.kfintech.com and pick SS Retail, if it is still in the list.",
      "Enter your PAN, application number or demat account number.",
      "If it is no longer listed, look for the shares in your demat statement for 22 September 2026.",
    ],
  },
  faqs: [
    {
      q: "Is SS Retail a mainboard or SME IPO?",
      a: "Mainboard. SS Retail raised ₹500 crore and trades on the main boards of NSE and BSE. An SME IPO lists on NSE Emerge or BSE SME, where one application must be above ₹2 lakh under current rules.",
    },
    {
      q: "Why do NSE and BSE show different SS Retail listing prices?",
      a: "Each exchange finds its own opening price from its own orders before trading starts on listing day. SS Retail opened at ₹624 on NSE and ₹639.10 on BSE.",
    },
    {
      q: "What tax applies if I sell SS Retail IPO shares?",
      a: "Profit on listed shares sold within 12 months is a short-term gain, taxed at 20% plus 4% cess. After 12 months, long-term gains above ₹1.25 lakh a year are taxed at 12.5% plus cess.",
    },
  ],
  sources: [
    { label: "Chittorgarh: SS Retail IPO", href: "https://www.chittorgarh.com/ipo/ss-retail-ipo/2822/" },
    { label: "Chittorgarh: SS Retail final-day subscription", href: "https://www.chittorgarh.com/news-detail/ipo/closed-ipo/ss-retail-ipo/2631/" },
  ],
  relatedLinks: [
    { label: "Mainboard vs SME IPO", href: "/ipos/mainboard-vs-sme-ipo" },
    { label: "SFC Environmental IPO", href: "/ipos/sfc-environmental-technologies-ipo" },
    { label: "IPO calendar", href: "/ipos" },
    { label: "How to check IPO allotment", href: "/ipos/ipo-allotment-status" },
    { label: "Capital gains tax calculator", href: "/calculators/capital-gains" },
  ],
  datePublished: "2026-09-18",
  dateModified: "2026-12-24",
  headline: "SS Retail IPO: Share Price, Listing Price and Details",
  articleDescription: DESCRIPTION,
};

/** Adds the latest price when the feed answers, in place of the first-day close. */
async function withLivePrice(): Promise<IpoPageConfig> {
  const live = (await getLiveIpos()).find((i) => i.slug === DATA.slug)?.live;
  if (!live) return DATA;
  const price = formatShare(live.price);
  const change = live.changePct === null ? "" : `${formatPct(live.changePct)} against the ₹424 issue price`;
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

export default async function SsRetailIpoPage() {
  return <IpoDetailPage data={await withLivePrice()} />;
}
