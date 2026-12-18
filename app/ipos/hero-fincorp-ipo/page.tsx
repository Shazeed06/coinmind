import type { Metadata } from "next";
import { site } from "@/lib/site";
import { OFFICIAL_REGISTRARS } from "@/lib/ipo-data";
import IpoDetailPage, { type IpoPageConfig } from "@/components/IpoDetailPage";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: { absolute: "Hero FinCorp IPO Status (Dec 2026): SEBI Approval Expired, Re-filing Awaited | CoinMind" },
  description:
    "Hero FinCorp IPO update (Dec 2026): SEBI observation validity expired on 30 Sep 2026 without issue launch. Shares remain unlisted; track fresh filing & NBFC fundamentals.",
  keywords: [
    "Hero FinCorp IPO",
    "Hero FinCorp IPO status",
    "Hero FinCorp IPO date",
    "Hero FinCorp share price",
    "Hero FinCorp SEBI approval",
  ],
  alternates: { canonical: `${site.url}/ipos/hero-fincorp-ipo` },
  openGraph: {
    locale: "en_IN",
    title: "Hero FinCorp IPO Status (Dec 2026): Delayed After SEBI Window Expired",
    description:
      "Hero FinCorp's earlier SEBI observation validity lapsed on 30 Sep 2026 without opening an IPO. Full status update & NBFC overview.",
    url: `${site.url}/ipos/hero-fincorp-ipo`,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hero FinCorp IPO Status: SEBI Observation Expired Sep 2026",
    description: "No public RHP date or price band active; shares trade only informally pre-IPO.",
    images: ["/opengraph-image"],
  },
};

const DATA: IpoPageConfig = {
  companyName: "Hero FinCorp",
  slug: "hero-fincorp-ipo",
  category: "Mainboard",
  status: "Upcoming",
  statusLabel: "Delayed · Re-filing Awaited",
  lastUpdated: "18 December 2026",
  h1: "Hero FinCorp IPO Status (Dec 2026): Delayed After SEBI Approval Lapsed",
  subtitle:
    "Hero MotoCorp's NBFC arm Hero FinCorp did not launch its public issue before its SEBI observation validity expired on 30 September 2026, putting fresh IPO dates on hold.",
  quickAnswer:
    "As of 18 December 2026, Hero FinCorp IPO has no active bidding dates, allotment status, or official price band. Its earlier SEBI observation clearance expired on 30 September 2026 without an RHP launch, so retail investors must await an updated SEBI filing before any public issue timeline is set.",
  heroMetrics: [
    { label: "Current Status", value: "On Hold", hint: "SEBI approval lapsed 30 Sep" },
    { label: "Earlier Issue Plan", value: "₹3,358–₹3,668 Cr", hint: "Subject to new filing" },
    { label: "Listing Status", value: "Unlisted", hint: "Unlisted market only", highlight: true },
    { label: "Next Milestone", value: "Fresh Filing", hint: "New DRHP / UDRHP needed" },
  ],
  liveBanner: {
    badge: "Important Update",
    title: "SEBI Validity Lapsed Sep 30 · Active NBFC Alternative Open Now",
    summary:
      "Because SEBI issue observations stay valid for 12 months, Hero FinCorp must submit refreshed filings to relaunch its IPO. Meanwhile, NBFC-MFI player Svatantra Microfin's ₹2,116.21 Cr IPO closes on 18 December 2026.",
    ctaLabel: "See Svatantra Microfin IPO",
    ctaHref: "/ipos/svatantra-microfin-ipo",
  },
  details: [
    { label: "Company Name", value: "Hero FinCorp Limited" },
    { label: "Parent Group", value: "Hero Group / Hero MotoCorp" },
    { label: "SEBI Observation Expiry", value: "30 September 2026 (lapsed without launch)" },
    { label: "Price Band & Lot Size", value: "Not Announced (awaits fresh filing & RHP)" },
    { label: "BSE / NSE Listing", value: "Not listed as of December 2026" },
    { label: "Sector", value: "NBFC (Two-wheeler, SME & Retail Lending)" },
  ],
  aboutParagraphs: [
    "Hero FinCorp Limited is the non-banking financial arm of Hero MotoCorp, extending two-wheeler loans, personal credit, loan against property, and SME financing leveraging Hero's dealer footprint.",
    "Although it previously sought SEBI approval for a ~₹3,358–₹3,668 crore combined fresh and OFS offering, market timing kept the issue on the sidelines through its 30 September 2026 observation expiry.",
  ],
  strengths: [
    "Trusted Hero MotoCorp parentage and expansive nationwide two-wheeler dealership origination.",
    "Diversified NBFC credit mix spanning vehicle, consumer, and secured MSME loans.",
  ],
  risks: [
    "IPO remains delayed until fresh SEBI observations/DRHP are filed; no verified listing timeline.",
    "Two-wheeler and small-ticket retail finance segments face cyclical delinquency sensitivity.",
    "Informal pre-IPO / unlisted share quotes lack exchange liquidity and price transparency.",
  ],
  registrar: {
    name: "MUFG Intime / BSE Public Issues",
    url: OFFICIAL_REGISTRARS.bse.url,
    steps: [
      "Hero FinCorp has no active IPO allotment portal as the issue has not opened.",
      "Do not enter PAN details on websites claiming active Hero FinCorp IPO allotment.",
    ],
  },
  faqs: [
    {
      q: "Why has the Hero FinCorp IPO not listed yet?",
      a: "Hero FinCorp's earlier SEBI observation validity expired on 30 September 2026 without launching the issue. A fresh filing/clearance will be required before new dates are set.",
    },
    {
      q: "Can I check Hero FinCorp IPO allotment status online?",
      a: "No—because the IPO has never opened for public subscription, no allotment exists.",
    },
  ],
  relatedLinks: [
    { label: "Svatantra Microfin IPO (Open)", href: "/ipos/svatantra-microfin-ipo" },
    { label: "All Open & Upcoming IPOs", href: "/ipos" },
    { label: "Upcoming 2027 Pipeline", href: "/ipos/upcoming-ipo" },
    { label: "EMI Calculator", href: "/calculators/emi" },
  ],
  datePublished: "2026-09-16",
  dateModified: "2026-12-18",
  headline: "Hero FinCorp IPO Status (Dec 2026): SEBI Validity Expired & Re-Filing Update",
  articleDescription:
    "Factual Dec 2026 status check for Hero FinCorp IPO: September 30 SEBI expiry, why no RHP price band exists yet & active NBFC comparison.",
};

export default function HeroFincorpIpoPage() {
  return <IpoDetailPage data={DATA} />;
}
