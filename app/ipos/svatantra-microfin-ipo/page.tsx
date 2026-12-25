import type { Metadata } from "next";
import { site } from "@/lib/site";
import { OFFICIAL_REGISTRARS } from "@/lib/ipo-data";
import IpoDetailPage, { type IpoPageConfig } from "@/components/IpoDetailPage";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: { absolute: "Svatantra Microfin IPO Listing Price & Review | CoinMind" },
  description: "Svatantra Microfin listed on 23 Dec 2026 at ₹112, 1.8% above its ₹110 issue price, after 2.31 times subscription. Loan book, profit, bad loans and risks.",
  keywords: [
    "Svatantra Microfin IPO",
    "Svatantra Microfin IPO listing price",
    "Svatantra Microfin share price",
    "Svatantra Microfin IPO allotment status",
    "Ananya Birla IPO",
  ],
  alternates: { canonical: `${site.url}/ipos/svatantra-microfin-ipo` },
  openGraph: {
    locale: "en_IN",
    title: "Svatantra Microfin IPO Listing Price & Review",
    description: "Svatantra Microfin listed on 23 Dec 2026 at ₹112, 1.8% above its ₹110 issue price, after 2.31 times subscription. Loan book, profit, bad loans and risks.",
    url: `${site.url}/ipos/svatantra-microfin-ipo`,
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Svatantra Microfin IPO Listing Price & Review",
    description: "Svatantra Microfin listed on 23 Dec 2026 at ₹112, 1.8% above its ₹110 issue price, after 2.31 times subscription. Loan book, profit, bad loans and risks.",
    images: ["/opengraph-image.png"],
  },
};

const DATA: IpoPageConfig = {
  companyName: "Svatantra Microfin",
  slug: "svatantra-microfin-ipo",
  category: "Mainboard",
  status: "Listed",
  statusLabel: "Listed 23 Dec 2026",
  lastUpdated: "24 December 2026",
  h1: "Svatantra Microfin IPO: listing price, subscription and business",
  subtitle: "The microfinance lender founded by Ananya Birla listed on 23 December 2026 at ₹112, slightly above its ₹110 issue price.",
  quickAnswer: "Svatantra Microfin listed on BSE and NSE on 23 December 2026 at ₹112, 1.82% above the ₹110 issue price. That is a gain of ₹272 on one 136-share lot. The ₹2,116.21 crore issue was subscribed 2.31 times: institutions 5.06 times, non-institutional investors 1.59 times and retail investors 1.06 times. The shares closed at ₹112.06 on NSE on 24 December.",
  heroMetrics: [
    { label: "Price band", value: "₹104 – ₹110", hint: "Face value ₹10" },
    { label: "One lot", value: "136 shares", hint: "₹14,960 at ₹110" },
    { label: "Issue size", value: "₹2,116.21 Cr", hint: "₹1,366.21 Cr fresh + ₹750 Cr OFS" },
    { label: "Listing price", value: "₹112 (+1.8%)", hint: "23 Dec 2026", highlight: true },
  ],
  liveBanner: {
    badge: "Listed",
    title: "Subscribed 2.31 times, listed at ₹112",
    summary: "Institutions bid for 5.06 times their share, non-institutional investors 1.59 times, retail investors 1.06 times and employees 1.26 times.",
    ctaLabel: "Check allotment",
    ctaHref: OFFICIAL_REGISTRARS.linkintime.url,
  },
  details: [
    { label: "Company", value: "Svatantra Microfin Limited" },
    { label: "Bidding dates", value: "16 to 18 December 2026" },
    { label: "Price band", value: "₹104 to ₹110 per share" },
    { label: "Lot size", value: "136 shares" },
    { label: "Fresh issue", value: "₹1,366.21 crore" },
    { label: "Offer for sale", value: "₹750 crore" },
    { label: "Loans under management", value: "₹25,932.67 crore in September 2026, of which ₹22,854.68 crore is microfinance" },
    { label: "Branches", value: "2,410" },
    { label: "Allotment", value: "21 December 2026" },
    { label: "Listing", value: "23 December 2026 at ₹112 on BSE and NSE" },
    { label: "Final subscription", value: "2.31x (QIB 5.06x, NII 1.59x, retail 1.06x)" },
    { label: "Registrar", value: "MUFG Intime India" },
  ],
  timeline: [
    { stage: "IPO opened", date: "16 Dec 2026" },
    { stage: "IPO closed", date: "18 Dec 2026", note: "Subscribed 2.31 times" },
    { stage: "Allotment", date: "21 Dec 2026" },
    { stage: "Refunds and share credit", date: "22 Dec 2026" },
    { stage: "Listing on BSE and NSE", date: "23 Dec 2026", note: "Opened at ₹112" },
  ],
  lots: [
    { category: "Retail (Min)", lots: "1 Lot", shares: "136", amount: "₹14,960" },
    { category: "Retail (2 Lots)", lots: "2 Lots", shares: "272", amount: "₹29,920" },
    { category: "Retail (Max)", lots: "13 Lots", shares: "1,768", amount: "₹1,94,480" },
    { category: "sHNI (Min)", lots: "14 Lots", shares: "1,904", amount: "₹2,09,440" },
  ],
  financials: [
    { metric: "Loans under management", h1fy27: "₹25,932.67 Cr" },
    { metric: "Profit after tax", fy24: "₹345.14 Cr", fy25: "₹445.38 Cr", fy26: "₹649.40 Cr", h1fy27: "₹695.31 Cr" },
    { metric: "Gross stage 3 loans (over 90 days late)", fy25: "2.34%", fy26: "1.37%", h1fy27: "1.12%" },
  ],
  aboutParagraphs: [
    "Svatantra Microfin, founded by Ananya Birla, gives small unsecured loans to groups of women, mostly in villages and small towns. It grew by buying Chaitanya India Fin Credit. It has 2,410 branches in 23 states and union territories and about 44.2 lakh borrowers.",
    "Loans under management were ₹25,932.67 crore on 30 September 2026. Microfinance is ₹22,854.68 crore of that, which makes it India’s second-largest microfinance company of its type. The remaining 11.87% is housing loans from a subsidiary.",
    "Profit was ₹695.31 crore in the six months to September 2026, against ₹158.60 crore a year earlier and ₹649.40 crore for the whole of FY26. Loans more than 90 days late fell to 1.12% from 2.34% in March 2025. Part of that fall came from write-offs: ₹634.86 crore of microfinance loans were written off in FY26.",
  ],
  strengths: [
    "It is India’s second-largest microfinance NBFC by microfinance loans.",
    "Average borrowing cost fell from 9.96% in FY25 to 8.14% in FY26.",
    "Loans more than 90 days late fell from 2.34% in March 2025 to 1.12% in September 2026.",
  ],
  risks: [
    "About 88% of loans are unsecured, so a poor harvest or local over-lending can quickly raise defaults.",
    "It wrote off ₹634.86 crore of microfinance loans in FY26, or 3.53%.",
    "Borrowings were ₹19,122.32 crore in September 2026, so profit depends on lenders keeping funds cheap.",
    "State laws and Reserve Bank rules on microfinance can limit lending or recovery.",
    "₹750 crore of the issue went to selling shareholders.",
  ],
  registrar: {
    name: "MUFG Intime",
    url: OFFICIAL_REGISTRARS.linkintime.url,
    steps: [
      "Open the MUFG Intime public issues page.",
      "Choose Svatantra Microfin Limited from the company list.",
      "Enter your PAN, application number or DP/Client ID.",
      "Shares you were allotted should already be in your demat account. Contact your bank if blocked money was not released.",
    ],
  },
  faqs: [
    {
      q: "What was the Svatantra Microfin listing price?",
      a: "₹112 on BSE and NSE on 23 December 2026, 1.82% above the ₹110 issue price. One lot of 136 shares gained ₹272 at that price, before charges.",
    },
    {
      q: "What was the Svatantra Microfin IPO price band and lot size?",
      a: "The price band was ₹104 to ₹110. One lot was 136 shares, which cost ₹14,960 at the upper price.",
    },
    {
      q: "Who owns Svatantra Microfin?",
      a: "It was founded by Ananya Birla. The prospectus says it has no right to use the Aditya Birla name and may compete with Aditya Birla Group companies.",
    },
    {
      q: "Why did Svatantra Microfin profit rise so sharply?",
      a: "The six months to September 2026 brought ₹695.31 crore, against ₹158.60 crore a year earlier. Bad loans and borrowing costs both fell in that time. Microfinance profits move in cycles, so one half-year is not a guide to the next.",
    },
  ],
  sources: [
    {
      label: "SEBI: Svatantra Microfin red herring prospectus",
      href: "https://www.sebi.gov.in/filings/public-issues/dec-2026/svatantra-microfin-limited-rhp_106218.html",
    },
    { label: "Chittorgarh: Svatantra Microfin IPO", href: "https://www.chittorgarh.com/ipo/svatantra-microfin-ipo/3220/" },
  ],
  relatedLinks: [
    { label: "Open and upcoming IPOs", href: "/ipos" },
    { label: "How to check allotment", href: "/ipos/ipo-allotment-status" },
    { label: "Carlsberg India IPO", href: "/ipos/carlsberg-india-ipo" },
    { label: "OYO IPO", href: "/ipos/oyo-ipo" },
    { label: "Hero FinCorp IPO", href: "/ipos/hero-fincorp-ipo" },
    { label: "Capital gains tax calculator", href: "/calculators/capital-gains" },
  ],
  datePublished: "2026-12-18",
  dateModified: "2026-12-24",
  headline: "Svatantra Microfin IPO Listing Price & Review",
  articleDescription: "Svatantra Microfin listed on 23 Dec 2026 at ₹112, 1.8% above its ₹110 issue price, after 2.31 times subscription. Loan book, profit, bad loans and risks.",
};

export default function SvatantraMicrofinIpoPage() {
  return <IpoDetailPage data={DATA} />;
}
