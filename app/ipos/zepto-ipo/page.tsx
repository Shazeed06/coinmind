import type { Metadata } from "next";
import { site } from "@/lib/site";
import { OFFICIAL_REGISTRARS } from "@/lib/ipo-data";
import IpoDetailPage, { type IpoPageConfig } from "@/components/IpoDetailPage";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: { absolute: "Zepto IPO 2026–2027: SEBI Pre-Filing Status, ~$7–8B Valuation & Review | CoinMind" },
  description:
    "Zepto IPO Dec 2026 update: quick-commerce giant targeting ~$11,000 Cr raise at ~$7–8B valuation as it focuses on unit economics ahead of public RHP.",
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
    title: "Zepto IPO Update (Dec 2026): Valuation, Issue Size & Release Window",
    description:
      "What is confirmed for Zepto's upcoming ~₹11,000 Cr IPO as of December 2026: SEBI confidential route, ~$7–8B valuation target & unit economics.",
    url: `${site.url}/ipos/zepto-ipo`,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Zepto IPO: Dec 2026 Filing Status & Valuation Review",
    description: "Pre-RHP status, unit economics vs Blinkit/Instamart, and official timeline guide.",
    images: ["/opengraph-image"],
  },
};

const DATA: IpoPageConfig = {
  companyName: "Zepto",
  slug: "zepto-ipo",
  category: "Mainboard",
  status: "Upcoming",
  statusLabel: "SEBI Pipeline · Pre-RHP",
  lastUpdated: "18 December 2026",
  h1: "Zepto IPO: Dec 2026 Filing Status, Valuation ($7–8B) & Expected Release Date",
  subtitle:
    "Quick-commerce major Zepto continues refining unit economics and profitability metrics via SEBI's pre-filing route ahead of an expected ~₹11,000 crore public offering.",
  quickAnswer:
    "As of 18 December 2026, Zepto has not yet announced official IPO open/close dates or a price band. Following confidential pre-filing paperwork with SEBI, Zepto is reportedly eyeing a ~$7–$8 billion valuation for an ~₹11,000 crore IPO over upcoming quarters while strengthening dark-store unit economics against Blinkit and Swiggy Instamart.",
  heroMetrics: [
    { label: "Target Issue Size", value: "~₹11,000 Cr", hint: "Reported estimate" },
    { label: "Valuation Target", value: "$7B – $8B", hint: "Pre-RHP target" },
    { label: "Filing Route", value: "SEBI Pre-Filing", hint: "Public UDRHP awaited", highlight: true },
    { label: "Price Band / GMP", value: "Not Announced", hint: "Wait for RHP" },
  ],
  liveBanner: {
    badge: "Pre-RHP Status",
    title: "Official Release Dates & Price Band Not Yet Declared",
    summary:
      "Genuine grey market quotes and retail lot sizes only form once a public Red Herring Prospectus (RHP) announces the price band. Avoid unofficial pre-IPO rumours claiming confirmed listing dates.",
    ctaLabel: "Active Dec 2026 IPOs",
    ctaHref: "/ipos",
  },
  details: [
    { label: "Company Name", value: "Zepto (Kiranakart Technologies)" },
    { label: "Founders / Promoters", value: "Aadit Palicha & Kaivalya Vohra" },
    { label: "Current Filing Status", value: "SEBI pre-filing route; public UDRHP/RHP awaited" },
    { label: "Reported Issue Target", value: "~₹11,000 crore (subject to RHP)" },
    { label: "Reported Valuation", value: "$7 billion – $8 billion range" },
    { label: "Price Band & Lot Size", value: "TBA (declared in final RHP)" },
    { label: "Expected Window", value: "Next quarters / 2027 (unconfirmed)" },
  ],
  aboutParagraphs: [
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
    "No official open date, price band, or public RHP financials released yet.",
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
      q: "Has Zepto IPO open date or price band been released?",
      a: "No. As of December 2026, Zepto has not published an RHP with fixed bidding dates, lot size, or price band. Treat unverified date rumours online with caution.",
    },
    {
      q: "What valuation and size is Zepto targeting?",
      a: "Press reports estimate an ~₹11,000 crore issue around a $7–$8 billion valuation target, subject to final public RHP terms.",
    },
  ],
  relatedLinks: [
    { label: "Razorpay IPO (UDRHP-I)", href: "/ipos/razorpay-ipo" },
    { label: "PhonePe IPO (Early 2027)", href: "/ipos/phonepe-ipo" },
    { label: "Reliance Jio Listing Recap", href: "/ipos/reliance-jio-ipo" },
    { label: "All Open & Upcoming IPOs", href: "/ipos" },
    { label: "SIP Return Calculator", href: "/calculators/sip" },
  ],
  datePublished: "2026-09-16",
  dateModified: "2026-12-18",
  headline: "Zepto IPO Status (Dec 2026): Pre-Filing Update, ~$7–8B Target & Risk Review",
  articleDescription:
    "Honest Dec 2026 update on Zepto IPO release date, SEBI pre-filing progress, ~$11,000 Cr size estimate & quick-commerce unit economics.",
};

export default function ZeptoIpoPage() {
  return <IpoDetailPage data={DATA} />;
}
