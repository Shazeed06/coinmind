import type { Metadata } from "next";
import { site } from "@/lib/site";
import { OFFICIAL_REGISTRARS } from "@/lib/ipo-data";
import IpoDetailPage, { type IpoPageConfig } from "@/components/IpoDetailPage";

export const metadata: Metadata = {
  title: { absolute: "Anjali Labtech IPO: Listing Date, Allotment Status & Subscription | CoinMind" },
  description: "Anjali Labtech IPO closed 108.72x subscribed. Allotment was finalised on 23 Dec 2026 and listing is set for 28 Dec. How to check allotment, lot size and risks.",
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
    title: "Anjali Labtech IPO: Listing Date, Allotment Status & Subscription",
    description: "Anjali Labtech IPO closed 108.72x subscribed. Allotment was finalised on 23 Dec 2026 and listing is set for 28 Dec. How to check allotment, lot size and risks.",
    url: `${site.url}/ipos/anjali-labtech-ipo`,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Anjali Labtech IPO: Listing Date, Allotment Status & Subscription",
    description: "Anjali Labtech IPO closed 108.72x subscribed. Allotment was finalised on 23 Dec 2026 and listing is set for 28 Dec. How to check allotment, lot size and risks.",
    images: ["/opengraph-image"],
  },
};

const DATA: IpoPageConfig = {
  companyName: "Anjali Labtech",
  slug: "anjali-labtech-ipo",
  category: "Mainboard",
  status: "Open",
  statusLabel: "Opens 18–22 Dec 2026",
  dates: { open: "2026-12-18", close: "2026-12-22", allot: "2026-12-23", list: "2026-12-28" },
  lastUpdated: "24 December 2026",
  h1: "Anjali Labtech IPO: Allotment Status, Subscription and Listing Date",
  subtitle: "The Surat maker of lab-grown diamond machines closed its ₹1,100 crore issue on 22 December 2026. Shares are scheduled to list on 28 December.",
  quickAnswer: "The Anjali Labtech IPO was subscribed 108.72 times when it closed on 22 December 2026: QIB 238.53 times, NII 127.41 times and retail 26.53 times. Allotment was finalised on 23 December and can be checked with MUFG Intime. The issue price band was ₹512–₹539 with a 27-share lot (₹14,553), and listing on BSE and NSE is scheduled for 28 December 2026.",
  heroMetrics: [
    { label: "Price Band", value: "₹512 – ₹539", hint: "Face value ₹5 / share" },
    { label: "Lot Size / Min Bid", value: "27 Shares", hint: "₹14,553 at upper band" },
    { label: "Issue Size", value: "₹1,100.00 Cr", hint: "₹925 Cr Fresh + ₹175 Cr OFS" },
    { label: "Subscription", value: "108.72x", hint: "Retail 26.53x · listing 28 Dec", highlight: true },
  ],
  liveBanner: {
    badge: "Allotment finalised",
    title: "Only about 1 in 27 retail applications got a lot",
    summary:
      "Retail bids came to 26.53 times the shares reserved for small investors, so allotment was by lottery. Money blocked for unsuccessful applications is released automatically; if yours is still blocked after listing day, contact your bank with the application number.",
    ctaLabel: "Check allotment",
    ctaHref: OFFICIAL_REGISTRARS.linkintime.url,
  },
  details: [
    { label: "Company Name", value: "Anjali Labtech Limited" },
    { label: "Bidding Window", value: "18 December – 22 December 2026" },
    { label: "Price Band", value: "₹512 – ₹539 per equity share" },
    { label: "Face Value", value: "₹5 per equity share" },
    { label: "Market Lot Size", value: "27 shares (₹14,553 at upper band)" },
    { label: "Total Issue Size", value: "₹1,100.00 crore (₹925 Cr Fresh + ₹175 Cr OFS)" },
    { label: "Basis of Allotment", value: "23 December 2026" },
    { label: "Refunds & Demat Credit", value: "24 December 2026" },
    { label: "Listing Date & Exchanges", value: "28 December 2026 on BSE & NSE" },
    { label: "Final subscription", value: "108.72x (QIB 238.53x, NII 127.41x, retail 26.53x)" },
    { label: "Official Registrar", value: "MUFG Intime India Pvt. Ltd." },
  ],
  timeline: [
    { stage: "IPO Open Date", date: "18 Dec 2026", note: "Retail, NII & QIB bidding starts" },
    { stage: "IPO Close Date", date: "22 Dec 2026", note: "Subscribed 108.72x" },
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
    "Heavy demand from every investor group, led by institutions at 238.53 times their quota.",
    "Structurally lower production costs compared to mined diamond supply chains.",
  ],
  risks: [
    "Global prices for lab-grown rough and polished diamonds have compressed sharply over recent years as capacity scaled.",
    "Heavy geographic concentration of manufacturing and diamond processing in Surat, Gujarat.",
    "Capital-intensive reactor buildouts and working capital intensity across jewellery inventory.",
    "Very high subscription raises expectations, which can mean sharp swings in the first days of trading.",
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
      q: "How many times was the Anjali Labtech IPO subscribed?",
      a: "108.72 times overall by the close on 22 December 2026. Institutions bid 238.53 times their quota, non-institutional investors 127.41 times and retail investors 26.53 times.",
    },
    {
      q: "What is the Anjali Labtech IPO price band and lot size?",
      a: "The price band is ₹512 to ₹539 per share. One retail lot equals 27 shares, requiring ₹14,553 at the upper price band of ₹539.",
    },
    {
      q: "How do I check Anjali Labtech IPO allotment status?",
      a: "Open the MUFG Intime public issues page, choose Anjali Labtech Limited, then enter your PAN, application number or DP/Client ID. You can also use the application status page on BSE. Shares that were allotted appear in your demat account before listing day.",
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
  sources: [
    { label: "Chittorgarh: Anjali Labtech IPO", href: "https://www.chittorgarh.com/ipo/anjali-labtech-ipo/2786/" },
    { label: "Dhan: Anjali Labtech allotment", href: "https://dhan.co/blog/ipo/anjali-labtech-check-allotment-status-on-nse-bse/" },
  ],
  relatedLinks: [
    { label: "All Open & Upcoming IPOs", href: "/ipos" },
    { label: "Carlsberg India IPO", href: "/ipos/carlsberg-india-ipo" },
    { label: "Sagar Defence IPO", href: "/ipos/sagar-defence-engineering-ipo" },
    { label: "Supreet Chemicals IPO", href: "/ipos/supreet-chemicals-ipo" },
    { label: "Mainboard vs SME IPO", href: "/ipos/mainboard-vs-sme-ipo" },
    { label: "Income Tax Calculator", href: "/calculators/income-tax" },
  ],
  datePublished: "2026-12-18",
  dateModified: "2026-12-24",
  headline: "Anjali Labtech IPO: Listing Date, Allotment Status & Subscription",
  articleDescription: "Final subscription, allotment check, listing date, lot size and risks for the Anjali Labtech IPO.",
};

export default function AnjaliLabtechIpoPage() {
  return <IpoDetailPage data={DATA} />;
}
