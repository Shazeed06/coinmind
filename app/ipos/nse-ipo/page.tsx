import type { Metadata } from "next";
import { site } from "@/lib/site";
import { OFFICIAL_REGISTRARS } from "@/lib/ipo-data";
import { formatPct, formatShare, getLiveIpos } from "@/lib/ipo-live";
import IpoDetailPage, { type IpoPageConfig } from "@/components/IpoDetailPage";

const TITLE = "NSE IPO: Share Price Today and Listing Price";
const DESCRIPTION =
  "NSE shares listed on BSE on 24 Sep 2026 at ₹1,800 against a ₹1,785 issue price. See the latest NSE share price, lot size, subscription and results.";

export const metadata: Metadata = {
  title: { absolute: `${TITLE} | CoinMind` },
  description: DESCRIPTION,
  keywords: [
    "NSE IPO",
    "NSE share price",
    "NSE IPO listing price",
    "NSE IPO price band",
    "NSE IPO lot size",
    "BSE 544937",
  ],
  alternates: { canonical: `${site.url}/ipos/nse-ipo` },
  openGraph: {
    locale: "en_IN",
    title: TITLE,
    description: DESCRIPTION,
    url: `${site.url}/ipos/nse-ipo`,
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
  companyName: "NSE",
  slug: "nse-ipo",
  category: "Mainboard",
  status: "Listed",
  statusLabel: "Listed 24 Sep 2026",
  lastUpdated: "24 December 2026",
  h1: "NSE IPO: Share Price Today, Listing Price and Details",
  subtitle:
    "Shares of the National Stock Exchange of India trade only on BSE, under code 544937.",
  quickAnswer:
    "NSE shares listed on BSE on 24 September 2026 at ₹1,800, only 0.84% above the ₹1,785 issue price. That was a gain of ₹120 on one 8-share lot. The first day closed at ₹1,818, and the price rose in the months after.",
  heroMetrics: [
    { label: "Issue price", value: "₹1,785", hint: "Band ₹1,700 – ₹1,785" },
    { label: "Listing price", value: "₹1,800", hint: "+0.84% on 24 Sep 2026" },
    { label: "Lot size", value: "8 shares", hint: "₹14,280 for one lot" },
    { label: "First-day close", value: "₹1,818", hint: "BSE, 24 Sep 2026", highlight: true },
  ],
  liveBanner: {
    badge: "Listed",
    title: "Why NSE shares are not on NSE",
    summary:
      "An Indian stock exchange cannot list its own shares on its own platform. So NSE listed on BSE, just as BSE's shares trade on NSE. Search for code 544937 in your broker app.",
  },
  details: [
    { label: "Company", value: "National Stock Exchange of India Limited" },
    { label: "Promoter", value: "None (no identifiable promoter)" },
    { label: "Issue size", value: "₹22,562.71 crore, all offer for sale (12.64 crore shares)" },
    { label: "Price band", value: "₹1,700 – ₹1,785 (issued at ₹1,785)" },
    { label: "Employee discount", value: "₹170 a share" },
    { label: "Bidding dates", value: "17 – 21 September 2026" },
    { label: "Allotment", value: "22 September 2026" },
    { label: "Listing", value: "24 September 2026 at ₹1,800 on BSE only" },
    { label: "BSE code", value: "544937" },
    { label: "ISIN", value: "INE721I01024" },
    { label: "Subscription on the last day", value: "5.71x (QIB 12.68x, NII 6.55x, retail 1.39x)" },
    { label: "Registrar", value: "MUFG Intime India (formerly Link Intime)" },
  ],
  timeline: [
    { stage: "Bidding opened", date: "17 Sep 2026" },
    { stage: "Bidding closed", date: "21 Sep 2026" },
    { stage: "Allotment", date: "22 Sep 2026" },
    { stage: "Refunds and demat credit", date: "23 Sep 2026" },
    { stage: "Listing on BSE", date: "24 Sep 2026", note: "Opened at ₹1,800" },
  ],
  lots: [
    { category: "Retail (minimum)", lots: "1", shares: "8", amount: "₹14,280" },
    { category: "Retail (maximum)", lots: "14", shares: "112", amount: "₹1,99,920" },
    { category: "Small HNI (minimum)", lots: "15", shares: "120", amount: "₹2,14,200" },
    { category: "Big HNI (minimum)", lots: "71", shares: "568", amount: "₹10,13,880" },
  ],
  financials: [
    { metric: "Total income (₹ crore)", fy24: "16,352", fy25: "19,177", fy26: "18,713", h1fy27: "5,252" },
    { metric: "Profit after tax (₹ crore)", fy24: "8,306", fy25: "12,188", fy26: "10,302", h1fy27: "3,120" },
    { metric: "EBITDA (₹ crore)", fy24: "11,624", fy25: "16,021", fy26: "14,519", h1fy27: "4,332" },
  ],
  interimLabel: "Q1 FY27",
  aboutTitle: "How NSE makes money",
  aboutParagraphs: [
    "NSE is India's largest stock exchange. In FY26 it handled 99.79% of cash-market turnover, 74.71% of equity futures and 99.48% of equity options turnover. It earns fees on trades, and also from clearing, listing, data and Nifty index licences.",
    "NSE had 129 million unique investors and 3,005 listed companies on 30 June 2026.",
    "The NSE IPO was entirely an offer for sale. Existing shareholders sold part of their holding, and NSE itself received no money.",
  ],
  strengths: [
    "NSE handles almost all of India's cash-market and equity-options trading.",
    "NSE earned ₹10,302 crore of profit on ₹18,713 crore of total income in FY26.",
    "Index licences, data and listing fees add income that does not depend only on trades.",
  ],
  risks: [
    "NSE's profit fell from ₹12,188 crore in FY25 to ₹10,302 crore in FY26.",
    "SEBI rules on futures and options, and changes in transaction tax, can cut trading and fees quickly.",
    "NSE's fees fall when markets are quiet and people trade less.",
  ],
  registrar: {
    name: "MUFG Intime",
    url: OFFICIAL_REGISTRARS.linkintime.url,
    steps: [
      "NSE IPO allotment was finalised on 22 September 2026.",
      "Open MUFG Intime's public issues page and pick National Stock Exchange of India, if it is still in the list.",
      "Enter your PAN, application number, DP/Client ID, or account number with IFSC.",
      "If the issue is no longer listed, look for the shares in your demat statement for 23 September 2026.",
    ],
  },
  faqs: [
    {
      q: "How do I buy NSE shares now?",
      a: "Use any demat and trading account that lets you trade on BSE. Search for NSE or BSE code 544937 and choose BSE as the exchange. There is no minimum lot now, so you can buy a single share.",
    },
    {
      q: "What tax applies if I sell NSE IPO shares?",
      a: "Profit on listed shares sold within 12 months is a short-term gain, taxed at 20% plus 4% cess. After 12 months, long-term gains above ₹1.25 lakh a year are taxed at 12.5% plus cess.",
    },
    {
      q: "Is the NSE IPO the same as an IPO listed on NSE?",
      a: "No. The NSE IPO sold shares of the exchange itself. Other companies list their own IPOs on NSE, and the IPO calendar shows those that are open now.",
    },
  ],
  sources: [
    { label: "Chittorgarh: NSE IPO", href: "https://www.chittorgarh.com/ipo/nse-ipo/3151/" },
    { label: "Kotak Neo: NSE IPO subscribed 5.71 times", href: "https://www.kotakneo.com/news/ipos/nse-ipo-subscription-5-71-times-final-day/" },
  ],
  relatedLinks: [
    { label: "Jio IPO and share price", href: "/ipos/reliance-jio-ipo" },
    { label: "EAAA India Alternatives IPO", href: "/ipos/eaaa-india-alternatives-ipo" },
    { label: "IPO calendar", href: "/ipos" },
    { label: "How to check IPO allotment", href: "/ipos/ipo-allotment-status" },
    { label: "Capital gains tax calculator", href: "/calculators/capital-gains" },
  ],
  datePublished: "2026-09-16",
  dateModified: "2026-12-24",
  headline: "NSE IPO: Share Price Today, Listing Price and Details",
  articleDescription: DESCRIPTION,
};

/** Adds the latest price when the feed answers, in place of the first-day close. */
async function withLivePrice(): Promise<IpoPageConfig> {
  const live = (await getLiveIpos()).find((i) => i.slug === DATA.slug)?.live;
  if (!live) return DATA;
  const price = formatShare(live.price);
  const change = live.changePct === null ? "" : `${formatPct(live.changePct)} against the ₹1,785 issue price`;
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

export default async function NseIpoPage() {
  return <IpoDetailPage data={await withLivePrice()} />;
}
