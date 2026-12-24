import type { Metadata } from "next";
import { site } from "@/lib/site";
import { OFFICIAL_REGISTRARS } from "@/lib/ipo-data";
import IpoDetailPage, { type IpoPageConfig } from "@/components/IpoDetailPage";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: { absolute: "Zepto IPO Date, Size, Valuation & SEBI Status (2027) | CoinMind" },
  description: "Zepto has SEBI clearance for its IPO: ₹8,010 crore fresh issue plus an offer for sale. No date or price band yet; reports point to February–May 2027. Financials and risks.",
  keywords: [
    "Zepto IPO",
    "Zepto IPO date",
    "Zepto IPO release date",
    "Zepto IPO valuation",
    "Zepto IPO price band",
    "Zepto IPO GMP",
  ],
  alternates: { canonical: `${site.url}/ipos/zepto-ipo` },
  openGraph: {
    locale: "en_IN",
    title: "Zepto IPO Date, Size, Valuation & SEBI Status (2027)",
    description: "Zepto has SEBI clearance for its IPO: ₹8,010 crore fresh issue plus an offer for sale. No date or price band yet; reports point to February–May 2027. Financials and risks.",
    url: `${site.url}/ipos/zepto-ipo`,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Zepto IPO Date, Size, Valuation & SEBI Status (2027)",
    description: "Zepto has SEBI clearance for its IPO: ₹8,010 crore fresh issue plus an offer for sale. No date or price band yet; reports point to February–May 2027. Financials and risks.",
    images: ["/opengraph-image"],
  },
};

const DATA: IpoPageConfig = {
  companyName: "Zepto",
  slug: "zepto-ipo",
  category: "Mainboard",
  status: "Upcoming",
  statusLabel: "SEBI cleared · date not announced",
  lastUpdated: "24 December 2026",
  h1: "Zepto IPO: Expected Date, Issue Size and SEBI Status",
  subtitle: "The quick-commerce company has regulatory clearance and is reported to be aiming for a listing between February and May 2027.",
  quickAnswer: "Zepto has not announced an IPO date or price band. SEBI cleared its confidential draft on 8 May 2026, and the plan is a fresh issue of ₹8,010 crore plus an offer for sale of up to 11.35 crore shares. Reports point to a listing between February and May 2027. Zepto had revenue of ₹22,624 crore and a loss of ₹5,905 crore in FY26.",
  heroMetrics: [
    { label: "Fresh issue", value: "₹8,010 Cr", hint: "Plus offer for sale" },
    { label: "Offer for sale", value: "Up to 11.35 Cr", hint: "Shares sold by investors" },
    { label: "Expected window", value: "Feb–May 2027", hint: "Reported, not confirmed", highlight: true },
    { label: "Price band", value: "Not announced", hint: "Comes with the RHP" },
  ],
  liveBanner: {
    badge: "No date yet",
    title: "Clearance is not a launch date",
    summary:
      "SEBI clearance lets a company launch within a fixed window. The open date, price band and lot size are only set when the red herring prospectus is filed, usually a few days before bidding starts. Treat any exact date you see before then as a guess.",
    ctaLabel: "See 2027 IPO list",
    ctaHref: "/ipos/upcoming-ipo-2027",
  },
  details: [
    { label: "Company", value: "Zepto (Kiranakart Technologies)" },
    { label: "Founders", value: "Aadit Palicha and Kaivalya Vohra" },
    { label: "SEBI status", value: "Cleared 8 May 2026 (confidential route)" },
    { label: "Fresh issue", value: "₹8,010 crore" },
    { label: "Offer for sale", value: "Up to 11.35 crore shares" },
    { label: "Price band and lot size", value: "Not announced" },
    { label: "Expected window", value: "February to May 2027 (press reports)" },
  ],
  financials: [
    { metric: "Revenue", fy26: "₹22,624 Cr" },
    { metric: "Net loss", fy26: "₹5,905 Cr" },
  ],
  aboutParagraphs: [
    "Zepto delivers groceries and everyday goods within minutes from small local warehouses called dark stores. It earns money from product margins, delivery and platform fees, and advertising by brands inside the app.",
    "The scale is large and so are the losses. In FY26 it lost ₹5,905 crore on revenue of ₹22,624 crore, or about ₹26 for every ₹100 of revenue. Whether that gap closes as stores mature is the main question for IPO investors.",
    "Zepto operates high-frequency 10-minute dark-store fulfilment hubs across major Indian metros and Tier-1 cities, scaling rapidly from core grocery essentials into electronics, beauty, and festive impulse categories.",
    "Competing directly with Eternal's Blinkit and Swiggy Instamart, Zepto is balancing dark-store expansion with contribution-margin discipline prior to finalizing its public RHP timeline.",
  ],
  strengths: [
    "One of India's top three quick-commerce platforms with rapid order density growth.",
    "Strong domestic & global venture backing supporting dark-store supply chain automation.",
    "High average-order-value diversification beyond staples into general merchandise & ad monetization.",
  ],
  risks: [
    "Cash burn and intense discounting across Blinkit, Instamart, and JioMart constrain near-term PAT margins.",
    "It lost ₹5,905 crore in FY26, and there is no guarantee of when it will turn a profit.",
    "Dark-store rider compliance, real estate leases, and quick-delivery wage costs.",
  ],
  registrar: {
    name: "BSE / Official RHP Registrar (TBA)",
    url: OFFICIAL_REGISTRARS.bse.url,
    steps: [
      "Zepto IPO dates are unconfirmed; bookmark this guide for confirmed RHP updates.",
      "Verify open issues directly on BSE India's public issue calendar.",
    ],
  },
  faqs: [
    {
      q: "Can I buy Zepto shares before the IPO?",
      a: "Not on a stock exchange. Shares of unlisted companies are sometimes sold through private dealers, but prices are not transparent, they are hard to resell, and pre-IPO shares are usually locked in for six months after listing.",
    },
    {
      q: "Is Zepto profitable?",
      a: "No. It reported a loss of ₹5,905 crore on revenue of ₹22,624 crore in FY26.",
    },
    {
      q: "When will the Zepto IPO open?",
      a: "No date has been announced. Press reports point to a listing between February and May 2027. The confirmed dates will appear in the red herring prospectus.",
    },
    {
      q: "What is the size of the Zepto IPO?",
      a: "A fresh issue of ₹8,010 crore plus an offer for sale of up to 11.35 crore shares by existing investors. The total depends on the price band, which has not been set.",
    },
  ],
  relatedLinks: [
    { label: "Razorpay IPO", href: "/ipos/razorpay-ipo" },
    { label: "PhonePe IPO", href: "/ipos/phonepe-ipo" },
    { label: "Reliance Jio Listing Recap", href: "/ipos/reliance-jio-ipo" },
    { label: "All Open & Upcoming IPOs", href: "/ipos" },
    { label: "SIP Return Calculator", href: "/calculators/sip" },
  ],
  datePublished: "2026-09-16",
  dateModified: "2026-12-24",
  headline: "Zepto IPO Date, Size, Valuation & SEBI Status (2027)",
  articleDescription: "SEBI status, issue size, expected window, financials and risks for the Zepto IPO.",
};

export default function ZeptoIpoPage() {
  return <IpoDetailPage data={DATA} />;
}
