import type { Metadata } from "next";
import { site } from "@/lib/site";
import { OFFICIAL_REGISTRARS } from "@/lib/ipo-data";
import IpoDetailPage, { type IpoPageConfig } from "@/components/IpoDetailPage";

export const metadata: Metadata = {
  title: { absolute: "Sagar Defence IPO: Allotment & Listing Date | CoinMind" },
  description: "Sagar Defence Engineering IPO closed 1.74 times subscribed on 24 Dec 2026. Allotment date 28 Dec, listing date 30 Dec, how to check, profit and main risks.",
  keywords: [
    "Sagar Defence IPO",
    "Sagar Defence Engineering IPO",
    "Sagar Defence IPO allotment status",
    "Sagar Defence listing date",
    "Sagar Defence IPO subscription",
  ],
  alternates: { canonical: `${site.url}/ipos/sagar-defence-engineering-ipo` },
  openGraph: {
    locale: "en_IN",
    title: "Sagar Defence IPO: Allotment & Listing Date",
    description: "Sagar Defence Engineering IPO closed 1.74 times subscribed on 24 Dec 2026. Allotment date 28 Dec, listing date 30 Dec, how to check, profit and main risks.",
    url: `${site.url}/ipos/sagar-defence-engineering-ipo`,
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sagar Defence IPO: Allotment & Listing Date",
    description: "Sagar Defence Engineering IPO closed 1.74 times subscribed on 24 Dec 2026. Allotment date 28 Dec, listing date 30 Dec, how to check, profit and main risks.",
    images: ["/opengraph-image.png"],
  },
};

const DATA: IpoPageConfig = {
  companyName: "Sagar Defence Engineering",
  slug: "sagar-defence-engineering-ipo",
  category: "Mainboard",
  status: "Upcoming",
  statusLabel: "22–24 Dec 2026",
  dates: { open: "2026-12-22", close: "2026-12-24", allot: "2026-12-28", list: "2026-12-30" },
  lastUpdated: "24 December 2026",
  h1: "Sagar Defence Engineering IPO: allotment status, subscription and listing date",
  subtitle: "Bidding closed on 24 December 2026 with the ₹3,409.29 crore issue subscribed 1.74 times. The offer timetable sets allotment for 28 December and listing for 30 December.",
  quickAnswer: "The Sagar Defence Engineering IPO closed on 24 December 2026, subscribed 1.74 times. The offer timetable sets allotment for 28 December, through MUFG Intime, and listing on BSE and NSE for 30 December. The price band was ₹93 to ₹98 with a lot of 153 shares, or ₹14,994. About 65% of the ₹3,409.29 crore goes to selling shareholders.",
  heroMetrics: [
    { label: "Price band", value: "₹93 – ₹98", hint: "Main board issue" },
    { label: "One lot", value: "153 shares", hint: "₹14,994 at ₹98" },
    { label: "Issue size", value: "₹3,409.29 Cr", hint: "₹1,199.79 Cr fresh + ₹2,209.50 Cr OFS" },
    { label: "Subscription", value: "1.74x", hint: "Retail 2.81x", highlight: true },
  ],
  liveBanner: {
    badge: "Bidding closed",
    title: "Subscribed 1.74 times",
    summary: "Institutions bid for 1.40 times their share, non-institutional investors 1.73 times, retail investors 2.81 times and employees 3.67 times. Some trackers show 1.84 times because they count the shares on offer at the upper price instead of the lower one.",
    ctaLabel: "Check allotment",
    ctaHref: OFFICIAL_REGISTRARS.linkintime.url,
  },
  details: [
    { label: "Company", value: "Sagar Defence Engineering Limited, incorporated 2015" },
    { label: "Bidding dates", value: "22 to 24 December 2026" },
    { label: "Price band", value: "₹93 to ₹98 per share" },
    { label: "Lot size", value: "153 shares" },
    { label: "Fresh issue", value: "₹1,199.79 crore, including ₹724.78 crore for a campus at Nellore" },
    { label: "Offer for sale", value: "₹2,209.50 crore" },
    { label: "Order book", value: "₹890.05 crore" },
    { label: "Price to FY26 earnings at ₹98", value: "About 160 times, before counting the new shares" },
    { label: "Promoter holding", value: "62.27% before, 52.11% after" },
    { label: "Final subscription", value: "1.74x (QIB 1.40x, NII 1.73x, retail 2.81x, employees 3.67x)" },
    { label: "Allotment date", value: "28 December 2026, per the offer timetable" },
    { label: "Listing date", value: "30 December 2026 on BSE and NSE, per the offer timetable" },
    { label: "Registrar", value: "MUFG Intime India" },
  ],
  timeline: [
    { stage: "IPO opened", date: "22 Dec 2026" },
    { stage: "IPO closed", date: "24 Dec 2026", note: "Subscribed 1.74 times" },
    { stage: "Allotment", date: "28 Dec 2026", note: "Date in the offer timetable" },
    { stage: "Refunds and share credit", date: "29 Dec 2026", note: "Date in the offer timetable" },
    { stage: "Listing on BSE and NSE", date: "30 Dec 2026", note: "Date in the offer timetable" },
  ],
  lots: [
    { category: "Retail (Min)", lots: "1 Lot", shares: "153", amount: "₹14,994" },
    { category: "Retail (2 Lots)", lots: "2 Lots", shares: "306", amount: "₹29,988" },
    { category: "Retail (Max)", lots: "13 Lots", shares: "1,989", amount: "₹1,94,922" },
    { category: "sHNI (Min)", lots: "14 Lots", shares: "2,142", amount: "₹2,09,916" },
  ],
  financials: [
    { metric: "Revenue from operations", fy24: "₹39.50 Cr", fy25: "₹103.88 Cr", fy26: "₹254.59 Cr" },
    { metric: "EBITDA", fy24: "₹5.29 Cr", fy25: "₹49.55 Cr", fy26: "₹120.93 Cr", h1fy27: "₹133.99 Cr" },
    { metric: "Profit after tax", fy24: "−₹6.26 Cr", fy25: "₹30.86 Cr", fy26: "₹87.90 Cr", h1fy27: "₹101.61 Cr" },
  ],
  aboutParagraphs: [
    "Sagar Defence Engineering makes unmanned vehicles: boats, underwater vehicles, drones and land robots, with its own control software called GENISYS. Its main customer is the Government of India, which brings in more than 85% of revenue.",
    "The company moved from a ₹6.26 crore loss in FY24 to an ₹87.90 crore profit in FY26. The six months to September 2026 brought ₹101.61 crore, already more than the full year before.",
    "Cash is slower to arrive than profit. Operating cash flow was negative by ₹165.15 crore in the same six months, and customers were taking about 277 days to pay.",
  ],
  strengths: [
    "Revenue grew from ₹39.50 crore in FY24 to ₹254.59 crore in FY26.",
    "Orders in hand were ₹890.05 crore, about 3.5 times FY26 revenue.",
    "₹1,199.79 crore of new money goes to the company.",
  ],
  risks: [
    "At ₹98 the shares cost about 160 times FY26 earnings.",
    "More than 85% of revenue comes from one customer, the Government of India.",
    "Operating cash flow was negative by ₹165.15 crore in the six months to September 2026.",
    "₹2,209.50 crore, about 65% of the issue, goes to selling shareholders.",
    "Borrowings are ₹170.46 crore.",
    "Demand in the IPO was modest at 1.74 times.",
  ],
  registrar: {
    name: "MUFG Intime",
    url: OFFICIAL_REGISTRARS.linkintime.url,
    steps: [
      "Open the MUFG Intime allotment page. The offer timetable sets allotment for 28 December 2026, and the company appears in the list once results are loaded.",
      "Choose Sagar Defence Engineering Limited from the company list.",
      "Enter your PAN, application number or DP/Client ID.",
      "Money blocked for shares you did not get is released automatically. Contact your bank if it is still blocked after listing.",
    ],
  },
  faqs: [
    {
      q: "How do I check Sagar Defence IPO allotment status?",
      a: "Open the MUFG Intime public issues page, choose the company, and enter your PAN, application number or DP/Client ID. BSE also has an application status page. The offer timetable sets allotment for 28 December 2026.",
    },
    {
      q: "When will Sagar Defence shares list?",
      a: "The offer timetable sets listing on BSE and NSE for 30 December 2026, two working days after allotment on 28 December.",
    },
    {
      q: "What was the Sagar Defence IPO price band and lot size?",
      a: "The price band was ₹93 to ₹98 per share. One lot was 153 shares, which cost ₹14,994 at the upper price.",
    },
    {
      q: "Will every retail applicant get Sagar Defence shares?",
      a: "Not necessarily. Retail bids were 2.81 times the retail quota, so not every bid can be met in full. The basis of allotment shows how applications were treated.",
    },
    {
      q: "Why do some sites show 1.84 times subscription?",
      a: "They work out the number of shares on offer at the upper price of ₹98. The exchange method uses the lower price of ₹93, which gives 1.74 times.",
    },
  ],
  sources: [
    {
      label: "SEBI: Sagar Defence Engineering red herring prospectus",
      href: "https://www.sebi.gov.in/filings/public-issues/dec-2026/sagar-defence-engineering-limite-rhp_106311.html",
    },
    { label: "Chittorgarh: Sagar Defence Engineering IPO", href: "https://www.chittorgarh.com/ipo/sagar-defence-engineering-ipo/" },
  ],
  relatedLinks: [
    { label: "Open and upcoming IPOs", href: "/ipos" },
    { label: "How to check allotment", href: "/ipos/ipo-allotment-status" },
    { label: "Supreet Chemicals IPO", href: "/ipos/supreet-chemicals-ipo" },
    { label: "Krishna Buildspace IPO", href: "/ipos/krishna-buildspace-ipo" },
    { label: "Anjali Labtech IPO", href: "/ipos/anjali-labtech-ipo" },
    { label: "Capital gains tax calculator", href: "/calculators/capital-gains" },
  ],
  datePublished: "2026-12-18",
  dateModified: "2026-12-24",
  headline: "Sagar Defence IPO: Allotment & Listing Date",
  articleDescription: "Sagar Defence Engineering IPO closed 1.74 times subscribed on 24 Dec 2026. Allotment date 28 Dec, listing date 30 Dec, how to check, profit and main risks.",
};

export default function SagarDefenceEngineeringIpoPage() {
  return <IpoDetailPage data={DATA} />;
}
