import type { Metadata } from "next";
import { site } from "@/lib/site";
import { OFFICIAL_REGISTRARS } from "@/lib/ipo-data";
import IpoDetailPage, { type IpoPageConfig } from "@/components/IpoDetailPage";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: { absolute: "SS Retail Share Price & IPO Recap: Listed ₹639.10 (+50.7%), Now ~₹634–₹652 | CoinMind" },
  description:
    "SS Retail Limited (NSE: SSRETAIL / BSE: 544934) listed 23 Sep 2026 at ₹639.05–₹639.10 (+50.7% vs ₹424 issue price). Trades ~₹634–₹652 in Dec 2026; registrar KFintech.",
  keywords: [
    "SS Retail IPO",
    "SSRETAIL share price",
    "SS Retail share price",
    "SS Retail IPO listing price",
    "BSE 544934 share price",
  ],
  alternates: { canonical: `${site.url}/ipos/ss-retail-ipo` },
  openGraph: {
    locale: "en_IN",
    title: "SS Retail (SSRETAIL) IPO Recap: Listed ₹639.10 (+50.7%) vs ₹424 Issue",
    description:
      "Subscribed ~108x in Sep 2026 and listed at ₹639.10; holds steady around ₹634–₹652 in mid-Dec 2026.",
    url: `${site.url}/ipos/ss-retail-ipo`,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: "SS Retail (SSRETAIL): Listed ₹639.10 (+50.7%) & Dec Price",
    description: "Issue ₹424, listing ₹639.10, mid-Dec 2026 ~₹634–₹652. Registrar KFintech.",
    images: ["/opengraph-image"],
  },
};

const DATA: IpoPageConfig = {
  companyName: "SS Retail",
  slug: "ss-retail-ipo",
  category: "SME",
  status: "Listed",
  statusLabel: "Listed 23 Sep 2026 · NSE: SSRETAIL",
  lastUpdated: "18 December 2026",
  h1: "SS Retail IPO Recap: Listed ₹639.10 (+50.7%) & Dec 2026 Share Price",
  subtitle:
    "Following >100x overall subscription in September 2026, SS Retail delivered a +50.7% listing gain at ₹639.10 and continues trading around ₹634–₹652 in mid-December 2026.",
  quickAnswer:
    "SS Retail Limited opened from 16–18 September 2026 at ₹403–₹424 per share (~₹148 Cr issue). Listed on 23 September 2026 at ₹639.05–₹639.10 (+50.7% over ₹424), it trades under NSE: SSRETAIL / BSE: 544934 (ISIN INE1EQW01028) around ₹634–₹652 in mid-December 2026 with KFin Technologies as registrar.",
  heroMetrics: [
    { label: "Final Issue Price", value: "₹424", hint: "Band ₹403 – ₹424" },
    { label: "Listing Price", value: "₹639.10", hint: "+50.7% on 23 Sep 2026" },
    { label: "Dec 2026 Price", value: "~₹634–₹652", hint: "Holding listing gains", highlight: true },
    { label: "Exchanges / RTA", value: "SSRETAIL", hint: "BSE 544934 · KFintech" },
  ],
  liveBanner: {
    badge: "Post-Listing Update",
    title: "NSE: SSRETAIL · BSE: 544934 · Trading ~₹634–₹652",
    summary:
      "After surging over 50% on its 23 September 2026 debut at ₹639.10, SS Retail has held nearly all of its listing gains through Q4 2026.",
    ctaLabel: "KFintech Portal",
    ctaHref: OFFICIAL_REGISTRARS.kfintech.url,
  },
  details: [
    { label: "Company Name", value: "SS Retail Limited" },
    { label: "IPO Window", value: "16 September – 18 September 2026" },
    { label: "Price Band & Issue Price", value: "₹403 – ₹424 per share (Issued at ₹424)" },
    { label: "Listing Date & Debut", value: "23 September 2026 at ₹639.05 – ₹639.10 (+50.7%)" },
    { label: "Subscription", value: "~103x–108x overall" },
    { label: "Exchange Tickers", value: "NSE: SSRETAIL · BSE: 544934" },
    { label: "ISIN", value: "INE1EQW01028" },
    { label: "Mid-Dec 2026 Price Range", value: "Approximately ₹634 – ₹652 per share" },
    { label: "Registrar (RTA)", value: "KFin Technologies Ltd. (Hyderabad)" },
  ],
  aboutParagraphs: [
    "SS Retail Limited executed one of September 2026's standout small-to-mid retail debuts, drawing over 100x overall demand across QIB, HNI, and retail categories.",
    "Since listing at ₹639.10 on 23 September 2026, the stock has traded stably near its listing band around ₹634–₹652 under NSE symbol SSRETAIL and BSE code 544934.",
  ],
  strengths: [
    "Delivered +50.7% listing pop (₹639.10 vs ₹424) backed by >100x subscription appetite.",
    "Retained initial debut gains consistently through mid-December 2026 (~₹634–₹652).",
    "Dual-listed discoverability under NSE: SSRETAIL and BSE: 544934.",
  ],
  risks: [
    "Lower float and SME/small-cap trading liquidity can amplify intraday bid-ask spreads.",
    "Retail consumption slowdown or margin compression could test post-IPO valuation multiples.",
  ],
  registrar: {
    name: "KFin Technologies (KFintech)",
    url: OFFICIAL_REGISTRARS.kfintech.url,
    steps: [
      "SS Retail shares trade on NSE (SSRETAIL) and BSE (544934) since 23 Sep 2026.",
      "Shareholder and legacy allotment records are maintained by KFin Technologies Ltd.",
    ],
  },
  faqs: [
    {
      q: "What was SS Retail IPO listing price and current price?",
      a: "It listed at ₹639.05–₹639.10 on 23 September 2026 (+50.7% over its ₹424 issue price) and trades around ₹634–₹652 in mid-December 2026.",
    },
    {
      q: "What is SS Retail's NSE symbol, BSE code, and registrar?",
      a: "NSE symbol is SSRETAIL, BSE code is 544934 (ISIN INE1EQW01028), and the registrar is KFin Technologies Ltd.",
    },
  ],
  relatedLinks: [
    { label: "Mainboard vs SME IPO", href: "/ipos/mainboard-vs-sme-ipo" },
    { label: "SME IPO Guide", href: "/ipos/sme-ipo" },
    { label: "All Open & Upcoming IPOs", href: "/ipos" },
    { label: "Anjali Labtech IPO (Open)", href: "/ipos/anjali-labtech-ipo" },
  ],
  datePublished: "2026-09-18",
  dateModified: "2026-12-18",
  headline: "SS Retail (SSRETAIL): Listed ₹639.10 (+50.7%) & Dec 2026 Share Price",
  articleDescription:
    "SS Retail IPO & share price update: ₹424 issue price, ₹639.10 Sep 23 listing, NSE: SSRETAIL / BSE: 544934, and ~₹634–₹652 Dec 2026 trading.",
};

export default function SsRetailIpoPage() {
  return <IpoDetailPage data={DATA} />;
}
