import type { Metadata } from "next";
import { site } from "@/lib/site";
import { OFFICIAL_REGISTRARS } from "@/lib/ipo-data";
import IpoDetailPage, { type IpoPageConfig } from "@/components/IpoDetailPage";

export const metadata: Metadata = {
  title: { absolute: "Anjali Labtech IPO: Allotment & Listing Date | CoinMind" },
  description: "Anjali Labtech IPO closed 103.25 times subscribed on 22 Dec 2026. How to check allotment, the 28 Dec listing date, profit, use of money and main risks.",
  keywords: [
    "Anjali Labtech IPO",
    "Anjali Labtech IPO allotment status",
    "Anjali Labtech listing date",
    "Anjali Labtech IPO subscription",
    "Anjali Labtech IPO price band",
  ],
  alternates: { canonical: `${site.url}/ipos/anjali-labtech-ipo` },
  openGraph: {
    locale: "en_IN",
    title: "Anjali Labtech IPO: Allotment & Listing Date",
    description: "Anjali Labtech IPO closed 103.25 times subscribed on 22 Dec 2026. How to check allotment, the 28 Dec listing date, profit, use of money and main risks.",
    url: `${site.url}/ipos/anjali-labtech-ipo`,
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Anjali Labtech IPO: Allotment & Listing Date",
    description: "Anjali Labtech IPO closed 103.25 times subscribed on 22 Dec 2026. How to check allotment, the 28 Dec listing date, profit, use of money and main risks.",
    images: ["/opengraph-image.png"],
  },
};

const DATA: IpoPageConfig = {
  companyName: "Anjali Labtech",
  slug: "anjali-labtech-ipo",
  category: "Mainboard",
  status: "Open",
  statusLabel: "18–22 Dec 2026",
  dates: { open: "2026-12-18", close: "2026-12-22", allot: "2026-12-23", list: "2026-12-28" },
  lastUpdated: "24 December 2026",
  h1: "Anjali Labtech IPO: allotment status, subscription and listing date",
  subtitle: "The Surat maker of machines for growing diamonds closed its ₹1,100 crore issue on 22 December 2026. The offer timetable sets listing for 28 December.",
  quickAnswer: "The Anjali Labtech IPO closed on 22 December 2026, subscribed 103.25 times. The offer timetable set allotment for 23 December, which you can check with MUFG Intime, and listing on BSE and NSE for 28 December 2026. The price band was ₹512 to ₹539 with a lot of 27 shares, or ₹14,553. Profit was ₹200.92 crore in FY26.",
  heroMetrics: [
    { label: "Price band", value: "₹512 – ₹539", hint: "Face value ₹5" },
    { label: "One lot", value: "27 shares", hint: "₹14,553 at ₹539" },
    { label: "Issue size", value: "₹1,100 Cr", hint: "₹925 Cr fresh + ₹175 Cr OFS" },
    { label: "Subscription", value: "103.25x", hint: "Retail 25.16x", highlight: true },
  ],
  liveBanner: {
    badge: "Bidding closed",
    title: "Subscribed 103.25 times",
    summary: "Institutions bid for 226.58 times their share, non-institutional investors 121.02 times and retail investors 25.16 times. Some trackers show 108.72 times because they count the shares on offer at the upper price instead of the lower one.",
    ctaLabel: "Check allotment",
    ctaHref: OFFICIAL_REGISTRARS.linkintime.url,
  },
  details: [
    { label: "Company", value: "Anjali Labtech Limited" },
    { label: "Bidding dates", value: "18 to 22 December 2026" },
    { label: "Price band", value: "₹512 to ₹539 per share" },
    { label: "Lot size", value: "27 shares" },
    { label: "Fresh issue", value: "₹925 crore" },
    { label: "Offer for sale", value: "₹175 crore, sold by the promoter group" },
    {
      label: "Use of fresh money",
      value: "₹514.97 crore for 1,800 machines, ₹75 crore for debt, ₹74.27 crore for a corporate office, balance for general purposes and issue costs",
    },
    { label: "Final subscription", value: "103.25x (QIB 226.58x, NII 121.02x, retail 25.16x)" },
    { label: "Allotment date", value: "23 December 2026, per the offer timetable" },
    { label: "Listing date", value: "28 December 2026 on BSE and NSE, per the offer timetable" },
    { label: "Registrar", value: "MUFG Intime India" },
  ],
  timeline: [
    { stage: "IPO opened", date: "18 Dec 2026" },
    { stage: "IPO closed", date: "22 Dec 2026", note: "Subscribed 103.25 times" },
    { stage: "Allotment", date: "23 Dec 2026", note: "Date in the offer timetable" },
    { stage: "Refunds and share credit", date: "24 Dec 2026", note: "Date in the offer timetable" },
    { stage: "Listing on BSE and NSE", date: "28 Dec 2026", note: "Date in the offer timetable" },
  ],
  lots: [
    { category: "Retail (Min)", lots: "1 Lot", shares: "27", amount: "₹14,553" },
    { category: "Retail (2 Lots)", lots: "2 Lots", shares: "54", amount: "₹29,106" },
    { category: "Retail (Max)", lots: "13 Lots", shares: "351", amount: "₹1,89,189" },
    { category: "sHNI (Min)", lots: "14 Lots", shares: "378", amount: "₹2,03,742" },
  ],
  interimLabel: "Q1 FY27",
  financials: [
    { metric: "Revenue from operations", fy24: "₹223.19 Cr", fy25: "₹472.50 Cr", fy26: "₹615.51 Cr", h1fy27: "₹239.06 Cr" },
    { metric: "Profit after tax", fy24: "₹90.06 Cr", fy25: "₹146.79 Cr", fy26: "₹200.92 Cr", h1fy27: "₹77.58 Cr" },
  ],
  aboutParagraphs: [
    "Anjali Labtech builds MPCVD machines, the reactors that grow diamonds from gas in a laboratory. It also grows, cuts and polishes diamonds itself and sells jewellery under the Geer brand. Its ten facilities are all in Surat.",
    "The prospectus describes it as India’s largest MPCVD machine maker, with 41% of the domestic market by volume at March 2026. Revenue rose from ₹223.19 crore in FY24 to ₹615.51 crore in FY26, and profit from ₹90.06 crore to ₹200.92 crore.",
    "More than half of the fresh money, ₹514.97 crore, is for 1,800 more machines. That ties the plan to demand for lab-grown diamonds, whose global trade value fell from $5.6 billion in 2022 to $3.3 billion in 2024.",
  ],
  strengths: [
    "It has 41% of India’s MPCVD machine market by volume, according to the prospectus.",
    "Profit more than doubled between FY24 and FY26.",
    "₹925 crore of the ₹1,100 crore goes to the company.",
  ],
  risks: [
    "Lab-grown diamonds have become much cheaper. Their global trade value fell from $5.6 billion in 2022 to $3.3 billion in 2024.",
    "The ten largest customers brought in 65.12% of revenue in the June 2026 quarter.",
    "About 41.81% of the components for the planned machines will be imported.",
    "The company was incorporated in FY22, so it has a short record.",
    "Every facility is in Surat.",
  ],
  registrar: {
    name: "MUFG Intime",
    url: OFFICIAL_REGISTRARS.linkintime.url,
    steps: [
      "Open the MUFG Intime allotment page. The offer timetable sets allotment for 23 December 2026, and the company appears in the list once results are loaded.",
      "Choose Anjali Labtech Limited from the company list.",
      "Enter your PAN, application number or DP/Client ID.",
      "Money blocked for shares you did not get is released automatically. Contact your bank if it is still blocked after listing.",
    ],
  },
  faqs: [
    {
      q: "How do I check Anjali Labtech IPO allotment status?",
      a: "Open the MUFG Intime public issues page, choose Anjali Labtech Limited, and enter your PAN, application number or DP/Client ID. BSE also has an application status page. Allotted shares should reach your demat account before the listing day.",
    },
    { q: "When will Anjali Labtech shares list?", a: "The offer timetable sets listing on BSE and NSE for 28 December 2026." },
    {
      q: "What was the Anjali Labtech IPO price band and lot size?",
      a: "The price band was ₹512 to ₹539 per share. One lot was 27 shares, which cost ₹14,553 at the upper price.",
    },
    {
      q: "Why do some sites show 108.72 times subscription?",
      a: "They work out the number of shares on offer at the upper price of ₹539. The exchange method uses the lower price of ₹512, which means more shares and a lower multiple: 103.25 times.",
    },
  ],
  sources: [
    {
      label: "SEBI: Anjali Labtech red herring prospectus",
      href: "https://www.sebi.gov.in/filings/public-issues/dec-2026/anjali-labtech-limited-rhp_106285.html",
    },
    { label: "Chittorgarh: Anjali Labtech IPO", href: "https://www.chittorgarh.com/ipo/anjali-labtech-ipo/2786/" },
  ],
  relatedLinks: [
    { label: "Open and upcoming IPOs", href: "/ipos" },
    { label: "How to check allotment", href: "/ipos/ipo-allotment-status" },
    { label: "Supreet Chemicals IPO", href: "/ipos/supreet-chemicals-ipo" },
    { label: "Sagar Defence IPO", href: "/ipos/sagar-defence-engineering-ipo" },
    { label: "Carlsberg India IPO", href: "/ipos/carlsberg-india-ipo" },
    { label: "Capital gains tax calculator", href: "/calculators/capital-gains" },
  ],
  datePublished: "2026-12-18",
  dateModified: "2026-12-24",
  headline: "Anjali Labtech IPO: Allotment & Listing Date",
  articleDescription: "Anjali Labtech IPO closed 103.25 times subscribed on 22 Dec 2026. How to check allotment, the 28 Dec listing date, profit, use of money and main risks.",
};

export default function AnjaliLabtechIpoPage() {
  return <IpoDetailPage data={DATA} />;
}
