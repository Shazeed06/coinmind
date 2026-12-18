import type { Metadata } from "next";
import { site } from "@/lib/site";
import { OFFICIAL_REGISTRARS } from "@/lib/ipo-data";
import IpoDetailPage, { type IpoPageConfig } from "@/components/IpoDetailPage";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: { absolute: "OYO IPO (PRISM) 2026: Listing Date, Price Band ₹12–₹13 & Review | CoinMind" },
  description:
    "OYO (Oravel Stays / PRISM) IPO Dec 2026: ₹3,350 Cr 100% fresh issue at ₹12–₹13 (1,153 shares), closed ~1.89x (Retail ~2.64x), allotment Dec 16, listing Dec 18 (PRISMOYO).",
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
    title: "OYO (PRISM) IPO: ₹3,350 Cr Fresh Issue Listing 18 Dec 2026",
    description:
      "Oravel Stays (OYO / PRISM) IPO ran Dec 11–15 at ₹12–₹13 (~1.89x subscribed). Allotment Dec 16 & BSE/NSE listing Dec 18 under PRISMOYO.",
    url: `${site.url}/ipos/oyo-ipo`,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: "OYO (PRISM) IPO: Price Band ₹12–₹13 & Dec 18 Listing",
    description: "Check final subscription (~1.89x), MUFG Intime allotment & PRISMOYO BSE/NSE listing details.",
    images: ["/opengraph-image"],
  },
};

const DATA: IpoPageConfig = {
  companyName: "OYO (Oravel Stays / PRISM)",
  slug: "oyo-ipo",
  category: "Mainboard",
  status: "Allotment Out",
  statusLabel: "Allotment Out · Listing 18 Dec 2026",
  lastUpdated: "18 December 2026",
  h1: "OYO IPO (PRISM): Price Band ₹12–₹13, Allotment & Dec 18 Listing",
  subtitle:
    "Oravel Stays Limited (corporate brand PRISM; consumer brand OYO) completed its ₹3,350 crore fresh IPO on 15 December 2026 ahead of its BSE and NSE debut on 18 December.",
  quickAnswer:
    "OYO's parent entity Oravel Stays (PRISM) closed its ₹3,350 crore 100% fresh issue on 15 December 2026 with ~1.89x overall subscription (Retail ~2.64x) at a ₹12–₹13 price band (1,153-share lot = ₹14,989). Basis of allotment was finalized on 16 December via MUFG Intime, with shares debuting on 18 December 2026 under PRISMOYO (BSE: 545069).",
  heroMetrics: [
    { label: "Price Band", value: "₹12 – ₹13", hint: "Face value ₹1 / share" },
    { label: "Lot Size / Min Bid", value: "1,153 Shares", hint: "₹14,989 at ₹13" },
    { label: "Issue Size", value: "₹3,350 Cr", hint: "100% Fresh Issue (No OFS)" },
    { label: "Final Sub / Listing", value: "~1.89x · 18 Dec", hint: "GMP ~₹0–₹0.45 · PRISMOYO", highlight: true },
  ],
  liveBanner: {
    badge: "Listing Day · Dec 18",
    title: "Allotment Finalized · Debuts Under Ticker PRISMOYO",
    summary:
      "Allotment was finalized on 16 December 2026 via MUFG Intime, and refunds/Demat credits completed by 17 December. Unofficial pre-listing GMP remained flat (~₹0 to ₹0.45), reflecting cautious debut pricing expectations.",
    ctaLabel: "Verify MUFG Intime Status",
    ctaHref: OFFICIAL_REGISTRARS.linkintime.url,
  },
  details: [
    { label: "Issuer & Brand", value: "Oravel Stays Limited (Corporate: PRISM · Consumer: OYO)" },
    { label: "Bidding Window", value: "11 December – 15 December 2026" },
    { label: "Price Band", value: "₹12 – ₹13 per equity share (Face Value ₹1)" },
    { label: "Lot Size", value: "1,153 shares (₹14,989 at upper band)" },
    { label: "Total Issue Size", value: "₹3,350 crore (100% Fresh Issue)" },
    { label: "Final Subscription", value: "~1.89x overall (Retail ~2.64x)" },
    { label: "Basis of Allotment", value: "16 December 2026 (Finalized)" },
    { label: "Listing Date & Ticker", value: "18 December 2026 · PRISMOYO (BSE: 545069)" },
    { label: "Official Registrar", value: "MUFG Intime India Pvt. Ltd." },
  ],
  timeline: [
    { stage: "IPO Open Date", date: "11 Dec 2026", note: "Anchor preceded main bidding" },
    { stage: "IPO Close Date", date: "15 Dec 2026", note: "Closed ~1.89x subscribed" },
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
    "Steady retail appetite pushed the retail book to ~2.64x while overall subscription settled near 1.89x.",
  ],
  strengths: [
    "100% Fresh Issue (₹3,350 Cr) channelled directly toward debt reduction and core platform liquidity.",
    "Broad brand recognition across budget hospitality and vacation-home distribution in India and abroad.",
    "Reset ₹12–₹13 per share pricing broadened retail access (Retail category subscribed ~2.64x).",
  ],
  risks: [
    "Flat pre-listing GMP (~₹0 to ₹0.45) signals muted near-term listing pop expectations.",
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
      q: "What is OYO (Oravel Stays / PRISM) IPO price band and lot size?",
      a: "The final price band was ₹12 to ₹13 per share with a lot size of 1,153 shares (₹14,989 at the upper ₹13 price).",
    },
    {
      q: "When is the OYO IPO listing date and stock symbol?",
      a: "Shares debut on BSE and NSE on 18 December 2026 under ticker PRISMOYO (BSE scrip code 545069), after 16 December allotment finalization.",
    },
    {
      q: "How much was OYO IPO subscribed?",
      a: "The ₹3,350 crore 100% fresh issue closed on 15 December 2026 with roughly 1.89x overall subscription and ~2.64x retail subscription.",
    },
    {
      q: "Who is the registrar for OYO / Oravel Stays IPO?",
      a: "MUFG Intime India Pvt. Ltd. (formerly Link Intime India) is the official registrar for basis of allotment checks.",
    },
  ],
  relatedLinks: [
    { label: "All Open & Upcoming IPOs", href: "/ipos" },
    { label: "Carlsberg India IPO (Open)", href: "/ipos/carlsberg-india-ipo" },
    { label: "Anjali Labtech IPO (Open)", href: "/ipos/anjali-labtech-ipo" },
    { label: "NSE Share Price & Listing", href: "/ipos/nse-ipo" },
    { label: "Reliance Jio Listing Recap", href: "/ipos/reliance-jio-ipo" },
    { label: "Allotment Check Guide", href: "/ipos/ipo-allotment-status" },
  ],
  datePublished: "2026-09-16",
  dateModified: "2026-12-18",
  headline: "OYO (Oravel Stays / PRISM) IPO: ₹12–₹13 Price Band, ~1.89x Sub & Dec 18 Listing",
  articleDescription:
    "Updated OYO (PRISM) IPO recap: ₹3,350 Cr fresh issue closed Dec 15, allotment Dec 16 via MUFG Intime, listing Dec 18 under PRISMOYO.",
};

export default function OyoIpoPage() {
  return <IpoDetailPage data={DATA} />;
}
