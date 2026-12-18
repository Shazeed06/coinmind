import type { Metadata } from "next";
import { site } from "@/lib/site";
import { OFFICIAL_REGISTRARS } from "@/lib/ipo-data";
import IpoDetailPage, { type IpoPageConfig } from "@/components/IpoDetailPage";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: { absolute: "EAAA India Alternatives Share Price & IPO Recap: Listed ₹1,675, Now ~₹1,904 | CoinMind" },
  description:
    "EAAA India Alternatives (NSE: EDELALTS / BSE: 545008) listed 2 Nov 2026 at ₹1,673–₹1,675.50 vs ₹1,665 issue price. Trades ~₹1,904 in Dec 2026 after 5.5x subscription.",
  keywords: [
    "EAAA India Alternatives IPO",
    "EAAA India Alternatives share price",
    "EDELALTS share price",
    "Edelweiss Alternatives IPO listing price",
    "BSE 545008 share price",
  ],
  alternates: { canonical: `${site.url}/ipos/eaaa-india-alternatives-ipo` },
  openGraph: {
    locale: "en_IN",
    title: "EAAA India Alternatives IPO Recap: Listed Nov 2, Now ~₹1,904",
    description:
      "Edelweiss alternative asset arm listed at ₹1,675.50 (+0.6%) over ₹1,665 issue price and moved up to ~₹1,904 by mid-Dec 2026.",
    url: `${site.url}/ipos/eaaa-india-alternatives-ipo`,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: "EAAA India Alternatives (EDELALTS): Listing Price & Dec 2026 Price",
    description: "Issue ₹1,665, listed ₹1,675.50, mid-Dec 2026 ~₹1,904. Full subscription & registrar recap.",
    images: ["/opengraph-image"],
  },
};

const DATA: IpoPageConfig = {
  companyName: "EAAA India Alternatives",
  slug: "eaaa-india-alternatives-ipo",
  category: "Mainboard",
  status: "Listed",
  statusLabel: "Listed 2 Nov 2026 · NSE: EDELALTS",
  lastUpdated: "18 December 2026",
  h1: "EAAA India Alternatives IPO Recap: Listing Price & Current Share Price (~₹1,904)",
  subtitle:
    "Formerly Edelweiss Alternative Asset Advisors, EAAA India Alternatives listed on 2 November 2026 at ₹1,673–₹1,675.50 and has rallied ~14.4% above its ₹1,665 issue price to ~₹1,904.",
  quickAnswer:
    "EAAA India Alternatives Limited ran its ~₹1,200 crore 100% OFS IPO on 26–28 October 2026 at a ₹1,585–₹1,665 price band (~5.25x–5.51x total subscription, QIB 13.13x). It debuted on 2 November 2026 around ₹1,673–₹1,675.50 (+0.6%) under NSE: EDELALTS / BSE: 545008 and trades around ₹1,904 per share in mid-December 2026.",
  heroMetrics: [
    { label: "Final Issue Price", value: "₹1,665", hint: "Band ₹1,585 – ₹1,665" },
    { label: "Listing Price", value: "₹1,673–₹1,675.50", hint: "+0.6% debut (2 Nov 2026)" },
    { label: "Dec 2026 Price", value: "~₹1,904", hint: "+14.4% above issue", highlight: true },
    { label: "Subscription", value: "~5.51x", hint: "QIB 13.13x · NII 4.58x" },
  ],
  liveBanner: {
    badge: "Post-Listing Update",
    title: "NSE: EDELALTS · BSE: 545008 · Steady Post-Debut Gains",
    summary:
      "Despite a muted +0.6% debut on 2 November 2026, institutional conviction (13.13x QIB demand) supported post-listing accumulation up to ~₹1,904 by mid-December 2026.",
    ctaLabel: "MUFG Intime Archive",
    ctaHref: OFFICIAL_REGISTRARS.linkintime.url,
  },
  details: [
    { label: "Company Name", value: "EAAA India Alternatives Limited (Edelweiss Alternatives)" },
    { label: "IPO Window", value: "26 October – 28 October 2026" },
    { label: "Price Band & Final Price", value: "₹1,585 – ₹1,665 (Issued at ₹1,665, FV ₹5)" },
    { label: "Lot Size", value: "9 shares (₹14,985 retail min)" },
    { label: "Issue Size", value: "~₹1,200 crore (100% Offer for Sale)" },
    { label: "Subscription Breakdown", value: "Total ~5.25x–5.51x · QIB ~13.13x · NII ~4.58x · Retail ~1.03x" },
    { label: "Listing Date", value: "2 November 2026 (BSE & NSE)" },
    { label: "Listing Price", value: "₹1,673 – ₹1,675.50 (+0.48% to +0.63%)" },
    { label: "Exchange Tickers", value: "NSE: EDELALTS · BSE: 545008" },
    { label: "Mid-Dec 2026 Share Price", value: "Approximately ₹1,904 per share" },
  ],
  aboutParagraphs: [
    "EAAA India Alternatives Limited (formerly Edelweiss Alternative Asset Advisors) manages alternative investment funds focused on private credit, infrastructure, real assets, and special situations for domestic and global institutional clients.",
    "Operating an asset-light, fee-and-carry income model, EAAA delivered strong QIB appetite (13.13x) during its October 2026 issue despite broader caution around pure Offer for Sale deals.",
    "Following a flat debut at ₹1,675.50 on 2 November 2026, the stock gained steady ground in secondary trading toward ₹1,904.",
  ],
  strengths: [
    "Fast-growing private credit & real-assets alternative asset management franchise in India.",
    "Strong QIB subscription (13.13x) translated into resilient post-listing appreciation (~₹1,904 vs ₹1,665 issue).",
    "Fee-earning AUM visibility with institutional repeat-fund allocations.",
  ],
  risks: [
    "100% Offer for Sale meant proceeds went to selling Edelweiss group holders rather than company growth capex.",
    "Carry and performance-fee income can fluctuate across credit & exit cycles.",
    "Premium AMC valuation multiples depend on sustained fundraising velocity.",
  ],
  registrar: {
    name: "MUFG Intime India",
    url: OFFICIAL_REGISTRARS.linkintime.url,
    steps: [
      "EAAA India Alternatives is listed and trading under NSE: EDELALTS / BSE: 545008 since 2 Nov 2026.",
      "Past IPO application details remain accessible on MUFG Intime / BSE portals.",
    ],
  },
  faqs: [
    {
      q: "What was the EAAA India Alternatives IPO listing price and current price?",
      a: "It listed around ₹1,673–₹1,675.50 on 2 November 2026 (+0.6% vs ₹1,665 issue price) and trades near ₹1,904 per share in mid-December 2026.",
    },
    {
      q: "What is the NSE symbol and BSE code for EAAA India Alternatives?",
      a: "Shares trade under NSE symbol EDELALTS and BSE scrip code 545008.",
    },
    {
      q: "How much was EAAA India Alternatives IPO subscribed?",
      a: "Overall subscription finished around 5.25x–5.51x, led by ~13.13x QIB, ~4.58x NII, and ~1.03x retail demand.",
    },
  ],
  relatedLinks: [
    { label: "SFC Environmental (Listed)", href: "/ipos/sfc-environmental-technologies-ipo" },
    { label: "NSE Share Price & Listing", href: "/ipos/nse-ipo" },
    { label: "Reliance Jio Listing Recap", href: "/ipos/reliance-jio-ipo" },
    { label: "All Open & Upcoming IPOs", href: "/ipos" },
    { label: "Carlsberg India IPO (Open)", href: "/ipos/carlsberg-india-ipo" },
  ],
  datePublished: "2026-10-25",
  dateModified: "2026-12-18",
  headline: "EAAA India Alternatives (EDELALTS) IPO Recap: ₹1,675.50 Debut to ~₹1,904",
  articleDescription:
    "Updated EAAA India Alternatives post-listing performance: Oct 2026 subscription (5.51x), Nov 2 listing at ₹1,675.50, and ~₹1,904 Dec 2026 share price.",
};

export default function EaaaIpoPage() {
  return <IpoDetailPage data={DATA} />;
}
