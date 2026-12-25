import type { Metadata } from "next";
import { site } from "@/lib/site";
import { OFFICIAL_REGISTRARS } from "@/lib/ipo-data";
import IpoDetailPage, { type IpoPageConfig } from "@/components/IpoDetailPage";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: { absolute: "OYO IPO Listing Price, Share Symbol & Review | CoinMind" },
  description: "OYO parent Oravel Stays listed on 18 Dec 2026 at ₹13.50, 3.85% above its ₹13 issue price, and trades as PRISMOYO. Subscription, profit, debt and risks.",
  keywords: [
    "OYO IPO",
    "OYO IPO listing price",
    "OYO share price",
    "PRISMOYO share price",
    "PRISM IPO",
    "Oravel Stays IPO",
    "OYO IPO allotment status",
  ],
  alternates: { canonical: `${site.url}/ipos/oyo-ipo` },
  openGraph: {
    locale: "en_IN",
    title: "OYO IPO Listing Price, Share Symbol & Review",
    description: "OYO parent Oravel Stays listed on 18 Dec 2026 at ₹13.50, 3.85% above its ₹13 issue price, and trades as PRISMOYO. Subscription, profit, debt and risks.",
    url: `${site.url}/ipos/oyo-ipo`,
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: "OYO IPO Listing Price, Share Symbol & Review",
    description: "OYO parent Oravel Stays listed on 18 Dec 2026 at ₹13.50, 3.85% above its ₹13 issue price, and trades as PRISMOYO. Subscription, profit, debt and risks.",
    images: ["/opengraph-image.png"],
  },
};

const DATA: IpoPageConfig = {
  companyName: "OYO (Oravel Stays / PRISM)",
  slug: "oyo-ipo",
  category: "Mainboard",
  status: "Listed",
  statusLabel: "Listed 18 Dec 2026",
  lastUpdated: "24 December 2026",
  h1: "OYO IPO: listing price, share symbol and business review",
  subtitle: "Oravel Stays, the company behind OYO, listed on 18 December 2026 at ₹13.50 after raising ₹3,350 crore. It uses the corporate name PRISM.",
  quickAnswer: "OYO parent Oravel Stays listed on 18 December 2026 at ₹13.50 on BSE and NSE, 3.85% above the ₹13 issue price. That is a gain of about ₹577 on one 1,153-share lot. The shares trade as PRISMOYO on NSE and 545069 on BSE, and closed at ₹17.23 on NSE on 24 December.",
  heroMetrics: [
    { label: "Price band", value: "₹12 – ₹13", hint: "Face value ₹1" },
    { label: "One lot", value: "1,153 shares", hint: "₹14,989 at ₹13" },
    { label: "Issue size", value: "₹3,350 Cr", hint: "100% fresh issue" },
    { label: "Listing price", value: "₹13.50 (+3.85%)", hint: "18 Dec 2026, PRISMOYO", highlight: true },
  ],
  liveBanner: {
    badge: "Listed",
    title: "Listed at ₹13.50, closed at ₹17.23 on 24 December",
    summary: "The 24 December close on NSE was 32.5% above the ₹13 issue price. The issue itself was subscribed 1.74 times: institutions 1.58 times, non-institutional investors 1.46 times and retail investors 2.63 times.",
    ctaLabel: "Check allotment",
    ctaHref: OFFICIAL_REGISTRARS.linkintime.url,
  },
  details: [
    { label: "Company", value: "Oravel Stays Limited (corporate name PRISM, consumer brand OYO)" },
    { label: "Bidding dates", value: "11 to 15 December 2026" },
    { label: "Price band", value: "₹12 to ₹13 per share" },
    { label: "Lot size", value: "1,153 shares" },
    { label: "Issue size", value: "₹3,350 crore, all fresh" },
    { label: "Main use of money", value: "₹2,512.50 crore to a Singapore subsidiary to repay debt" },
    { label: "Final subscription", value: "1.74x (QIB 1.58x, NII 1.46x, retail 2.63x, employees 13.07x)" },
    { label: "Promoter holding", value: "74.07% before, 63.27% after" },
    { label: "Allotment", value: "16 December 2026" },
    { label: "Listing", value: "18 December 2026 at ₹13.50" },
    { label: "NSE symbol / BSE code", value: "PRISMOYO / 545069" },
    { label: "Registrar", value: "MUFG Intime India" },
  ],
  timeline: [
    { stage: "IPO opened", date: "11 Dec 2026" },
    { stage: "IPO closed", date: "15 Dec 2026", note: "Subscribed 1.74 times" },
    { stage: "Allotment", date: "16 Dec 2026" },
    { stage: "Refunds and share credit", date: "17 Dec 2026" },
    { stage: "Listing on BSE and NSE", date: "18 Dec 2026", note: "Opened at ₹13.50" },
  ],
  lots: [
    { category: "Retail (Min)", lots: "1 Lot", shares: "1,153", amount: "₹14,989" },
    { category: "Retail (2 Lots)", lots: "2 Lots", shares: "2,306", amount: "₹29,978" },
    { category: "Retail (Max)", lots: "13 Lots", shares: "14,989", amount: "₹1,94,857" },
    { category: "sHNI (Min)", lots: "14 Lots", shares: "16,142", amount: "₹2,09,846" },
  ],
  interimLabel: "Q1 FY27",
  financials: [
    { metric: "Revenue from operations", fy26: "₹9,357.98 Cr" },
    { metric: "Profit before tax", fy25: "−₹489.32 Cr", fy26: "₹398.93 Cr", h1fy27: "₹112.59 Cr" },
    { metric: "Profit after tax", fy25: "₹244.82 Cr", fy26: "₹994.18 Cr", h1fy27: "₹353.02 Cr" },
  ],
  aboutParagraphs: [
    "OYO runs a booking platform and franchise network for budget hotels and holiday homes in India, Europe and the United States, where it owns Motel 6. Most hotels are owned by partners, who share revenue with the company.",
    "The FY26 profit of ₹994.18 crore needs care. It includes a tax credit of ₹677.64 crore. Before tax the company earned ₹398.93 crore, after a loss of ₹489.32 crore in FY25.",
    "Borrowings were ₹7,800.73 crore in June 2026, before the IPO money arrived. ₹2,512.50 crore of the issue is meant to cut debt held through a Singapore subsidiary.",
  ],
  strengths: [
    "Profit before tax moved from a ₹489.32 crore loss in FY25 to ₹398.93 crore in FY26.",
    "All ₹3,350 crore went to the company, most of it to repay debt.",
    "It earns money in India, Europe and the United States.",
  ],
  risks: [
    "About two-thirds of the FY26 profit came from a tax credit, not from running hotels.",
    "Borrowings were ₹7,800.73 crore in June 2026.",
    "A promoter company, RA Hospitality, has pledged all of its shares, so lenders could sell them if it defaults.",
    "Hotel demand is seasonal, and partners can move to rival platforms.",
    "A low share price does not mean a cheap company. There are a very large number of shares.",
  ],
  registrar: {
    name: "MUFG Intime",
    url: OFFICIAL_REGISTRARS.linkintime.url,
    steps: [
      "Open the MUFG Intime public issues page.",
      "Choose Oravel Stays Limited from the company list.",
      "Enter your PAN, application number or DP/Client ID.",
      "Shares you were allotted should already be in your demat account. Contact your bank if blocked money was not released.",
    ],
  },
  faqs: [
    {
      q: "What is the OYO share symbol?",
      a: "PRISMOYO on NSE and 545069 on BSE. The listed company is Oravel Stays Limited, which uses the corporate name PRISM.",
    },
    {
      q: "What was the OYO IPO listing price?",
      a: "₹13.50 on both NSE and BSE on 18 December 2026, 3.85% above the ₹13 issue price. One lot of 1,153 shares gained about ₹577 at that price, before charges.",
    },
    {
      q: "Is OYO profitable?",
      a: "It made a profit in FY26, helped by a tax credit. Profit after tax was ₹994.18 crore, including a ₹677.64 crore tax credit. Profit before tax was ₹398.93 crore.",
    },
    {
      q: "Why do some sites show 1.89 times subscription for OYO?",
      a: "They work out the number of shares on offer at the upper price of ₹13. The exchange method uses the lower price of ₹12, which gives 1.74 times.",
    },
  ],
  sources: [
    {
      label: "SEBI: Oravel Stays prospectus",
      href: "https://www.sebi.gov.in/filings/public-issues/dec-2026/oravel-stays-limited-prospectus_106310.html",
    },
    { label: "Inc42: PRISM market debut", href: "https://inc42.com/buzz/oyo-parent-prism-makes-stock-market-debut-at-3-85-premium-to-ipo-price/" },
  ],
  relatedLinks: [
    { label: "Open and upcoming IPOs", href: "/ipos" },
    { label: "How to check allotment", href: "/ipos/ipo-allotment-status" },
    { label: "Carlsberg India IPO", href: "/ipos/carlsberg-india-ipo" },
    { label: "Svatantra Microfin IPO", href: "/ipos/svatantra-microfin-ipo" },
    { label: "NSE IPO", href: "/ipos/nse-ipo" },
    { label: "Capital gains tax calculator", href: "/calculators/capital-gains" },
  ],
  datePublished: "2026-09-16",
  dateModified: "2026-12-24",
  headline: "OYO IPO Listing Price, Share Symbol & Review",
  articleDescription: "OYO parent Oravel Stays listed on 18 Dec 2026 at ₹13.50, 3.85% above its ₹13 issue price, and trades as PRISMOYO. Subscription, profit, debt and risks.",
};

export default function OyoIpoPage() {
  return <IpoDetailPage data={DATA} />;
}
