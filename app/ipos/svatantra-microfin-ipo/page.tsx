import type { Metadata } from "next";
import { site } from "@/lib/site";
import { OFFICIAL_REGISTRARS } from "@/lib/ipo-data";
import IpoDetailPage, { type IpoPageConfig } from "@/components/IpoDetailPage";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: { absolute: "Svatantra Microfin IPO Listing: ₹112 Debut, Subscription & Financials | CoinMind" },
  description: "Svatantra Microfin listed on 23 Dec 2026 at ₹112, 1.8% above its ₹110 issue price, after about 2.3x subscription. Loan book, profit, allotment check and risks.",
  keywords: [
    "Svatantra Microfin IPO",
    "Svatantra Microfin IPO price band",
    "Svatantra Microfin IPO GMP today",
    "Svatantra Microfin IPO subscription status",
    "Svatantra Microfin IPO allotment date",
    "Ananya Birla IPO",
  ],
  alternates: { canonical: `${site.url}/ipos/svatantra-microfin-ipo` },
  openGraph: {
    locale: "en_IN",
    title: "Svatantra Microfin IPO Listing: ₹112 Debut, Subscription & Financials",
    description: "Svatantra Microfin listed on 23 Dec 2026 at ₹112, 1.8% above its ₹110 issue price, after about 2.3x subscription. Loan book, profit, allotment check and risks.",
    url: `${site.url}/ipos/svatantra-microfin-ipo`,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Svatantra Microfin IPO Listing: ₹112 Debut, Subscription & Financials",
    description: "Svatantra Microfin listed on 23 Dec 2026 at ₹112, 1.8% above its ₹110 issue price, after about 2.3x subscription. Loan book, profit, allotment check and risks.",
    images: ["/opengraph-image"],
  },
};

const DATA: IpoPageConfig = {
  companyName: "Svatantra Microfin",
  slug: "svatantra-microfin-ipo",
  category: "Mainboard",
  status: "Listed",
  statusLabel: "Listed 23 Dec 2026",
  lastUpdated: "24 December 2026",
  h1: "Svatantra Microfin IPO: Listing Price, Subscription and Business Review",
  subtitle: "The microfinance lender founded by Ananya Birla listed on 23 December 2026 at ₹112, slightly above its ₹110 issue price.",
  quickAnswer: "Svatantra Microfin listed on BSE and NSE on 23 December 2026 at ₹112 per share, 1.82% above the ₹110 issue price. That is a gain of ₹272 on one 136-share lot. The ₹2,116.21 crore issue closed about 2.3 times subscribed, with institutions at 5.06 times and retail at 1.07 times, so nearly every retail applicant could expect an allotment.",
  heroMetrics: [
    { label: "Price Band", value: "₹104 – ₹110", hint: "Face value ₹10 / share" },
    { label: "Lot Size / Min Bid", value: "136 Shares", hint: "₹14,960 at ₹110" },
    { label: "Issue Size", value: "₹2,116.21 Cr", hint: "₹1,366.21 Cr Fresh + ₹750 Cr OFS" },
    { label: "Listing price", value: "₹112 (+1.8%)", hint: "23 Dec 2026, against ₹110 issue", highlight: true },
  ],
  liveBanner: {
    badge: "Listed",
    title: "A flat debut after modest demand",
    summary:
      "The issue closed on 18 December about 2.3 times subscribed: QIB 5.06 times, NII 1.59 times and retail 1.07 times. Trackers differ slightly on the final figures. The shares opened at ₹112 and ended the first day near ₹112.45 on NSE.",
    ctaLabel: "Check allotment",
    ctaHref: OFFICIAL_REGISTRARS.linkintime.url,
  },
  details: [
    { label: "Company Name", value: "Svatantra Microfin Limited" },
    { label: "Bidding Window", value: "16 December – 18 December 2026" },
    { label: "Price Band", value: "₹104 – ₹110 per equity share" },
    { label: "Face Value", value: "₹10 per share" },
    { label: "Lot Size", value: "136 shares (₹14,960 minimum retail)" },
    { label: "Issue Structure", value: "₹1,366.21 Cr Fresh Issue + ₹750 Cr OFS" },
    { label: "Consolidated AUM (Sep 2026)", value: "₹25,932.67 crore across 2,410 branches" },
    { label: "Basis of Allotment", value: "21 December 2026" },
    { label: "Listing", value: "23 December 2026 at ₹112 on BSE & NSE" },
    { label: "Final subscription", value: "About 2.3x (QIB 5.06x, NII 1.59x, retail 1.07x)" },
    { label: "Official Registrar", value: "MUFG Intime India Pvt. Ltd." },
  ],
  timeline: [
    { stage: "IPO Open Date", date: "16 Dec 2026", note: "Bidding began" },
    { stage: "IPO Close Date", date: "18 Dec 2026", note: "Subscribed about 2.3x" },
    { stage: "Basis of Allotment", date: "21 Dec 2026", note: "Check on MUFG Intime / BSE" },
    { stage: "Refunds & Demat Credit", date: "22 Dec 2026", note: "Unallotted mandates released" },
    { stage: "BSE & NSE Listing", date: "23 Dec 2026", note: "Opened at ₹112" },
  ],
  lots: [
    { category: "Retail (Min)", lots: "1 Lot", shares: "136", amount: "₹14,960" },
    { category: "Retail (2 Lots)", lots: "2 Lots", shares: "272", amount: "₹29,920" },
    { category: "Retail (Max)", lots: "13 Lots", shares: "1,768", amount: "₹1,94,480" },
    { category: "sHNI (Min)", lots: "14 Lots", shares: "1,904", amount: "₹2,09,440" },
  ],
  financials: [
    { metric: "Assets under management", h1fy27: "₹25,932.67 Cr" },
    { metric: "Profit After Tax (PAT)", fy26: "₹649.40 Cr", h1fy27: "₹695.31 Cr" },
  ],
  aboutParagraphs: [
    "Founded in 2012 by Ananya Birla, Svatantra Microfin Limited is an RBI-licensed NBFC-MFI providing collateral-free microcredit to women borrowers across rural and semi-urban India via the Joint Liability Group (JLG) model.",
    "Expanded significantly through the acquisition and integration of Chaitanya India Fin Credit, Svatantra operates 2,410 branches across 23 states and UTs serving ~4.42 million borrowers with a ₹25,932.67 crore consolidated AUM as of 30 September 2026.",
    "While 88.13% of AUM is unsecured microfinance, 11.87% is secured lending through wholly-owned housing arm Svatantra Micro Housing Finance Corporation (SMHFCL). Consolidated PAT jumped to ₹695.31 crore in H1 FY27 alone—surpassing full-year FY26 PAT of ₹649.40 crore.",
  ],
  strengths: [
    "India's 2nd-largest NBFC-MFI by microfinance AUM (₹25,932.67 Cr) backed by Aditya Birla group founder lineage.",
    "Sharp H1 FY27 profit momentum: ₹695.31 Cr PAT in six months already ahead of FY26 full-year ₹649.40 Cr.",
    "Competitive borrowing cost (~8.14%–8.15% average cost of funds) anchored by AA/Stable credit profile.",
    "Institutions subscribed 5.06 times their share of the offer.",
  ],
  risks: [
    "88.13% of the loan book is unsecured JLG microfinance, sensitive to rural income shocks and regional delinquency cycles.",
    "Weak retail and NII demand and a flat listing show that investors are cautious about microfinance lenders.",
    "State-level microfinance regulations, over-leveraging concerns, and RBI NBFC-MFI spread rules can affect growth.",
    "₹750 crore OFS portion provides a partial exit alongside fresh Tier-I capital raise.",
  ],
  registrar: {
    name: "MUFG Intime India",
    url: OFFICIAL_REGISTRARS.linkintime.url,
    steps: [
      "Open MUFG Intime's Public Issues status portal on 21 December 2026.",
      "Choose 'Svatantra Microfin Limited' from the active IPO list.",
      "Submit your PAN, Application Number, or DP/Client ID to verify allotment.",
      "Alternatively check via BSE India Application Status using Equity mode.",
    ],
  },
  faqs: [
    {
      q: "What was the Svatantra Microfin listing price?",
      a: "₹112 per share on 23 December 2026, 1.82% above the ₹110 issue price. One lot of 136 shares gained ₹272 at the opening price.",
    },
    {
      q: "What is the price band and lot size for Svatantra Microfin IPO?",
      a: "The price band is ₹104 to ₹110 per share, and 1 retail lot consists of 136 shares, costing ₹14,960 at the ₹110 upper price.",
    },
    {
      q: "How much was the Svatantra Microfin IPO subscribed?",
      a: "About 2.3 times overall by the close on 18 December 2026: QIB 5.06 times, NII 1.59 times and retail 1.07 times.",
    },
    {
      q: "Is Svatantra Microfin a risky stock?",
      a: "It carries the usual microfinance risks. About 88% of its loans are unsecured group loans to rural borrowers, so a bad season or local over-lending can push defaults up quickly. Profit has grown fast, but it should be judged over a full credit cycle rather than one strong half-year.",
    },
  ],
  sources: [
    { label: "Chittorgarh: Svatantra Microfin IPO", href: "https://www.chittorgarh.com/ipo/svatantra-microfin-ipo/3220/" },
    { label: "IPO Guru: final subscription", href: "https://www.ipoguru.in/news/svatantra-microfin-ipo-final-subscription" },
    { label: "Zee Business: listing report", href: "https://www.zeebiz.com/markets/stocks/news-svatantra-microfin-listing-ananya-birla-backed-stock-lists-at-2-premium-heres-what-anil-singhvi-advises-407530" },
  ],
  relatedLinks: [
    { label: "All Open & Upcoming IPOs", href: "/ipos" },
    { label: "Carlsberg India IPO", href: "/ipos/carlsberg-india-ipo" },
    { label: "Anjali Labtech IPO", href: "/ipos/anjali-labtech-ipo" },
    { label: "Hero FinCorp NBFC Status", href: "/ipos/hero-fincorp-ipo" },
    { label: "Allotment Check Guide", href: "/ipos/ipo-allotment-status" },
    { label: "EMI & Loan Calculators", href: "/calculators/emi" },
  ],
  datePublished: "2026-12-18",
  dateModified: "2026-12-24",
  headline: "Svatantra Microfin IPO Listing: ₹112 Debut, Subscription & Financials",
  articleDescription: "Listing price, final subscription, loan book, profit and risks for the Svatantra Microfin IPO.",
};

export default function SvatantraMicrofinIpoPage() {
  return <IpoDetailPage data={DATA} />;
}
