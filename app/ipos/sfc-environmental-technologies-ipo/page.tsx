import type { Metadata } from "next";
import { site } from "@/lib/site";
import { OFFICIAL_REGISTRARS } from "@/lib/ipo-data";
import { formatPct, formatShare, getLiveIpos } from "@/lib/ipo-live";
import IpoDetailPage, { type IpoPageConfig } from "@/components/IpoDetailPage";

const TITLE = "SFC Environmental IPO: Listing and Share Price";
const DESCRIPTION =
  "SFC Environmental Technologies listed on 3 Nov 2026 at ₹355.10, 7.61% above its ₹330 issue price. See the latest share price, subscription and results.";

export const metadata: Metadata = {
  title: { absolute: `${TITLE} | CoinMind` },
  description: DESCRIPTION,
  keywords: [
    "SFC Environmental Technologies IPO",
    "SFC Environmental share price",
    "SFCTECH share price",
    "SFC Environmental IPO listing price",
  ],
  alternates: { canonical: `${site.url}/ipos/sfc-environmental-technologies-ipo` },
  openGraph: {
    locale: "en_IN",
    title: TITLE,
    description: DESCRIPTION,
    url: `${site.url}/ipos/sfc-environmental-technologies-ipo`,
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
  companyName: "SFC Environmental Technologies",
  slug: "sfc-environmental-technologies-ipo",
  category: "Mainboard",
  status: "Listed",
  statusLabel: "Listed 3 Nov 2026",
  lastUpdated: "24 December 2026",
  h1: "SFC Environmental Technologies IPO: Listing and Share Price",
  subtitle:
    "SFC Environmental Technologies builds systems that clean sewage and factory wastewater. It trades on NSE as SFCTECH and on BSE under code 545009.",
  quickAnswer:
    "SFC Environmental Technologies listed on 3 November 2026 at ₹355.10 on NSE, 7.61% above the ₹330 issue price. That was a gain of about ₹1,130 on one 45-share lot. It closed the first day at ₹426.10.",
  heroMetrics: [
    { label: "Issue price", value: "₹330", hint: "Band ₹313 – ₹330" },
    { label: "Listing price", value: "₹355.10", hint: "+7.61% on 3 Nov 2026" },
    { label: "Subscription", value: "9.47x", hint: "Retail 2.71x" },
    { label: "First-day close", value: "₹426.10", hint: "NSE, 3 Nov 2026", highlight: true },
  ],
  details: [
    { label: "Company", value: "SFC Environmental Technologies Limited" },
    { label: "Issue size", value: "₹667.53 crore (₹150 crore new shares, ₹517.53 crore offer for sale)" },
    { label: "Price band", value: "₹313 – ₹330 (issued at ₹330)" },
    { label: "Lot size", value: "45 shares (₹14,850)" },
    { label: "Bidding dates", value: "27 – 29 October 2026" },
    { label: "Allotment", value: "30 October 2026" },
    { label: "Listing", value: "3 November 2026 at ₹355.10 on NSE and ₹354.05 on BSE" },
    { label: "NSE symbol / BSE code", value: "SFCTECH / 545009" },
    { label: "ISIN", value: "INE0PKN01028" },
    { label: "Subscription on the last day", value: "9.47x (QIB 18.81x, NII 12.81x, retail 2.71x)" },
    { label: "Registrar", value: "MUFG Intime India (formerly Link Intime)" },
  ],
  timeline: [
    { stage: "Bidding opened", date: "27 Oct 2026" },
    { stage: "Bidding closed", date: "29 Oct 2026" },
    { stage: "Allotment", date: "30 Oct 2026" },
    { stage: "Refunds and demat credit", date: "2 Nov 2026" },
    { stage: "Listing", date: "3 Nov 2026", note: "Opened at ₹355.10 on NSE" },
  ],
  lots: [
    { category: "Retail (minimum)", lots: "1", shares: "45", amount: "₹14,850" },
    { category: "Retail (maximum)", lots: "13", shares: "585", amount: "₹1,93,050" },
    { category: "Small HNI (minimum)", lots: "14", shares: "630", amount: "₹2,07,900" },
    { category: "Big HNI (minimum)", lots: "68", shares: "3,060", amount: "₹10,09,800" },
  ],
  financials: [
    { metric: "Total income (₹ crore)", fy24: "676.74", fy25: "726.96", fy26: "821.27", h1fy27: "137.90" },
    { metric: "Profit after tax (₹ crore)", fy24: "144.17", fy25: "152.01", fy26: "160.21", h1fy27: "1.48" },
    { metric: "EBITDA (₹ crore)", fy24: "193.25", fy25: "207.48", fy26: "235.81", h1fy27: "9.86" },
  ],
  interimLabel: "Q1 FY27",
  aboutTitle: "What SFC Environmental Technologies does",
  aboutParagraphs: [
    "SFC Environmental Technologies designs and supplies equipment for sewage plants and factory wastewater plants. Its main product, C-Tech, is a sequencing batch reactor (SBR), which treats water in timed steps in the same tank.",
    "SFC had commissioned 728 wastewater installations by 31 July 2026. It also recycles treated water and operates two solid-waste plants in Goa. Its customers include construction contractors, city bodies and government-owned companies.",
    "Of the ₹667.53 crore raised, ₹150 crore came to SFC. It planned to use ₹74.92 crore for working capital and ₹42.23 crore to repay loans. The other ₹517.53 crore went to shareholders who sold.",
  ],
  strengths: [
    "SFC has over 80% of India's market for SBR wastewater technology, according to its offer document.",
    "Repeat customers brought in 91.98% of SFC's revenue in FY26.",
    "SFC's profit after tax rose from ₹144.17 crore in FY24 to ₹160.21 crore in FY26.",
  ],
  risks: [
    "Income is uneven. SFC earned ₹160.21 crore in FY26 but only ₹1.48 crore in the June 2026 quarter.",
    "Payments from city bodies and contractors can arrive late.",
    "About 78% of the IPO money went to selling shareholders, not to the business.",
  ],
  registrar: {
    name: "MUFG Intime",
    url: OFFICIAL_REGISTRARS.linkintime.url,
    steps: [
      "SFC Environmental Technologies IPO allotment was finalised on 30 October 2026.",
      "Open MUFG Intime's public issues page and pick SFC Environmental Technologies, if it is still in the list.",
      "Enter your PAN, application number, DP/Client ID, or account number with IFSC.",
      "If the issue is no longer listed, look for the shares in your demat statement for 2 November 2026.",
    ],
  },
  faqs: [
    {
      q: "How many SFC IPO applicants got shares?",
      a: "1,62,214 applicants were allotted shares out of 2,77,886 applications, or about 58%.",
    },
    {
      q: "Is SFC Environmental Technologies a mainboard or SME company?",
      a: "Mainboard. Its shares trade on the main boards of NSE and BSE, and one lot in the IPO cost ₹14,850.",
    },
    {
      q: "What tax applies if I sell SFC IPO shares?",
      a: "Profit on listed shares sold within 12 months is a short-term gain, taxed at 20% plus 4% cess. After 12 months, long-term gains above ₹1.25 lakh a year are taxed at 12.5% plus cess.",
    },
  ],
  sources: [
    { label: "Chittorgarh: SFC Environmental Technologies IPO", href: "https://www.chittorgarh.com/ipo/sfc-environmental-technologies-ipo/2070/" },
  ],
  relatedLinks: [
    { label: "EAAA India Alternatives IPO", href: "/ipos/eaaa-india-alternatives-ipo" },
    { label: "SS Retail IPO", href: "/ipos/ss-retail-ipo" },
    { label: "IPO calendar", href: "/ipos" },
    { label: "How to check IPO allotment", href: "/ipos/ipo-allotment-status" },
    { label: "Capital gains tax calculator", href: "/calculators/capital-gains" },
  ],
  datePublished: "2026-10-25",
  dateModified: "2026-12-24",
  headline: "SFC Environmental Technologies IPO: Listing and Share Price",
  articleDescription: DESCRIPTION,
};

/** Adds the latest price when the feed answers, in place of the first-day close. */
async function withLivePrice(): Promise<IpoPageConfig> {
  const live = (await getLiveIpos()).find((i) => i.slug === DATA.slug)?.live;
  if (!live) return DATA;
  const price = formatShare(live.price);
  const change = live.changePct === null ? "" : `${formatPct(live.changePct)} against the ₹330 issue price`;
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

export default async function SfcEnvironmentalIpoPage() {
  return <IpoDetailPage data={await withLivePrice()} />;
}
