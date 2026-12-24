import type { Metadata } from "next";
import { site } from "@/lib/site";
import { OFFICIAL_REGISTRARS } from "@/lib/ipo-data";
import IpoDetailPage, { type IpoPageConfig } from "@/components/IpoDetailPage";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: { absolute: "Carlsberg India IPO Listing: ₹509 Debut, Subscription & Allotment | CoinMind" },
  description: "Carlsberg India shares listed on 24 Dec 2026 at ₹509, 19.8% above the ₹425 issue price. Final subscription 64.75x, allotment check, financials and risks.",
  keywords: [
    "Carlsberg India IPO",
    "Carlsberg India IPO price band",
    "Carlsberg India IPO GMP today",
    "Carlsberg India IPO lot size",
    "Carlsberg India IPO dates",
    "Carlsberg India IPO allotment status",
  ],
  alternates: { canonical: `${site.url}/ipos/carlsberg-india-ipo` },
  openGraph: {
    locale: "en_IN",
    title: "Carlsberg India IPO Listing: ₹509 Debut, Subscription & Allotment",
    description: "Carlsberg India shares listed on 24 Dec 2026 at ₹509, 19.8% above the ₹425 issue price. Final subscription 64.75x, allotment check, financials and risks.",
    url: `${site.url}/ipos/carlsberg-india-ipo`,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Carlsberg India IPO Listing: ₹509 Debut, Subscription & Allotment",
    description: "Carlsberg India shares listed on 24 Dec 2026 at ₹509, 19.8% above the ₹425 issue price. Final subscription 64.75x, allotment check, financials and risks.",
    images: ["/opengraph-image"],
  },
};

const DATA: IpoPageConfig = {
  companyName: "Carlsberg India",
  slug: "carlsberg-india-ipo",
  category: "Mainboard",
  status: "Listed",
  statusLabel: "Listed 24 Dec 2026",
  lastUpdated: "24 December 2026",
  h1: "Carlsberg India IPO: Listing Price, Subscription and Allotment",
  subtitle: "The Tuborg and Carlsberg brewer began trading on BSE and NSE on 24 December 2026 at ₹509, against an issue price of ₹425.",
  quickAnswer: "Carlsberg India listed on 24 December 2026 at ₹509 per share, a gain of 19.76% over the ₹425 issue price, or ₹2,940 on one 35-share lot. It closed its first day at about ₹504 on NSE. The ₹3,672.80 crore issue, entirely an offer for sale, was subscribed 64.75 times. The NSE symbol is CARLINDIA and the BSE code is 545083.",
  heroMetrics: [
    { label: "Price Band", value: "₹404 – ₹425", hint: "Face value ₹1 / share" },
    { label: "Lot Size / Min Bid", value: "35 Shares", hint: "₹14,875 at upper band" },
    { label: "Issue Size", value: "₹3,672.80 Cr", hint: "100% Offer for Sale" },
    { label: "Listing price", value: "₹509 (+19.8%)", hint: "24 Dec 2026, against ₹425 issue", highlight: true },
  ],
  liveBanner: {
    badge: "Listed",
    title: "Subscribed 64.75 times, listed 19.8% higher",
    summary:
      "Large institutions drove demand: the QIB portion was subscribed 178 times, non-institutional investors 46.57 times and retail 7.84 times. With retail bids well above the shares available, most small applicants did not get an allotment.",
    ctaLabel: "Check allotment",
    ctaHref: OFFICIAL_REGISTRARS.linkintime.url,
  },
  details: [
    { label: "Company Name", value: "Carlsberg India Limited" },
    { label: "Bidding Window", value: "17 December – 21 December 2026" },
    { label: "Price Band", value: "₹404 – ₹425 per equity share" },
    { label: "Face Value", value: "₹1 per equity share" },
    { label: "Market Lot Size", value: "35 shares (₹14,875 at cut-off)" },
    { label: "Total Issue Size", value: "₹3,672.80 crore (100% Offer for Sale)" },
    { label: "Selling Promoter", value: "South Asian Breweries Pte. Ltd. (Carlsberg Group)" },
    { label: "Basis of Allotment", value: "22 December 2026" },
    { label: "Listing", value: "24 December 2026 at ₹509 on NSE" },
    { label: "NSE symbol / BSE code", value: "CARLINDIA / 545083" },
    { label: "Final subscription", value: "64.75x (QIB 178.00x, NII 46.57x, retail 7.84x)" },
    { label: "Official Registrar", value: "MUFG Intime India Pvt. Ltd. (formerly Link Intime)" },
  ],
  timeline: [
    { stage: "IPO Open Date", date: "17 Dec 2026", note: "Bidding began" },
    { stage: "IPO Close Date", date: "21 Dec 2026", note: "Subscribed 64.75x" },
    { stage: "Basis of Allotment", date: "22 Dec 2026", note: "Check on MUFG Intime or BSE" },
    { stage: "Refunds & Demat Credit", date: "23 Dec 2026", note: "T+1 unblocking for unallotted" },
    { stage: "NSE & BSE Listing", date: "24 Dec 2026", note: "Opened at ₹509 on NSE" },
  ],
  lots: [
    { category: "Retail (Min)", lots: "1 Lot", shares: "35", amount: "₹14,875" },
    { category: "Retail (2 Lots)", lots: "2 Lots", shares: "70", amount: "₹29,750" },
    { category: "Retail (Max)", lots: "13 Lots", shares: "455", amount: "₹1,93,375" },
    { category: "sHNI (Min)", lots: "14 Lots", shares: "490", amount: "₹2,08,250" },
  ],
  financials: [
    { metric: "Gross Revenue from Operations", fy24: "₹7,942.49 Cr", fy25: "₹8,906.50 Cr", fy26: "₹8,708.79 Cr", h1fy27: "₹5,496.46 Cr" },
    { metric: "Net Revenue (Excl. Excise)", fy24: "₹2,961.94 Cr", fy25: "₹3,438.26 Cr", fy26: "₹3,891.96 Cr", h1fy27: "₹2,521.82 Cr" },
    { metric: "EBITDA", fy24: "₹501.89 Cr", fy25: "₹682.55 Cr", fy26: "₹813.25 Cr", h1fy27: "₹457.66 Cr" },
    { metric: "Profit After Tax (PAT)", fy24: "₹321.03 Cr", fy25: "₹437.94 Cr", fy26: "₹534.51 Cr", h1fy27: "₹306.39 Cr" },
  ],
  aboutParagraphs: [
    "Carlsberg India Limited is the Indian subsidiary of Denmark-based Carlsberg Group, operating in India for nearly two decades. Its brand portfolio spans Tuborg (led by Tuborg Strong), Carlsberg, and premium label 1664 Blanc across mild and strong beer segments.",
    "As of mid-2026, the brewer supplies through 7 owned breweries and 8 third-party co-manufacturing partners, holding roughly a 21.9% market share across 16 key Indian states and union territories.",
    "Net revenue (excluding state excise duties) rose steadily from ₹2,961.94 crore in FY24 to ₹3,891.96 crore in FY26, while PAT expanded over 22% YoY in FY26 to ₹534.51 crore alongside ₹306.39 crore in H1 FY27.",
  ],
  strengths: [
    "Strong consumer franchise backed by Tuborg and Carlsberg brands with ~21.9% share in core operating states.",
    "Consistent net-revenue and bottom-line expansion: PAT grew from ₹321.03 Cr (FY24) to ₹534.51 Cr (FY26) with rising EBITDA.",
    "Asset-balanced footprint mixing 7 owned breweries and 8 contract bottling partners across key consumption clusters.",
    "Promoter group (Carlsberg A/S & South Asian Breweries) remains majority owner post-issue (~85% expected holding).",
  ],
  risks: [
    "100% Offer for Sale (OFS): zero fresh proceeds enter Carlsberg India's balance sheet; all ₹3,672.80 Cr goes to selling promoter.",
    "State-level alcohol taxation, excise hikes, pricing caps, and distribution policy changes can impact quarterly margins.",
    "Input cost cyclicality across barley malt, glass bottles, aluminium cans, and logistics.",
    "The shares now trade 19% or more above the issue price, so new buyers pay a higher valuation than IPO investors did.",
  ],
  registrar: {
    name: "MUFG Intime India",
    url: OFFICIAL_REGISTRARS.linkintime.url,
    steps: [
      "Open MUFG Intime's official Public Issues portal after basis of allotment on 22 December 2026.",
      "Select 'Carlsberg India Limited' from the company dropdown.",
      "Choose PAN, Application Number, or DP/Client ID and submit captcha.",
      "Verify allotted shares; blocked UPI/ASBA funds for unallotted lots release automatically.",
    ],
  },
  faqs: [
    {
      q: "What tax do I pay if I sell Carlsberg India shares after listing?",
      a: "If you received shares in the IPO and sell them on the exchange within 12 months, the profit is a short-term capital gain on listed equity, taxed at 20% plus cess under current rules. Hold for more than 12 months and long-term gains are taxed at 12.5% above ₹1.25 lakh a year.",
    },
    {
      q: "What is the Carlsberg India IPO price band and minimum investment?",
      a: "The price band is ₹404 to ₹425 per share with a lot size of 35 shares, making the minimum retail application ₹14,875 at the upper price band of ₹425.",
    },
    {
      q: "Does Carlsberg India receive any money from this IPO?",
      a: "No. The ₹3,672.80 crore issue is a 100% Offer for Sale (OFS) by South Asian Breweries Pte. Ltd., so net offer proceeds go to the selling shareholder rather than the company.",
    },
    {
      q: "What was the Carlsberg India IPO listing price?",
      a: "Carlsberg India listed at ₹509 on NSE on 24 December 2026, 19.76% above the ₹425 issue price. That is a listing gain of ₹84 per share, or ₹2,940 on one lot of 35 shares, before charges and tax.",
    },
    {
      q: "How many times was the Carlsberg India IPO subscribed?",
      a: "64.75 times overall. Qualified institutional buyers bid for 178.00 times their share, non-institutional investors 46.57 times and retail investors 7.84 times.",
    },
  ],
  sources: [
    { label: "Chittorgarh: Carlsberg India IPO", href: "https://www.chittorgarh.com/ipo/carlsberg-india-ipo/" },
  ],
  relatedLinks: [
    { label: "All Open & Upcoming IPOs", href: "/ipos" },
    { label: "Anjali Labtech IPO", href: "/ipos/anjali-labtech-ipo" },
    { label: "Svatantra Microfin IPO", href: "/ipos/svatantra-microfin-ipo" },
    { label: "Sagar Defence IPO", href: "/ipos/sagar-defence-engineering-ipo" },
    { label: "IPO GMP Guide", href: "/ipos/ipo-gmp-today" },
    { label: "How to Check Allotment", href: "/ipos/ipo-allotment-status" },
    { label: "Lumpsum Calculator", href: "/calculators/lumpsum" },
  ],
  datePublished: "2026-12-18",
  dateModified: "2026-12-24",
  headline: "Carlsberg India IPO Listing: ₹509 Debut, Subscription & Allotment",
  articleDescription: "Listing price, final subscription, allotment check, financials and risks for the Carlsberg India IPO.",
};

export default function CarlsbergIndiaIpoPage() {
  return <IpoDetailPage data={DATA} />;
}
