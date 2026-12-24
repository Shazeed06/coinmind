import type { Metadata } from "next";
import { site } from "@/lib/site";
import { OFFICIAL_REGISTRARS } from "@/lib/ipo-data";
import IpoDetailPage, { type IpoPageConfig } from "@/components/IpoDetailPage";

export const metadata: Metadata = {
  title: { absolute: "Oswal Cables IPO: Date, Price Band, Lot Size & Review | CoinMind" },
  description:
    "Oswal Cables IPO runs 28–30 Dec 2026 at ₹100–₹106. Lot 141 shares (₹14,946), ₹435 crore issue with ₹300 crore fresh, listing 4 Jan 2027. Financials and risks.",
  keywords: ["Oswal Cables IPO", "Oswal Cables IPO date", "Oswal Cables IPO price band", "Oswal Cables IPO lot size", "Oswal Cables IPO GMP", "Oswal Cables IPO allotment status"],
  alternates: { canonical: `${site.url}/ipos/oswal-cables-ipo` },
  openGraph: {
    locale: "en_IN",
    title: "Oswal Cables IPO: Date, Price Band, Lot Size & Review",
    description:
      "Oswal Cables IPO runs 28–30 Dec 2026 at ₹100–₹106. Lot 141 shares (₹14,946), ₹435 crore issue with ₹300 crore fresh, listing 4 Jan 2027. Financials and risks.",
    url: `${site.url}/ipos/oswal-cables-ipo`,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Oswal Cables IPO: Date, Price Band, Lot Size & Review",
    description:
      "Oswal Cables IPO runs 28–30 Dec 2026 at ₹100–₹106. Lot 141 shares (₹14,946), ₹435 crore issue with ₹300 crore fresh, listing 4 Jan 2027. Financials and risks.",
    images: ["/opengraph-image"],
  },
};

const DATA: IpoPageConfig = {
  slug: "oswal-cables-ipo",
  category: "Mainboard",
  status: "Upcoming",
  lastUpdated: "24 December 2026",
  datePublished: "2026-12-24",
  dateModified: "2026-12-24",
  headline: "Oswal Cables IPO: Date, Price Band, Lot Size & Review",
  articleDescription: "Oswal Cables IPO runs 28–30 Dec 2026 at ₹100–₹106. Lot 141 shares (₹14,946), ₹435 crore issue with ₹300 crore fresh, listing 4 Jan 2027. Financials and risks.",
  companyName: "Oswal Cables",
  statusLabel: "28–30 Dec 2026",
  dates: { open: "2026-12-28", close: "2026-12-30", allot: "2026-12-31", list: "2027-01-04" },
  h1: "Oswal Cables IPO: Date, Price Band, Lot Size and Review",
  subtitle: "The Jaipur maker of power conductors and cables is raising ₹435 crore from 28 to 30 December 2026, including ₹300 crore of new money for a second Jaipur plant and debt.",
  quickAnswer: "The Oswal Cables IPO is open for bids from 28 to 30 December 2026 at ₹100–₹106 per share. One lot is 141 shares, or ₹14,946 at the upper price. The ₹435 crore issue is ₹300 crore fresh and ₹135 crore offer for sale. Allotment is expected on 31 December through MUFG Intime, and listing on BSE and NSE on 4 January 2027.",
  heroMetrics: [
    { label: "Price band", value: "₹100 – ₹106", hint: "Face value ₹5" },
    { label: "One lot", value: "141 shares", hint: "₹14,946 at ₹106" },
    { label: "Issue size", value: "₹435 Cr", hint: "₹300 Cr fresh + ₹135 Cr OFS" },
    { label: "H1 FY27 profit", value: "₹44.23 Cr", hint: "FY26 full year: ₹28.93 Cr", highlight: true },
  ],
  details: [
    { label: "Bidding dates", value: "28 to 30 December 2026" },
    { label: "Price band", value: "₹100 to ₹106 per share" },
    { label: "Lot size", value: "141 shares" },
    { label: "Fresh issue", value: "₹300 crore (2.83 crore shares)" },
    { label: "Offer for sale", value: "₹135 crore (1.27 crore shares, promoter group)" },
    { label: "Market value at ₹106", value: "₹2,303.40 crore" },
    { label: "Use of fresh money", value: "Jaipur Unit II ₹178.74 crore, debt repayment ₹48 crore, balance for general purposes and issue costs" },
    { label: "Anchor investors", value: "₹130.50 crore raised on 24 December 2026" },
    { label: "Promoter holding", value: "93.00% before, 75.04% after" },
    { label: "Lead manager", value: "Pantomath Capital Advisors" },
    { label: "Registrar", value: "MUFG Intime India" },
  ],
  timeline: [
    { stage: "Anchor allotment", date: "24 Dec 2026" },
    { stage: "IPO opens", date: "28 Dec 2026", note: "Bidding from 10:00 AM" },
    { stage: "IPO closes", date: "30 Dec 2026", note: "Approve the UPI mandate by 5:00 PM" },
    { stage: "Allotment", date: "31 Dec 2026", note: "Tentative" },
    { stage: "Refunds and share credit", date: "1 Jan 2027", note: "Tentative" },
    { stage: "Listing on BSE and NSE", date: "4 Jan 2027", note: "Tentative" },
  ],
  lots: [
    { category: "Retail (min)", lots: "1", shares: "141", amount: "₹14,946" },
    { category: "Retail (max)", lots: "13", shares: "1,833", amount: "₹1,94,298" },
    { category: "Small HNI (min)", lots: "14", shares: "1,974", amount: "₹2,09,244" },
    { category: "Big HNI (min)", lots: "67", shares: "9,447", amount: "₹10,01,382" },
  ],
  financials: [
    { metric: "Total income", fy24: "₹504.46 Cr", fy25: "₹638.90 Cr", fy26: "₹626.47 Cr", h1fy27: "₹657.11 Cr" },
    { metric: "EBITDA", fy24: "₹34.28 Cr", fy25: "₹53.63 Cr", fy26: "₹56.97 Cr", h1fy27: "₹67.42 Cr" },
    { metric: "Profit after tax", fy24: "₹26.74 Cr", fy25: "₹29.77 Cr", fy26: "₹28.93 Cr", h1fy27: "₹44.23 Cr" },
    { metric: "Net worth", fy24: "₹78.95 Cr", fy25: "₹108.58 Cr", fy26: "₹137.45 Cr", h1fy27: "₹181.77 Cr" },
    { metric: "Borrowings", fy24: "₹104.34 Cr", fy25: "₹118.43 Cr", fy26: "₹233.32 Cr", h1fy27: "₹314.13 Cr" },
  ],
  aboutTitle: "What Oswal Cables does",
  aboutParagraphs: [
    "Oswal Cables, incorporated in 1971, makes the conductors and cables that carry electricity through transmission and distribution networks, for lines of up to 765 kV. It has plants at Jaipur and Medak, and a second Jaipur plant is being built with money from this issue. It sells across 20 Indian states and union territories and exports to 24 countries.",
    "The key question is whether the latest six months are the new normal. Income was flat between FY25 and FY26, then the half-year to September 2026 brought in more than the whole of FY26, with profit of ₹44.23 crore.",
    "That makes the valuation look very different depending on the period you use. At ₹106 the company is worth about 80 times FY26 profit after the issue, but about 26 times if the September half-year were repeated. Paying the lower multiple means assuming the recent pace lasts.",
  ],
  strengths: [
    "Income and profit in the six months to September 2026 both beat the whole of FY26.",
    "₹300 crore of the ₹435 crore goes into the company, mostly for new capacity.",
    "Long history and more than 50 customer approvals, including from railway standards body RDSO.",
    "Outside investors Malabar and ValueQuest hold about 7%.",
  ],
  risks: [
    "Borrowings grew from ₹104.34 crore in FY24 to ₹314.13 crore by September 2026.",
    "Operating cash flow was negative by ₹52.50 crore in FY26.",
    "The ten largest customers brought in between 57.80% and 78.78% of revenue in recent periods.",
    "More than 80% of revenue depends on power transmission and distribution spending.",
    "The first Jaipur plant handles over 80% of the business, so a shutdown there would hurt.",
  ],
  registrar: {
    name: "MUFG Intime",
    url: OFFICIAL_REGISTRARS.linkintime.url,
    steps: [
      "Open the MUFG Intime allotment page after allotment is finalised, expected on 31 December 2026.",
      "Choose Oswal Cables Limited from the company list.",
      "Enter your PAN, application number or DP/Client ID.",
      "If you were not allotted shares, the blocked money is released automatically. Contact your bank if it is still blocked after listing.",
    ],
  },
  faqs: [
    {
      q: "When does the Oswal Cables IPO open and close?",
      a: "It opens on 28 December 2026 and closes on 30 December 2026. Allotment is expected on 31 December and listing on 4 January 2027.",
    },
    {
      q: "What is the minimum investment in the Oswal Cables IPO?",
      a: "₹14,946, which buys one lot of 141 shares at the upper price of ₹106. Retail investors can apply for up to 13 lots, or ₹1,94,298.",
    },
    {
      q: "What will Oswal Cables do with the IPO money?",
      a: "It plans to spend ₹178.74 crore on its second Jaipur plant and ₹48 crore on repaying debt. The rest of the ₹300 crore fresh issue is for general purposes and issue costs. The ₹135 crore offer for sale goes to the promoter group.",
    },
    {
      q: "How have other cable company IPOs performed recently?",
      a: "On listing day, Lumino closed 34.62% above its issue price, Laser Power 22.83%, Johnsoncab 18.85% and Susan 53.78%, according to Chittorgarh. Past listings do not predict this one.",
    },
    {
      q: "What is the Oswal Cables IPO GMP today?",
      a: "We do not publish a grey market premium for Oswal Cables, because the quotes come from unregulated dealers and cannot be checked. If you see a figure elsewhere, add it to the ₹106 upper band to get the implied listing price, and treat it as a rumour rather than a forecast.",
    },
    {
      q: "How do I check Oswal Cables IPO allotment?",
      a: "Go to the MUFG Intime public issues page after 31 December 2026, select the company, and enter your PAN or application number.",
    },
  ],
  sources: [
    { label: "Chittorgarh: Oswal Cables IPO", href: "https://www.chittorgarh.com/ipo/oswal-cables-ipo/2677/" },
  ],
  relatedLinks: [
    { label: "Transline Technologies IPO", href: "/ipos/transline-technologies-ipo" },
    { label: "Shriram Food Industry IPO", href: "/ipos/shriram-food-industry-ipo" },
    { label: "Upcoming IPOs this week", href: "/ipos/upcoming-ipo" },
    { label: "Upcoming IPO 2027 list", href: "/ipos/upcoming-ipo-2027" },
    { label: "IPO allotment status check", href: "/ipos/ipo-allotment-status" },
    { label: "How IPO GMP works", href: "/ipos/ipo-gmp-today" },
    { label: "Capital gains tax calculator", href: "/calculators/capital-gains" },
  ],
};

export default function OswalCablesIpoPage() {
  return <IpoDetailPage data={DATA} />;
}
