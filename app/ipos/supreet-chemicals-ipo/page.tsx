import type { Metadata } from "next";
import { site } from "@/lib/site";
import { OFFICIAL_REGISTRARS } from "@/lib/ipo-data";
import IpoDetailPage, { type IpoPageConfig } from "@/components/IpoDetailPage";

export const metadata: Metadata = {
  title: { absolute: "Supreet Chemicals IPO Allotment Status, Listing Date & Subscription | CoinMind" },
  description: "Supreet Chemicals IPO closed 45.24x subscribed on 24 Dec 2026. Allotment is due 28 Dec and listing 30 Dec. How to check allotment, lot size and risks.",
  keywords: [
    "Supreet Chemicals IPO",
    "Supreet Chemicals IPO price band",
    "Supreet Chemicals IPO lot size",
    "Supreet Chemicals IPO GMP today",
    "Supreet Chemicals IPO dates",
    "Supreet Chemicals allotment",
  ],
  alternates: { canonical: `${site.url}/ipos/supreet-chemicals-ipo` },
  openGraph: {
    locale: "en_IN",
    title: "Supreet Chemicals IPO Allotment Status, Listing Date & Subscription",
    description: "Supreet Chemicals IPO closed 45.24x subscribed on 24 Dec 2026. Allotment is due 28 Dec and listing 30 Dec. How to check allotment, lot size and risks.",
    url: `${site.url}/ipos/supreet-chemicals-ipo`,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Supreet Chemicals IPO Allotment Status, Listing Date & Subscription",
    description: "Supreet Chemicals IPO closed 45.24x subscribed on 24 Dec 2026. Allotment is due 28 Dec and listing 30 Dec. How to check allotment, lot size and risks.",
    images: ["/opengraph-image"],
  },
};

const DATA: IpoPageConfig = {
  companyName: "Supreet Chemicals",
  slug: "supreet-chemicals-ipo",
  category: "Mainboard",
  status: "Upcoming",
  statusLabel: "Upcoming · 22–24 Dec 2026",
  dates: { open: "2026-12-22", close: "2026-12-24", allot: "2026-12-28", list: "2026-12-30" },
  lastUpdated: "24 December 2026",
  h1: "Supreet Chemicals IPO: Allotment Status, Subscription and Listing Date",
  subtitle: "Bidding closed on 24 December 2026 with the issue subscribed 45.24 times. Allotment is scheduled for 28 December and listing for 30 December.",
  quickAnswer: "The Supreet Chemicals IPO closed on 24 December 2026, subscribed 45.24 times. Allotment is scheduled for 28 December and can be checked with MUFG Intime, with listing on BSE and NSE on 30 December. The price band was ₹134–₹142 with a 105-share lot (₹14,910). All ₹400 crore is a fresh issue, so the money goes to the company.",
  heroMetrics: [
    { label: "Price Band", value: "₹134 – ₹142", hint: "Mainboard book-built" },
    { label: "Lot Size / Min Bid", value: "105 Shares", hint: "₹14,910 at ₹142" },
    { label: "Issue Size", value: "₹400.00 Cr", hint: "100% Fresh (Zero OFS)" },
    { label: "Subscription", value: "45.24x", hint: "Retail 20.07x · listing 30 Dec", highlight: true },
  ],
  liveBanner: {
    badge: "Bidding closed",
    title: "Subscribed 45.24 times",
    summary:
      "45.24 times overall: retail 20.07 times, institutions 29.01 times and non-institutional investors 125.59 times. Retail allotment will be by lottery.",
    ctaLabel: "Check allotment",
    ctaHref: OFFICIAL_REGISTRARS.linkintime.url,
  },
  details: [
    { label: "Company Name", value: "Supreet Chemicals Limited (Est. July 1992)" },
    { label: "Bidding Window", value: "22 December – 24 December 2026" },
    { label: "Price Band", value: "₹134 – ₹142 per equity share" },
    { label: "Lot Size", value: "105 shares (₹14,910 minimum retail)" },
    { label: "Issue Size & Type", value: "₹400.00 crore (100% Fresh Issue, ~2.82 Cr shares)" },
    { label: "Lead Manager (BRLM)", value: "IIFL Capital Services Limited" },
    { label: "Basis of Allotment", value: "28 December 2026 (Tentative)" },
    { label: "Refunds & Demat Credit", value: "29 December 2026 (Tentative)" },
    { label: "Listing Date", value: "30 December 2026 on BSE & NSE" },
    { label: "Official Registrar", value: "MUFG Intime India Pvt. Ltd." },
  ],
  timeline: [
    { stage: "IPO Open Date", date: "22 Dec 2026", note: "Opens 10:00 AM IST" },
    { stage: "IPO Close Date", date: "24 Dec 2026", note: "Closes 5:00 PM IST" },
    { stage: "Basis of Allotment", date: "28 Dec 2026", note: "Check via MUFG Intime or BSE" },
    { stage: "Refunds & Share Credit", date: "29 Dec 2026", note: "ASBA unblocked if unallotted" },
    { stage: "BSE & NSE Listing", date: "30 Dec 2026", note: "Mainboard market debut" },
  ],
  lots: [
    { category: "Retail (Min)", lots: "1 Lot", shares: "105", amount: "₹14,910" },
    { category: "Retail (2 Lots)", lots: "2 Lots", shares: "210", amount: "₹29,820" },
    { category: "Retail (Max)", lots: "13 Lots", shares: "1,365", amount: "₹1,93,830" },
    { category: "sHNI (Min)", lots: "14 Lots", shares: "1,470", amount: "₹2,08,740" },
  ],
  aboutParagraphs: [
    "Incorporated in July 1992 and headquartered in Vapi, Gujarat—one of India's premier chemical manufacturing belts—Supreet Chemicals manufactures specialty chemicals and pharmaceutical chemical intermediates.",
    "Operating across specialized batch manufacturing lines, the company supplies industrial and pharma buyers requiring consistent purity and regulatory-compliant synthesis capacity.",
    "The entire ₹400 crore IPO proceeds are structured as a fresh issue managed by IIFL Capital Services, supporting ongoing capacity expansion and balance sheet strengthening.",
  ],
  strengths: [
    "100% Fresh Issue (zero Offer for Sale): full ₹400 crore proceeds directly strengthen company equity and expansion plans.",
    "Over three decades of operational history (incorporated 1992) in Gujarat's Vapi chemical manufacturing hub.",
    "Reputed institutional Book Running Lead Manager (IIFL Capital Services) and MUFG Intime registrar.",
    "Diversified exposure to specialty chemicals and downstream pharma intermediate demand.",
  ],
  risks: [
    "Specialty chemical manufacturers remain exposed to global Chinese competition, raw material feedstock volatility, and pricing cycles.",
    "Environmental compliance, effluent norms, and pollution-control audits carry strict operating obligations in Vapi industrial zones.",
    "Mid-sized ₹400 crore issue can experience thinner secondary-market liquidity compared to mega-caps.",
    "Non-institutional bids of 125.59 times can include borrowed money, which sometimes leads to selling on listing day.",
  ],
  registrar: {
    name: "MUFG Intime India",
    url: OFFICIAL_REGISTRARS.linkintime.url,
    steps: [
      "Open MUFG Intime's Public Issues status page on 28 December 2026.",
      "Choose 'Supreet Chemicals Limited' once allotment data uploads.",
      "Search with your PAN, Application Number, or Demat DP/Client ID.",
      "Download allotment confirmation before shares list on 30 December 2026.",
    ],
  },
  faqs: [
    {
      q: "How many times was the Supreet Chemicals IPO subscribed?",
      a: "45.24 times overall: retail 20.07 times, institutions 29.01 times and non-institutional investors 125.59 times. Retail allotment will be by lottery.",
    },
    {
      q: "How do I check Supreet Chemicals IPO allotment status?",
      a: "Allotment is scheduled for 28 December 2026. Open the MUFG Intime public issues page, choose Supreet Chemicals Limited, then enter your PAN, application number or DP/Client ID. BSE also has an application status page. If you did not get shares, the blocked money is released automatically, usually by the next working day.",
    },
    {
      q: "Is Supreet Chemicals IPO a fresh issue or an Offer for Sale?",
      a: "Supreet Chemicals IPO is a 100% fresh issue of ₹400.00 crore (~2.82 crore shares) with zero Offer for Sale component.",
    },
    {
      q: "What is the Supreet Chemicals IPO price band and lot size?",
      a: "The price band is ₹134 to ₹142 per share, with a minimum retail lot of 105 shares costing ₹14,910 at ₹142.",
    },
    {
      q: "When are the allotment and listing dates for Supreet Chemicals IPO?",
      a: "Bidding ran from 22 to 24 December 2026. Allotment is scheduled for 28 December, and BSE/NSE listing takes place on 30 December 2026.",
    },
    {
      q: "Who is the registrar and lead manager for Supreet Chemicals IPO?",
      a: "MUFG Intime India (formerly Link Intime) is the registrar, and IIFL Capital Services Limited is the Book Running Lead Manager.",
    },
  ],
  sources: [
    { label: "Chittorgarh: Supreet Chemicals IPO", href: "https://www.chittorgarh.com/ipo/supreet-chemicals-ipo/" },
  ],
  relatedLinks: [
    { label: "All Open & Upcoming IPOs", href: "/ipos" },
    { label: "Sagar Defence IPO", href: "/ipos/sagar-defence-engineering-ipo" },
    { label: "Krishna Buildspace IPO", href: "/ipos/krishna-buildspace-ipo" },
    { label: "Carlsberg India IPO", href: "/ipos/carlsberg-india-ipo" },
    { label: "How to Check Allotment", href: "/ipos/ipo-allotment-status" },
    { label: "SIP Calculator", href: "/calculators/sip" },
  ],
  datePublished: "2026-12-18",
  dateModified: "2026-12-24",
  headline: "Supreet Chemicals IPO Allotment Status, Listing Date & Subscription",
  articleDescription: "Final subscription, allotment check, listing date, lot size and risks for the Supreet Chemicals IPO.",
};

export default function SupreetChemicalsIpoPage() {
  return <IpoDetailPage data={DATA} />;
}
