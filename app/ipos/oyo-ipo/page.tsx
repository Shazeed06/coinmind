import type { Metadata } from "next";
import { site } from "@/lib/site";
import { OFFICIAL_REGISTRARS } from "@/lib/ipo-data";
import IpoDetailPage, { type IpoPageConfig } from "@/components/IpoDetailPage";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: { absolute: "OYO IPO Listing Price ₹13.50: PRISMOYO Share, Lot Gain & Review | CoinMind" },
  description: "OYO parent PRISM listed on 18 Dec 2026 at ₹13.50, 3.85% above its ₹13 issue price. Gain per lot, NSE symbol PRISMOYO, subscription, allotment and risks.",
  keywords: [
    "OYO IPO",
    "OYO IPO 2026",
    "PRISM IPO",
    "PRISMOYO share price",
    "OYO IPO price band",
    "OYO IPO allotment status",
    "OYO IPO listing date",
    "Oravel Stays IPO",
  ],
  alternates: { canonical: `${site.url}/ipos/oyo-ipo` },
  openGraph: {
    locale: "en_IN",
    title: "OYO IPO Listing Price ₹13.50: PRISMOYO Share, Lot Gain & Review",
    description: "OYO parent PRISM listed on 18 Dec 2026 at ₹13.50, 3.85% above its ₹13 issue price. Gain per lot, NSE symbol PRISMOYO, subscription, allotment and risks.",
    url: `${site.url}/ipos/oyo-ipo`,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: "OYO IPO Listing Price ₹13.50: PRISMOYO Share, Lot Gain & Review",
    description: "OYO parent PRISM listed on 18 Dec 2026 at ₹13.50, 3.85% above its ₹13 issue price. Gain per lot, NSE symbol PRISMOYO, subscription, allotment and risks.",
    images: ["/opengraph-image"],
  },
};

const DATA: IpoPageConfig = {
  companyName: "OYO (Oravel Stays / PRISM)",
  slug: "oyo-ipo",
  category: "Mainboard",
  status: "Listed",
  statusLabel: "Listed 18 Dec 2026",
  lastUpdated: "24 December 2026",
  h1: "OYO IPO (PRISM): Listing Price, Share Symbol and Review",
  subtitle: "Oravel Stays, the company behind OYO, listed on BSE and NSE on 18 December 2026 at ₹13.50 after a ₹3,350 crore fresh issue.",
  quickAnswer: "OYO parent Oravel Stays (corporate brand PRISM) listed on 18 December 2026 at ₹13.50 on both exchanges, 3.85% above the ₹13 issue price. That is a gain of about ₹577 on one lot of 1,153 shares. The stock trades as PRISMOYO on NSE and 545069 on BSE. The ₹3,350 crore issue was entirely fresh, so the money went to the company.",
  heroMetrics: [
    { label: "Price Band", value: "₹12 – ₹13", hint: "Face value ₹1 / share" },
    { label: "Lot Size / Min Bid", value: "1,153 Shares", hint: "₹14,989 at ₹13" },
    { label: "Issue Size", value: "₹3,350 Cr", hint: "100% Fresh Issue (No OFS)" },
    { label: "Listing price", value: "₹13.50 (+3.85%)", hint: "18 Dec 2026 · PRISMOYO", highlight: true },
  ],
  liveBanner: {
    badge: "Listed",
    title: "Listed at ₹13.50, then rose during the first day",
    summary:
      "The shares touched ₹15.48 on debut, about 19% above the issue price, before closing lower. The listing price implied a market value of about ₹23,840 crore.",
    ctaLabel: "Check allotment",
    ctaHref: OFFICIAL_REGISTRARS.linkintime.url,
  },
  details: [
    { label: "Issuer & Brand", value: "Oravel Stays Limited (Corporate: PRISM · Consumer: OYO)" },
    { label: "Bidding Window", value: "11 December – 15 December 2026" },
    { label: "Price Band", value: "₹12 – ₹13 per equity share (Face Value ₹1)" },
    { label: "Lot Size", value: "1,153 shares (₹14,989 at upper band)" },
    { label: "Total Issue Size", value: "₹3,350 crore (100% Fresh Issue)" },
    { label: "Final Subscription", value: "About 1.7x to 1.9x overall (sources differ)" },
    { label: "Basis of Allotment", value: "16 December 2026" },
    { label: "Listing Date & Ticker", value: "18 December 2026 at ₹13.50 · PRISMOYO (BSE: 545069)" },
    { label: "Official Registrar", value: "MUFG Intime India Pvt. Ltd." },
  ],
  timeline: [
    { stage: "IPO Open Date", date: "11 Dec 2026", note: "Anchor preceded main bidding" },
    { stage: "IPO Close Date", date: "15 Dec 2026", note: "Bidding closed" },
    { stage: "Basis of Allotment", date: "16 Dec 2026", note: "Finalized on MUFG Intime" },
    { stage: "Refunds & Demat Credit", date: "17 Dec 2026", note: "Completed pre-listing" },
    { stage: "BSE & NSE Listing", date: "18 Dec 2026", note: "Symbol PRISMOYO · BSE 545069" },
  ],
  lots: [
    { category: "Retail (Min)", lots: "1 Lot", shares: "1,153", amount: "₹14,989" },
    { category: "Retail (2 Lots)", lots: "2 Lots", shares: "2,306", amount: "₹29,978" },
    { category: "Retail (Max)", lots: "13 Lots", shares: "14,989", amount: "₹1,94,857" },
    { category: "sHNI (Min)", lots: "14 Lots", shares: "16,142", amount: "₹2,09,846" },
  ],
  aboutParagraphs: [
    "Oravel Stays Limited—operating the consumer hospitality platform OYO alongside corporate brand identity PRISM—runs an asset-light booking and hotel partner network across India, Europe, and international leisure markets.",
    "To pare down balance-sheet debt and support expansion without offering early investor exits, the final December 2026 IPO was executed as a 100% fresh issue of ₹3,350 crore priced at ₹12–₹13 per share.",
    "Demand was modest: published figures put overall subscription between 1.74 and 1.89 times. The shares still opened above the issue price, at ₹13.50 against ₹13.",
  ],
  strengths: [
    "100% Fresh Issue (₹3,350 Cr) channelled directly toward debt reduction and core platform liquidity.",
    "Broad brand recognition across budget hospitality and vacation-home distribution in India and abroad.",
    "Reset ₹12–₹13 per share pricing broadened retail access.",
  ],
  risks: [
    "A low share price does not make a stock cheap. At ₹13.50 the whole company was valued at about ₹23,840 crore.",
    "Hospitality demand remains seasonal and exposed to partner hotel churn and MakeMyTrip/Airbnb competition.",
    "Long debt-service and multi-year filing history puts execution focus on post-listing quarterly profits.",
  ],
  registrar: {
    name: "MUFG Intime India",
    url: OFFICIAL_REGISTRARS.linkintime.url,
    steps: [
      "Open MUFG Intime's official Public Issue Status page.",
      "Choose 'Oravel Stays Limited' from the company dropdown.",
      "Search via PAN, Application Number, or Demat DP/Client ID.",
      "Track live post-listing trades under PRISMOYO (BSE Code 545069).",
    ],
  },
  faqs: [
    {
      q: "What is the OYO share symbol?",
      a: "OYO trades under its parent company. The NSE symbol is PRISMOYO and the BSE code is 545069. The listed company is Oravel Stays Limited, which uses the corporate brand PRISM.",
    },
    {
      q: "What is OYO (Oravel Stays / PRISM) IPO price band and lot size?",
      a: "The final price band was ₹12 to ₹13 per share with a lot size of 1,153 shares (₹14,989 at the upper ₹13 price).",
    },
    {
      q: "What was the OYO IPO listing price?",
      a: "₹13.50 on both NSE and BSE on 18 December 2026, 3.85% above the ₹13 issue price. One lot of 1,153 shares gained about ₹577 at the opening price.",
    },
    {
      q: "How much was the OYO IPO subscribed?",
      a: "Between 1.74 and 1.89 times overall, depending on the source. That is low for a mainboard IPO, and retail applicants had a good chance of an allotment.",
    },
    {
      q: "Who is the registrar for OYO / Oravel Stays IPO?",
      a: "MUFG Intime India Pvt. Ltd. (formerly Link Intime India) is the official registrar for basis of allotment checks.",
    },
  ],
  sources: [
    { label: "Inc42: PRISM market debut", href: "https://inc42.com/buzz/oyo-parent-prism-makes-stock-market-debut-at-3-85-premium-to-ipo-price/" },
    { label: "Indian Startup News: OYO listing", href: "https://indianstartupnews.com/news/oyo-finally-enters-stock-market-after-years-of-hurdles-shares-list-at-385-premium-to-its-ipo-price-12920556" },
    { label: "NewsBytes: OYO lists at 3.85% premium", href: "https://www.newsbytesapp.com/news/business/oyo-ipo-prism-lists-at-3-85-premium/story" },
  ],
  relatedLinks: [
    { label: "All Open & Upcoming IPOs", href: "/ipos" },
    { label: "Carlsberg India IPO", href: "/ipos/carlsberg-india-ipo" },
    { label: "Anjali Labtech IPO", href: "/ipos/anjali-labtech-ipo" },
    { label: "NSE Share Price & Listing", href: "/ipos/nse-ipo" },
    { label: "Reliance Jio Listing Recap", href: "/ipos/reliance-jio-ipo" },
    { label: "Allotment Check Guide", href: "/ipos/ipo-allotment-status" },
  ],
  datePublished: "2026-09-16",
  dateModified: "2026-12-24",
  headline: "OYO IPO Listing Price ₹13.50: PRISMOYO Share, Lot Gain & Review",
  articleDescription: "Listing price, gain per lot, share symbol, subscription and risks for the OYO (PRISM) IPO.",
};

export default function OyoIpoPage() {
  return <IpoDetailPage data={DATA} />;
}
