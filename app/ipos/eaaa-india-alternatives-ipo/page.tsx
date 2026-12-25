import type { Metadata } from "next";
import { site } from "@/lib/site";
import { OFFICIAL_REGISTRARS } from "@/lib/ipo-data";
import { formatPct, formatShare, getLiveIpos } from "@/lib/ipo-live";
import IpoDetailPage, { type IpoPageConfig } from "@/components/IpoDetailPage";

const TITLE = "EAAA India Alternatives IPO: Share Price";
const DESCRIPTION =
  "EAAA India Alternatives listed on 2 Nov 2026 at ₹1,675.50 against a ₹1,665 issue price. See the latest share price, subscription, lot size and results.";

export const metadata: Metadata = {
  title: { absolute: `${TITLE} | CoinMind` },
  description: DESCRIPTION,
  keywords: [
    "EAAA India Alternatives IPO",
    "EAAA share price",
    "EDELALTS share price",
    "Edelweiss Alternatives IPO",
    "EAAA IPO listing price",
  ],
  alternates: { canonical: `${site.url}/ipos/eaaa-india-alternatives-ipo` },
  openGraph: {
    locale: "en_IN",
    title: TITLE,
    description: DESCRIPTION,
    url: `${site.url}/ipos/eaaa-india-alternatives-ipo`,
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
  companyName: "EAAA India Alternatives",
  slug: "eaaa-india-alternatives-ipo",
  category: "Mainboard",
  status: "Listed",
  statusLabel: "Listed 2 Nov 2026",
  lastUpdated: "24 December 2026",
  h1: "EAAA India Alternatives IPO: Share Price and Listing",
  subtitle:
    "EAAA India Alternatives is the Edelweiss group's fund manager for infrastructure and private lending. It trades on NSE as EDELALTS and on BSE under code 545008.",
  quickAnswer:
    "EAAA India Alternatives listed on 2 November 2026 at ₹1,675.50 on NSE, 0.63% above the ₹1,665 issue price. That was a gain of about ₹95 on one 9-share lot. It closed the first day at ₹1,727.80.",
  heroMetrics: [
    { label: "Issue price", value: "₹1,665", hint: "Band ₹1,585 – ₹1,665" },
    { label: "Listing price", value: "₹1,675.50", hint: "+0.63% on 2 Nov 2026" },
    { label: "Subscription", value: "5.51x", hint: "Retail 1.08x" },
    { label: "First-day close", value: "₹1,727.80", hint: "NSE, 2 Nov 2026", highlight: true },
  ],
  liveBanner: {
    badge: "Listed",
    title: "Nearly every applicant got shares",
    summary:
      "The EAAA IPO had 1,09,840 applications, and 1,08,359 applicants were allotted shares, because the retail part was subscribed only 1.08 times. Institutions bid for 13.80 times their share.",
  },
  details: [
    { label: "Company", value: "EAAA India Alternatives Limited" },
    { label: "Promoter group", value: "Edelweiss Financial Services and group companies" },
    { label: "Issue size", value: "₹1,200 crore, all offer for sale (72.07 lakh shares)" },
    { label: "Price band", value: "₹1,585 – ₹1,665 (issued at ₹1,665)" },
    { label: "Lot size", value: "9 shares (₹14,985)" },
    { label: "Bidding dates", value: "26 – 28 October 2026" },
    { label: "Allotment", value: "29 October 2026" },
    { label: "Listing", value: "2 November 2026 at ₹1,675.50 on NSE and ₹1,673 on BSE" },
    { label: "NSE symbol / BSE code", value: "EDELALTS / 545008" },
    { label: "ISIN", value: "INE528L01027" },
    { label: "Subscription on the last day", value: "5.51x (QIB 13.80x, NII 4.81x, retail 1.08x)" },
    { label: "Registrar", value: "MUFG Intime India (formerly Link Intime)" },
  ],
  timeline: [
    { stage: "Bidding opened", date: "26 Oct 2026" },
    { stage: "Bidding closed", date: "28 Oct 2026" },
    { stage: "Allotment", date: "29 Oct 2026" },
    { stage: "Refunds and demat credit", date: "30 Oct 2026" },
    { stage: "Listing", date: "2 Nov 2026", note: "Opened at ₹1,675.50 on NSE" },
  ],
  lots: [
    { category: "Retail (minimum)", lots: "1", shares: "9", amount: "₹14,985" },
    { category: "Retail (maximum)", lots: "13", shares: "117", amount: "₹1,94,805" },
    { category: "Small HNI (minimum)", lots: "14", shares: "126", amount: "₹2,09,790" },
    { category: "Big HNI (minimum)", lots: "67", shares: "603", amount: "₹10,03,995" },
  ],
  financials: [
    { metric: "Total income (₹ crore)", fy24: "584.25", fy25: "786.54", fy26: "963.76", h1fy27: "336.13" },
    { metric: "Profit after tax (₹ crore)", fy24: "175.16", fy25: "229.78", fy26: "265.20", h1fy27: "80.71" },
    { metric: "Net worth (₹ crore)", fy24: "729.48", fy25: "966.45", fy26: "1,075.54", h1fy27: "1,160.38" },
  ],
  interimLabel: "Q1 FY27",
  aboutTitle: "What EAAA India Alternatives does",
  aboutParagraphs: [
    "EAAA India Alternatives collects money from institutions and wealthy investors and puts it into two kinds of funds. Real asset funds own things such as roads, power assets and offices. Private credit funds lend to companies.",
    "EAAA managed ₹95,345 crore on 30 June 2026, of which ₹48,623 crore was earning fees. It earns yearly fees on that money, and can earn a share of profit when a fund does well.",
    "The EAAA IPO was entirely an offer for sale, so the ₹1,200 crore went to existing shareholders and not to the company.",
  ],
  strengths: [
    "EAAA's profit after tax rose from ₹175 crore in FY24 to ₹265 crore in FY26.",
    "EAAA has managed this kind of fund for more than 17 years.",
    "Investors usually commit money to these funds for years, which makes fee income steadier.",
  ],
  risks: [
    "EAAA received no money from the IPO.",
    "The share of profit EAAA earns from funds can swing a lot from year to year.",
    "Bad loans or weak asset sales in its funds would make it harder to raise new money.",
  ],
  registrar: {
    name: "MUFG Intime",
    url: OFFICIAL_REGISTRARS.linkintime.url,
    steps: [
      "EAAA India Alternatives IPO allotment was finalised on 29 October 2026.",
      "Open MUFG Intime's public issues page and pick EAAA India Alternatives, if it is still in the list.",
      "Enter your PAN, application number, DP/Client ID, or account number with IFSC.",
      "If the issue is no longer listed, look for the shares in your demat statement for 30 October 2026.",
    ],
  },
  faqs: [
    {
      q: "Is EAAA India Alternatives the same as Edelweiss?",
      a: "No. EAAA India Alternatives is one business of the Edelweiss group. Its parent, Edelweiss Financial Services, is a separate listed company with its own share price.",
    },
    {
      q: "What is an alternative asset manager?",
      a: "It is a company that runs funds investing outside ordinary shares and bonds, for example in roads, power plants, property or direct loans to companies. These funds are mostly sold to institutions and wealthy investors.",
    },
    {
      q: "What tax applies if I sell EAAA IPO shares?",
      a: "Profit on listed shares sold within 12 months is a short-term gain, taxed at 20% plus 4% cess. After 12 months, long-term gains above ₹1.25 lakh a year are taxed at 12.5% plus cess.",
    },
  ],
  sources: [
    { label: "Chittorgarh: EAAA India Alternatives IPO", href: "https://www.chittorgarh.com/ipo/eaaa-india-alternatives-ipo/2061/" },
  ],
  relatedLinks: [
    { label: "SFC Environmental IPO", href: "/ipos/sfc-environmental-technologies-ipo" },
    { label: "NSE IPO and share price", href: "/ipos/nse-ipo" },
    { label: "Jio IPO and share price", href: "/ipos/reliance-jio-ipo" },
    { label: "IPO calendar", href: "/ipos" },
    { label: "Capital gains tax calculator", href: "/calculators/capital-gains" },
  ],
  datePublished: "2026-10-25",
  dateModified: "2026-12-24",
  headline: "EAAA India Alternatives IPO: Share Price and Listing",
  articleDescription: DESCRIPTION,
};

/** Adds the latest price when the feed answers, in place of the first-day close. */
async function withLivePrice(): Promise<IpoPageConfig> {
  const live = (await getLiveIpos()).find((i) => i.slug === DATA.slug)?.live;
  if (!live) return DATA;
  const price = formatShare(live.price);
  const change = live.changePct === null ? "" : `${formatPct(live.changePct)} against the ₹1,665 issue price`;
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

export default async function EaaaIpoPage() {
  return <IpoDetailPage data={await withLivePrice()} />;
}
