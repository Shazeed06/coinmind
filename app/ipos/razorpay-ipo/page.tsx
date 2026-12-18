import type { Metadata } from "next";
import { site } from "@/lib/site";
import { OFFICIAL_REGISTRARS } from "@/lib/ipo-data";
import IpoDetailPage, { type IpoPageConfig } from "@/components/IpoDetailPage";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: { absolute: "Razorpay IPO: UDRHP-I Filed Dec 2026, ₹2,700 Cr Fresh Issue & Timeline | CoinMind" },
  description:
    "Razorpay IPO update (Dec 2026): Updated Draft Red Herring Prospectus (UDRHP-I) made public for ₹2,700 Cr fresh issue + up to 30.64 Cr OFS shares, eyeing ~Feb 2027 (~$5B).",
  keywords: [
    "Razorpay IPO",
    "Razorpay UDRHP",
    "Razorpay IPO date",
    "Razorpay IPO price band",
    "Razorpay IPO issue size",
    "Razorpay IPO GMP",
  ],
  alternates: { canonical: `${site.url}/ipos/razorpay-ipo` },
  openGraph: {
    locale: "en_IN",
    title: "Razorpay IPO: Public UDRHP-I Filed Dec 2026, Eyeing ~Feb 2027 Launch",
    description:
      "₹2,700 Cr fresh issue + up to 30.64 Cr shares OFS in Razorpay's public Dec 2026 UDRHP-I filing at ~$5B target valuation.",
    url: `${site.url}/ipos/razorpay-ipo`,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Razorpay IPO: Dec 2026 UDRHP-I Details & Expected Timeline",
    description: "Check Razorpay's public UDRHP-I issue structure, fresh issue vs OFS, and key fintech risks.",
    images: ["/opengraph-image"],
  },
};

const DATA: IpoPageConfig = {
  companyName: "Razorpay",
  slug: "razorpay-ipo",
  category: "Mainboard",
  status: "Upcoming",
  statusLabel: "UDRHP-I Public Dec 2026 · Feb 2027 Est.",
  lastUpdated: "18 December 2026",
  h1: "Razorpay IPO: Dec 2026 UDRHP-I Filing, ₹2,700 Cr Fresh Issue & Timeline",
  subtitle:
    "Fintech payments major Razorpay Software made its Updated Draft Red Herring Prospectus (UDRHP-I) public in December 2026, lining up a ₹2,700 crore fresh issue alongside investor OFS.",
  quickAnswer:
    "In December 2026, Razorpay published its UDRHP-I following earlier confidential SEBI observations. The issue comprises a ₹2,700 crore fresh issue (for cloud infra, AI tools, and expansion) plus an Offer for Sale of up to 30.64 crore shares by founders and backers like Tiger Global, targeting a launch around February 2027 near a $5 billion valuation. Price band and exact bidding dates await RHP.",
  heroMetrics: [
    { label: "Fresh Issue", value: "₹2,700 Cr", hint: "Cloud, AI & brand capex" },
    { label: "OFS Component", value: "Up to 30.64 Cr sh", hint: "Tiger Global & founders" },
    { label: "Filing Stage", value: "UDRHP-I Public", hint: "Published Dec 2026", highlight: true },
    { label: "Est. Window / Val.", value: "~Feb 2027", hint: "Target ~$5B valuation" },
  ],
  liveBanner: {
    badge: "Dec 2026 Update",
    title: "Public UDRHP-I Live · Final RHP & Price Band Next",
    summary:
      "Publishing UDRHP-I moves Razorpay out of confidential review into final RHP pricing preparation. Final lot size, upper/lower price band, and bidding dates will be declared in the RHP shortly before opening.",
    ctaLabel: "BSE Upcoming Issues",
    ctaHref: "https://www.bseindia.com/publicissue.html",
  },
  details: [
    { label: "Issuer Name", value: "Razorpay Software Limited" },
    { label: "Current Filing Milestone", value: "UDRHP-I made public in December 2026" },
    { label: "Fresh Issue Size", value: "₹2,700 crore" },
    { label: "Offer for Sale (OFS)", value: "Up to 30.64 crore equity shares" },
    { label: "Target Launch Window", value: "February 2027 (market-dependent estimate)" },
    { label: "Reported Target Valuation", value: "~$5 billion (vs $7.5B 2021 private round)" },
    { label: "Price Band & Lot Size", value: "TBA (declared at RHP stage)" },
    { label: "Proposed Exchanges", value: "BSE & NSE (Mainboard)" },
  ],
  aboutParagraphs: [
    "Founded by Harshil Mathur and Shashank Kumar in Bengaluru, Razorpay builds full-stack online payment gateway APIs, RazorpayX business neobanking, POS hardware, payroll, and merchant tools across India.",
    "After shifting its domicile back to India and clearing confidential SEBI observations, Razorpay released its UDRHP-I in December 2026—detailing a ₹2,700 crore fresh capital raise alongside up to 30.64 crore shares in OFS.",
    "Proceeds from the fresh issue are earmarked for cloud infrastructure, AI payment tooling, international growth, and brand building.",
  ],
  strengths: [
    "Market-leading digital merchant payment gateway & RazorpayX business banking ecosystem.",
    "Substantial ₹2,700 crore fresh capital component dedicated to cloud & AI infrastructure rather than OFS alone.",
    "India reverse-flip completed cleanly with UDRHP-I disclosures now public ahead of ~Feb 2027 launch.",
  ],
  risks: [
    "Large OFS overhang (up to 30.64 crore shares by early investors like Tiger Global).",
    "Zero-MDR rules on UPI and competitive pressure from PhonePe, Pine Labs, Cashfree, and banks.",
    "RBI payment aggregator oversight and margin pressure on high-volume merchant acquiring.",
  ],
  registrar: {
    name: "BSE / Official RHP Registrar (TBA)",
    url: OFFICIAL_REGISTRARS.bse.url,
    steps: [
      "Wait for Razorpay Software Limited's final RHP announcement confirming price band and official registrar.",
      "Once bidding closes, verify allotment strictly via the RHP registrar or BSE India's application status page.",
    ],
  },
  faqs: [
    {
      q: "What is the latest update on the Razorpay IPO as of December 2026?",
      a: "Razorpay made its Updated Draft Red Herring Prospectus (UDRHP-I) public in December 2026, detailing a ₹2,700 crore fresh issue plus an OFS of up to 30.64 crore shares, targeting a potential ~February 2027 debut.",
    },
    {
      q: "Have Razorpay IPO dates and price band been announced?",
      a: "Not yet. The exact price band, lot size, and open/close bidding dates will only become official in the Red Herring Prospectus (RHP).",
    },
  ],
  relatedLinks: [
    { label: "PhonePe IPO Update", href: "/ipos/phonepe-ipo" },
    { label: "Zepto IPO Pipeline", href: "/ipos/zepto-ipo" },
    { label: "Reliance Jio Listing Recap", href: "/ipos/reliance-jio-ipo" },
    { label: "All Open & Upcoming IPOs", href: "/ipos" },
    { label: "Carlsberg India IPO (Open)", href: "/ipos/carlsberg-india-ipo" },
  ],
  datePublished: "2026-10-29",
  dateModified: "2026-12-18",
  headline: "Razorpay IPO: Dec 2026 Public UDRHP-I, ₹2,700 Cr Fresh Issue & Timeline",
  articleDescription:
    "Latest Razorpay IPO status as of Dec 2026: UDRHP-I public filing, ₹2,700 Cr fresh issue, OFS share count, ~$5B valuation & ~Feb 2027 target window.",
};

export default function RazorpayIpoPage() {
  return <IpoDetailPage data={DATA} />;
}
