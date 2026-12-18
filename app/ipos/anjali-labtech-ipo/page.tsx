import type { Metadata } from "next";
import { site } from "@/lib/site";
import { OFFICIAL_REGISTRARS } from "@/lib/ipo-data";
import IpoDetailPage, { type IpoPageConfig } from "@/components/IpoDetailPage";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: { absolute: "Anjali Labtech IPO: Price Band ₹512–₹539, GMP, Lot Size & Dates | CoinMind" },
  description:
    "Anjali Labtech IPO (18–22 Dec 2026): ₹1,100 Cr issue (₹925 Cr fresh + ₹175 Cr OFS), ₹512–₹539 price band, 27-share lot (₹14,553), GMP ~₹303 (+56%), MUFG Intime.",
  keywords: [
    "Anjali Labtech IPO",
    "Anjali Labtech IPO price band",
    "Anjali Labtech IPO GMP today",
    "Anjali Labtech IPO lot size",
    "Anjali Labtech IPO allotment date",
    "Anjali Labtech listing date",
  ],
  alternates: { canonical: `${site.url}/ipos/anjali-labtech-ipo` },
  openGraph: {
    locale: "en_IN",
    title: "Anjali Labtech IPO: Price Band, High GMP Trend, Lot Size & Dates",
    description:
      "India's largest MPCVD lab-grown diamond machine maker Anjali Labtech opens 18–22 Dec 2026 at ₹512–₹539. Full schedule, lot math & risks.",
    url: `${site.url}/ipos/anjali-labtech-ipo`,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Anjali Labtech IPO: Price Band ₹512–₹539, GMP & Dates",
    description: "Anjali Labtech ₹1,100 Cr IPO opens 18–22 Dec 2026. Check lot size, GMP context & allotment portal.",
    images: ["/opengraph-image"],
  },
};

const DATA: IpoPageConfig = {
  companyName: "Anjali Labtech",
  slug: "anjali-labtech-ipo",
  category: "Mainboard",
  status: "Open",
  statusLabel: "Opens 18–22 Dec 2026",
  lastUpdated: "18 December 2026",
  h1: "Anjali Labtech IPO: Price Band, Lot Size, GMP & Allotment Dates",
  subtitle:
    "Surat-based MPCVD lab-grown diamond equipment manufacturer and jewellery platform Anjali Labtech opens its ₹1,100 crore mainboard issue from 18 to 22 December 2026.",
  quickAnswer:
    "Anjali Labtech IPO runs from 18 December to 22 December 2026 with a price band of ₹512–₹539 per share (face value ₹5) and a 27-share retail lot costing ₹14,553 at the upper band. The ₹1,100 crore issue mixes ₹925 crore fresh growth capital with ₹175 crore OFS. Early unofficial GMP hovered near ₹303 (~56% over ₹539), ahead of 23 December allotment and 28 December BSE/NSE listing.",
  heroMetrics: [
    { label: "Price Band", value: "₹512 – ₹539", hint: "Face value ₹5 / share" },
    { label: "Lot Size / Min Bid", value: "27 Shares", hint: "₹14,553 at upper band" },
    { label: "Issue Size", value: "₹1,100.00 Cr", hint: "₹925 Cr Fresh + ₹175 Cr OFS" },
    { label: "Indicative GMP", value: "~₹303 (+56%)", hint: "Implied ~₹842 (unofficial)", highlight: true },
  ],
  liveBanner: {
    badge: "Fresh Capital Issue",
    title: "84% Fresh Issue for Capacity & Expansion",
    summary:
      "Unlike pure-exit OFS deals, ₹925 crore out of ₹1,100 crore enters Anjali Labtech directly. Keep in mind that unofficial GMP quotes (~₹303 pre-open) are unregulated and can fluctuate daily with QIB subscription.",
    ctaLabel: "MUFG Intime Registrar",
    ctaHref: OFFICIAL_REGISTRARS.linkintime.url,
  },
  details: [
    { label: "Company Name", value: "Anjali Labtech Limited" },
    { label: "Bidding Window", value: "18 December – 22 December 2026" },
    { label: "Price Band", value: "₹512 – ₹539 per equity share" },
    { label: "Face Value", value: "₹5 per equity share" },
    { label: "Market Lot Size", value: "27 shares (₹14,553 at upper band)" },
    { label: "Total Issue Size", value: "₹1,100.00 crore (₹925 Cr Fresh + ₹175 Cr OFS)" },
    { label: "Basis of Allotment", value: "23 December 2026 (Tentative)" },
    { label: "Refunds & Demat Credit", value: "24 December 2026 (Tentative)" },
    { label: "Listing Date & Exchanges", value: "28 December 2026 on BSE & NSE" },
    { label: "Official Registrar", value: "MUFG Intime India Pvt. Ltd." },
  ],
  timeline: [
    { stage: "IPO Open Date", date: "18 Dec 2026", note: "Retail, NII & QIB bidding starts" },
    { stage: "IPO Close Date", date: "22 Dec 2026", note: "Approve UPI mandate before 5 PM" },
    { stage: "Basis of Allotment", date: "23 Dec 2026", note: "T+1 finalization via MUFG Intime" },
    { stage: "Refunds / Demat Credit", date: "24 Dec 2026", note: "Shares credited pre-listing" },
    { stage: "NSE & BSE Listing", date: "28 Dec 2026", note: "Mainboard debut at 10:00 AM" },
  ],
  lots: [
    { category: "Retail (Min)", lots: "1 Lot", shares: "27", amount: "₹14,553" },
    { category: "Retail (2 Lots)", lots: "2 Lots", shares: "54", amount: "₹29,106" },
    { category: "Retail (Max)", lots: "13 Lots", shares: "351", amount: "₹1,89,189" },
    { category: "sHNI (Min)", lots: "14 Lots", shares: "378", amount: "₹2,03,742" },
  ],
  aboutParagraphs: [
    "Anjali Labtech Limited is a specialized diamond-tech manufacturer producing Microwave Plasma Chemical Vapour Deposition (MPCVD) reactors used to grow laboratory diamonds.",
    "Headquartered with operations in Surat, Gujarat, the company combines industrial MPCVD machine manufacturing with vertical integration across diamond growing, polishing, and direct-to-consumer lab-grown diamond jewellery retail under the 'Geer' brand.",
    "Its dominant scale in domestic MPCVD reactor production gives it direct exposure to industrial tooling demand as well as retail lab-grown diamond adoption.",
  ],
  strengths: [
    "Recognized as India's largest MPCVD reactor manufacturer for lab-grown diamonds, with vertical integration into cutting and jewellery.",
    "84% Fresh Issue (₹925 Cr of ₹1,100 Cr) brings substantial expansion capital onto the company balance sheet.",
    "Strong early institutional and grey market attention (~₹303 pre-open GMP, +56% over upper band).",
    "Structurally lower production costs compared to mined diamond supply chains.",
  ],
  risks: [
    "Global prices for lab-grown rough and polished diamonds have compressed sharply over recent years as capacity scaled.",
    "Heavy geographic concentration of manufacturing and diamond processing in Surat, Gujarat.",
    "Capital-intensive reactor buildouts and working capital intensity across jewellery inventory.",
    "High grey market expectations can trigger volatility if listing gains normalize or global trade tariffs shift.",
  ],
  registrar: {
    name: "MUFG Intime India",
    url: OFFICIAL_REGISTRARS.linkintime.url,
    steps: [
      "Visit MUFG Intime's official Public Issue Status page on or after 23 December 2026.",
      "Pick 'Anjali Labtech Limited' from the issue dropdown once allotment goes live.",
      "Search via PAN, Application Number, or DP/Client ID.",
      "Cross-check bid status on BSE or NSE portals if you applied via ASBA.",
    ],
  },
  faqs: [
    {
      q: "What is the Anjali Labtech IPO price band and lot size?",
      a: "The price band is ₹512 to ₹539 per share. One retail lot equals 27 shares, requiring ₹14,553 at the upper price band of ₹539.",
    },
    {
      q: "What is Anjali Labtech IPO GMP today?",
      a: "Ahead of bidding opening on 18 December 2026, unofficial grey market trackers quoted Anjali Labtech GMP near ₹303 (~56% over ₹539, implying ~₹842). Always treat GMP as non-binding sentiment.",
    },
    {
      q: "When will Anjali Labtech IPO list on NSE and BSE?",
      a: "After closing on 22 December and allotment on 23 December 2026, Anjali Labtech shares are scheduled to list on BSE and NSE on 28 December 2026.",
    },
    {
      q: "What does Anjali Labtech do?",
      a: "It manufactures MPCVD machines used to synthesize lab-grown diamonds and operates integrated diamond-growing, polishing, and jewellery retail ('Geer') out of Surat.",
    },
  ],
  relatedLinks: [
    { label: "All Open & Upcoming IPOs", href: "/ipos" },
    { label: "Carlsberg India IPO (17–21 Dec)", href: "/ipos/carlsberg-india-ipo" },
    { label: "Sagar Defence IPO (22–24 Dec)", href: "/ipos/sagar-defence-engineering-ipo" },
    { label: "Supreet Chemicals IPO (22–24 Dec)", href: "/ipos/supreet-chemicals-ipo" },
    { label: "Mainboard vs SME IPO", href: "/ipos/mainboard-vs-sme-ipo" },
    { label: "Income Tax Calculator", href: "/calculators/income-tax" },
  ],
  datePublished: "2026-12-18",
  dateModified: "2026-12-18",
  headline: "Anjali Labtech IPO: Price Band ₹512–₹539, Lot Size, GMP & Allotment",
  articleDescription:
    "Complete Anjali Labtech IPO 2026 breakdown: ₹1,100 Cr fresh + OFS mix, 27-share retail lot size, tentative dates, financials & risk review.",
};

export default function AnjaliLabtechIpoPage() {
  return <IpoDetailPage data={DATA} />;
}
