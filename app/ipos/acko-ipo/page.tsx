import type { Metadata } from "next";
import { site } from "@/lib/site";
import { OFFICIAL_REGISTRARS } from "@/lib/ipo-data";
import IpoDetailPage, { type IpoPageConfig } from "@/components/IpoDetailPage";

export const metadata: Metadata = {
  title: { absolute: "Acko IPO: Expected Date, Size, Financials & DRHP Details | CoinMind" },
  description:
    "Acko filed its draft IPO papers on 21 Dec 2026: ₹1,250 crore fresh issue plus up to 1.9 crore shares for sale. Expected size, losses, shareholders and risks.",
  keywords: ["Acko IPO", "Acko IPO date", "Acko IPO price", "Acko DRHP", "Acko share price", "Acko insurance IPO"],
  alternates: { canonical: `${site.url}/ipos/acko-ipo` },
  openGraph: {
    locale: "en_IN",
    title: "Acko IPO: Expected Date, Size, Financials & DRHP Details",
    description:
      "Acko filed its draft IPO papers on 21 Dec 2026: ₹1,250 crore fresh issue plus up to 1.9 crore shares for sale. Expected size, losses, shareholders and risks.",
    url: `${site.url}/ipos/acko-ipo`,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Acko IPO: Expected Date, Size, Financials & DRHP Details",
    description:
      "Acko filed its draft IPO papers on 21 Dec 2026: ₹1,250 crore fresh issue plus up to 1.9 crore shares for sale. Expected size, losses, shareholders and risks.",
    images: ["/opengraph-image"],
  },
};

const DATA: IpoPageConfig = {
  slug: "acko-ipo",
  category: "Mainboard",
  status: "Upcoming",
  lastUpdated: "24 December 2026",
  datePublished: "2026-12-24",
  dateModified: "2026-12-24",
  headline: "Acko IPO: Expected Date, Size, Financials & DRHP Details",
  articleDescription: "Acko filed its draft IPO papers on 21 Dec 2026: ₹1,250 crore fresh issue plus up to 1.9 crore shares for sale. Expected size, losses, shareholders and risks.",
  companyName: "Acko",
  statusLabel: "Draft filed 21 Dec 2026",
  h1: "Acko IPO: Expected Date, Issue Size and Financials",
  subtitle: "The digital insurer filed its draft prospectus with SEBI on 21 December 2026. There is no opening date or price band yet.",
  quickAnswer: "Acko Technology & Services filed draft papers with SEBI on 21 December 2026 for a fresh issue of up to ₹1,250 crore and an offer for sale of up to 1.9 crore shares. Press estimates put the total at ₹2,700–₹3,000 crore and the company's value near $2 billion. No date or price band has been set, and SEBI has to review the draft first. Acko lost ₹226 crore in FY26.",
  heroMetrics: [
    { label: "Fresh issue", value: "₹1,250 Cr", hint: "Maximum" },
    { label: "Offer for sale", value: "1.9 Cr shares", hint: "Maximum" },
    { label: "FY26 loss", value: "₹226 Cr", hint: "FY25: ₹321.8 Cr" },
    { label: "Opening date", value: "Not set", hint: "SEBI review pending", highlight: true },
  ],
  details: [
    { label: "Company", value: "Acko Technology & Services Limited" },
    { label: "Draft filed", value: "21 December 2026" },
    { label: "Fresh issue", value: "Up to ₹1,250 crore" },
    { label: "Offer for sale", value: "Up to 1.9 crore shares" },
    { label: "Possible pre-IPO sale", value: "Up to ₹250 crore, which would reduce the fresh issue" },
    { label: "Estimated total size", value: "₹2,700 to ₹3,000 crore (press estimate)" },
    { label: "Use of fresh money", value: "₹800 crore into its insurance companies, ₹150 crore for technology salaries, balance for general purposes" },
    { label: "Investor quota", value: "QIB at least 75%, NII up to 15%, retail up to 10%" },
    { label: "Largest shareholder", value: "General Atlantic, 26.52% (not selling)" },
    { label: "Lead managers", value: "ICICI Securities, Morgan Stanley, Kotak Mahindra Capital, Zerodha Corporate Advisors" },
    { label: "Price band and lot size", value: "Not announced" },
  ],
  financials: [
    { metric: "Total income", fy26: "₹2,953 Cr", h1fy27: "₹1,866.35 Cr" },
    { metric: "Net loss", fy25: "₹321.8 Cr", fy26: "₹226 Cr", h1fy27: "₹114 Cr" },
    { metric: "Combined ratio", fy25: "124.39%", fy26: "101.62%", h1fy27: "105.46%" },
  ],
  aboutTitle: "How Acko makes money",
  aboutParagraphs: [
    "Acko sells insurance directly to customers through its app and partners instead of agents. Health policies brought in 48% of its ₹2,920 crore of gross premium, motor 41%, life 6% and other cover 5%.",
    "The number to watch is the combined ratio, which adds claims and running costs as a share of premium. Below 100% an insurer makes money on its policies. Acko improved from 124.39% to 101.62% in FY26, then slipped to 105.46% in the first half of FY27.",
    "No single founder or group controls the company, so it has no promoter. Selling shareholders include Lightspeed, Intact, Amazon, a Munich Re fund and co-founder Varun Dua.",
  ],
  strengths: [
    "Income grew about 30% in FY26 to ₹2,953 crore while the loss shrank by almost ₹96 crore.",
    "₹800 crore of new money goes straight into the insurance businesses as capital.",
    "The largest shareholder, General Atlantic, is not selling in the offer.",
    "Solvency of 1.66 times is above the 1.50 minimum regulators require.",
  ],
  risks: [
    "Still losing money: ₹114 crore in the first half of FY27.",
    "In August 2026 the insurance regulator barred it from opening new places of business for six months, because expenses of 36.65% exceeded the 31.50% limit.",
    "Solvency of 1.66 times leaves a modest cushion, so growth needs regular fresh capital.",
    "Retail investors get at most 10% of the offer, which will make allotment harder.",
    "Terms can change before launch, and SEBI may ask for revisions.",
  ],
  registrar: {
    name: "BSE",
    url: OFFICIAL_REGISTRARS.bse.url,
    steps: [
      "There is nothing to check yet: the Acko IPO has not opened for bids.",
      "The registrar will be named in the red herring prospectus.",
      "After allotment, you can check on the registrar's website, BSE or NSE with your PAN.",
    ],
  },
  faqs: [
    {
      q: "When will the Acko IPO open?",
      a: "No date has been announced. The draft was filed on 21 December 2026 and SEBI's review usually takes a few months, so 2027 is the realistic year. The exact dates come with the red herring prospectus.",
    },
    { q: "What is the Acko IPO price?", a: "It has not been set. The last rights issue was priced at ₹625 a share, but that does not fix the IPO price." },
    {
      q: "Is Acko profitable?",
      a: "No. It lost ₹226 crore in FY26 and ₹114 crore in the first half of FY27, although the FY26 loss was smaller than the ₹321.8 crore lost in FY25.",
    },
    {
      q: "Is there a retail quota in the Acko IPO?",
      a: "Yes, up to 10% of the net offer. Loss-making companies must reserve at least 75% for institutions, which leaves less for small investors. The draft also includes an employee quota.",
    },
    { q: "Which listed companies are similar to Acko?", a: "ICICI Lombard, Go Digit, New India Assurance, Niva Bupa and Star Health are the closest listed insurers." },
  ],
  sources: [
    { label: "Zerodha: Acko IPO", href: "https://zerodha.com/ipo/447335/acko/" },
    { label: "Inc42: Acko coverage", href: "https://inc42.com/company/acko/" },
  ],
  relatedLinks: [
    { label: "Upcoming IPO 2027 list", href: "/ipos/upcoming-ipo-2027" },
    { label: "Tata Sons IPO", href: "/ipos/tata-sons-ipo" },
    { label: "Razorpay IPO", href: "/ipos/razorpay-ipo" },
    { label: "PhonePe IPO", href: "/ipos/phonepe-ipo" },
    { label: "Zepto IPO", href: "/ipos/zepto-ipo" },
    { label: "Upcoming IPOs this week", href: "/ipos/upcoming-ipo" },
    { label: "How to check allotment", href: "/ipos/ipo-allotment-status" },
    { label: "SIP calculator", href: "/calculators/sip" },
  ],
};

export default function AckoIpoPage() {
  return <IpoDetailPage data={DATA} />;
}
