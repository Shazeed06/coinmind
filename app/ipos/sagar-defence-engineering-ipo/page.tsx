import type { Metadata } from "next";
import { site } from "@/lib/site";
import { OFFICIAL_REGISTRARS } from "@/lib/ipo-data";
import IpoDetailPage, { type IpoPageConfig } from "@/components/IpoDetailPage";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: { absolute: "Sagar Defence Engineering IPO: Price Band ₹93–₹98, GMP, Lot Size & Dates | CoinMind" },
  description:
    "Sagar Defence Engineering IPO opens 22–24 Dec 2026: ₹3,409.29 Cr issue, ₹93–₹98 price band, 153-share lot (₹14,994), early GMP ~₹27 (+27.6%), FY26 PAT ₹87.90 Cr.",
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
    title: "Sagar Defence Engineering IPO: ₹3,409 Cr Issue Opens 22–24 Dec 2026",
    description:
      "Deep-tech autonomous defence systems maker Sagar Defence opens 22 Dec at ₹93–₹98. Check 153-share lot size, ₹890+ Cr order book, GMP & dates.",
    url: `${site.url}/ipos/sagar-defence-engineering-ipo`,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sagar Defence Engineering IPO: Price Band ₹93–₹98 & GMP",
    description: "Upcoming 22–24 Dec 2026 defence-tech IPO: issue size, financials, lot math & MUFG Intime portal.",
    images: ["/opengraph-image"],
  },
};

const DATA: IpoPageConfig = {
  companyName: "Sagar Defence Engineering",
  slug: "sagar-defence-engineering-ipo",
  category: "Mainboard",
  status: "Upcoming",
  statusLabel: "Upcoming · 22–24 Dec 2026",
  lastUpdated: "18 December 2026",
  h1: "Sagar Defence Engineering IPO: Price Band, Lot Size, GMP & Dates",
  subtitle:
    "Indian autonomous defence-tech manufacturer Sagar Defence Engineering opens its ₹3,409.29 crore mainboard IPO from 22 to 24 December 2026 at ₹93–₹98 per share.",
  quickAnswer:
    "Sagar Defence Engineering IPO opens 22 December and closes 24 December 2026 with a price band of ₹93–₹98 per share and a 153-share lot size (₹14,994 minimum retail bid). The ₹3,409.29 crore issue comprises ₹1,199.79 crore fresh issue and ₹2,209.50 crore OFS. Revenue jumped from ₹39.50 Cr (FY24) to ₹254.59 Cr (FY26) with an ₹890+ Cr order book.",
  heroMetrics: [
    { label: "Price Band", value: "₹93 – ₹98", hint: "Mainboard book-built" },
    { label: "Lot Size / Min Bid", value: "153 Shares", hint: "₹14,994 at ₹98" },
    { label: "Issue Size", value: "₹3,409.29 Cr", hint: "₹1,199.79 Cr Fresh + ₹2,209.50 Cr OFS" },
    { label: "Early GMP Trend", value: "~₹27 (+27.6%)", hint: "Listing 30 Dec 2026", highlight: true },
  ],
  liveBanner: {
    badge: "Opens 22 Dec",
    title: "High-Growth Defence Autonomy Play · ₹890+ Cr Order Book",
    summary:
      "Early pre-open grey market estimates hover near ₹27 (~27.6% over ₹98), ahead of bidding starting Tuesday, 22 December 2026. Wait for anchor allocation on 21 Dec before finalizing your bid.",
    ctaLabel: "Official Registrar Portal",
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
    "Combines ₹1,199.79 Cr fresh R&D/capacity capital with broad institutional defence-theme interest.",
  ],
  risks: [
    "64.8% of the total issue (₹2,209.50 Cr of ₹3,409.29 Cr) is Offer for Sale by existing investors.",
    "Heavy dependence on sovereign defence budgets, tender cycles, and government procurement timelines.",
    "Long working-capital cycles typical of defence contracting can tighten operating cash flow.",
    "Large issue valuation demands sustained execution against the ₹890+ Cr order pipeline.",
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
      q: "When does Sagar Defence Engineering IPO open and list?",
      a: "It opens from 22 to 24 December 2026, with allotment scheduled for 28 December and BSE/NSE listing on 30 December 2026.",
    },
    {
      q: "What is the Sagar Defence IPO price band and lot size?",
      a: "The price band is ₹93 to ₹98 per share, with 153 shares per retail lot (₹14,994 minimum application).",
    },
    {
      q: "What is Sagar Defence IPO GMP right now?",
      a: "Early informal trackers report a tentative GMP around ₹27 (+27.6% over ₹98), though actual grey market pricing evolves once anchor and Day 1 QIB demand arrive.",
    },
    {
      q: "What are Sagar Defence Engineering's recent financials?",
      a: "Revenue surged from ₹39.50 crore in FY24 to ₹254.59 crore in FY26, with FY26 PAT at ₹87.90 crore and an order book exceeding ₹890 crore.",
    },
  ],
  relatedLinks: [
    { label: "All Open & Upcoming IPOs", href: "/ipos" },
    { label: "Supreet Chemicals IPO (22–24 Dec)", href: "/ipos/supreet-chemicals-ipo" },
    { label: "Krishna Buildspace IPO (22–24 Dec)", href: "/ipos/krishna-buildspace-ipo" },
    { label: "Anjali Labtech IPO (18–22 Dec)", href: "/ipos/anjali-labtech-ipo" },
    { label: "IPO GMP Guide", href: "/ipos/ipo-gmp-today" },
    { label: "SIP Return Calculator", href: "/calculators/sip" },
  ],
  datePublished: "2026-12-18",
  dateModified: "2026-12-18",
  headline: "Sagar Defence Engineering IPO: Price Band ₹93–₹98, Lot Size, Financials & Dates",
  articleDescription:
    "Verified Sagar Defence Engineering IPO analysis: ₹3,409.29 Cr issue dates (22–24 Dec 2026), ₹890+ Cr order book, GMP trend & MUFG Intime check.",
};

export default function SagarDefenceEngineeringIpoPage() {
  return <IpoDetailPage data={DATA} />;
}
