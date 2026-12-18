import type { Metadata } from "next";
import { site } from "@/lib/site";
import { OFFICIAL_REGISTRARS } from "@/lib/ipo-data";
import IpoDetailPage, { type IpoPageConfig } from "@/components/IpoDetailPage";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: { absolute: "NTPC Green Energy Share Price & IPO Recap: ~₹80 vs ₹108 Issue | CoinMind" },
  description:
    "NTPC Green Energy Ltd (NSE: NTPCGREEN / BSE: 544289) listed 27 Nov 2024 at ₹108 issue price. Dec 2026 share price ~₹79.85–₹80.34 (52W: ₹79–₹120, MCap ~₹67,697 Cr).",
  keywords: [
    "NTPC Green Energy IPO",
    "NTPCGREEN share price",
    "NTPC Green share price",
    "NTPC Green Energy BSE 544289",
    "NTPC Green IPO issue price",
  ],
  alternates: { canonical: `${site.url}/ipos/ntpc-green-energy-ipo` },
  openGraph: {
    locale: "en_IN",
    title: "NTPC Green Energy (NTPCGREEN): Dec 2026 Share Price & Nov 2024 IPO Recap",
    description:
      "₹10,000 Cr 100% fresh renewable PSU IPO listed Nov 27, 2024 at ₹108 issue price. Check Dec 2026 trading levels (~₹80), 52-week range & KFintech details.",
    url: `${site.url}/ipos/ntpc-green-energy-ipo`,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: "NTPC Green Energy (NTPCGREEN): Dec 2026 Price & IPO Recap",
    description: "Issue ₹108 (Nov 2024), Dec 2026 price ~₹79.85–₹80.34, MCap ~₹67,697 Cr.",
    images: ["/opengraph-image"],
  },
};

const DATA: IpoPageConfig = {
  companyName: "NTPC Green Energy",
  slug: "ntpc-green-energy-ipo",
  category: "Mainboard",
  status: "Listed",
  statusLabel: "Listed 27 Nov 2024 · NSE: NTPCGREEN",
  lastUpdated: "18 December 2026",
  h1: "NTPC Green Energy Share Price & IPO Recap: ~₹80 vs ₹108 Issue Price",
  subtitle:
    "NTPC's ₹10,000 crore renewable PSU arm listed on 27 November 2024 at a ₹108 issue price and trades near ₹79.85–₹80.34 in mid-December 2026 (market cap ~₹67,697 crore).",
  quickAnswer:
    "NTPC Green Energy Limited (NSE: NTPCGREEN, BSE: 544289) completed its ₹10,000 crore 100% fresh issue from 19–22 November 2024 at ₹102–₹108 per share (138-share lot) and listed on 27 November 2024. In mid-December 2026, the stock hovers near ₹79.85–₹80.34 against a 52-week range of ₹79.00–₹120.00.",
  heroMetrics: [
    { label: "2024 Issue Price", value: "₹108", hint: "Band ₹102–₹108 · Lot 138" },
    { label: "Dec 2026 Price", value: "~₹79.85–₹80.34", hint: "52W range ₹79 – ₹120", highlight: true },
    { label: "Market Cap", value: "~₹67,697 Cr", hint: "Listed 27 Nov 2024" },
    { label: "Tickers / RTA", value: "NTPCGREEN", hint: "BSE 544289 · KFintech" },
  ],
  liveBanner: {
    badge: "Post-Listing Update",
    title: "NSE: NTPCGREEN · BSE: 544289 · Trading Near 52-Week Support",
    summary:
      "After listing in November 2024 at a ~3.2% gain above ₹108 and rallying earlier in its cycle up to ₹120 on a 52-week basis, shares consolidated around ₹79.85–₹80.34 in mid-December 2026.",
    ctaLabel: "KFintech Portal",
    ctaHref: OFFICIAL_REGISTRARS.kfintech.url,
  },
  details: [
    { label: "Company Name", value: "NTPC Green Energy Limited (NGEL)" },
    { label: "Parent Entity", value: "NTPC Limited (Ministry of Power CPSU)" },
    { label: "IPO Window", value: "19 November – 22 November 2024" },
    { label: "IPO Listing Date", value: "27 November 2024 (NSE & BSE)" },
    { label: "IPO Issue Price & Lot", value: "₹102 – ₹108 (Final ₹108) · 138 shares (₹14,904)" },
    { label: "Issue Size", value: "₹10,000 crore (100% Fresh Issue, zero OFS)" },
    { label: "Exchange Tickers", value: "NSE: NTPCGREEN · BSE: 544289" },
    { label: "Mid-Dec 2026 Share Price", value: "Approximately ₹79.85 – ₹80.34" },
    { label: "52-Week Range (Dec 2026)", value: "₹79.00 (Low) – ₹120.00 (High)" },
    { label: "Market Capitalization", value: "Approximately ₹67,697 crore" },
    { label: "Registrar (RTA)", value: "KFin Technologies Limited" },
  ],
  aboutParagraphs: [
    "NTPC Green Energy Limited is the renewable energy subsidiary of CPSU major NTPC Limited, developing and operating utility-scale solar and wind generation assets backed by long-term Power Purchase Agreements (PPAs).",
    "Its landmark ₹10,000 crore all-fresh IPO in November 2024 funded clean capacity buildout across India's utility renewable grid.",
    "Two years post-listing, shares trade around ₹79.85–₹80.34 (~₹67,697 crore market cap) in December 2026, offering an instructive reminder that even marquee PSU debuts go through multi-quarter valuation consolidation.",
  ],
  strengths: [
    "Backed by Maharatna parent NTPC Limited with sovereign-grade counterparty credit profile and scale.",
    "Long-term utility PPAs across utility-scale solar and wind projects provide multi-year cash-flow visibility.",
    "100% Fresh Issue structure dedicated entirely to clean-energy capacity growth.",
  ],
  risks: [
    "Trading ~25% below its ₹108 Nov 2024 issue price near ₹80 highlights sensitivity to renewable execution timelines and multiples.",
    "High project capital intensity, grid-connectivity bottlenecks, and state DISCOM payment cycles.",
    "Interest-rate movements directly affect leveraged clean-energy project IRRs.",
  ],
  registrar: {
    name: "KFin Technologies (KFintech)",
    url: OFFICIAL_REGISTRARS.kfintech.url,
    steps: [
      "NTPCGREEN is already listed on NSE and BSE (544289) since 27 November 2024.",
      "Shareholder registry and corporate action queries are managed by KFin Technologies Ltd.",
    ],
  },
  faqs: [
    {
      q: "What is NTPC Green Energy share price in December 2026?",
      a: "As of mid-December 2026, NTPCGREEN trades around ₹79.85–₹80.34 on NSE/BSE (52-week range ₹79–₹120, market cap ~₹67,697 crore).",
    },
    {
      q: "When was the NTPC Green Energy IPO and at what price?",
      a: "NTPC Green Energy's ₹10,000 crore IPO ran from 19–22 November 2024 at a ₹102–₹108 price band (lot size 138 shares) and listed on 27 November 2024.",
    },
  ],
  relatedLinks: [
    { label: "Reliance Jio Listing Recap", href: "/ipos/reliance-jio-ipo" },
    { label: "NSE Share Price & Listing", href: "/ipos/nse-ipo" },
    { label: "All Open & Upcoming IPOs", href: "/ipos" },
    { label: "Sagar Defence IPO (22–24 Dec)", href: "/ipos/sagar-defence-engineering-ipo" },
    { label: "SIP Return Calculator", href: "/calculators/sip" },
  ],
  datePublished: "2024-11-27",
  dateModified: "2026-12-18",
  headline: "NTPC Green Energy (NTPCGREEN): Dec 2026 Share Price (~₹80) & IPO Recap",
  articleDescription:
    "NTPC Green Energy share price update (Dec 2026 ~₹79.85–₹80.34 vs ₹108 Nov 2024 IPO issue price), NSE: NTPCGREEN / BSE: 544289 & KFintech details.",
};

export default function NtpcGreenEnergyIpoPage() {
  return <IpoDetailPage data={DATA} />;
}
