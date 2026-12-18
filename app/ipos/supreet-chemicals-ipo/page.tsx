import type { Metadata } from "next";
import { site } from "@/lib/site";
import { OFFICIAL_REGISTRARS } from "@/lib/ipo-data";
import IpoDetailPage, { type IpoPageConfig } from "@/components/IpoDetailPage";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: { absolute: "Supreet Chemicals IPO: Price Band ₹134–₹142, Lot Size & Dates | CoinMind" },
  description:
    "Supreet Chemicals IPO opens 22–24 Dec 2026: ₹400 Cr 100% fresh issue, ₹134–₹142 price band, 105-share lot (₹14,910), IIFL Capital, MUFG Intime & Dec 30 listing.",
  keywords: [
    "Supreet Chemicals IPO",
    "Supreet Chemicals IPO price band",
    "Supreet Chemicals IPO lot size",
    "Supreet Chemicals IPO GMP today",
    "Supreet Chemicals IPO dates",
    "Supreet Chemicals allotment",
  ],
  alternates: { canonical: `${site.url}/ipos/supreet-chemicals-ipo` },
  openGraph: {
    locale: "en_IN",
    title: "Supreet Chemicals IPO: 100% Fresh ₹400 Cr Issue Opens 22–24 Dec 2026",
    description:
      "Vapi specialty chemicals maker Supreet Chemicals opens 22 Dec at ₹134–₹142. Check 105-share lot size, 100% fresh issue structure & listing dates.",
    url: `${site.url}/ipos/supreet-chemicals-ipo`,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Supreet Chemicals IPO: Price Band ₹134–₹142 & Dates",
    description: "Upcoming 22–24 Dec 2026 specialty chemicals IPO: 100% fresh issue of ₹400 Cr & MUFG Intime portal.",
    images: ["/opengraph-image"],
  },
};

const DATA: IpoPageConfig = {
  companyName: "Supreet Chemicals",
  slug: "supreet-chemicals-ipo",
  category: "Mainboard",
  status: "Upcoming",
  statusLabel: "Upcoming · 22–24 Dec 2026",
  lastUpdated: "18 December 2026",
  h1: "Supreet Chemicals IPO: Price Band, Lot Size, Dates & Allotment Guide",
  subtitle:
    "Vapi-based specialty and pharmaceutical chemical intermediates maker Supreet Chemicals opens its 100% fresh ₹400 crore IPO from 22 to 24 December 2026.",
  quickAnswer:
    "Supreet Chemicals IPO opens 22 December and closes 24 December 2026 at a price band of ₹134–₹142 per share, requiring ₹14,910 for 1 retail lot (105 shares). The entire ₹400 crore raise (~2.82 crore shares) is a 100% fresh issue with zero OFS, managed by IIFL Capital with allotment on 28 December and BSE/NSE listing on 30 December 2026.",
  heroMetrics: [
    { label: "Price Band", value: "₹134 – ₹142", hint: "Mainboard book-built" },
    { label: "Lot Size / Min Bid", value: "105 Shares", hint: "₹14,910 at ₹142" },
    { label: "Issue Size", value: "₹400.00 Cr", hint: "100% Fresh (Zero OFS)" },
    { label: "Listing Date", value: "30 Dec 2026", hint: "BSE & NSE · MUFG Intime", highlight: true },
  ],
  liveBanner: {
    badge: "Zero OFS Issue",
    title: "100% Fresh Growth Capital Entering Company",
    summary:
      "All ₹400 crore raised goes directly to Supreet Chemicals for business operations rather than promoter exits. Formal grey market tracking typically deepens once bidding commences on 22 December 2026.",
    ctaLabel: "MUFG Intime Portal",
    ctaHref: OFFICIAL_REGISTRARS.linkintime.url,
  },
  details: [
    { label: "Company Name", value: "Supreet Chemicals Limited (Est. July 1992)" },
    { label: "Bidding Window", value: "22 December – 24 December 2026" },
    { label: "Price Band", value: "₹134 – ₹142 per equity share" },
    { label: "Lot Size", value: "105 shares (₹14,910 minimum retail)" },
    { label: "Issue Size & Type", value: "₹400.00 crore (100% Fresh Issue, ~2.82 Cr shares)" },
    { label: "Lead Manager (BRLM)", value: "IIFL Capital Services Limited" },
    { label: "Basis of Allotment", value: "28 December 2026 (Tentative)" },
    { label: "Refunds & Demat Credit", value: "29 December 2026 (Tentative)" },
    { label: "Listing Date", value: "30 December 2026 on BSE & NSE" },
    { label: "Official Registrar", value: "MUFG Intime India Pvt. Ltd." },
  ],
  timeline: [
    { stage: "IPO Open Date", date: "22 Dec 2026", note: "Opens 10:00 AM IST" },
    { stage: "IPO Close Date", date: "24 Dec 2026", note: "Closes 5:00 PM IST" },
    { stage: "Basis of Allotment", date: "28 Dec 2026", note: "Check via MUFG Intime or BSE" },
    { stage: "Refunds & Share Credit", date: "29 Dec 2026", note: "ASBA unblocked if unallotted" },
    { stage: "BSE & NSE Listing", date: "30 Dec 2026", note: "Mainboard market debut" },
  ],
  lots: [
    { category: "Retail (Min)", lots: "1 Lot", shares: "105", amount: "₹14,910" },
    { category: "Retail (2 Lots)", lots: "2 Lots", shares: "210", amount: "₹29,820" },
    { category: "Retail (Max)", lots: "13 Lots", shares: "1,365", amount: "₹1,93,830" },
    { category: "sHNI (Min)", lots: "14 Lots", shares: "1,470", amount: "₹2,08,740" },
  ],
  aboutParagraphs: [
    "Incorporated in July 1992 and headquartered in Vapi, Gujarat—one of India's premier chemical manufacturing belts—Supreet Chemicals manufactures specialty chemicals and pharmaceutical chemical intermediates.",
    "Operating across specialized batch manufacturing lines, the company supplies industrial and pharma buyers requiring consistent purity and regulatory-compliant synthesis capacity.",
    "The entire ₹400 crore IPO proceeds are structured as a fresh issue managed by IIFL Capital Services, supporting ongoing capacity expansion and balance sheet strengthening.",
  ],
  strengths: [
    "100% Fresh Issue (zero Offer for Sale): full ₹400 crore proceeds directly strengthen company equity and expansion plans.",
    "Over three decades of operational history (incorporated 1992) in Gujarat's Vapi chemical manufacturing hub.",
    "Reputed institutional Book Running Lead Manager (IIFL Capital Services) and MUFG Intime registrar.",
    "Diversified exposure to specialty chemicals and downstream pharma intermediate demand.",
  ],
  risks: [
    "Specialty chemical manufacturers remain exposed to global Chinese competition, raw material feedstock volatility, and pricing cycles.",
    "Environmental compliance, effluent norms, and pollution-control audits carry strict operating obligations in Vapi industrial zones.",
    "Mid-sized ₹400 crore issue can experience thinner secondary-market liquidity compared to mega-caps.",
    "GMP quotes are not yet established ahead of the 22 Dec 2026 opening day.",
  ],
  registrar: {
    name: "MUFG Intime India",
    url: OFFICIAL_REGISTRARS.linkintime.url,
    steps: [
      "Open MUFG Intime's Public Issues status page on 28 December 2026.",
      "Choose 'Supreet Chemicals Limited' once allotment data uploads.",
      "Search with your PAN, Application Number, or Demat DP/Client ID.",
      "Download allotment confirmation before shares list on 30 December 2026.",
    ],
  },
  faqs: [
    {
      q: "Is Supreet Chemicals IPO a fresh issue or an Offer for Sale?",
      a: "Supreet Chemicals IPO is a 100% fresh issue of ₹400.00 crore (~2.82 crore shares) with zero Offer for Sale component.",
    },
    {
      q: "What is the Supreet Chemicals IPO price band and lot size?",
      a: "The price band is ₹134 to ₹142 per share, with a minimum retail lot of 105 shares costing ₹14,910 at ₹142.",
    },
    {
      q: "When are the allotment and listing dates for Supreet Chemicals IPO?",
      a: "Bidding opens 22–24 December 2026, basis of allotment is scheduled for 28 December, and BSE/NSE listing takes place on 30 December 2026.",
    },
    {
      q: "Who is the registrar and lead manager for Supreet Chemicals IPO?",
      a: "MUFG Intime India (formerly Link Intime) is the registrar, and IIFL Capital Services Limited is the Book Running Lead Manager.",
    },
  ],
  relatedLinks: [
    { label: "All Open & Upcoming IPOs", href: "/ipos" },
    { label: "Sagar Defence IPO (22–24 Dec)", href: "/ipos/sagar-defence-engineering-ipo" },
    { label: "Krishna Buildspace IPO (22–24 Dec)", href: "/ipos/krishna-buildspace-ipo" },
    { label: "Carlsberg India IPO (17–21 Dec)", href: "/ipos/carlsberg-india-ipo" },
    { label: "How to Check Allotment", href: "/ipos/ipo-allotment-status" },
    { label: "SIP Calculator", href: "/calculators/sip" },
  ],
  datePublished: "2026-12-18",
  dateModified: "2026-12-18",
  headline: "Supreet Chemicals IPO: Price Band ₹134–₹142, 100% Fresh ₹400 Cr Issue & Dates",
  articleDescription:
    "Supreet Chemicals IPO 2026 complete guide: 22–24 Dec open dates, 105-share retail lot size, ₹400 Cr fresh issue & MUFG Intime allotment guide.",
};

export default function SupreetChemicalsIpoPage() {
  return <IpoDetailPage data={DATA} />;
}
