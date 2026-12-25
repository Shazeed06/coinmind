import type { Metadata } from "next";
import { site } from "@/lib/site";
import IpoDetailPage, { type IpoPageConfig } from "@/components/IpoDetailPage";

const KFINTECH_STATUS_URL = "https://ipostatus.kfintech.com/";

const TITLE = "Razorpay IPO Date, Size and Price Band (2027)";
const DESCRIPTION =
  "Razorpay IPO date and price band are not announced. Reports point to February 2027. See the ₹2,700 crore fresh issue, who is selling, and its results.";

export const metadata: Metadata = {
  title: { absolute: `${TITLE} | CoinMind` },
  description: DESCRIPTION,
  keywords: [
    "Razorpay IPO",
    "Razorpay IPO date",
    "Razorpay IPO price band",
    "Razorpay IPO size",
    "Razorpay DRHP",
  ],
  alternates: { canonical: `${site.url}/ipos/razorpay-ipo` },
  openGraph: {
    locale: "en_IN",
    title: TITLE,
    description: DESCRIPTION,
    url: `${site.url}/ipos/razorpay-ipo`,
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
  companyName: "Razorpay",
  slug: "razorpay-ipo",
  category: "Mainboard",
  status: "Upcoming",
  statusLabel: "Date not announced",
  lastUpdated: "24 December 2026",
  h1: "Razorpay IPO: Date, Size, Price Band and Latest Status",
  subtitle:
    "Razorpay, the online payments company, made its updated draft papers public in December 2026.",
  quickAnswer:
    "Razorpay has not announced an IPO date or price band. News reports point to February 2027. The plan is to raise up to ₹2,700 crore by issuing new shares, while existing shareholders sell up to 30.64 crore shares. SEBI has given its comments, so the final offer document is next.",
  heroMetrics: [
    { label: "IPO date", value: "Not announced", hint: "Reports say Feb 2027", highlight: true },
    { label: "New shares", value: "₹2,700 Cr", hint: "Money goes to Razorpay" },
    { label: "Offer for sale", value: "30.64 Cr shares", hint: "Money goes to sellers" },
    { label: "Price band", value: "Not announced", hint: "Lot size also not set" },
  ],
  liveBanner: {
    badge: "No date yet",
    title: "What has to happen next",
    summary:
      "Razorpay got SEBI's comments on 3 November 2026 and made its updated draft public on 3 December. The next step is the final offer document (RHP), which gives the dates, price band and lot size.",
    ctaLabel: "IPOs expected in 2027",
    ctaHref: "/ipos/upcoming-ipo-2027",
  },
  details: [
    { label: "Company", value: "Razorpay Software Limited" },
    { label: "Founders and promoters", value: "Harshil Mathur and Shashank Kumar" },
    { label: "New shares", value: "Up to ₹2,700 crore" },
    { label: "Offer for sale", value: "Up to 30.64 crore shares" },
    { label: "Possible private sale before the IPO", value: "Up to ₹540 crore, which would reduce the new-share part" },
    { label: "Largest seller", value: "Tiger Global, up to 11.45 crore shares" },
    { label: "Reported value of Razorpay", value: "About $5 billion (media reports, not confirmed)" },
    { label: "Face value", value: "₹2 a share" },
    { label: "Registrar", value: "KFin Technologies (KFintech)" },
    { label: "Price band and lot size", value: "Not announced" },
  ],
  financials: [
    { metric: "Revenue from operations (₹ crore)", fy24: "2,296", fy25: "3,764", fy26: "4,401", h1fy27: "2,408" },
    { metric: "Net loss (₹ crore)", fy25: "1,225", fy26: "392", h1fy27: "159" },
  ],
  aboutTitle: "What Razorpay does and how it will use the money",
  aboutParagraphs: [
    "Razorpay lets businesses accept payments online and in shops by card, UPI, net banking and wallets. It also handles salary and supplier payments. It had signed up 22.7 lakh online merchants by 30 September 2026, and about 4.3 lakh of them had taken a payment in the past year.",
    "Razorpay plans to spend ₹530 crore on cloud services, ₹440 crore on AI and technology tools, ₹375 crore on staff for its overseas business and ₹350 crore on brand building. The rest is for acquisitions and general use.",
    "The two founders plan to sell up to 60 lakh Razorpay shares each. Tiger Global, Ribbit Capital, Matrix Partners, GIC, Lightspeed and Mastercard are among the other sellers.",
  ],
  strengths: [
    "Razorpay was India's largest online payment gateway by payment value, according to the Redseer report in its draft papers.",
    "Razorpay's net loss fell from ₹1,225 crore in FY25 to ₹392 crore in FY26.",
    "Part of the money raised goes into the business.",
  ],
  risks: [
    "Razorpay still makes a loss: ₹159 crore in the six months to September 2026.",
    "Razorpay's growth has slowed. Revenue rose 9.8% in that half-year, against 17% in FY26.",
    "The Reserve Bank of India regulates payment companies, and a rule change can stop or slow new business.",
  ],
  registrar: {
    name: "KFintech",
    url: KFINTECH_STATUS_URL,
    steps: [
      "There is no Razorpay allotment to check yet, because bidding has not opened.",
      "The draft papers name KFintech as registrar. Confirm it in the final offer document (RHP).",
      "After bidding closes, check with your PAN on KFintech's site, BSE or NSE.",
    ],
  },
  faqs: [
    {
      q: "Is there a Razorpay share price or GMP now?",
      a: "No. Razorpay is not listed and has no price band, so there is no official share price. Any grey market premium shown for it has no real issue price to be measured against.",
    },
    {
      q: "How does the Razorpay IPO differ from the PhonePe IPO?",
      a: "Razorpay will issue new shares worth up to ₹2,700 crore, so part of the money goes into the business. The PhonePe IPO is only a sale by existing shareholders, and PhonePe receives nothing.",
    },
    {
      q: "Who can apply for the Razorpay IPO?",
      a: "Anyone with a demat account, a PAN and a bank account or UPI ID in their own name can apply once bidding opens. The draft also has a reserved portion for Razorpay employees.",
    },
  ],
  sources: [
    { label: "Business Today: Razorpay updated draft papers", href: "https://www.businesstoday.in/markets/ipo-corner/story/razorpay-ipo-updated-drhp-sebi-fresh-issue-ofs-570936-2026-12-03" },
    { label: "YourStory: Razorpay to raise ₹2,700 crore", href: "https://yourstory.com/2026/12/razorpay-updated-drhp-to-raise-rs-2700-cr-fresh-issue" },
  ],
  relatedLinks: [
    { label: "IPOs expected in 2027", href: "/ipos/upcoming-ipo-2027" },
    { label: "PhonePe IPO", href: "/ipos/phonepe-ipo" },
    { label: "Zepto IPO", href: "/ipos/zepto-ipo" },
    { label: "IPO calendar", href: "/ipos" },
    { label: "How to open a demat account", href: "/blog/how-to-open-demat-account" },
  ],
  datePublished: "2026-10-29",
  dateModified: "2026-12-24",
  headline: "Razorpay IPO: Date, Size, Price Band and Latest Status",
  articleDescription: DESCRIPTION,
};

export default function RazorpayIpoPage() {
  return <IpoDetailPage data={DATA} />;
}
