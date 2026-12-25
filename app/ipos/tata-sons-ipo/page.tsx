import type { Metadata } from "next";
import { site } from "@/lib/site";
import { OFFICIAL_REGISTRARS } from "@/lib/ipo-data";
import IpoDetailPage, { type IpoPageConfig } from "@/components/IpoDetailPage";

export const metadata: Metadata = {
  title: { absolute: "Tata Sons IPO: Expected Date & RBI Order | CoinMind" },
  description: "Tata Sons IPO has no date or draft yet. RBI requires a listing, the board agreed on 30 Nov 2026 and Tata Trusts is in court. Status and next steps.",
  keywords: [
    "Tata Sons IPO",
    "Tata Sons IPO date",
    "Tata Sons IPO news",
    "Tata Sons share price",
    "Tata Sons listing",
    "Tata Sons RBI",
  ],
  alternates: { canonical: `${site.url}/ipos/tata-sons-ipo` },
  openGraph: {
    locale: "en_IN",
    title: "Tata Sons IPO: Expected Date & RBI Order",
    description: "Tata Sons IPO has no date or draft yet. RBI requires a listing, the board agreed on 30 Nov 2026 and Tata Trusts is in court. Status and next steps.",
    url: `${site.url}/ipos/tata-sons-ipo`,
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tata Sons IPO: Expected Date & RBI Order",
    description: "Tata Sons IPO has no date or draft yet. RBI requires a listing, the board agreed on 30 Nov 2026 and Tata Trusts is in court. Status and next steps.",
    images: ["/opengraph-image.png"],
  },
};

const DATA: IpoPageConfig = {
  slug: "tata-sons-ipo",
  category: "Mainboard",
  status: "Upcoming",
  lastUpdated: "24 December 2026",
  datePublished: "2026-12-24",
  dateModified: "2026-12-24",
  headline: "Tata Sons IPO: Expected Date & RBI Order",
  articleDescription: "Tata Sons IPO has no date or draft yet. RBI requires a listing, the board agreed on 30 Nov 2026 and Tata Trusts is in court. Status and next steps.",
  companyName: "Tata Sons",
  statusLabel: "Listing ordered · no draft filed",
  h1: "Tata Sons IPO: expected date, RBI order and latest status",
  subtitle: "The holding company of the Tata Group has told the Reserve Bank it will comply with the order to list. A court case and a shareholder vote stand in the way.",
  quickAnswer: "There is no confirmed Tata Sons IPO date and no draft prospectus. The Reserve Bank of India requires the company to list and rejected its request to give up its registration in September 2026. The board approved a listing on 30 November 2026. Reports point to June to August 2027, but Tata Trusts, which owns about 66%, opposes it.",
  heroMetrics: [
    { label: "Reported target", value: "Jun–Aug 2027", hint: "Preliminary, may change", highlight: true },
    { label: "Draft prospectus", value: "Not filed", hint: "As of 24 Dec 2026" },
    { label: "Tata Trusts stake", value: "About 66%", hint: "Opposes the listing" },
    { label: "Issue size", value: "Not decided", hint: "Estimates vary widely" },
  ],
  details: [
    { label: "Company", value: "Tata Sons Private Limited" },
    { label: "Role", value: "Holding company of the Tata Group" },
    { label: "Why it must list", value: "RBI classed it as an upper-layer NBFC in September 2022, which carries a listing requirement" },
    { label: "Request to deregister", value: "Applied March 2024, rejection reported in September 2026" },
    { label: "Board decision", value: "Approved the listing on 30 November 2026, on the chairman’s casting vote" },
    { label: "Commitment to RBI", value: "List within 180 days of shareholder approval" },
    { label: "Next court date", value: "21 January 2027 in most reports; one says 1 January" },
    { label: "Main shareholders", value: "Tata Trusts about 66%, Shapoorji Pallonji Group 18.37%, listed Tata companies about 13%" },
    { label: "Price band and lot size", value: "Not announced" },
  ],
  timeline: [
    { stage: "RBI upper-layer classification", date: "Sep 2022", note: "Three years allowed to list" },
    { stage: "Applied to surrender registration", date: "Mar 2024", note: "After repaying borrowings" },
    { stage: "RBI rejection reported", date: "Sep 2026" },
    { stage: "RBI repeats the requirement", date: "16 Nov 2026" },
    { stage: "Board approves listing", date: "30 Nov 2026", note: "Noel Tata opposed it" },
    { stage: "Letter to RBI", date: "10 Dec 2026", note: "180-day commitment" },
    { stage: "Reported target window", date: "Jun–Aug 2027", note: "Not confirmed" },
  ],
  aboutTitle: "Why Tata Sons has to list, and what could stop it",
  aboutParagraphs: [
    "Tata Sons owns the group’s stakes in companies such as TCS, Tata Motors, Tata Steel and Indian Hotels. RBI treats it as a large non-banking finance company, and its rules require the biggest of those to list. Tata Sons repaid its debt and tried to give up the registration, but RBI refused.",
    "Several steps remain. The company must convert from private to public and change its articles, which restrict share transfers. That needs a shareholder vote, and Tata Trusts holds about 66% of the shares.",
    "The Bombay High Court has said board decisions will depend on the outcome of a case brought by two of the trusts. The June to August 2027 window is therefore a target, not a schedule.",
    "No issue size has been decided. The widely quoted ₹30,250 crore is simply 2.5% of a ₹12.1 lakh crore valuation taken from a court filing.",
  ],
  strengths: [
    "It owns large stakes in some of India’s biggest listed companies.",
    "RBI repeated the listing requirement in writing in November 2026.",
    "The Shapoorji Pallonji Group, the second-largest shareholder, supports a listing.",
  ],
  risks: [
    "Tata Trusts, the majority owner, opposes the plan and is fighting it in court.",
    "The shareholder vote may fail or be delayed.",
    "Holding companies often trade well below the value of the shares they own.",
    "No draft has been filed, so there are no verified issue terms or financial disclosures to judge.",
  ],
  registrar: {
    name: "BSE",
    url: OFFICIAL_REGISTRARS.bse.url,
    steps: [
      "There is nothing to check yet: the Tata Sons IPO has not opened for bids.",
      "The registrar will be named in the red herring prospectus.",
      "After allotment, you can check on the registrar's website, BSE or NSE with your PAN.",
    ],
  },
  faqs: [
    {
      q: "What is the Tata Sons IPO date?",
      a: "No date has been announced. Bloomberg reported a target of June to August 2027. Tata Sons has told RBI it will list within 180 days of shareholder approval, which had not happened by 24 December 2026.",
    },
    {
      q: "Why does Tata Trusts oppose the listing?",
      a: "Noel Tata, who chairs Tata Trusts, fears a listing would change how the group is run. An alternative restructuring backed by the trusts was rejected by the board.",
    },
    {
      q: "What will the size of the Tata Sons IPO be?",
      a: "It has not been decided. The ₹30,250 crore figure in many reports is an estimate based on selling 2.5% of the company.",
    },
    {
      q: "Can I buy Tata Sons shares now?",
      a: "No. Tata Sons is a private company. Some listed Tata companies, including Tata Chemicals, Tata Motors, Tata Power and Tata Investment Corporation, own small stakes in it.",
    },
    {
      q: "Will Tata company shareholders get a quota?",
      a: "That is not known. A shareholder quota is possible when a listed parent brings out a subsidiary’s IPO, but here the holding company itself would list.",
    },
  ],
  sources: [
    {
      label: "Business Standard: 180-day roadmap to RBI",
      href: "https://www.business-standard.com/companies/news/tata-sons-sends-180-day-listing-roadmap-to-rbi-amid-ongoing-court-battle-126121001369_1.html",
    },
    {
      label: "Business Today: RBI rejects deregistration",
      href: "https://www.businesstoday.in/india/story/tata-sons-listing-may-be-inevitable-after-rbi-rejection-to-deregister-as-cic-555212-2026-09-13",
    },
    {
      label: "Business Today: listing task force",
      href: "https://www.businesstoday.in/latest/corporate/story/tata-sons-sets-up-taskforce-for-2027-listing-eyes-june-august-window-report-571127-2026-12-03",
    },
  ],
  relatedLinks: [
    { label: "Upcoming IPO 2027 list", href: "/ipos/upcoming-ipo-2027" },
    { label: "Open and upcoming IPOs", href: "/ipos" },
    { label: "Acko IPO", href: "/ipos/acko-ipo" },
    { label: "PhonePe IPO", href: "/ipos/phonepe-ipo" },
    { label: "Razorpay IPO", href: "/ipos/razorpay-ipo" },
    { label: "Zepto IPO", href: "/ipos/zepto-ipo" },
  ],
};

export default function TataSonsIpoPage() {
  return <IpoDetailPage data={DATA} />;
}
