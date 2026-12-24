import type { Metadata } from "next";
import { site } from "@/lib/site";
import { OFFICIAL_REGISTRARS } from "@/lib/ipo-data";
import IpoDetailPage, { type IpoPageConfig } from "@/components/IpoDetailPage";

export const metadata: Metadata = {
  title: { absolute: "Sagar Defence IPO Allotment Status, Listing Date & Subscription | CoinMind" },
  description: "Sagar Defence Engineering IPO closed 1.84x subscribed on 24 Dec 2026. Allotment is due 28 Dec and listing 30 Dec. How to check allotment, financials and risks.",
  keywords: [
    "Sagar Defence Engineering IPO",
    "Sagar Defence IPO price band",
    "Sagar Defence IPO GMP today",
    "Sagar Defence IPO lot size",
    "Sagar Defence IPO dates",
    "defence IPO India 2026",
  ],
  alternates: { canonical: `${site.url}/ipos/sagar-defence-engineering-ipo` },
  openGraph: {
    locale: "en_IN",
    title: "Sagar Defence IPO Allotment Status, Listing Date & Subscription",
    description: "Sagar Defence Engineering IPO closed 1.84x subscribed on 24 Dec 2026. Allotment is due 28 Dec and listing 30 Dec. How to check allotment, financials and risks.",
    url: `${site.url}/ipos/sagar-defence-engineering-ipo`,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sagar Defence IPO Allotment Status, Listing Date & Subscription",
    description: "Sagar Defence Engineering IPO closed 1.84x subscribed on 24 Dec 2026. Allotment is due 28 Dec and listing 30 Dec. How to check allotment, financials and risks.",
    images: ["/opengraph-image"],
  },
};

const DATA: IpoPageConfig = {
  companyName: "Sagar Defence Engineering",
  slug: "sagar-defence-engineering-ipo",
  category: "Mainboard",
  status: "Upcoming",
  statusLabel: "Upcoming · 22–24 Dec 2026",
  dates: { open: "2026-12-22", close: "2026-12-24", allot: "2026-12-28", list: "2026-12-30" },
  lastUpdated: "24 December 2026",
  h1: "Sagar Defence Engineering IPO: Allotment Status, Subscription and Listing Date",
  subtitle: "Bidding closed on 24 December 2026 with the issue subscribed 1.84 times. Allotment is scheduled for 28 December and listing for 30 December.",
  quickAnswer: "The Sagar Defence Engineering IPO closed on 24 December 2026, subscribed 1.84 times. Allotment is scheduled for 28 December and can be checked with MUFG Intime, with listing on BSE and NSE on 30 December. The price band was ₹93–₹98 with a 153-share lot (₹14,994). The ₹3,409.29 crore issue is ₹1,199.79 crore fresh and ₹2,209.50 crore offer for sale.",
  heroMetrics: [
    { label: "Price Band", value: "₹93 – ₹98", hint: "Mainboard book-built" },
    { label: "Lot Size / Min Bid", value: "153 Shares", hint: "₹14,994 at ₹98" },
    { label: "Issue Size", value: "₹3,409.29 Cr", hint: "₹1,199.79 Cr Fresh + ₹2,209.50 Cr OFS" },
    { label: "Subscription", value: "1.84x", hint: "Listing 30 Dec 2026", highlight: true },
  ],
  liveBanner: {
    badge: "Bidding closed",
    title: "Subscribed 1.84 times",
    summary:
      "1.84 times overall. On the last afternoon retail stood at about 2.74 times, non-institutional investors 1.78 times and institutions 1.47 times.",
    ctaLabel: "Check allotment",
    ctaHref: OFFICIAL_REGISTRARS.linkintime.url,
  },
  details: [
    { label: "Company Name", value: "Sagar Defence Engineering Limited" },
    { label: "Bidding Window", value: "22 December – 24 December 2026" },
    { label: "Price Band", value: "₹93 – ₹98 per equity share" },
    { label: "Lot Size", value: "153 shares (₹14,994 at upper band)" },
    { label: "Total Issue Size", value: "₹3,409.29 crore" },
    { label: "Fresh Issue vs OFS", value: "₹1,199.79 Cr Fresh Issue + ₹2,209.50 Cr OFS" },
    { label: "Active Order Book", value: "₹890+ crore (multi-domain unmanned systems)" },
    { label: "Basis of Allotment", value: "28 December 2026 (Tentative)" },
    { label: "Listing Date", value: "30 December 2026 on BSE & NSE" },
    { label: "Official Registrar", value: "MUFG Intime India Pvt. Ltd." },
  ],
  timeline: [
    { stage: "IPO Open Date", date: "22 Dec 2026", note: "Anchor bidding precedes open" },
    { stage: "IPO Close Date", date: "24 Dec 2026", note: "UPI approval by 5:00 PM IST" },
    { stage: "Basis of Allotment", date: "28 Dec 2026", note: "Finalized via MUFG Intime" },
    { stage: "Refunds & Demat Credit", date: "29 Dec 2026", note: "Shares credited to Demat" },
    { stage: "BSE & NSE Listing", date: "30 Dec 2026", note: "Year-end market debut" },
  ],
  lots: [
    { category: "Retail (Min)", lots: "1 Lot", shares: "153", amount: "₹14,994" },
    { category: "Retail (2 Lots)", lots: "2 Lots", shares: "306", amount: "₹29,988" },
    { category: "Retail (Max)", lots: "13 Lots", shares: "1,989", amount: "₹1,94,922" },
    { category: "sHNI (Min)", lots: "14 Lots", shares: "2,142", amount: "₹2,09,916" },
  ],
  financials: [
    { metric: "Revenue from Operations", fy24: "₹39.50 Cr", fy26: "₹254.59 Cr" },
    { metric: "Profit After Tax (PAT)", fy26: "₹87.90 Cr" },
    { metric: "Order Book", fy26: "₹890+ Cr" },
  ],
  aboutParagraphs: [
    "Founded in 2015, Sagar Defence Engineering Limited develops autonomous and unmanned systems spanning maritime surface vessels (USVs), sub-surface platforms, aerial systems, and land robotics.",
    "Driven by its proprietary AI software architecture (GENISYS) and India's defence indigenization push, the company rapidly scaled operations from ₹39.50 crore revenue in FY24 to ₹254.59 crore in FY26, delivering ₹87.90 crore PAT.",
    "Backed by a ₹890+ crore order book, Sagar Defence plans to deploy ₹1,199.79 crore of fresh IPO capital while existing holders monetize ₹2,209.50 crore via OFS.",
  ],
  strengths: [
    "Strong revenue scale-up from ₹39.50 Cr (FY24) to ₹254.59 Cr (FY26) with ₹87.90 Cr net profit (~34.5% PAT margin).",
    "Multi-domain unmanned defence IP (GENISYS autonomy stack) aligned with Indian Navy & armed forces procurement.",
    "Substantial ₹890+ crore order backlog giving multi-year execution visibility.",
    "Combines ₹1,199.79 Cr fresh R&D/capacity capital with exposure to India's push for home-made defence equipment.",
  ],
  risks: [
    "64.8% of the total issue (₹2,209.50 Cr of ₹3,409.29 Cr) is Offer for Sale by existing investors.",
    "Heavy dependence on sovereign defence budgets, tender cycles, and government procurement timelines.",
    "Long working-capital cycles typical of defence contracting can tighten operating cash flow.",
    "Demand was thin at 1.84 times, which leaves less support for the share price on listing day.",
  ],
  registrar: {
    name: "MUFG Intime India",
    url: OFFICIAL_REGISTRARS.linkintime.url,
    steps: [
      "Visit MUFG Intime India's Public Issues status page on 28 December 2026.",
      "Choose 'Sagar Defence Engineering Limited' from the IPO dropdown.",
      "Enter PAN or Application Number to confirm allotment status.",
      "Check BSE Application Status if applying through NetBanking ASBA.",
    ],
  },
  faqs: [
    {
      q: "How many times was the Sagar Defence Engineering IPO subscribed?",
      a: "1.84 times overall. On the last afternoon retail stood at about 2.74 times, non-institutional investors 1.78 times and institutions 1.47 times.",
    },
    {
      q: "How do I check Sagar Defence Engineering IPO allotment status?",
      a: "Allotment is scheduled for 28 December 2026. Open the MUFG Intime public issues page, choose Sagar Defence Engineering Limited, then enter your PAN, application number or DP/Client ID. BSE also has an application status page. If you did not get shares, the blocked money is released automatically, usually by the next working day.",
    },
    {
      q: "When does Sagar Defence Engineering IPO open and list?",
      a: "Bidding ran from 22 to 24 December 2026, with allotment scheduled for 28 December and BSE/NSE listing on 30 December 2026.",
    },
    {
      q: "What is the Sagar Defence IPO price band and lot size?",
      a: "The price band is ₹93 to ₹98 per share, with 153 shares per retail lot (₹14,994 minimum application).",
    },
    {
      q: "Will I get an allotment in the Sagar Defence IPO?",
      a: "The chance is much better than in most recent issues, because total bids were only 1.84 times the shares on offer. Retail bids were about 2.7 times the retail quota on the last afternoon, so some applicants will still miss out.",
    },
    {
      q: "What are Sagar Defence Engineering's recent financials?",
      a: "Revenue surged from ₹39.50 crore in FY24 to ₹254.59 crore in FY26, with FY26 PAT at ₹87.90 crore and an order book exceeding ₹890 crore.",
    },
  ],
  sources: [
    { label: "Chittorgarh: Sagar Defence Engineering IPO", href: "https://www.chittorgarh.com/ipo/sagar-defence-engineering-ipo/" },
  ],
  relatedLinks: [
    { label: "All Open & Upcoming IPOs", href: "/ipos" },
    { label: "Supreet Chemicals IPO", href: "/ipos/supreet-chemicals-ipo" },
    { label: "Krishna Buildspace IPO", href: "/ipos/krishna-buildspace-ipo" },
    { label: "Anjali Labtech IPO", href: "/ipos/anjali-labtech-ipo" },
    { label: "IPO GMP Guide", href: "/ipos/ipo-gmp-today" },
    { label: "SIP Return Calculator", href: "/calculators/sip" },
  ],
  datePublished: "2026-12-18",
  dateModified: "2026-12-24",
  headline: "Sagar Defence IPO Allotment Status, Listing Date & Subscription",
  articleDescription: "Final subscription, allotment check, listing date, lot size and risks for the Sagar Defence Engineering IPO.",
};

export default function SagarDefenceEngineeringIpoPage() {
  return <IpoDetailPage data={DATA} />;
}
