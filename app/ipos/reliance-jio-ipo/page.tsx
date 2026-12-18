import type { Metadata } from "next";
import { site } from "@/lib/site";
import { OFFICIAL_REGISTRARS } from "@/lib/ipo-data";
import IpoDetailPage, { type IpoPageConfig } from "@/components/IpoDetailPage";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: { absolute: "Reliance Jio IPO: Listing Price ₹1,358, Current Share Price & Recap | CoinMind" },
  description:
    "Jio Platforms (Reliance Jio) IPO listed 28 Oct 2026 on NSE (JPL) & BSE (545004) at ₹1,358 (+21.36% over ₹1,119 issue price). Check Dec 2026 share price (~₹1,360–₹1,380) & details.",
  keywords: [
    "Reliance Jio IPO",
    "Jio Platforms IPO",
    "Jio IPO listing price",
    "Jio Platforms share price",
    "Jio IPO date",
    "Jio IPO issue price",
    "JPL NSE share price",
  ],
  alternates: { canonical: `${site.url}/ipos/reliance-jio-ipo` },
  openGraph: {
    locale: "en_IN",
    title: "Reliance Jio Platforms (JPL) IPO: Listing Gain, Current Share Price & Review",
    description:
      "Reliance Jio listed Oct 28, 2026 at ₹1,358 vs ₹1,119 issue price (~₹30,213 Cr fresh issue). Check Dec 2026 share price & KFintech allotment guide.",
    url: `${site.url}/ipos/reliance-jio-ipo`,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Reliance Jio IPO: Listed ₹1,358 (+21.4%) · Current Share Price",
    description: "Jio Platforms (NSE: JPL / BSE: 545004) listing recap, issue price ₹1,119 & Dec 2026 trading range.",
    images: ["/opengraph-image"],
  },
};

const DATA: IpoPageConfig = {
  companyName: "Reliance Jio Platforms",
  slug: "reliance-jio-ipo",
  category: "Mainboard",
  status: "Listed",
  statusLabel: "Listed 28 Oct 2026 · NSE: JPL / BSE: 545004",
  lastUpdated: "18 December 2026",
  h1: "Reliance Jio Platforms IPO: Listing Price, Current Share Price & Full Recap",
  subtitle:
    "India's landmark ~₹30,213 crore 100% fresh issue by Jio Platforms Limited debuted on NSE and BSE on 28 October 2026 at ₹1,358 per share (+21.36% over its ₹1,119 issue price).",
  quickAnswer:
    "Jio Platforms Limited (Reliance Jio) completed its IPO on 21–23 October 2026 at a final issue price of ₹1,119 (upper end of ₹1,065–₹1,119) via a ~₹30,213 crore 100% fresh issue. It listed on 28 October 2026 at ₹1,358 on BSE (+21.36%) under NSE symbol JPL / BSE code 545004, and trades around ₹1,360–₹1,380 in mid-December 2026.",
  heroMetrics: [
    { label: "Final Issue Price", value: "₹1,119", hint: "Band ₹1,065 – ₹1,119" },
    { label: "Listing Price (BSE)", value: "₹1,358", hint: "+21.36% on 28 Oct 2026" },
    { label: "Dec 2026 Price", value: "~₹1,360–₹1,380", hint: "Period high ~₹1,489.70", highlight: true },
    { label: "Issue Size", value: "~₹30,213 Cr", hint: "100% Fresh · NSE: JPL" },
  ],
  liveBanner: {
    badge: "Post-Listing Update",
    title: "NSE: JPL · BSE: 545004 · Holding ~22% Above Issue Price",
    summary:
      "After surging +21.36% on its 28 October 2026 debut and touching a post-listing high near ₹1,489.70, Jio Platforms shares continue to trade steadily near ₹1,360–₹1,380 in mid-December 2026.",
    ctaLabel: "Verify KFintech Archive",
    ctaHref: OFFICIAL_REGISTRARS.kfintech.url,
  },
  details: [
    { label: "Company Name", value: "Jio Platforms Limited (Reliance Industries subsidiary)" },
    { label: "DRHP & SEBI Clearance", value: "DRHP filed 19 June 2026 · SEBI letter 28 August 2026" },
    { label: "IPO Bidding Window", value: "21 October – 23 October 2026" },
    { label: "Price Band & Issue Price", value: "₹1,065 – ₹1,119 (Final: ₹1,119 / share, FV ₹10)" },
    { label: "Issue Structure", value: "~₹30,187–₹30,213 crore (100% Fresh Issue up to 27 Cr shares)" },
    { label: "Basis of Allotment", value: "26 October 2026 (Registrar: KFintech)" },
    { label: "Listing Date", value: "28 October 2026 (NSE & BSE)" },
    { label: "Listing Debut Price", value: "₹1,358.00 (+21.36% listing gain on BSE)" },
    { label: "Exchange Tickers", value: "NSE: JPL · BSE: 545004" },
    { label: "Mid-Dec 2026 Trading Range", value: "Approximately ₹1,360 – ₹1,380 per share" },
  ],
  timeline: [
    { stage: "DRHP Filed with SEBI", date: "19 Jun 2026", note: "Formal public filing" },
    { stage: "SEBI Observation Letter", date: "28 Aug 2026", note: "Regulatory clearance" },
    { stage: "IPO Bidding Window", date: "21–23 Oct 2026", note: "₹1,065–₹1,119 band" },
    { stage: "Basis of Allotment", date: "26 Oct 2026", note: "Handled via KFintech" },
    { stage: "NSE & BSE Listing", date: "28 Oct 2026", note: "Listed at ₹1,358 (+21.36%)" },
  ],
  aboutParagraphs: [
    "Jio Platforms Limited is India's largest telecom and digital connectivity ecosystem, anchored by 4G/5G wireless mobility, JioFiber, JioAirFiber fixed wireless access, enterprise cloud solutions, and digital content platforms.",
    "Following its June 2026 DRHP filing and August 2026 SEBI clearance, Reliance structured the ~₹30,213 crore public issue purely as a fresh issue of equity shares (zero OFS), reinforcing infrastructure, AI platform, and 5G network growth.",
    "Since listing at ₹1,358 on 28 October 2026, shares have maintained institutional support above the ₹1,119 issue price across late Q4 2026.",
  ],
  strengths: [
    "India's largest telecom & wireless data market share spanning 5G mobility and JioAirFiber broadband.",
    "100% Fresh Issue retained all ~₹30,213 crore within the company for network, spectrum, and AI ecosystem scale.",
    "Resilient post-listing trading performance (~₹1,360–₹1,380 in Dec 2026 vs ₹1,119 IPO issue price).",
    "Structural tariff-hike and ARPU expansion tailwinds combined with enterprise digital revenue.",
  ],
  risks: [
    "Elevated 5G spectrum obligations, network depreciation, and sustained telecom capex requirements.",
    "Intense three-player competition with Bharti Airtel and Vodafone Idea under TRAI regulatory oversight.",
    "Large post-listing market capitalization requires steady quarterly ARPU and JioAirFiber subscriber execution.",
  ],
  registrar: {
    name: "KFin Technologies (KFintech)",
    url: OFFICIAL_REGISTRARS.kfintech.url,
    steps: [
      "Allotment was finalized on 26 October 2026; investors holding shares trade live under NSE: JPL / BSE: 545004.",
      "Historical allotment lookup records remain queryable via KFintech or BSE India's application portal.",
      "See our dedicated Jio Allotment Status & Jio GMP Recap guides linked below for full details.",
    ],
  },
  faqs: [
    {
      q: "Is the Reliance Jio IPO already listed and what is its current share price?",
      a: "Yes. Jio Platforms Limited listed on NSE (JPL) and BSE (545004) on 28 October 2026 at ₹1,358 (+21.36% over its ₹1,119 issue price) and trades around ₹1,360–₹1,380 in mid-December 2026.",
    },
    {
      q: "What was the Reliance Jio IPO issue price and total size?",
      a: "The final issue price was ₹1,119 per share (upper end of the ₹1,065–₹1,119 band) for a ~₹30,213 crore 100% fresh issue.",
    },
    {
      q: "Can new investors buy Jio Platforms shares now?",
      a: "Yes, since Jio Platforms is already listed, investors can buy or sell shares directly on NSE (ticker: JPL) and BSE (scrip code: 545004) through any Demat broker during market hours.",
    },
  ],
  relatedLinks: [
    { label: "Jio Allotment Guide", href: "/ipos/jio-ipo-allotment-status" },
    { label: "Jio GMP vs Listing Recap", href: "/ipos/jio-ipo-gmp-today" },
    { label: "NSE Share Price & Listing", href: "/ipos/nse-ipo" },
    { label: "All Open & Upcoming IPOs", href: "/ipos" },
    { label: "Carlsberg India IPO (Open)", href: "/ipos/carlsberg-india-ipo" },
    { label: "SIP Calculator", href: "/calculators/sip" },
  ],
  datePublished: "2026-09-16",
  dateModified: "2026-12-18",
  headline: "Reliance Jio Platforms (JPL) IPO: Listing Price ₹1,358 & Dec 2026 Share Price",
  articleDescription:
    "Verified Jio Platforms IPO recap: ₹1,119 issue price, ₹1,358 (+21.36%) Oct 28 BSE/NSE debut, NSE ticker JPL, and ~₹1,360–₹1,380 Dec 2026 share price.",
};

export default function RelianceJioIpoPage() {
  return <IpoDetailPage data={DATA} />;
}
