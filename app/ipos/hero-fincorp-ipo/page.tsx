import type { Metadata } from "next";
import { site } from "@/lib/site";
import { OFFICIAL_REGISTRARS } from "@/lib/ipo-data";
import IpoDetailPage, { type IpoPageConfig } from "@/components/IpoDetailPage";

const TITLE = "Hero FinCorp IPO Date: SEBI Approval Lapsed";
const DESCRIPTION =
  "Hero FinCorp IPO has no date or price band. Its SEBI approval lapsed on 30 September 2026, so it must file again. See the planned size and results.";

export const metadata: Metadata = {
  title: { absolute: `${TITLE} | CoinMind` },
  description: DESCRIPTION,
  keywords: [
    "Hero FinCorp IPO",
    "Hero FinCorp IPO date",
    "Hero FinCorp IPO price band",
    "Hero FinCorp SEBI approval",
    "Hero FinCorp IPO size",
  ],
  alternates: { canonical: `${site.url}/ipos/hero-fincorp-ipo` },
  openGraph: {
    locale: "en_IN",
    title: TITLE,
    description: DESCRIPTION,
    url: `${site.url}/ipos/hero-fincorp-ipo`,
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/opengraph-image.png"],
  },
};

const DATA: IpoPageConfig = {
  companyName: "Hero FinCorp",
  slug: "hero-fincorp-ipo",
  category: "Mainboard",
  status: "Upcoming",
  statusLabel: "On hold · must file again",
  lastUpdated: "24 December 2026",
  h1: "Hero FinCorp IPO: Date, Size and Current Status",
  subtitle:
    "Hero FinCorp is the lending company of the Hero MotoCorp group. Its shares are not listed on NSE or BSE.",
  quickAnswer:
    "Hero FinCorp has not announced an IPO date or price band. SEBI cleared the issue in May 2025, but that clearance lapsed on 30 September 2026 before the IPO opened. Hero FinCorp must file papers with SEBI again before it can launch. The last plan was for ₹3,358 crore.",
  heroMetrics: [
    { label: "IPO date", value: "Not announced", hint: "As of 24 Dec 2026", highlight: true },
    { label: "SEBI approval", value: "Lapsed", hint: "On 30 Sep 2026" },
    { label: "Last planned size", value: "₹3,358 Cr", hint: "May change in a new filing" },
    { label: "Price band", value: "Not announced", hint: "Lot size also not set" },
  ],
  liveBanner: {
    badge: "On hold",
    title: "Why the Hero FinCorp approval lapsed",
    summary:
      "A company has 12 months to open its IPO after SEBI's comments. Hero FinCorp got them on 22 May 2025. In April 2026 SEBI gave companies in this position extra time, up to 30 September 2026. Hero FinCorp did not launch by then.",
    ctaLabel: "IPOs expected in 2027",
    ctaHref: "/ipos/upcoming-ipo-2027",
  },
  details: [
    { label: "Company", value: "Hero FinCorp Limited" },
    { label: "Business", value: "Loans for two-wheelers, personal needs, property and small firms" },
    { label: "SEBI comments received", value: "22 May 2025" },
    { label: "Approval lapsed", value: "30 September 2026" },
    { label: "Last planned size", value: "₹3,358.14 crore" },
    { label: "New shares in that plan", value: "Up to ₹1,790 crore" },
    { label: "Offer for sale in that plan", value: "Up to ₹1,568.13 crore" },
    { label: "Price band and lot size", value: "Not announced" },
    { label: "Listed on NSE or BSE", value: "No" },
  ],
  financials: [
    { metric: "Revenue from operations (₹ crore)", fy24: "8,291", fy25: "9,833" },
    { metric: "Profit after tax (₹ crore)", fy24: "637.05", fy25: "109.95" },
  ],
  aboutTitle: "What Hero FinCorp does",
  aboutParagraphs: [
    "Hero FinCorp lends money for two-wheelers, personal needs, property and small businesses. It is an NBFC, which means it lends like a bank but has no current or savings accounts. Its loans added up to ₹58,163 crore on 30 September 2025.",
    "Hero FinCorp's profit fell from ₹637 crore in FY24 to ₹110 crore in FY25, as more loans went bad. It then lost ₹130.76 crore in the six months to September 2025. Any new filing will have to show newer results.",
    "The IPO plan was first ₹3,668 crore and was later cut to ₹3,358 crore. Investors AHVF II, Apis Growth II, Otter and Link Investment Trust planned to sell shares.",
  ],
  strengths: [
    "Hero FinCorp can reach buyers through Hero MotoCorp's two-wheeler dealers.",
    "Hero FinCorp lends across vehicles, personal loans, property and small firms, not one product.",
  ],
  risks: [
    "Hero FinCorp's bad loans rose to 5.05% of all loans in March 2025, from 4.02% a year before.",
    "Hero FinCorp made a loss in the first half of FY26.",
    "There is no new filing yet, so the size, price and timing can all change.",
  ],
  registrar: {
    name: "BSE status page",
    url: OFFICIAL_REGISTRARS.bse.url,
    steps: [
      "There is nothing to check yet, because the Hero FinCorp IPO has not opened.",
      "Do not enter your PAN on any site that claims to show Hero FinCorp allotment.",
      "If the IPO opens later, the registrar will be named in the final offer document (RHP).",
    ],
  },
  faqs: [
    {
      q: "Can I buy Hero FinCorp shares now?",
      a: "Not on NSE or BSE. Some dealers sell unlisted shares privately, but those prices are not official, the shares are hard to sell, and shares bought before an IPO are usually locked in for six months after listing.",
    },
    {
      q: "Will Hero MotoCorp shareholders get a quota?",
      a: "The earlier draft had a reserved portion for eligible Hero MotoCorp shareholders. Whether a new filing keeps it is not known.",
    },
    {
      q: "Is there a Hero FinCorp IPO GMP?",
      a: "No price band exists, so any grey market premium shown for Hero FinCorp has no real price to be measured against.",
    },
  ],
  sources: [
    { label: "SEBI: one-time extension of IPO approvals, 7 April 2026 (PDF)", href: "https://www.sebi.gov.in/sebi_data/attachdocs/apr-2026/1775561723309.pdf" },
    { label: "IPO Guru: Hero FinCorp draft details and status", href: "https://www.ipoguru.in/ipo/hero-fincorp-ipo" },
  ],
  relatedLinks: [
    { label: "IPOs expected in 2027", href: "/ipos/upcoming-ipo-2027" },
    { label: "Svatantra Microfin IPO", href: "/ipos/svatantra-microfin-ipo" },
    { label: "PhonePe IPO", href: "/ipos/phonepe-ipo" },
    { label: "IPO calendar", href: "/ipos" },
    { label: "EMI calculator", href: "/calculators/emi" },
  ],
  datePublished: "2026-09-16",
  dateModified: "2026-12-24",
  headline: "Hero FinCorp IPO: Date, Size and Current Status",
  articleDescription: DESCRIPTION,
};

export default function HeroFincorpIpoPage() {
  return <IpoDetailPage data={DATA} />;
}
