import type { Metadata } from "next";
import { site } from "@/lib/site";
import { OFFICIAL_REGISTRARS } from "@/lib/ipo-data";
import IpoDetailPage, { type IpoPageConfig } from "@/components/IpoDetailPage";

export const metadata: Metadata = {
  title: { absolute: "Krishna Buildspace IPO Allotment Status, Listing Date & Subscription | CoinMind" },
  description: "Krishna Buildspace IPO closed 6.52x subscribed on 24 Dec 2026. Allotment is due 28 Dec and listing 30 Dec. How to check allotment, lot size and risks.",
  keywords: [
    "Krishna Buildspace IPO",
    "Krishna Buildspace IPO price band",
    "Krishna Buildspace IPO lot size",
    "Krishna Buildspace IPO GMP today",
    "Krishna Buildspace IPO dates",
    "Krishna Buildspace allotment status",
  ],
  alternates: { canonical: `${site.url}/ipos/krishna-buildspace-ipo` },
  openGraph: {
    locale: "en_IN",
    title: "Krishna Buildspace IPO Allotment Status, Listing Date & Subscription",
    description: "Krishna Buildspace IPO closed 6.52x subscribed on 24 Dec 2026. Allotment is due 28 Dec and listing 30 Dec. How to check allotment, lot size and risks.",
    url: `${site.url}/ipos/krishna-buildspace-ipo`,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Krishna Buildspace IPO Allotment Status, Listing Date & Subscription",
    description: "Krishna Buildspace IPO closed 6.52x subscribed on 24 Dec 2026. Allotment is due 28 Dec and listing 30 Dec. How to check allotment, lot size and risks.",
    images: ["/opengraph-image"],
  },
};

const DATA: IpoPageConfig = {
  companyName: "Krishna Buildspace",
  slug: "krishna-buildspace-ipo",
  category: "Mainboard",
  status: "Upcoming",
  statusLabel: "Upcoming · 22–24 Dec 2026",
  dates: { open: "2026-12-22", close: "2026-12-24", allot: "2026-12-28", list: "2026-12-30" },
  lastUpdated: "24 December 2026",
  h1: "Krishna Buildspace IPO: Allotment Status, Subscription and Listing Date",
  subtitle: "Bidding closed on 24 December 2026 with the issue subscribed 6.52 times. Allotment is scheduled for 28 December and listing for 30 December.",
  quickAnswer: "The Krishna Buildspace IPO closed on 24 December 2026, subscribed 6.52 times. Allotment is scheduled for 28 December and can be checked with MUFG Intime, with listing on BSE and NSE on 30 December. The price band was ₹129–₹136 with a 110-share lot (₹14,960). Of the ₹134.64 crore issue, ₹122.40 crore is fresh capital.",
  heroMetrics: [
    { label: "Price Band", value: "₹129 – ₹136", hint: "Mainboard book-built" },
    { label: "Lot Size / Min Bid", value: "110 Shares", hint: "₹14,960 at ₹136" },
    { label: "Issue Size", value: "₹134.64 Cr", hint: "₹122.40 Cr Fresh + ₹12.24 Cr OFS" },
    { label: "Subscription", value: "6.52x", hint: "Retail 7.65x · listing 30 Dec", highlight: true },
  ],
  liveBanner: {
    badge: "Bidding closed",
    title: "Subscribed 6.52 times",
    summary:
      "6.52 times overall: retail 7.65 times, non-institutional investors 10.03 times and institutions 1.90 times.",
    ctaLabel: "Check allotment",
    ctaHref: OFFICIAL_REGISTRARS.linkintime.url,
  },
  details: [
    { label: "Company Name", value: "Krishna Buildspace Limited" },
    { label: "Bidding Window", value: "22 December – 24 December 2026" },
    { label: "Price Band", value: "₹129 – ₹136 per equity share" },
    { label: "Lot Size", value: "110 shares (₹14,960 minimum retail)" },
    { label: "Total Issue Size", value: "₹134.64 crore" },
    { label: "Fresh Issue vs OFS", value: "₹122.40 Cr Fresh (90L shares) + ₹12.24 Cr OFS (9L shares)" },
    { label: "Lead Manager (BRLM)", value: "Mefcom Capital Markets Limited" },
    { label: "Basis of Allotment", value: "28 December 2026 (Tentative)" },
    { label: "Refunds & Demat Credit", value: "29 December 2026 (Tentative)" },
    { label: "Listing Date", value: "30 December 2026 on BSE & NSE" },
    { label: "Official Registrar", value: "MUFG Intime India Pvt. Ltd." },
  ],
  timeline: [
    { stage: "IPO Open Date", date: "22 Dec 2026", note: "Bidding window starts" },
    { stage: "IPO Close Date", date: "24 Dec 2026", note: "Final UPI confirmation day" },
    { stage: "Basis of Allotment", date: "28 Dec 2026", note: "MUFG Intime & BSE portal" },
    { stage: "Refunds & Demat Credit", date: "29 Dec 2026", note: "Credit before market debut" },
    { stage: "BSE & NSE Listing", date: "30 Dec 2026", note: "Mainboard debut 10:00 AM IST" },
  ],
  lots: [
    { category: "Retail (Min)", lots: "1 Lot", shares: "110", amount: "₹14,960" },
    { category: "Retail (2 Lots)", lots: "2 Lots", shares: "220", amount: "₹29,920" },
    { category: "Retail (Max)", lots: "13 Lots", shares: "1,430", amount: "₹1,94,480" },
    { category: "sHNI (Min)", lots: "14 Lots", shares: "1,540", amount: "₹2,09,440" },
  ],
  aboutParagraphs: [
    "Tracing roots to the mid-1990s in Gujarat, Krishna Buildspace Limited is an integrated infrastructure and construction development firm delivering turnkey projects.",
    "The company maintains in-house capabilities across architecture, structural engineering, pre-construction planning, execution, and project management alongside subsidiary operations.",
    "With ₹122.40 crore of its ₹134.64 crore issue earmarked as fresh equity capital, the offering aims to bolster execution capacity across active construction verticals.",
  ],
  strengths: [
    "Over 90% fresh issue ratio (₹122.40 Cr out of ₹134.64 Cr), channeling funds into core execution capacity.",
    "End-to-end in-house architecture, planning, and construction workflow reduces third-party subcontracting dependencies.",
    "Decades-long operating track record across Gujarat infrastructure and commercial development.",
    "Clean mainboard NSE & BSE dual listing structure accessible with ₹14,960 minimum retail lot.",
  ],
  risks: [
    "Small overall issue size (₹134.64 Cr) can result in sharp price swings and wide bid-ask spreads post-listing.",
    "Regional concentration in Gujarat construction markets and sensitivity to real-estate/infra execution delays.",
    "Raw material price inflation (steel, cement, labour) on fixed-price construction contracts can squeeze margins.",
    "Institutions subscribed only 1.90 times, well below retail and NII demand.",
  ],
  registrar: {
    name: "MUFG Intime India",
    url: OFFICIAL_REGISTRARS.linkintime.url,
    steps: [
      "Visit MUFG Intime's official Public Issue portal on 28 December 2026.",
      "Select 'Krishna Buildspace Limited' in the dropdown menu.",
      "Search by PAN, Application Number, or DP/Client ID.",
      "Verify share allocation; refunds/ASBA unblocking follow on 29 December.",
    ],
  },
  faqs: [
    {
      q: "How many times was the Krishna Buildspace IPO subscribed?",
      a: "6.52 times overall: retail 7.65 times, non-institutional investors 10.03 times and institutions 1.90 times.",
    },
    {
      q: "How do I check Krishna Buildspace IPO allotment status?",
      a: "Allotment is scheduled for 28 December 2026. Open the MUFG Intime public issues page, choose Krishna Buildspace Limited, then enter your PAN, application number or DP/Client ID. BSE also has an application status page. If you did not get shares, the blocked money is released automatically, usually by the next working day.",
    },
    {
      q: "What is the Krishna Buildspace IPO price band and lot size?",
      a: "The price band is ₹129 to ₹136 per share. A minimum retail lot of 110 shares costs ₹14,960 at the ₹136 upper band.",
    },
    {
      q: "When does Krishna Buildspace IPO open and list?",
      a: "Bidding ran from 22 to 24 December 2026, with allotment scheduled for 28 December and BSE/NSE listing on 30 December 2026.",
    },
    {
      q: "How much of the Krishna Buildspace IPO is a fresh issue?",
      a: "Out of the ₹134.64 crore issue size, ₹122.40 crore (90 lakh shares) is a fresh issue and ₹12.24 crore (9 lakh shares) is an Offer for Sale.",
    },
    {
      q: "Who is the registrar for Krishna Buildspace IPO?",
      a: "MUFG Intime India Pvt. Ltd. (formerly Link Intime) is the official registrar, and Mefcom Capital Markets Limited is the lead manager.",
    },
  ],
  sources: [
    { label: "Chittorgarh: Krishna Buildspace IPO", href: "https://www.chittorgarh.com/ipo/krishna-buildspace-ipo/" },
  ],
  relatedLinks: [
    { label: "All Open & Upcoming IPOs", href: "/ipos" },
    { label: "Supreet Chemicals IPO", href: "/ipos/supreet-chemicals-ipo" },
    { label: "Sagar Defence IPO", href: "/ipos/sagar-defence-engineering-ipo" },
    { label: "Carlsberg India IPO", href: "/ipos/carlsberg-india-ipo" },
    { label: "Home Loan EMI Calculator", href: "/calculators/emi" },
    { label: "How to Check Allotment", href: "/ipos/ipo-allotment-status" },
  ],
  datePublished: "2026-12-18",
  dateModified: "2026-12-24",
  headline: "Krishna Buildspace IPO Allotment Status, Listing Date & Subscription",
  articleDescription: "Final subscription, allotment check, listing date, lot size and risks for the Krishna Buildspace IPO.",
};

export default function KrishnaBuildspaceIpoPage() {
  return <IpoDetailPage data={DATA} />;
}
