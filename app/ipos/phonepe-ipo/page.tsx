import type { Metadata } from "next";
import { site } from "@/lib/site";
import { OFFICIAL_REGISTRARS } from "@/lib/ipo-data";
import IpoDetailPage, { type IpoPageConfig } from "@/components/IpoDetailPage";

const TITLE = "PhonePe IPO Date, Size and Price Band (2027)";
const DESCRIPTION =
  "PhonePe IPO date and price band are not announced. Reports point to early 2027. See the 5.07 crore share offer, who is selling, and its first profit.";

export const metadata: Metadata = {
  title: { absolute: `${TITLE} | CoinMind` },
  description: DESCRIPTION,
  keywords: [
    "PhonePe IPO",
    "PhonePe IPO date",
    "PhonePe IPO price band",
    "PhonePe IPO size",
    "PhonePe IPO valuation",
  ],
  alternates: { canonical: `${site.url}/ipos/phonepe-ipo` },
  openGraph: {
    locale: "en_IN",
    title: TITLE,
    description: DESCRIPTION,
    url: `${site.url}/ipos/phonepe-ipo`,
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
  companyName: "PhonePe",
  slug: "phonepe-ipo",
  category: "Mainboard",
  status: "Upcoming",
  statusLabel: "Date not announced",
  lastUpdated: "24 December 2026",
  h1: "PhonePe IPO: Date, Size, Price Band and Latest Status",
  subtitle:
    "PhonePe, the Walmart-owned UPI app, has SEBI's clearance but no launch date.",
  quickAnswer:
    "PhonePe has not announced an IPO date or price band. News reports point to a listing between late January and March 2027. Existing shareholders plan to sell up to 5.07 crore shares, led by Walmart. PhonePe will not issue new shares, so none of the money goes to the company.",
  heroMetrics: [
    { label: "IPO date", value: "Not announced", hint: "Reports say early 2027", highlight: true },
    { label: "Issue size", value: "5.07 Cr shares", hint: "All offer for sale" },
    { label: "Price band", value: "Not announced", hint: "Lot size also not set" },
    { label: "H1 FY27 profit", value: "₹201.2 Cr", hint: "April – September 2026" },
  ],
  liveBanner: {
    badge: "No date yet",
    title: "What has to happen next",
    summary:
      "PhonePe paused its IPO in March 2026 because of weak markets. On 8 December 2026 it added new results to its draft papers. An updated draft and then the final offer document (RHP) must follow. The RHP gives the dates, price band and lot size.",
    ctaLabel: "IPOs expected in 2027",
    ctaHref: "/ipos/upcoming-ipo-2027",
  },
  details: [
    { label: "Company", value: "PhonePe Limited" },
    { label: "Main owner", value: "Walmart, through WM Digital Commerce Holdings" },
    { label: "Issue type", value: "Offer for sale only, up to 5,06,60,446 shares" },
    { label: "Walmart's part", value: "Up to 4.59 crore shares, about 9% of PhonePe" },
    { label: "Other sellers", value: "Tiger Global and Microsoft, selling their full holdings" },
    { label: "Reported value of PhonePe", value: "$10 billion to $15 billion (media reports, not confirmed)" },
    { label: "Draft papers", value: "Updated draft January 2026; new results added 8 December 2026" },
    { label: "Price band and lot size", value: "Not announced" },
  ],
  financials: [
    { metric: "Revenue from operations (₹ crore)", fy24: "5,064", fy25: "7,115", fy26: "7,920", h1fy27: "4,889" },
    { metric: "Profit or loss (₹ crore)", fy24: "−1,996", fy25: "−1,727", fy26: "−2,792", h1fy27: "201.2" },
  ],
  aboutTitle: "How PhonePe makes money",
  aboutParagraphs: [
    "PhonePe is India's largest UPI app. It handled 45.3% of UPI payments on NPCI-listed apps in October 2026, ahead of Google Pay at 32.1%. It earns from shop payments, loans, insurance and investing.",
    "PhonePe made its first half-year profit, ₹201.2 crore, in April to September 2026. Lending grew fastest: that income rose 143% to ₹901.9 crore. Shop payments brought in ₹2,161 crore.",
    "Since 15 October 2026, shops pay a fee of 0.4% on many UPI payments above ₹2,000. Small shops are exempt, and customers do not pay it. Before that, UPI payments had carried no such fee since 2020.",
  ],
  strengths: [
    "PhonePe had 259 million monthly active users on 30 September 2026.",
    "PhonePe's lending income more than doubled in a year.",
    "PhonePe reported ₹7,354.5 crore in bank balances and investments on 30 September 2026.",
  ],
  risks: [
    "NPCI plans to cap any one app at 30% of UPI payments. PhonePe is above that, and the deadline is 31 December 2026 unless it is extended again.",
    "PhonePe has shown a profit for only one half-year so far.",
    "The IPO brings no money into PhonePe.",
  ],
  registrar: {
    name: "BSE status page",
    url: OFFICIAL_REGISTRARS.bse.url,
    steps: [
      "There is no PhonePe allotment to check yet, because bidding has not opened.",
      "When it opens, the final offer document (RHP) will name the registrar.",
      "After bidding closes, check with your PAN on the registrar's site or on BSE.",
    ],
  },
  faqs: [
    {
      q: "Why was the PhonePe IPO postponed in 2026?",
      a: "PhonePe paused the plan in March 2026, when share markets were unsettled by the conflict in West Asia. It restarted in December 2026 by adding its new results to the draft papers.",
    },
    {
      q: "Can I buy PhonePe shares before the IPO?",
      a: "Not on any stock exchange. Be careful with websites or messages that offer early PhonePe shares or guaranteed allotment. IPO applications go only through your bank or broker once bidding opens.",
    },
    {
      q: "Are PhonePe's founders selling shares in the IPO?",
      a: "No. Reports on the draft papers say the founders are not selling. Walmart, Tiger Global and Microsoft are.",
    },
  ],
  sources: [
    { label: "Entrackr: PhonePe H1 FY27 results", href: "https://entrackr.com/fintrackr/phonepe-posts-rs-201-cr-net-profit-in-h1-fy27-revenue-grows-25-12879242" },
    { label: "Inc42: PhonePe eyes IPO by March 2027", href: "https://inc42.com/buzz/with-upi-mdr-clarity-phonepe-eyes-ipo-by-march-2027/" },
    { label: "Indian Startup News: PhonePe may list in late January", href: "https://indianstartupnews.com/news/phonepe-may-list-in-late-january-at-a-valuation-of-up-to-15-billion-after-achieving-profitability-12898637" },
  ],
  relatedLinks: [
    { label: "IPOs expected in 2027", href: "/ipos/upcoming-ipo-2027" },
    { label: "Razorpay IPO", href: "/ipos/razorpay-ipo" },
    { label: "Zepto IPO", href: "/ipos/zepto-ipo" },
    { label: "IPO calendar", href: "/ipos" },
    { label: "What is an IPO?", href: "/glossary/ipo" },
  ],
  datePublished: "2026-09-16",
  dateModified: "2026-12-24",
  headline: "PhonePe IPO: Date, Size, Price Band and Latest Status",
  articleDescription: DESCRIPTION,
};

export default function PhonepeIpoPage() {
  return <IpoDetailPage data={DATA} />;
}
