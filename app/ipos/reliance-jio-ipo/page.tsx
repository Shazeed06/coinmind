import type { Metadata } from "next";
import { site } from "@/lib/site";
import { formatPct, formatShare, getLiveIpos } from "@/lib/ipo-live";
import IpoDetailPage, { type IpoPageConfig } from "@/components/IpoDetailPage";

const KFINTECH_STATUS_URL = "https://ipostatus.kfintech.com/";

const TITLE = "Jio IPO: Share Price Today and Listing Price";
const DESCRIPTION =
  "Jio Platforms listed on 28 Oct 2026 at ₹1,358, 21.36% above its ₹1,119 issue price. See today's share price, lot size, subscription and results.";

export const metadata: Metadata = {
  title: { absolute: `${TITLE} | CoinMind` },
  description: DESCRIPTION,
  keywords: [
    "Jio share price",
    "Jio IPO",
    "Jio IPO listing price",
    "Jio IPO price band",
    "Jio Platforms share price",
    "JPL share price",
  ],
  alternates: { canonical: `${site.url}/ipos/reliance-jio-ipo` },
  openGraph: {
    locale: "en_IN",
    title: TITLE,
    description: DESCRIPTION,
    url: `${site.url}/ipos/reliance-jio-ipo`,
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
  companyName: "Jio Platforms",
  slug: "reliance-jio-ipo",
  category: "Mainboard",
  status: "Listed",
  statusLabel: "Listed 28 Oct 2026",
  lastUpdated: "24 December 2026",
  h1: "Jio IPO: Share Price Today, Listing Price and Details",
  subtitle:
    "Jio Platforms, the Reliance company that runs the Jio network, trades on NSE as JPL and on BSE under code 545004.",
  quickAnswer:
    "Jio Platforms listed on 28 October 2026 at ₹1,358 a share, 21.36% above the ₹1,119 issue price. That was a gain of ₹2,868 on one 12-share lot. It closed its first day at ₹1,417.50 on NSE.",
  heroMetrics: [
    { label: "Issue price", value: "₹1,119", hint: "Band ₹1,065 – ₹1,119" },
    { label: "Listing price", value: "₹1,358", hint: "+21.36% on 28 Oct 2026" },
    { label: "Lot size", value: "12 shares", hint: "₹13,428 for one lot" },
    { label: "First-day close", value: "₹1,417.50", hint: "NSE, 28 Oct 2026", highlight: true },
  ],
  liveBanner: {
    badge: "Listed",
    title: "Bidding and allotment are over",
    summary:
      "The Jio IPO closed on 23 October 2026 and shares were allotted on 26 October. You can now buy or sell Jio Platforms shares on NSE or BSE like any other stock.",
    ctaLabel: "Jio allotment check",
    ctaHref: "/ipos/jio-ipo-allotment-status",
  },
  details: [
    { label: "Company", value: "Jio Platforms Limited" },
    { label: "Promoter", value: "Reliance Industries Limited (64.48% after the issue)" },
    { label: "Issue size", value: "About ₹30,188 crore, all new shares (27 crore shares)" },
    { label: "Price band", value: "₹1,065 – ₹1,119 (issued at ₹1,119)" },
    { label: "Employee discount", value: "₹54 a share" },
    { label: "Bidding dates", value: "21 – 23 October 2026" },
    { label: "Allotment", value: "26 October 2026" },
    { label: "Listing", value: "28 October 2026 at ₹1,358 on NSE and BSE" },
    { label: "NSE symbol / BSE code", value: "JPL / 545004" },
    { label: "ISIN", value: "INE0BJO01010" },
    { label: "Subscription on the last day", value: "22.19x (QIB 70.55x, NII 14x, retail 2.72x)" },
    { label: "Registrar", value: "KFin Technologies (KFintech)" },
  ],
  timeline: [
    { stage: "Bidding opened", date: "21 Oct 2026" },
    { stage: "Bidding closed", date: "23 Oct 2026" },
    { stage: "Allotment", date: "26 Oct 2026" },
    { stage: "Refunds and demat credit", date: "27 Oct 2026" },
    { stage: "Listing", date: "28 Oct 2026", note: "Opened at ₹1,358" },
  ],
  lots: [
    { category: "Retail (minimum)", lots: "1", shares: "12", amount: "₹13,428" },
    { category: "Retail (maximum)", lots: "14", shares: "168", amount: "₹1,87,992" },
    { category: "Small HNI (minimum)", lots: "15", shares: "180", amount: "₹2,01,420" },
    { category: "Big HNI (minimum)", lots: "75", shares: "900", amount: "₹10,07,100" },
  ],
  financials: [
    { metric: "Total income (₹ crore)", fy24: "1,10,175", fy25: "1,29,333", fy26: "1,49,759", h1fy27: "40,198" },
    { metric: "Profit after tax (₹ crore)", fy24: "21,434", fy25: "26,120", fy26: "30,053", h1fy27: "7,764" },
    { metric: "EBITDA (₹ crore)", fy24: "54,959", fy25: "64,170", fy26: "76,255", h1fy27: "20,865" },
  ],
  interimLabel: "Q1 FY27",
  aboutTitle: "What Jio Platforms does",
  aboutParagraphs: [
    "Jio Platforms owns Reliance Jio Infocomm, which runs the Jio mobile and broadband network. The network had 533.3 million customers on 30 June 2026. Jio Platforms also sells home broadband, cloud, business and entertainment services.",
    "The Jio IPO was made up only of new shares, so the money went to the company and not to Reliance or other shareholders. Of that, ₹27,500 crore was set aside to repay loans of Reliance Jio Infocomm. The rest was for general company use and issue costs.",
    "The Jio IPO raised slightly less than 27 crore shares multiplied by ₹1,119, because employees paid ₹54 less per share.",
  ],
  strengths: [
    "Jio had 533.3 million customers on 30 June 2026.",
    "Jio Platforms' profit after tax rose from ₹21,434 crore in FY24 to ₹30,053 crore in FY26.",
    "All the IPO money went to the company, mostly to cut debt.",
  ],
  risks: [
    "Telecom needs heavy, regular spending on spectrum and network equipment.",
    "Jio's income depends on tariffs, competition with Airtel and Vi, and decisions by the regulator TRAI.",
    "The 90-day lock-in on part of the anchor investors' shares ends on 23 January 2027. After that they are free to sell.",
  ],
  registrar: {
    name: "KFintech",
    url: KFINTECH_STATUS_URL,
    steps: [
      "Jio IPO allotment was finalised on 26 October 2026 by KFintech.",
      "Open ipostatus.kfintech.com and pick Jio Platforms, if it is still in the list.",
      "Enter your PAN, application number or demat account number to see the shares allotted.",
      "If Jio is no longer listed there, look for the shares in your demat statement for 27 October 2026.",
    ],
  },
  faqs: [
    {
      q: "Is Jio listed separately from Reliance Industries?",
      a: "Yes. Jio Platforms trades under its own symbol, JPL. Reliance Industries is a separate stock and owned 64.48% of Jio Platforms after the IPO. Owning Reliance shares does not give you Jio shares.",
    },
    {
      q: "Did Reliance shareholders get a quota in the Jio IPO?",
      a: "Yes. About 2.23 crore shares, or 8.27% of the issue, were reserved for eligible Reliance Industries shareholders. They still had to apply and pay the issue price.",
    },
    {
      q: "How much tax is due if I sell Jio IPO shares now?",
      a: "Profit on listed shares sold within 12 months is a short-term gain, taxed at 20% plus 4% cess. After 12 months, long-term gains above ₹1.25 lakh a year are taxed at 12.5% plus cess. On one lot sold at the ₹1,358 listing price, the ₹2,868 gain means about ₹597 of tax.",
    },
    {
      q: "Is there a Jio IPO GMP now?",
      a: "No. Grey market premium ends when a share lists. The market price on NSE and BSE replaced it on 28 October 2026.",
    },
  ],
  sources: [
    { label: "Chittorgarh: Jio Platforms IPO", href: "https://www.chittorgarh.com/ipo/jio-platforms-ipo/3152/" },
    { label: "Inc42: Jio Platforms lists at 21.36% premium", href: "https://inc42.com/buzz/jio-platforms-lists-at-21-36-premium-after-indias-largest-ipo/" },
  ],
  relatedLinks: [
    { label: "Jio IPO GMP before listing", href: "/ipos/jio-ipo-gmp-today" },
    { label: "Jio IPO allotment status", href: "/ipos/jio-ipo-allotment-status" },
    { label: "NSE IPO and share price", href: "/ipos/nse-ipo" },
    { label: "IPO calendar", href: "/ipos" },
    { label: "Capital gains tax calculator", href: "/calculators/capital-gains" },
  ],
  datePublished: "2026-09-16",
  dateModified: "2026-12-24",
  headline: "Jio IPO: Share Price Today, Listing Price and Details",
  articleDescription: DESCRIPTION,
};

/** Adds the latest price when the feed answers, in place of the first-day close. */
async function withLivePrice(): Promise<IpoPageConfig> {
  const live = (await getLiveIpos()).find((i) => i.slug === DATA.slug)?.live;
  if (!live) return DATA;
  const price = formatShare(live.price);
  const change = live.changePct === null ? "" : `${formatPct(live.changePct)} against the ₹1,119 issue price`;
  return {
    ...DATA,
    quickAnswer: `${DATA.quickAnswer} The latest price is ${price} on ${live.date}${change && `, ${change}`}.`,
    heroMetrics: [
      ...DATA.heroMetrics.slice(0, 3),
      { label: "Latest share price", value: price, hint: change ? `${change} · ${live.date}` : live.date, highlight: true },
    ],
    details: [...DATA.details, { label: "Latest share price", value: `${price} on ${live.date}` }],
  };
}

export default async function RelianceJioIpoPage() {
  return <IpoDetailPage data={await withLivePrice()} />;
}
