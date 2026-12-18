import type { Metadata } from "next";
import { site } from "@/lib/site";
import { OFFICIAL_REGISTRARS } from "@/lib/ipo-data";
import IpoDetailPage, { type IpoPageConfig } from "@/components/IpoDetailPage";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: { absolute: "PhonePe IPO: UDRHP Addendum, H1 FY27 Profit & Feb–Mar 2027 Outlook | CoinMind" },
  description:
    "PhonePe IPO Dec 2026 update: Walmart-backed fintech filed UDRHP addendums reporting milestone H1 FY27 net profit, eyeing a Feb–Mar 2027 debut at $12B–$15B.",
  keywords: [
    "PhonePe IPO",
    "PhonePe IPO date 2027",
    "PhonePe UDRHP addendum",
    "PhonePe IPO valuation",
    "PhonePe IPO price band",
  ],
  alternates: { canonical: `${site.url}/ipos/phonepe-ipo` },
  openGraph: {
    locale: "en_IN",
    title: "PhonePe IPO Status (Dec 2026): Active Banker Talks for Early 2027",
    description:
      "PhonePe filed UDRHP addendums highlighting H1 FY27 group net profit ahead of an expected Feb–Mar 2027 mainboard issue.",
    url: `${site.url}/ipos/phonepe-ipo`,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: "PhonePe IPO: Dec 2026 Status, H1 FY27 Profit & 2027 Timeline",
    description: "Targeting $12B–$15B valuation via predominantly OFS in early 2027.",
    images: ["/opengraph-image"],
  },
};

const DATA: IpoPageConfig = {
  companyName: "PhonePe",
  slug: "phonepe-ipo",
  category: "Mainboard",
  status: "Upcoming",
  statusLabel: "UDRHP Addendum Filed · Early 2027 Target",
  lastUpdated: "18 December 2026",
  h1: "PhonePe IPO: UDRHP Update, H1 FY27 Profit & 2027 Launch Outlook",
  subtitle:
    "Walmart-backed UPI payments leader PhonePe has revived active banker talks following updated DRHP addendums showing group-level H1 FY27 net profitability ahead of an early-2027 target.",
  quickAnswer:
    "After earlier 2026 market pauses, PhonePe filed addendums to its UDRHP reflecting a milestone group-level net profit in H1 FY27 and growing lending distribution traction. The issue is structured predominantly as an Offer for Sale (OFS) targeting a $12B–$15B valuation, with bankers positioning for a potential February–March 2027 debut.",
  heroMetrics: [
    { label: "Issue Structure", value: "Predom. OFS", hint: "Walmart & investor exit" },
    { label: "Target Valuation", value: "$12B – $15B", hint: "Mainboard listing" },
    { label: "Financial Highlight", value: "H1 FY27 Profit", hint: "Group-level net profit", highlight: true },
    { label: "Target Window", value: "Feb–Mar 2027", hint: "RHP & price band TBA" },
  ],
  liveBanner: {
    badge: "Pipeline Revived",
    title: "Active Banker Preparation After H1 FY27 Profit Milestone",
    summary:
      "Exact price band, lot size, and open dates remain unconfirmed until PhonePe files its final Red Herring Prospectus (RHP) with SEBI and exchanges.",
    ctaLabel: "Upcoming IPO Pipeline",
    ctaHref: "/ipos/upcoming-ipo",
  },
  details: [
    { label: "Company Name", value: "PhonePe Limited" },
    { label: "Majority Shareholder", value: "Walmart Inc." },
    { label: "Filing Status", value: "UDRHP + H1 FY27 financial addendums filed" },
    { label: "Issue Structure", value: "Predominantly Offer for Sale (OFS)" },
    { label: "Target Valuation", value: "$12 billion – $15 billion" },
    { label: "Est. Timing", value: "Early 2027 (February – March 2027 tentative)" },
    { label: "Price Band & Lot Size", value: "Not announced yet (awaits RHP)" },
  ],
  aboutParagraphs: [
    "PhonePe is India's highest-volume UPI payments platform, expanding steadily beyond consumer payments into merchant credit distribution, insurance broking, wealth management (Share.Market), and Indus Appstore.",
    "During H1 FY27, PhonePe achieved a milestone group-level net profit—strengthening its equity story ahead of a revived early-2027 listing window after postponing earlier in 2026.",
  ],
  strengths: [
    "Dominant #1 UPI market share and deep merchant & rural consumer reach across India.",
    "Milestone H1 FY27 net profitability with fast-scaling credit & financial-services distribution.",
    "Strong anchor backing from majority owner Walmart.",
  ],
  risks: [
    "Predominantly OFS structure sends proceeds to exiting holders rather than PhonePe's balance sheet.",
    "NPCI market-share cap deadlines and zero-MDR UPI policies limit core transaction monetization.",
    "RHP timeline remains sensitive to global equity volatility.",
  ],
  registrar: {
    name: "BSE / Official RHP Registrar (TBA)",
    url: OFFICIAL_REGISTRARS.bse.url,
    steps: [
      "PhonePe has not yet set bidding dates; registrar assignment confirms in the RHP.",
      "Track CoinMind or BSE India's upcoming public issues list for confirmed RHP dates.",
    ],
  },
  faqs: [
    {
      q: "When is the PhonePe IPO expected to launch now?",
      a: "Following UDRHP addendums reporting H1 FY27 group profitability, market reports expect PhonePe to target a February–March 2027 launch, pending final RHP filing.",
    },
    {
      q: "Has PhonePe announced a price band or lot size?",
      a: "No. Official price band and lot size are confirmed only when the Red Herring Prospectus (RHP) is published.",
    },
  ],
  relatedLinks: [
    { label: "Razorpay IPO (UDRHP-I)", href: "/ipos/razorpay-ipo" },
    { label: "Zepto IPO Pipeline", href: "/ipos/zepto-ipo" },
    { label: "All Open & Upcoming IPOs", href: "/ipos" },
    { label: "Carlsberg India IPO (Open)", href: "/ipos/carlsberg-india-ipo" },
  ],
  datePublished: "2026-09-16",
  dateModified: "2026-12-18",
  headline: "PhonePe IPO Update: H1 FY27 Net Profit Addendum & Early 2027 Outlook",
  articleDescription:
    "PhonePe IPO latest Dec 2026 update: UDRHP financial addendums, H1 FY27 net profit milestone, OFS structure & Feb–Mar 2027 outlook.",
};

export default function PhonepeIpoPage() {
  return <IpoDetailPage data={DATA} />;
}
