import type { Metadata } from "next";
import { site } from "@/lib/site";
import { OFFICIAL_REGISTRARS } from "@/lib/ipo-data";
import IpoDetailPage, { type IpoPageConfig } from "@/components/IpoDetailPage";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: { absolute: "Zepto IPO Date 2027: Expected Window & Size | CoinMind" },
  description: "Zepto IPO date is not announced. Press reports point to February–May 2027. The draft covers ₹8,010 crore of new shares. SEBI status, losses and risks.",
  keywords: [
    "Zepto IPO",
    "Zepto IPO date",
    "Zepto IPO release date",
    "Zepto IPO price band",
    "Zepto IPO size",
    "Zepto IPO valuation",
  ],
  alternates: { canonical: `${site.url}/ipos/zepto-ipo` },
  openGraph: {
    locale: "en_IN",
    title: "Zepto IPO Date 2027: Expected Window & Size",
    description: "Zepto IPO date is not announced. Press reports point to February–May 2027. The draft covers ₹8,010 crore of new shares. SEBI status, losses and risks.",
    url: `${site.url}/ipos/zepto-ipo`,
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Zepto IPO Date 2027: Expected Window & Size",
    description: "Zepto IPO date is not announced. Press reports point to February–May 2027. The draft covers ₹8,010 crore of new shares. SEBI status, losses and risks.",
    images: ["/opengraph-image.png"],
  },
};

const DATA: IpoPageConfig = {
  companyName: "Zepto",
  slug: "zepto-ipo",
  category: "Mainboard",
  status: "Upcoming",
  statusLabel: "SEBI reviewed · date not announced",
  lastUpdated: "24 December 2026",
  h1: "Zepto IPO date: expected window, issue size and SEBI status",
  subtitle: "The quick-commerce company has been through SEBI review and filed an updated public draft in June 2026. It has not set an opening date.",
  quickAnswer: "The Zepto IPO date has not been announced. Press reports point to a window between February and May 2027. Zepto filed an updated draft on 8 June 2026, after SEBI’s review. It covers ₹8,010 crore of new shares plus up to 11.35 crore existing shares. Zepto lost ₹5,905.19 crore in FY26 on revenue of ₹22,623.58 crore.",
  heroMetrics: [
    { label: "Expected window", value: "Feb–May 2027", hint: "Reported, not confirmed", highlight: true },
    { label: "Fresh issue", value: "₹8,010 Cr", hint: "Plus offer for sale" },
    { label: "Offer for sale", value: "Up to 11.35 Cr", hint: "Shares sold by investors" },
    { label: "Price band", value: "Not announced", hint: "Comes with the RHP" },
  ],
  liveBanner: {
    badge: "No date yet",
    title: "Why there is no Zepto IPO date yet",
    summary: "Bloomberg reported in August 2026 that the IPO was on hold, and staff were told to expect a delay of two to three quarters. The open date, price band and lot size are fixed only shortly before bidding starts. Treat any exact date you see before then as a guess.",
    ctaLabel: "See 2027 IPO list",
    ctaHref: "/ipos/upcoming-ipo-2027",
  },
  details: [
    { label: "Company", value: "Zepto Limited, formerly Kiranakart Technologies Private Limited" },
    { label: "Founders", value: "Aadit Palicha and Kaivalya Vohra" },
    { label: "SEBI observations", value: "8 May 2026, on a confidential draft" },
    { label: "Updated public draft", value: "8 June 2026" },
    { label: "Fresh issue", value: "₹8,010 crore" },
    { label: "Offer for sale", value: "Up to 11.35 crore shares" },
    { label: "Possible pre-IPO sale", value: "Up to ₹1,602 crore, which would reduce the fresh issue" },
    { label: "Largest uses of money", value: "Dark store leases ₹1,734.94 crore, new dark stores ₹1,628.98 crore, technology ₹1,324.78 crore" },
    { label: "Expected window", value: "February to May 2027, according to press reports" },
    { label: "Price band and lot size", value: "Not announced" },
    { label: "Registrar named in the draft", value: "KFin Technologies" },
  ],
  financials: [
    { metric: "Revenue", fy24: "₹4,454.52 Cr", fy25: "₹11,109.95 Cr", fy26: "₹22,623.58 Cr" },
    { metric: "Net loss", fy24: "₹1,214.79 Cr", fy25: "₹4,699.71 Cr", fy26: "₹5,905.19 Cr" },
    { metric: "Dark stores at year end", fy24: "337", fy25: "1,029", fy26: "1,139" },
  ],
  aboutParagraphs: [
    "Zepto delivers groceries and everyday goods within minutes from small local warehouses called dark stores. It earns money from products, delivery and platform fees, and advertising by brands inside the app.",
    "The network grew from 337 dark stores in 11 cities in March 2024 to 1,139 in 66 cities in March 2026. Revenue grew about five times in those two years.",
    "In FY26 it lost about ₹26 for every ₹100 of revenue, compared with ₹42 in FY25. Its main rivals are Blinkit, owned by Eternal, and Swiggy Instamart.",
  ],
  strengths: [
    "Revenue doubled in FY26 to ₹22,623.58 crore.",
    "The loss fell from about 42% of revenue in FY25 to 26% in FY26.",
    "₹8,010 crore of new shares would go to the company.",
  ],
  risks: [
    "It lost ₹5,905.19 crore in FY26 and has not said when it will make a profit.",
    "The launch has already been pushed back, and the terms can change again.",
    "Rivals with larger parents can keep prices and delivery fees low.",
    "Rules on delivery workers’ pay and conditions could raise costs.",
    "Much of the money would open more dark stores, which usually lose money at first.",
  ],
  registrar: {
    name: "KFin Technologies",
    url: OFFICIAL_REGISTRARS.kfintech.url,
    steps: [
      "There is nothing to check yet: the Zepto IPO has not opened for bids.",
      "The updated draft names KFin Technologies as registrar.",
      "After allotment you can check there, or on BSE or NSE, with your PAN.",
    ],
  },
  faqs: [
    {
      q: "Can I buy Zepto shares before the IPO?",
      a: "Not on a stock exchange. Unlisted shares are sometimes sold through private dealers, but prices are not transparent and the shares are hard to resell. Shares held before an IPO are usually locked in for six months.",
    },
    { q: "What is the Zepto IPO price?", a: "It has not been announced. The price band is published shortly before the issue opens." },
    {
      q: "What is the total size of the Zepto IPO?",
      a: "The fresh part is ₹8,010 crore. The offer for sale is counted in shares, up to 11.35 crore, so the rupee total depends on the price.",
    },
    { q: "Is Zepto profitable?", a: "No. It lost ₹5,905.19 crore in FY26, ₹4,699.71 crore in FY25 and ₹1,214.79 crore in FY24." },
  ],
  sources: [
    {
      label: "SEBI: Zepto updated draft red herring prospectus",
      href: "https://www.sebi.gov.in/filings/public-issues/jun-2026/zepto-limited-udrhp1_101929.html",
    },
  ],
  relatedLinks: [
    { label: "Upcoming IPO 2027 list", href: "/ipos/upcoming-ipo-2027" },
    { label: "Open and upcoming IPOs", href: "/ipos" },
    { label: "PhonePe IPO", href: "/ipos/phonepe-ipo" },
    { label: "Razorpay IPO", href: "/ipos/razorpay-ipo" },
    { label: "Acko IPO", href: "/ipos/acko-ipo" },
    { label: "Tata Sons IPO", href: "/ipos/tata-sons-ipo" },
  ],
  datePublished: "2026-09-16",
  dateModified: "2026-12-24",
  headline: "Zepto IPO Date 2027: Expected Window & Size",
  articleDescription: "Zepto IPO date is not announced. Press reports point to February–May 2027. The draft covers ₹8,010 crore of new shares. SEBI status, losses and risks.",
};

export default function ZeptoIpoPage() {
  return <IpoDetailPage data={DATA} />;
}
