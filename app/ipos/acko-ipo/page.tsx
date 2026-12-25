import type { Metadata } from "next";
import { site } from "@/lib/site";
import { OFFICIAL_REGISTRARS } from "@/lib/ipo-data";
import IpoDetailPage, { type IpoPageConfig } from "@/components/IpoDetailPage";

export const metadata: Metadata = {
  title: { absolute: "Acko IPO: Expected Date, Size & Financials | CoinMind" },
  description: "Acko filed draft IPO papers on 21 Dec 2026: ₹1,250 crore of new shares plus up to 1.9 crore shares for sale. No date yet. Losses, solvency and risks.",
  keywords: [
    "Acko IPO",
    "Acko IPO date",
    "Acko IPO price",
    "Acko DRHP",
    "Acko share price",
    "Acko insurance IPO",
  ],
  alternates: { canonical: `${site.url}/ipos/acko-ipo` },
  openGraph: {
    locale: "en_IN",
    title: "Acko IPO: Expected Date, Size & Financials",
    description: "Acko filed draft IPO papers on 21 Dec 2026: ₹1,250 crore of new shares plus up to 1.9 crore shares for sale. No date yet. Losses, solvency and risks.",
    url: `${site.url}/ipos/acko-ipo`,
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Acko IPO: Expected Date, Size & Financials",
    description: "Acko filed draft IPO papers on 21 Dec 2026: ₹1,250 crore of new shares plus up to 1.9 crore shares for sale. No date yet. Losses, solvency and risks.",
    images: ["/opengraph-image.png"],
  },
};

const DATA: IpoPageConfig = {
  slug: "acko-ipo",
  category: "Mainboard",
  status: "Upcoming",
  lastUpdated: "24 December 2026",
  datePublished: "2026-12-24",
  dateModified: "2026-12-24",
  headline: "Acko IPO: Expected Date, Size & Financials",
  articleDescription: "Acko filed draft IPO papers on 21 Dec 2026: ₹1,250 crore of new shares plus up to 1.9 crore shares for sale. No date yet. Losses, solvency and risks.",
  companyName: "Acko",
  statusLabel: "Draft filed 21 Dec 2026",
  h1: "Acko IPO: expected date, issue size and financials",
  subtitle: "The digital insurer filed its draft prospectus with SEBI on 21 December 2026. There is no opening date or price band yet.",
  quickAnswer: "Acko has no IPO date or price band yet. It filed draft papers with SEBI on 21 December 2026 for up to ₹1,250 crore of new shares and an offer for sale of up to 1.9 crore shares. SEBI has to review the draft first. Acko lost ₹225.93 crore in FY26 and ₹114.15 crore in the next six months.",
  heroMetrics: [
    { label: "Fresh issue", value: "₹1,250 Cr", hint: "Maximum" },
    { label: "Offer for sale", value: "1.9 Cr shares", hint: "Maximum" },
    { label: "FY26 loss", value: "₹225.93 Cr", hint: "FY25: ₹321.80 Cr" },
    { label: "Opening date", value: "Not announced", hint: "SEBI review pending", highlight: true },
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
    { label: "Registrar named in the draft", value: "MUFG Intime India" },
    { label: "Price band and lot size", value: "Not announced" },
  ],
  financials: [
    { metric: "Total income", fy24: "₹1,780.78 Cr", fy25: "₹2,274.69 Cr", fy26: "₹2,953.50 Cr", h1fy27: "₹1,866.35 Cr" },
    { metric: "Net loss", fy24: "₹424.70 Cr", fy25: "₹321.80 Cr", fy26: "₹225.93 Cr", h1fy27: "₹114.15 Cr" },
    { metric: "Combined ratio", fy24: "124.39%", fy25: "114.20%", fy26: "101.62%", h1fy27: "105.46%" },
  ],
  aboutTitle: "How Acko makes money",
  aboutParagraphs: [
    "Acko sells insurance directly to customers through its app and through partners instead of agents. Health policies brought in 48% of its ₹2,920 crore of gross premium, motor 41%, life 6% and other cover 5%.",
    "The combined ratio adds claims and running costs as a share of premium. Below 100% an insurer makes money on its policies. Acko improved from 124.39% in FY24 to 114.20% in FY25 and 101.62% in FY26, then slipped to 105.46% in the six months to September 2026.",
    "No founder or group controls the company, so it has no promoter. Selling shareholders include Lightspeed, Intact, Amazon, a Munich Re fund and co-founder Varun Dua.",
  ],
  strengths: [
    "Income grew about 30% in FY26, to ₹2,953.50 crore, while the loss shrank by almost ₹96 crore.",
    "₹800 crore of the new money is meant as capital for the insurance companies.",
    "The largest shareholder, General Atlantic, is not selling in the offer.",
  ],
  risks: [
    "It still loses money: ₹114.15 crore in the six months to September 2026.",
    "On 19 August 2026 the insurance regulator barred it from opening new places of business for six months. The reason was FY25 expenses of 47.71% of premium, against a limit of 31.50%.",
    "FY26 expenses, at 36.65%, were also above the limit. Its request for relief for that year is pending.",
    "The general insurer’s solvency ratio fell from 2.30 in March 2025 to 1.66 in September 2026. The minimum is 1.50.",
    "Issue terms can change before launch, and SEBI may ask for revisions.",
  ],
  registrar: {
    name: "MUFG Intime",
    url: OFFICIAL_REGISTRARS.linkintime.url,
    steps: [
      "There is nothing to check yet: the Acko IPO has not opened for bids.",
      "The draft names MUFG Intime India as registrar.",
      "After allotment you can check there, or on BSE or NSE, with your PAN.",
    ],
  },
  faqs: [
    {
      q: "When will the Acko IPO open?",
      a: "No date has been announced. SEBI has to review the draft filed on 21 December 2026, which usually takes a few months. The exact dates come with the red herring prospectus.",
    },
    {
      q: "What is the Acko IPO price?",
      a: "It has not been set. The last rights issue was priced at ₹625 a share, but that does not fix the IPO price.",
    },
    {
      q: "Why was Acko penalised by the insurance regulator?",
      a: "Its FY25 management expenses were 47.71% of premium, against a limit of 31.50%. The order of 19 August 2026 carried a warning and stopped it opening new places of business for six months.",
    },
    {
      q: "Is there a retail quota in the Acko IPO?",
      a: "Yes, up to 10% of the net offer. At least 75% goes to institutions because the company does not have the profit record needed for the usual quota.",
    },
    {
      q: "Which listed companies are similar to Acko?",
      a: "ICICI Lombard, Go Digit, New India Assurance, Niva Bupa and Star Health are the closest listed insurers.",
    },
  ],
  sources: [
    { label: "Acko draft red herring prospectus (PDF)", href: "https://s3.ap-south-1.amazonaws.com/zerodha.market/DRHP_Acko_Full.pdf" },
    { label: "Zerodha: Acko IPO", href: "https://zerodha.com/ipo/447335/acko/" },
  ],
  relatedLinks: [
    { label: "Upcoming IPO 2027 list", href: "/ipos/upcoming-ipo-2027" },
    { label: "Open and upcoming IPOs", href: "/ipos" },
    { label: "Zepto IPO", href: "/ipos/zepto-ipo" },
    { label: "Razorpay IPO", href: "/ipos/razorpay-ipo" },
    { label: "PhonePe IPO", href: "/ipos/phonepe-ipo" },
    { label: "Tata Sons IPO", href: "/ipos/tata-sons-ipo" },
  ],
};

export default function AckoIpoPage() {
  return <IpoDetailPage data={DATA} />;
}
