import type { Metadata } from "next";
import { site } from "@/lib/site";
import { OFFICIAL_REGISTRARS } from "@/lib/ipo-data";
import IpoDetailPage, { type IpoPageConfig } from "@/components/IpoDetailPage";

export const metadata: Metadata = {
  title: { absolute: "Supreet Chemicals IPO: Allotment & Listing Date | CoinMind" },
  description: "Supreet Chemicals IPO closed 42.68 times subscribed on 24 Dec 2026. Allotment date 28 Dec, listing date 30 Dec, how to check, profit and main risks.",
  keywords: [
    "Supreet Chemicals IPO",
    "Supreet Chemicals IPO allotment status",
    "Supreet Chemicals listing date",
    "Supreet Chemicals IPO subscription",
    "Supreet Chemicals IPO price band",
  ],
  alternates: { canonical: `${site.url}/ipos/supreet-chemicals-ipo` },
  openGraph: {
    locale: "en_IN",
    title: "Supreet Chemicals IPO: Allotment & Listing Date",
    description: "Supreet Chemicals IPO closed 42.68 times subscribed on 24 Dec 2026. Allotment date 28 Dec, listing date 30 Dec, how to check, profit and main risks.",
    url: `${site.url}/ipos/supreet-chemicals-ipo`,
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Supreet Chemicals IPO: Allotment & Listing Date",
    description: "Supreet Chemicals IPO closed 42.68 times subscribed on 24 Dec 2026. Allotment date 28 Dec, listing date 30 Dec, how to check, profit and main risks.",
    images: ["/opengraph-image.png"],
  },
};

const DATA: IpoPageConfig = {
  companyName: "Supreet Chemicals",
  slug: "supreet-chemicals-ipo",
  category: "Mainboard",
  status: "Upcoming",
  statusLabel: "22–24 Dec 2026",
  dates: { open: "2026-12-22", close: "2026-12-24", allot: "2026-12-28", list: "2026-12-30" },
  lastUpdated: "24 December 2026",
  h1: "Supreet Chemicals IPO: allotment status, subscription and listing date",
  subtitle: "Bidding closed on 24 December 2026 with the ₹400 crore issue subscribed 42.68 times. The offer timetable sets allotment for 28 December and listing for 30 December.",
  quickAnswer: "The Supreet Chemicals IPO closed on 24 December 2026, subscribed 42.68 times. The offer timetable sets allotment for 28 December, which you can check with MUFG Intime, and listing on BSE and NSE for 30 December 2026. The price band was ₹134 to ₹142 with a lot of 105 shares, or ₹14,910. All ₹400 crore is a fresh issue.",
  heroMetrics: [
    { label: "Price band", value: "₹134 – ₹142", hint: "Face value ₹2" },
    { label: "One lot", value: "105 shares", hint: "₹14,910 at ₹142" },
    { label: "Issue size", value: "₹400 Cr", hint: "100% fresh issue" },
    { label: "Subscription", value: "42.68x", hint: "Retail 18.93x", highlight: true },
  ],
  liveBanner: {
    badge: "Bidding closed",
    title: "Subscribed 42.68 times",
    summary: "Institutions bid for 27.38 times their share, non-institutional investors 118.51 times and retail investors 18.93 times. Some trackers show 45.24 times because they count the shares on offer at the upper price instead of the lower one.",
    ctaLabel: "Check allotment",
    ctaHref: OFFICIAL_REGISTRARS.linkintime.url,
  },
  details: [
    { label: "Company", value: "Supreet Chemicals Limited, incorporated July 1992" },
    { label: "Bidding dates", value: "22 to 24 December 2026" },
    { label: "Price band", value: "₹134 to ₹142 per share" },
    { label: "Lot size", value: "105 shares" },
    { label: "Issue size", value: "₹400 crore, all fresh (about 2.82 crore shares)" },
    { label: "Use of money", value: "₹272.50 crore for a fourth plant in Vapi, ₹65 crore for debt, balance for general purposes and issue costs" },
    { label: "Price to FY26 earnings at ₹142", value: "About 15.5 times, before counting the new shares" },
    { label: "Promoter holding", value: "73.22% before, 52.30% after" },
    { label: "Final subscription", value: "42.68x (QIB 27.38x, NII 118.51x, retail 18.93x)" },
    { label: "Lead manager", value: "IIFL Capital Services" },
    { label: "Allotment date", value: "28 December 2026, per the offer timetable" },
    { label: "Listing date", value: "30 December 2026 on BSE and NSE, per the offer timetable" },
    { label: "Registrar", value: "MUFG Intime India" },
  ],
  timeline: [
    { stage: "IPO opened", date: "22 Dec 2026" },
    { stage: "IPO closed", date: "24 Dec 2026", note: "Subscribed 42.68 times" },
    { stage: "Allotment", date: "28 Dec 2026", note: "Date in the offer timetable" },
    { stage: "Refunds and share credit", date: "29 Dec 2026", note: "Date in the offer timetable" },
    { stage: "Listing on BSE and NSE", date: "30 Dec 2026", note: "Date in the offer timetable" },
  ],
  lots: [
    { category: "Retail (Min)", lots: "1 Lot", shares: "105", amount: "₹14,910" },
    { category: "Retail (2 Lots)", lots: "2 Lots", shares: "210", amount: "₹29,820" },
    { category: "Retail (Max)", lots: "13 Lots", shares: "1,365", amount: "₹1,93,830" },
    { category: "sHNI (Min)", lots: "14 Lots", shares: "1,470", amount: "₹2,08,740" },
  ],
  interimLabel: "Q1 FY27",
  financials: [
    { metric: "Revenue from operations", fy26: "₹407.29 Cr" },
    { metric: "Profit after tax", fy24: "₹25.59 Cr", fy25: "₹51.92 Cr", fy26: "₹58.22 Cr", h1fy27: "₹25.25 Cr" },
  ],
  aboutParagraphs: [
    "Supreet Chemicals makes speciality chemicals and pharmaceutical intermediates, the building blocks other companies turn into medicines and industrial products. All of its plants are in Vapi, Gujarat.",
    "Profit rose from ₹25.59 crore in FY24 to ₹58.22 crore in FY26. The June 2026 quarter shows ₹25.25 crore, but that includes a one-off insurance receipt of ₹13.71 crore, so it should not be multiplied by four.",
    "The insurance claim follows a fire at the company’s third plant on 16 September 2022 that killed three employees. Part of the plant stayed shut until 1 April 2024.",
  ],
  strengths: [
    "Profit more than doubled between FY24 and FY26.",
    "All ₹400 crore goes to the company, including ₹272.50 crore for a fourth plant.",
    "It has been in business since 1992.",
  ],
  risks: [
    "A fire at its third plant in September 2022 killed three employees and kept part of the plant shut until April 2024.",
    "Profit in the June 2026 quarter includes a one-off ₹13.71 crore insurance receipt.",
    "The ten largest customers brought in 55.53% of FY26 revenue.",
    "Every plant is in Vapi, so a local shutdown or pollution order would affect the whole business.",
    "Competition from Chinese producers and swings in raw material prices can squeeze margins.",
  ],
  registrar: {
    name: "MUFG Intime",
    url: OFFICIAL_REGISTRARS.linkintime.url,
    steps: [
      "Open the MUFG Intime allotment page. The offer timetable sets allotment for 28 December 2026, and the company appears in the list once results are loaded.",
      "Choose Supreet Chemicals Limited from the company list.",
      "Enter your PAN, application number or DP/Client ID.",
      "Money blocked for shares you did not get is released automatically. Contact your bank if it is still blocked after listing.",
    ],
  },
  faqs: [
    {
      q: "How do I check Supreet Chemicals IPO allotment status?",
      a: "Open the MUFG Intime public issues page, choose the company, and enter your PAN, application number or DP/Client ID. BSE also has an application status page. The offer timetable sets allotment for 28 December 2026.",
    },
    {
      q: "When will Supreet Chemicals shares list?",
      a: "The offer timetable sets listing on BSE and NSE for 30 December 2026, two working days after allotment on 28 December.",
    },
    {
      q: "What was the Supreet Chemicals IPO price band and lot size?",
      a: "The price band was ₹134 to ₹142 per share. One lot was 105 shares, which cost ₹14,910 at the upper price.",
    },
    {
      q: "What will Supreet Chemicals do with the IPO money?",
      a: "It plans to spend ₹272.50 crore on a fourth plant in Vapi and ₹65 crore on repaying debt. The rest covers general purposes and issue costs. There is no offer for sale.",
    },
    {
      q: "Why do some sites show 45.24 times subscription?",
      a: "They work out the number of shares on offer at the upper price of ₹142. The exchange method uses the lower price of ₹134, which gives 42.68 times.",
    },
  ],
  sources: [
    {
      label: "SEBI: Supreet Chemicals red herring prospectus",
      href: "https://www.sebi.gov.in/filings/public-issues/dec-2026/supreet-chemicals-limited-rhp_106294.html",
    },
    { label: "Chittorgarh: Supreet Chemicals IPO", href: "https://www.chittorgarh.com/ipo/supreet-chemicals-ipo/" },
  ],
  relatedLinks: [
    { label: "Open and upcoming IPOs", href: "/ipos" },
    { label: "How to check allotment", href: "/ipos/ipo-allotment-status" },
    { label: "Krishna Buildspace IPO", href: "/ipos/krishna-buildspace-ipo" },
    { label: "Sagar Defence IPO", href: "/ipos/sagar-defence-engineering-ipo" },
    { label: "Anjali Labtech IPO", href: "/ipos/anjali-labtech-ipo" },
    { label: "Capital gains tax calculator", href: "/calculators/capital-gains" },
  ],
  datePublished: "2026-12-18",
  dateModified: "2026-12-24",
  headline: "Supreet Chemicals IPO: Allotment & Listing Date",
  articleDescription: "Supreet Chemicals IPO closed 42.68 times subscribed on 24 Dec 2026. Allotment date 28 Dec, listing date 30 Dec, how to check, profit and main risks.",
};

export default function SupreetChemicalsIpoPage() {
  return <IpoDetailPage data={DATA} />;
}
