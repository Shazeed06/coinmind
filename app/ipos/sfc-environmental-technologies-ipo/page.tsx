import type { Metadata } from "next";
import { site } from "@/lib/site";
import { OFFICIAL_REGISTRARS } from "@/lib/ipo-data";
import IpoDetailPage, { type IpoPageConfig } from "@/components/IpoDetailPage";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: { absolute: "SFC Environmental Tech Share Price & IPO Recap: Listed ₹355.10, Now ~₹465+ | CoinMind" },
  description:
    "SFC Environmental Technologies (NSE: SFCTECH) listed 3 Nov 2026 at ₹355.10 (+7.61% over ₹330 issue price). Trades ~₹465–₹478 in Dec 2026. Check full IPO & registrar details.",
  keywords: [
    "SFC Environmental Technologies IPO",
    "SFCTECH share price",
    "SFC Environmental share price",
    "SFC Environmental IPO listing price",
  ],
  alternates: { canonical: `${site.url}/ipos/sfc-environmental-technologies-ipo` },
  openGraph: {
    locale: "en_IN",
    title: "SFC Environmental (SFCTECH) IPO Recap: Listed ₹355.10, Now ~₹465–₹478",
    description:
      "Water & wastewater specialist listed Nov 3, 2026 at ₹355.10 (+7.6%) and climbed above ₹465 in Dec 2026.",
    url: `${site.url}/ipos/sfc-environmental-technologies-ipo`,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: "SFC Environmental (SFCTECH): Listed ₹355.10, Now ~₹465–₹478",
    description: "Post-listing recap: issue ₹330, debut ₹355.10, Dec 2026 price ~₹465–₹478.",
    images: ["/opengraph-image"],
  },
};

const DATA: IpoPageConfig = {
  companyName: "SFC Environmental Technologies",
  slug: "sfc-environmental-technologies-ipo",
  category: "Mainboard",
  status: "Listed",
  statusLabel: "Listed 3 Nov 2026 · NSE: SFCTECH",
  lastUpdated: "18 December 2026",
  h1: "SFC Environmental Technologies IPO Recap: Listed ₹355.10, Now ~₹465–₹478",
  subtitle:
    "Wastewater treatment leader SFC Environmental Technologies listed at ₹355.10 (+7.61%) on 3 November 2026 and has climbed more than 40% above its ₹330 issue price.",
  quickAnswer:
    "SFC Environmental Technologies ran its ₹667.53 crore IPO from 27–29 October 2026 at ₹313–₹330 per share (45-share lot). Listed on 3 November 2026 at ₹355.10 (+7.61% over ₹330) under NSE ticker SFCTECH, the stock trades around ₹465–₹478 in mid-December 2026.",
  heroMetrics: [
    { label: "Final Issue Price", value: "₹330", hint: "Band ₹313 – ₹330" },
    { label: "Listing Price", value: "₹355.10", hint: "+7.61% debut (3 Nov 2026)" },
    { label: "Dec 2026 Price", value: "~₹465–₹478", hint: "+41%–45% vs issue price", highlight: true },
    { label: "NSE Symbol", value: "SFCTECH", hint: "Registrar: MUFG Intime" },
  ],
  liveBanner: {
    badge: "Post-Listing Update",
    title: "NSE: SFCTECH · Up Over 40% From ₹330 IPO Price",
    summary:
      "After listing cleanly at ₹355.10 on 3 November 2026, sustained water-infra & ESG demand propelled SFCTECH into the ₹465–₹478 range by mid-December 2026.",
    ctaLabel: "MUFG Intime Portal",
    ctaHref: OFFICIAL_REGISTRARS.linkintime.url,
  },
  details: [
    { label: "Company Name", value: "SFC Environmental Technologies Limited" },
    { label: "IPO Window", value: "27 October – 29 October 2026" },
    { label: "Price Band & Issue Price", value: "₹313 – ₹330 (Issued at ₹330, Face Value ₹2)" },
    { label: "Lot Size", value: "45 shares (₹14,850 retail min)" },
    { label: "Issue Mix", value: "₹667.53 crore (₹150 Cr Fresh + ₹517.53 Cr OFS)" },
    { label: "Listing Date & Debut", value: "3 November 2026 at ₹355.10 (+7.61%)" },
    { label: "NSE Symbol", value: "SFCTECH" },
    { label: "Mid-Dec 2026 Price", value: "Approximately ₹465 – ₹478 per share" },
    { label: "Official Registrar", value: "MUFG Intime India Pvt. Ltd." },
  ],
  aboutParagraphs: [
    "SFC Environmental Technologies engineers water and municipal wastewater treatment plants, holding a commanding domestic share in Sequencing Batch Reactor (SBR) wastewater treatment systems.",
    "Backed by policy mandates such as urban sewage remediation, Namami Gange, and industrial ESG water reuse, its ₹667.53 crore IPO debuted at ₹355.10 on 3 November 2026 and expanded further to ~₹465–₹478 by December.",
  ],
  strengths: [
    "Niche market leadership in SBR-based municipal and industrial wastewater treatment across India.",
    "Policy-backed long-term water & sanitation capex cycle with strong secondary market momentum (+40%+ vs issue).",
    "Clean NSE/BSE mainboard liquidity under SFCTECH.",
  ],
  risks: [
    "Municipal & EPC project collections can create quarterly revenue lumpiness and working capital stretch.",
    "Rapid post-listing rally (+40%+ over ₹330) compresses near-term valuation cushion.",
    "Heavy exposure to government water-infra tendering timelines.",
  ],
  registrar: {
    name: "MUFG Intime India",
    url: OFFICIAL_REGISTRARS.linkintime.url,
    steps: [
      "Shares trade actively on NSE under SFCTECH since 3 November 2026.",
      "Past IPO allotment queries can still be checked via MUFG Intime or BSE India portals.",
    ],
  },
  faqs: [
    {
      q: "What is the NSE ticker and current price of SFC Environmental Technologies?",
      a: "It trades under NSE symbol SFCTECH around ₹465–₹478 in mid-December 2026, compared to its ₹330 IPO issue price and ₹355.10 listing price.",
    },
    {
      q: "When did SFC Environmental Technologies IPO list?",
      a: "It listed on BSE and NSE on 3 November 2026 with a 7.61% debut gain at ₹355.10.",
    },
  ],
  relatedLinks: [
    { label: "EAAA India Alternatives (Listed)", href: "/ipos/eaaa-india-alternatives-ipo" },
    { label: "SS Retail (Listed)", href: "/ipos/ss-retail-ipo" },
    { label: "All Open & Upcoming IPOs", href: "/ipos" },
    { label: "Supreet Chemicals IPO (Upcoming)", href: "/ipos/supreet-chemicals-ipo" },
  ],
  datePublished: "2026-10-25",
  dateModified: "2026-12-18",
  headline: "SFC Environmental Technologies (SFCTECH): ₹355.10 Listing to ~₹465–₹478",
  articleDescription:
    "SFC Environmental Technologies IPO recap: ₹330 issue price, Nov 3 listing at ₹355.10 (+7.61%), NSE ticker SFCTECH & Dec 2026 share price.",
};

export default function SfcEnvironmentalIpoPage() {
  return <IpoDetailPage data={DATA} />;
}
