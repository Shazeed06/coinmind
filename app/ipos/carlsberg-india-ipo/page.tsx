import type { Metadata } from "next";
import { site } from "@/lib/site";
import { OFFICIAL_REGISTRARS } from "@/lib/ipo-data";
import IpoDetailPage, { type IpoPageConfig } from "@/components/IpoDetailPage";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: { absolute: "Carlsberg India IPO: Price Band, Lot Size, GMP & Dates | CoinMind" },
  description:
    "Carlsberg India IPO (17–21 Dec 2026): ₹404–₹425 price band, 35-share lot (₹14,875), ₹3,672.80 Cr OFS, Day 1 subscription, indicative GMP (~₹90), allotment & listing.",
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
    title: "Carlsberg India IPO: Price Band ₹404–₹425, GMP, Lot Size & Dates",
    description:
      "Carlsberg India ₹3,672.80 Cr IPO opens 17–21 Dec 2026. Check price band, 35-share lot size, MUFG Intime allotment date & financial snapshot.",
    url: `${site.url}/ipos/carlsberg-india-ipo`,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Carlsberg India IPO: Price Band ₹404–₹425, GMP & Dates",
    description: "Carlsberg India IPO (17–21 Dec 2026): price band, lot size, financials, GMP context & registrar link.",
    images: ["/opengraph-image"],
  },
};

const DATA: IpoPageConfig = {
  companyName: "Carlsberg India",
  slug: "carlsberg-india-ipo",
  category: "Mainboard",
  status: "Open",
  statusLabel: "Open Now · 17–21 Dec 2026",
  lastUpdated: "18 December 2026",
  h1: "Carlsberg India IPO: Price Band, Lot Size, GMP & Allotment Dates",
  subtitle:
    "The ₹3,672.80 crore mainboard issue of Tuborg and Carlsberg maker Carlsberg India is open for subscription from 17 to 21 December 2026 at ₹404–₹425 per share.",
  quickAnswer:
    "Carlsberg India IPO is open from 17 December to 21 December 2026 at a price band of ₹404–₹425 per share (face value ₹1). A minimum retail bid of 1 lot (35 shares) requires ₹14,875. The ₹3,672.80 crore offer is a 100% Offer for Sale (OFS) by South Asian Breweries Pte. Ltd., with allotment scheduled on 22 December and BSE/NSE listing on 24 December 2026 via registrar MUFG Intime.",
  heroMetrics: [
    { label: "Price Band", value: "₹404 – ₹425", hint: "Face value ₹1 / share" },
    { label: "Lot Size / Min Bid", value: "35 Shares", hint: "₹14,875 at upper band" },
    { label: "Issue Size", value: "₹3,672.80 Cr", hint: "100% Offer for Sale" },
    { label: "Indicative GMP", value: "~₹90 (+21%)", hint: "Day 1 sub ~0.56x–0.80x", highlight: true },
  ],
  liveBanner: {
    badge: "Bidding Open",
    title: "Window Closes Monday, 21 December 2026",
    summary:
      "By 5:00 PM on Day 1 (17 Dec), the issue reached ~0.56x–0.80x overall subscription while informal grey market trackers quoted a tentative ~₹90 premium (~₹515 implied level). GMP is unofficial and swings rapidly until listing.",
    ctaLabel: "Verify MUFG Intime Portal",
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
    { label: "Basis of Allotment", value: "22 December 2026 (Tentative)" },
    { label: "Listing Date & Exchanges", value: "24 December 2026 on BSE & NSE" },
    { label: "Official Registrar", value: "MUFG Intime India Pvt. Ltd. (formerly Link Intime)" },
  ],
  timeline: [
    { stage: "IPO Open Date", date: "17 Dec 2026", note: "UPI / ASBA mandates active" },
    { stage: "IPO Close Date", date: "21 Dec 2026", note: "Cut-off typically 5:00 PM IST" },
    { stage: "Basis of Allotment", date: "22 Dec 2026", note: "Check on MUFG Intime or BSE" },
    { stage: "Refunds & Demat Credit", date: "23 Dec 2026", note: "T+1 unblocking for unallotted" },
    { stage: "NSE & BSE Listing", date: "24 Dec 2026", note: "Pre-open 9:00 AM, trade 10:00 AM" },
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
    "GMP quotes (~₹90 unofficial) are unregulated and can shift sharply before the 24 Dec 2026 debut.",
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
      q: "What is the Carlsberg India IPO price band and minimum investment?",
      a: "The price band is ₹404 to ₹425 per share with a lot size of 35 shares, making the minimum retail application ₹14,875 at the upper price band of ₹425.",
    },
    {
      q: "Does Carlsberg India receive any money from this IPO?",
      a: "No. The ₹3,672.80 crore issue is a 100% Offer for Sale (OFS) by South Asian Breweries Pte. Ltd., so net offer proceeds go to the selling shareholder rather than the company.",
    },
    {
      q: "When is the Carlsberg India IPO allotment and listing date?",
      a: "Bidding closes on 21 December 2026. Allotment is tentatively scheduled for 22 December 2026, with shares debuting on BSE and NSE on 24 December 2026.",
    },
    {
      q: "What is Carlsberg India IPO GMP today?",
      a: "Financial trackers indicate an unofficial GMP hovering around ₹90 per share during early bidding (~₹515 implied vs ₹425 upper band), though GMP is unregulated and does not guarantee listing gains.",
    },
  ],
  relatedLinks: [
    { label: "All Open & Upcoming IPOs", href: "/ipos" },
    { label: "Anjali Labtech IPO (18–22 Dec)", href: "/ipos/anjali-labtech-ipo" },
    { label: "Svatantra Microfin IPO (16–18 Dec)", href: "/ipos/svatantra-microfin-ipo" },
    { label: "Sagar Defence IPO (22–24 Dec)", href: "/ipos/sagar-defence-engineering-ipo" },
    { label: "IPO GMP Guide", href: "/ipos/ipo-gmp-today" },
    { label: "How to Check Allotment", href: "/ipos/ipo-allotment-status" },
    { label: "Lumpsum Calculator", href: "/calculators/lumpsum" },
  ],
  datePublished: "2026-12-18",
  dateModified: "2026-12-18",
  headline: "Carlsberg India IPO: Price Band ₹404–₹425, Lot Size, GMP & Listing Date",
  articleDescription:
    "Verified IPO details, financials, lot sizing, MUFG Intime allotment dates, and balanced risk review for Carlsberg India Limited IPO (Dec 2026).",
};

export default function CarlsbergIndiaIpoPage() {
  return <IpoDetailPage data={DATA} />;
}
