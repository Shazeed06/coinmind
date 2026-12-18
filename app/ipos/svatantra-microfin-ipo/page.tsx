import type { Metadata } from "next";
import { site } from "@/lib/site";
import { OFFICIAL_REGISTRARS } from "@/lib/ipo-data";
import IpoDetailPage, { type IpoPageConfig } from "@/components/IpoDetailPage";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: { absolute: "Svatantra Microfin IPO: Price Band, Subscription, GMP & Dates | CoinMind" },
  description:
    "Svatantra Microfin IPO (16–18 Dec 2026): ₹104–₹110 price band, 136-share lot (₹14,960), ₹2,116.21 Cr issue, Day 2 sub (~0.50x, QIB 1.08x), GMP & allotment dates.",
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
    title: "Svatantra Microfin IPO: Price Band ₹104–₹110, AUM ₹25,933 Cr & Dates",
    description:
      "Closing 18 Dec 2026: check Svatantra Microfin IPO price band, 136-share lot size, subscription status, ₹25,932 Cr AUM & MUFG Intime allotment date.",
    url: `${site.url}/ipos/svatantra-microfin-ipo`,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Svatantra Microfin IPO: Price Band ₹104–₹110 & Subscription",
    description: "Ananya Birla-founded Svatantra Microfin IPO closes 18 Dec 2026. Check lot size, financials & allotment link.",
    images: ["/opengraph-image"],
  },
};

const DATA: IpoPageConfig = {
  companyName: "Svatantra Microfin",
  slug: "svatantra-microfin-ipo",
  category: "Mainboard",
  status: "Open",
  statusLabel: "Closes 18 Dec 2026 · Final Day",
  lastUpdated: "18 December 2026",
  h1: "Svatantra Microfin IPO: Price Band, Subscription, GMP & Dates",
  subtitle:
    "Founded by Ananya Birla, India's second-largest NBFC-MFI wraps up bidding on 18 December 2026 for its ₹2,116.21 crore public offer at ₹104–₹110 per share.",
  quickAnswer:
    "Svatantra Microfin IPO closes today, 18 December 2026, at a price band of ₹104–₹110 per share (136 shares = ₹14,960 per retail lot). The ₹2,116.21 crore issue combines ~₹1,366.21 crore fresh issue with ₹750 crore OFS. By Day 2 end, overall subscription reached ~0.47x–0.50x (led by 1.08x QIB demand), while GMP stayed flat-to-muted around ₹1–₹6.",
  heroMetrics: [
    { label: "Price Band", value: "₹104 – ₹110", hint: "Face value ₹10 / share" },
    { label: "Lot Size / Min Bid", value: "136 Shares", hint: "₹14,960 at ₹110" },
    { label: "Issue Size", value: "₹2,116.21 Cr", hint: "₹1,366.21 Cr Fresh + ₹750 Cr OFS" },
    { label: "Day 2 Sub / GMP", value: "~0.50x · ₹1–6", hint: "QIB 1.08x · Flat sentiment", highlight: true },
  ],
  liveBanner: {
    badge: "Closing 18 Dec",
    title: "Allotment Finalized 21 Dec · Listing 23 Dec",
    summary:
      "UPI mandate approvals close on 18 December 2026 (5:00 PM IST). Check live QIB/NII/Retail final-day subscription on BSE/NSE before bidding; unofficial GMP indicates flat listing expectations (~₹1–₹6).",
    ctaLabel: "Check MUFG Intime Status",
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
    { label: "Basis of Allotment", value: "21 December 2026 (Tentative)" },
    { label: "Listing Date", value: "23 December 2026 on BSE & NSE" },
    { label: "Official Registrar", value: "MUFG Intime India Pvt. Ltd." },
  ],
  timeline: [
    { stage: "IPO Open Date", date: "16 Dec 2026", note: "Day 1 bidding opened" },
    { stage: "IPO Close Date", date: "18 Dec 2026", note: "Final day for UPI approval" },
    { stage: "Basis of Allotment", date: "21 Dec 2026", note: "Check on MUFG Intime / BSE" },
    { stage: "Refunds & Demat Credit", date: "22 Dec 2026", note: "Unallotted mandates released" },
    { stage: "BSE & NSE Listing", date: "23 Dec 2026", note: "Listed market debut" },
  ],
  lots: [
    { category: "Retail (Min)", lots: "1 Lot", shares: "136", amount: "₹14,960" },
    { category: "Retail (2 Lots)", lots: "2 Lots", shares: "272", amount: "₹29,920" },
    { category: "Retail (Max)", lots: "13 Lots", shares: "1,768", amount: "₹1,94,480" },
    { category: "sHNI (Min)", lots: "14 Lots", shares: "1,904", amount: "₹2,09,440" },
  ],
  financials: [
    { metric: "Consolidated AUM", fy26: "Reported strong CAGR (FY24–FY26)", h1fy27: "₹25,932.67 Cr (30 Sep 2026)" },
    { metric: "Total Income", fy26: "₹4,100+ Cr", h1fy27: "Active scale expansion" },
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
    "Institutional QIB quota already topped 1.08x by Day 2 despite muted retail grey market sentiment.",
  ],
  risks: [
    "88.13% of the loan book is unsecured JLG microfinance, sensitive to rural income shocks and regional delinquency cycles.",
    "Muted grey market premium (₹1–₹6 unofficial) points toward low near-term listing-day pop expectations.",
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
      q: "What is the Svatantra Microfin IPO closing and listing date?",
      a: "The IPO closes on 18 December 2026. Allotment is tentatively set for 21 December, and listing on BSE and NSE is scheduled for 23 December 2026.",
    },
    {
      q: "What is the price band and lot size for Svatantra Microfin IPO?",
      a: "The price band is ₹104 to ₹110 per share, and 1 retail lot consists of 136 shares, costing ₹14,960 at the ₹110 upper price.",
    },
    {
      q: "How much was Svatantra Microfin IPO subscribed on Day 2?",
      a: "By the end of Day 2 (17 December 2026), overall subscription was roughly 0.47x–0.50x, led by 1.08x demand in the QIB category ahead of final-day bidding.",
    },
    {
      q: "What is Svatantra Microfin IPO GMP today?",
      a: "Unofficial trackers quoted a muted GMP around ₹1–₹6 per share (~1%–5%), signalling cautious near-term grey market expectations.",
    },
  ],
  relatedLinks: [
    { label: "All Open & Upcoming IPOs", href: "/ipos" },
    { label: "Carlsberg India IPO (17–21 Dec)", href: "/ipos/carlsberg-india-ipo" },
    { label: "Anjali Labtech IPO (18–22 Dec)", href: "/ipos/anjali-labtech-ipo" },
    { label: "Hero FinCorp NBFC Status", href: "/ipos/hero-fincorp-ipo" },
    { label: "Allotment Check Guide", href: "/ipos/ipo-allotment-status" },
    { label: "EMI & Loan Calculators", href: "/calculators/emi" },
  ],
  datePublished: "2026-12-18",
  dateModified: "2026-12-18",
  headline: "Svatantra Microfin IPO: Price Band ₹104–₹110, Subscription, AUM & Dates",
  articleDescription:
    "Svatantra Microfin IPO 2026 guide covering price band, 136-share lot size, H1 FY27 ₹695 Cr PAT, Day 2 subscription & allotment link.",
};

export default function SvatantraMicrofinIpoPage() {
  return <IpoDetailPage data={DATA} />;
}
