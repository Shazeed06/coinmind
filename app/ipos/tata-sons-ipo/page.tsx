import type { Metadata } from "next";
import { site } from "@/lib/site";
import { OFFICIAL_REGISTRARS } from "@/lib/ipo-data";
import IpoDetailPage, { type IpoPageConfig } from "@/components/IpoDetailPage";

export const metadata: Metadata = {
  title: { absolute: "Tata Sons IPO: Expected Date, RBI Order & Latest Status | CoinMind" },
  description:
    "Will Tata Sons list in 2027? RBI has ordered it, the board agreed on 30 Nov 2026 and Tata Trusts is contesting it. Expected date, size estimates and next steps.",
  keywords: ["Tata Sons IPO", "Tata Sons IPO date", "Tata Sons IPO news", "Tata Sons share price", "Tata Sons listing", "Tata Sons RBI"],
  alternates: { canonical: `${site.url}/ipos/tata-sons-ipo` },
  openGraph: {
    locale: "en_IN",
    title: "Tata Sons IPO: Expected Date, RBI Order & Latest Status",
    description:
      "Will Tata Sons list in 2027? RBI has ordered it, the board agreed on 30 Nov 2026 and Tata Trusts is contesting it. Expected date, size estimates and next steps.",
    url: `${site.url}/ipos/tata-sons-ipo`,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tata Sons IPO: Expected Date, RBI Order & Latest Status",
    description:
      "Will Tata Sons list in 2027? RBI has ordered it, the board agreed on 30 Nov 2026 and Tata Trusts is contesting it. Expected date, size estimates and next steps.",
    images: ["/opengraph-image"],
  },
};

const DATA: IpoPageConfig = {
  slug: "tata-sons-ipo",
  category: "Mainboard",
  status: "Upcoming",
  lastUpdated: "24 December 2026",
  datePublished: "2026-12-24",
  dateModified: "2026-12-24",
  headline: "Tata Sons IPO: Expected Date, RBI Order & Latest Status",
  articleDescription: "Will Tata Sons list in 2027? RBI has ordered it, the board agreed on 30 Nov 2026 and Tata Trusts is contesting it. Expected date, size estimates and next steps.",
  companyName: "Tata Sons",
  statusLabel: "Listing ordered · no draft filed",
  h1: "Tata Sons IPO: Expected Date, RBI Order and Latest Status",
  subtitle: "The holding company of the Tata Group has told the Reserve Bank it will comply with the order to list. A court case and a shareholder vote stand in the way.",
  quickAnswer: "There is no confirmed Tata Sons IPO date and no draft prospectus. The Reserve Bank of India requires the company to list, and rejected its request to give up its registration on 11 September 2026. The board approved going ahead on 30 November 2026. Tata Sons then told RBI it would list within 180 days of shareholder approval. Reports point to June–August 2027, but Tata Trusts, which owns about 66%, opposes the listing and has gone to court.",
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
    { label: "Request to deregister", value: "Applied March 2024, rejected by RBI on 11 September 2026" },
    { label: "Board decision", value: "Approved the listing plan on 30 November 2026" },
    { label: "Commitment to RBI", value: "List within 180 days of shareholder approval" },
    { label: "Next court date", value: "21 January 2027 in most reports; one says 1 January" },
    { label: "Main shareholders", value: "Tata Trusts about 66%, Shapoorji Pallonji Group about 18.4%, listed Tata companies about 13%" },
    { label: "Price band and lot size", value: "Not announced" },
  ],
  timeline: [
    { stage: "RBI upper-layer classification", date: "Sep 2022", note: "Three years allowed to list" },
    { stage: "Applied to surrender registration", date: "Mar 2024", note: "After repaying borrowings" },
    { stage: "RBI rejects the request", date: "11 Sep 2026" },
    { stage: "RBI repeats the requirement", date: "16 Nov 2026" },
    { stage: "Board approves listing", date: "30 Nov 2026", note: "Noel Tata dissented" },
    { stage: "Letter to RBI", date: "10 Dec 2026", note: "180-day commitment" },
    { stage: "Reported target window", date: "Jun–Aug 2027", note: "Not confirmed" },
  ],
  aboutTitle: "Why Tata Sons has to list, and what could stop it",
  aboutParagraphs: [
    "Tata Sons owns the group's stakes in companies such as TCS, Tata Motors, Tata Steel and Indian Hotels. RBI treats it as a large non-banking finance company, and its rules require the biggest of those to be listed. Tata Sons repaid its debt and tried to give up the registration, but RBI refused in September 2026.",
    "Several steps remain. The company must convert from private to public and change its articles, which restrict share transfers. A lawyer quoted in press coverage says that needs 75% of shareholder votes, more than can be reached without Tata Trusts. The board also needs a shareholder meeting, and an order that has frozen the activities of the Sir Ratan Tata Trust makes one harder to hold.",
    "The Bombay High Court has said board decisions will depend on the outcome of the case brought by two of the trusts. That is why the June to August 2027 window should be read as a target.",
    "Size figures are guesses for now. One widely quoted number, ₹30,250 crore, is simply 2.5% of a ₹12.1 lakh crore valuation taken from a court filing. Other estimates run from ₹55,000 crore to ₹80,000 crore.",
  ],
  strengths: [
    "Owns controlling stakes in some of India's largest listed companies.",
    "RBI has repeated the listing requirement in writing, which keeps up the pressure to act.",
    "A task force led by the finance and strategy heads is preparing the listing.",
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
      a: "No date has been announced. Bloomberg reported a target of June to August 2027, with discussions still preliminary. Tata Sons has told RBI it will list within 180 days of shareholder approval, which has not happened yet.",
    },
    {
      q: "Why does Tata Sons have to launch an IPO?",
      a: "RBI classified it as an upper-layer NBFC in September 2022. Companies in that group must list on a stock exchange. RBI rejected its request to give up the registration in September 2026.",
    },
    {
      q: "Why does Tata Trusts oppose the listing?",
      a: "Noel Tata, who chairs Tata Trusts, fears a listing would change how the group has been run for 158 years. The trusts own about 66% of Tata Sons, and an alternative restructuring they backed was rejected by the board.",
    },
    {
      q: "What will the size of the Tata Sons IPO be?",
      a: "It has not been decided. Published estimates range from ₹30,250 crore to ₹80,000 crore, depending on the valuation and the share of the company sold.",
    },
    {
      q: "Can I buy Tata Sons shares now?",
      a: "No. Tata Sons is a private company. Some listed Tata companies own small stakes in it, including Tata Chemicals and Tata Motors with about 3% each, Tata Power with about 2% and Tata Investment Corporation with 0.33%. Their share prices already react to listing news.",
    },
    {
      q: "Will Tata company shareholders get a quota?",
      a: "That is not known. A shareholder quota is possible when a listed parent brings out a subsidiary's IPO, but here the holding company itself is listing. Wait for the draft prospectus.",
    },
  ],
  sources: [
    {
      label: "Business Today: Tata Sons listing task force",
      href: "https://www.businesstoday.in/latest/corporate/story/tata-sons-sets-up-taskforce-for-2027-listing-eyes-june-august-window-report-571127-2026-12-03",
    },
    {
      label: "Millennium Post: 180-day commitment to RBI",
      href: "https://www.millenniumpost.in/business/tata-sons-commits-to-listing-within-180-days-of-getting-shareholder-nod-686499",
    },
    { label: "Outlook Money: RBI listing requirement", href: "https://www.outlookmoney.com/invest/rbi-tata-sons-mandatory-listing-requirement-upper-layer-nbfc-rules" },
    {
      label: "Times of Startup India: board vote and size estimate",
      href: "https://www.timesofstartupindia.com/post/tata-sons-ipo-bank-talks-rs-30250-crore-rbi-listing-plan-december-11",
    },
  ],
  relatedLinks: [
    { label: "Upcoming IPO 2027 list", href: "/ipos/upcoming-ipo-2027" },
    { label: "Acko IPO", href: "/ipos/acko-ipo" },
    { label: "Razorpay IPO", href: "/ipos/razorpay-ipo" },
    { label: "PhonePe IPO", href: "/ipos/phonepe-ipo" },
    { label: "Zepto IPO", href: "/ipos/zepto-ipo" },
    { label: "Upcoming IPOs this week", href: "/ipos/upcoming-ipo" },
    { label: "How to check allotment", href: "/ipos/ipo-allotment-status" },
    { label: "SIP calculator", href: "/calculators/sip" },
  ],
};

export default function TataSonsIpoPage() {
  return <IpoDetailPage data={DATA} />;
}
