import type { Metadata } from "next";
import { site } from "@/lib/site";
import { OFFICIAL_REGISTRARS } from "@/lib/ipo-data";
import IpoDetailPage, { type IpoPageConfig } from "@/components/IpoDetailPage";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: { absolute: "Carlsberg India IPO Listing Price & Subscription | CoinMind" },
  description: "Carlsberg India listed on 24 Dec 2026 at ₹509 on NSE, 19.8% above the ₹425 issue price, and closed at ₹503.80. Subscription, allotment check and risks.",
  keywords: [
    "Carlsberg India IPO",
    "Carlsberg India IPO listing price",
    "Carlsberg India share price",
    "CARLINDIA",
    "Carlsberg India IPO allotment status",
    "Carlsberg India IPO subscription",
  ],
  alternates: { canonical: `${site.url}/ipos/carlsberg-india-ipo` },
  openGraph: {
    locale: "en_IN",
    title: "Carlsberg India IPO Listing Price & Subscription",
    description: "Carlsberg India listed on 24 Dec 2026 at ₹509 on NSE, 19.8% above the ₹425 issue price, and closed at ₹503.80. Subscription, allotment check and risks.",
    url: `${site.url}/ipos/carlsberg-india-ipo`,
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Carlsberg India IPO Listing Price & Subscription",
    description: "Carlsberg India listed on 24 Dec 2026 at ₹509 on NSE, 19.8% above the ₹425 issue price, and closed at ₹503.80. Subscription, allotment check and risks.",
    images: ["/opengraph-image.png"],
  },
};

const DATA: IpoPageConfig = {
  companyName: "Carlsberg India",
  slug: "carlsberg-india-ipo",
  category: "Mainboard",
  status: "Listed",
  statusLabel: "Listed 24 Dec 2026",
  lastUpdated: "24 December 2026",
  h1: "Carlsberg India IPO: listing price, subscription and allotment",
  subtitle: "The company behind Tuborg and Carlsberg beer in India began trading on 24 December 2026 at ₹509 on NSE and ₹510 on BSE. The issue price was ₹425.",
  quickAnswer: "Carlsberg India listed on 24 December 2026 at ₹509 on NSE, 19.76% above the ₹425 issue price. That is a gain of ₹2,940 on one 35-share lot. It closed the first day at ₹503.80. The ₹3,672.80 crore issue was entirely an offer for sale and was subscribed 64.75 times. The NSE symbol is CARLINDIA and the BSE code is 545083.",
  heroMetrics: [
    { label: "Price band", value: "₹404 – ₹425", hint: "Face value ₹1" },
    { label: "One lot", value: "35 shares", hint: "₹14,875 at ₹425" },
    { label: "Issue size", value: "₹3,672.80 Cr", hint: "100% offer for sale" },
    { label: "Listing price", value: "₹509 (+19.8%)", hint: "NSE, 24 Dec 2026", highlight: true },
  ],
  liveBanner: {
    badge: "Listed",
    title: "Subscribed 64.75 times, listed 19.8% higher",
    summary: "Institutions bid for 178 times their share, non-institutional investors 46.57 times and retail investors 7.84 times. On the first day the shares moved between ₹495.05 and ₹526 on NSE.",
    ctaLabel: "Check allotment",
    ctaHref: OFFICIAL_REGISTRARS.linkintime.url,
  },
  details: [
    { label: "Company", value: "Carlsberg India Limited" },
    { label: "Bidding dates", value: "17 to 21 December 2026" },
    { label: "Price band", value: "₹404 to ₹425 per share" },
    { label: "Lot size", value: "35 shares" },
    { label: "Issue size", value: "₹3,672.80 crore, all offer for sale" },
    { label: "Seller", value: "South Asian Breweries Pte. Ltd., part of the Carlsberg Group" },
    { label: "Allotment", value: "22 December 2026" },
    { label: "Listing", value: "24 December 2026: ₹509 on NSE, ₹510 on BSE" },
    { label: "First-day close", value: "₹503.80 on NSE, 18.5% above the issue price" },
    { label: "NSE symbol / BSE code", value: "CARLINDIA / 545083" },
    { label: "Final subscription", value: "64.75x (QIB 178.00x, NII 46.57x, retail 7.84x)" },
    { label: "Registrar", value: "MUFG Intime India" },
  ],
  timeline: [
    { stage: "IPO opened", date: "17 Dec 2026" },
    { stage: "IPO closed", date: "21 Dec 2026", note: "Subscribed 64.75 times" },
    { stage: "Allotment", date: "22 Dec 2026" },
    { stage: "Refunds and share credit", date: "23 Dec 2026" },
    { stage: "Listing on BSE and NSE", date: "24 Dec 2026", note: "Opened at ₹509 on NSE" },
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
    "Carlsberg India is the Indian arm of the Danish Carlsberg Group. It sells Tuborg, Carlsberg and 1664 Blanc. One product, Tuborg Strong, brought in 69.69% of sales in the six months to September 2026.",
    "It brews in 7 breweries of its own and used 8 contract brewers at 30 September 2026. A ninth, in Assam, has been added since. Its share of the beer market was about 21.9% across 16 states and union territories.",
    "Revenue after excise duty rose from ₹2,961.94 crore in FY24 to ₹3,891.96 crore in FY26, and profit from ₹321.03 crore to ₹534.51 crore. The operating margin then slipped to 18.15% in the six months to September 2026, from 22.11% a year earlier.",
  ],
  strengths: [
    "Profit grew from ₹321.03 crore in FY24 to ₹534.51 crore in FY26.",
    "It has about 21.9% of the beer market across 16 states and union territories.",
    "The Carlsberg Group still owns about 85% of the company.",
  ],
  risks: [
    "The company received none of the ₹3,672.80 crore. It all went to the Carlsberg Group.",
    "One product, Tuborg Strong, makes up about 70% of sales.",
    "The operating margin fell to 18.15% in the six months to September 2026 from 22.11% a year earlier.",
    "States set beer taxes, prices and sales rules, and can change them at short notice.",
    "The company paid ₹111.39 crore in penalties after a 2021 Competition Commission order on price coordination between beer makers.",
  ],
  registrar: {
    name: "MUFG Intime",
    url: OFFICIAL_REGISTRARS.linkintime.url,
    steps: [
      "Open the MUFG Intime public issues page.",
      "Choose Carlsberg India Limited from the company list.",
      "Enter your PAN, application number or DP/Client ID.",
      "Shares you were allotted should already be in your demat account. Contact your bank if blocked money was not released.",
    ],
  },
  faqs: [
    {
      q: "What was the Carlsberg India IPO listing price?",
      a: "₹509 on NSE and ₹510 on BSE on 24 December 2026, against an issue price of ₹425. On NSE that is a gain of ₹84 a share, or ₹2,940 on one lot, before charges and tax.",
    },
    {
      q: "What tax applies if I sell Carlsberg India shares after listing?",
      a: "Profit on shares sold on the exchange within 12 months is a short-term capital gain, taxed at 20% plus cess. After 12 months the rate is 12.5% on gains above ₹1.25 lakh a year.",
    },
    {
      q: "What was the Carlsberg India IPO price band and lot size?",
      a: "The price band was ₹404 to ₹425. One lot was 35 shares, which cost ₹14,875 at the upper price.",
    },
    {
      q: "Did Carlsberg India receive money from the IPO?",
      a: "No. The whole ₹3,672.80 crore was an offer for sale by South Asian Breweries, a Carlsberg Group company.",
    },
  ],
  sources: [
    {
      label: "SEBI: Carlsberg India red herring prospectus",
      href: "https://www.sebi.gov.in/filings/public-issues/dec-2026/carlsberg-india-limited-rhp_106262.html",
    },
    { label: "Chittorgarh: Carlsberg India IPO", href: "https://www.chittorgarh.com/ipo/carlsberg-india-ipo/" },
  ],
  relatedLinks: [
    { label: "Open and upcoming IPOs", href: "/ipos" },
    { label: "How to check allotment", href: "/ipos/ipo-allotment-status" },
    { label: "Svatantra Microfin IPO", href: "/ipos/svatantra-microfin-ipo" },
    { label: "OYO IPO", href: "/ipos/oyo-ipo" },
    { label: "Anjali Labtech IPO", href: "/ipos/anjali-labtech-ipo" },
    { label: "Capital gains tax calculator", href: "/calculators/capital-gains" },
  ],
  datePublished: "2026-12-18",
  dateModified: "2026-12-24",
  headline: "Carlsberg India IPO Listing Price & Subscription",
  articleDescription: "Carlsberg India listed on 24 Dec 2026 at ₹509 on NSE, 19.8% above the ₹425 issue price, and closed at ₹503.80. Subscription, allotment check and risks.",
};

export default function CarlsbergIndiaIpoPage() {
  return <IpoDetailPage data={DATA} />;
}
