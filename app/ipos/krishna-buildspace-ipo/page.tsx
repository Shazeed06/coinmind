import type { Metadata } from "next";
import { site } from "@/lib/site";
import { OFFICIAL_REGISTRARS } from "@/lib/ipo-data";
import IpoDetailPage, { type IpoPageConfig } from "@/components/IpoDetailPage";

export const metadata: Metadata = {
  title: { absolute: "Krishna Buildspace IPO: Allotment & Listing Date | CoinMind" },
  description: "Krishna Buildspace IPO closed 6.52 times subscribed on 24 Dec 2026. Allotment date 28 Dec, listing date 30 Dec, how to check, financials and main risks.",
  keywords: [
    "Krishna Buildspace IPO",
    "Krishna Buildspace IPO allotment status",
    "Krishna Buildspace listing date",
    "Krishna Buildspace IPO subscription",
    "Krishna Buildspace IPO price band",
  ],
  alternates: { canonical: `${site.url}/ipos/krishna-buildspace-ipo` },
  openGraph: {
    locale: "en_IN",
    title: "Krishna Buildspace IPO: Allotment & Listing Date",
    description: "Krishna Buildspace IPO closed 6.52 times subscribed on 24 Dec 2026. Allotment date 28 Dec, listing date 30 Dec, how to check, financials and main risks.",
    url: `${site.url}/ipos/krishna-buildspace-ipo`,
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Krishna Buildspace IPO: Allotment & Listing Date",
    description: "Krishna Buildspace IPO closed 6.52 times subscribed on 24 Dec 2026. Allotment date 28 Dec, listing date 30 Dec, how to check, financials and main risks.",
    images: ["/opengraph-image.png"],
  },
};

const DATA: IpoPageConfig = {
  companyName: "Krishna Buildspace",
  slug: "krishna-buildspace-ipo",
  category: "Mainboard",
  status: "Upcoming",
  statusLabel: "22–24 Dec 2026",
  dates: { open: "2026-12-22", close: "2026-12-24", allot: "2026-12-28", list: "2026-12-30" },
  lastUpdated: "24 December 2026",
  h1: "Krishna Buildspace IPO: allotment status, subscription and listing date",
  subtitle: "Bidding closed on 24 December 2026 with the ₹134.64 crore issue subscribed 6.52 times. The offer timetable sets allotment for 28 December and listing for 30 December.",
  quickAnswer: "The Krishna Buildspace IPO closed on 24 December 2026, subscribed 6.52 times. The offer timetable sets allotment for 28 December and listing for 30 December. MUFG Intime is the registrar. The price band was ₹129 to ₹136, with 110 shares a lot, or ₹14,960. The prospectus discloses a dispute with a Gujarat government department that is before the High Court.",
  heroMetrics: [
    { label: "Price band", value: "₹129 – ₹136", hint: "Main board issue" },
    { label: "One lot", value: "110 shares", hint: "₹14,960 at ₹136" },
    { label: "Issue size", value: "₹134.64 Cr", hint: "₹122.40 Cr fresh + ₹12.24 Cr OFS" },
    { label: "Subscription", value: "6.52x", hint: "Retail 7.65x", highlight: true },
  ],
  liveBanner: {
    badge: "Bidding closed",
    title: "Subscribed 6.52 times",
    summary: "Retail investors bid for 7.65 times their share, non-institutional investors 10.03 times and institutions 1.90 times.",
    ctaLabel: "Check allotment",
    ctaHref: OFFICIAL_REGISTRARS.linkintime.url,
  },
  details: [
    { label: "Company", value: "Krishna Buildspace Limited" },
    { label: "Bidding dates", value: "22 to 24 December 2026" },
    { label: "Price band", value: "₹129 to ₹136 per share" },
    { label: "Lot size", value: "110 shares" },
    { label: "Fresh issue", value: "₹122.40 crore (90 lakh shares)" },
    { label: "Offer for sale", value: "₹12.24 crore (9 lakh shares)" },
    { label: "Use of fresh money", value: "₹80 crore for working capital, balance for general purposes and issue costs" },
    { label: "Price to FY26 earnings at ₹136", value: "16.4 times, before counting the new shares" },
    { label: "Promoter holding", value: "95.24% before, 71.23% after" },
    { label: "Final subscription", value: "6.52x (QIB 1.90x, NII 10.03x, retail 7.65x)" },
    { label: "Lead manager", value: "Mefcom Capital Markets" },
    { label: "Allotment date", value: "28 December 2026, per the offer timetable" },
    { label: "Listing date", value: "30 December 2026 on BSE and NSE, per the offer timetable" },
    { label: "Registrar", value: "MUFG Intime India" },
  ],
  timeline: [
    { stage: "IPO opened", date: "22 Dec 2026" },
    { stage: "IPO closed", date: "24 Dec 2026", note: "Subscribed 6.52 times" },
    { stage: "Allotment", date: "28 Dec 2026", note: "Date in the offer timetable" },
    { stage: "Refunds and share credit", date: "29 Dec 2026", note: "Date in the offer timetable" },
    { stage: "Listing on BSE and NSE", date: "30 Dec 2026", note: "Date in the offer timetable" },
  ],
  lots: [
    { category: "Retail (Min)", lots: "1 Lot", shares: "110", amount: "₹14,960" },
    { category: "Retail (2 Lots)", lots: "2 Lots", shares: "220", amount: "₹29,920" },
    { category: "Retail (Max)", lots: "13 Lots", shares: "1,430", amount: "₹1,94,480" },
    { category: "sHNI (Min)", lots: "14 Lots", shares: "1,540", amount: "₹2,09,440" },
  ],
  financials: [
    { metric: "Revenue from operations", fy24: "₹172.08 Cr", fy25: "₹183.29 Cr", fy26: "₹255.81 Cr", h1fy27: "₹157.99 Cr" },
    { metric: "Profit after tax", fy24: "₹11.30 Cr", fy25: "₹15.10 Cr", fy26: "₹25.08 Cr", h1fy27: "₹14.00 Cr" },
  ],
  aboutParagraphs: [
    "Krishna Buildspace designs and builds infrastructure and buildings. It began as a partnership in 1995. In the six months to September 2026, Uttar Pradesh brought in 41.81% of revenue and Gujarat 36.37%.",
    "Revenue rose from ₹172.08 crore in FY24 to ₹255.81 crore in FY26, and profit from ₹11.30 crore to ₹25.08 crore. Orders in hand were ₹703.83 crore on 31 October 2026.",
    "In August 2024 Gujarat's roads and buildings department issued an order stopping new state road and building works for the company for three years, over security deposits it said were not paid on four 2021 works. The company challenged it, the High Court gave interim relief, and the case is pending. The company says such road works are not part of its core business.",
  ],
  strengths: [
    "Profit more than doubled between FY24 and FY26.",
    "Orders of ₹703.83 crore are equal to more than two and a half years of FY26 revenue.",
    "₹122.40 crore of the ₹134.64 crore goes to the company.",
  ],
  risks: [
    "A Gujarat order that would keep it out of new state road and building works for three years is on hold under interim High Court relief. The final decision is pending.",
    "The ten largest customers brought in 99.33% of revenue in the six months to September 2026.",
    "Uttar Pradesh and Gujarat together make up 78.18% of revenue.",
    "Free cash flow has been negative, and borrowings are ₹89.33 crore.",
    "Institutions subscribed only 1.90 times their share.",
    "A small issue can mean thin trading and wide price swings.",
  ],
  registrar: {
    name: "MUFG Intime",
    url: OFFICIAL_REGISTRARS.linkintime.url,
    steps: [
      "Open the MUFG Intime allotment page. The offer timetable sets allotment for 28 December 2026, and the company appears in the list once results are loaded.",
      "Choose Krishna Buildspace Limited from the company list.",
      "Enter your PAN, application number or DP/Client ID.",
      "Money blocked for shares you did not get is released automatically. Contact your bank if it is still blocked after listing.",
    ],
  },
  faqs: [
    {
      q: "How do I check Krishna Buildspace IPO allotment status?",
      a: "Open the MUFG Intime public issues page, choose the company, and enter your PAN, application number or DP/Client ID. BSE also has an application status page. The offer timetable sets allotment for 28 December 2026.",
    },
    {
      q: "When will Krishna Buildspace shares list?",
      a: "The offer timetable sets listing on BSE and NSE for 30 December 2026, two working days after allotment on 28 December.",
    },
    {
      q: "What was the Krishna Buildspace IPO price band and lot size?",
      a: "The price band was ₹129 to ₹136 per share. One lot was 110 shares, which cost ₹14,960 at the upper price.",
    },
    {
      q: "What is the Krishna Buildspace case in Gujarat?",
      a: "The prospectus says a state order of 12 August 2024 would stop new road and building department works for three years, but the High Court has granted interim relief and no further action has been taken while the case is pending.",
    },
    {
      q: "What will Krishna Buildspace do with the IPO money?",
      a: "₹80 crore of the ₹122.40 crore fresh issue is for working capital. The rest covers general purposes and issue costs. The ₹12.24 crore offer for sale goes to existing shareholders.",
    },
  ],
  sources: [
    {
      label: "SEBI: Krishna Buildspace red herring prospectus",
      href: "https://www.sebi.gov.in/filings/public-issues/dec-2026/krishna-buildspace-limited-rhp_106295.html",
    },
    { label: "Chittorgarh: Krishna Buildspace IPO", href: "https://www.chittorgarh.com/ipo/krishna-buildspace-ipo/" },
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
  headline: "Krishna Buildspace IPO: Allotment & Listing Date",
  articleDescription: "Krishna Buildspace IPO closed 6.52 times subscribed on 24 Dec 2026. Allotment date 28 Dec, listing date 30 Dec, how to check, financials and main risks.",
};

export default function KrishnaBuildspaceIpoPage() {
  return <IpoDetailPage data={DATA} />;
}
