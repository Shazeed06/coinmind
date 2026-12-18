import type { Metadata } from "next";
import { site } from "@/lib/site";
import { OFFICIAL_REGISTRARS } from "@/lib/ipo-data";
import IpoDetailPage, { type IpoPageConfig } from "@/components/IpoDetailPage";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: { absolute: "NSE Share Price & IPO Recap: Listed ₹1,800, Trading ~₹2,510+ | CoinMind" },
  description:
    "National Stock Exchange (NSE) IPO listed exclusively on BSE (544937) on 24 Sep 2026 at ₹1,800 vs ₹1,785 issue price. Trades ~₹2,510–₹2,590 (+40%+) in Dec 2026.",
  keywords: [
    "NSE IPO",
    "NSE share price",
    "NSE IPO listing price",
    "BSE 544937 NSE share price",
    "National Stock Exchange share price",
    "NSE IPO issue price",
  ],
  alternates: { canonical: `${site.url}/ipos/nse-ipo` },
  openGraph: {
    locale: "en_IN",
    title: "NSE IPO & Share Price: Listed at ₹1,800 on BSE, Now ~₹2,510–₹2,590",
    description:
      "NSE listed exclusively on BSE (544937) on 24 Sep 2026 after receiving its Jan 2026 SEBI NOC. Full post-listing recap & fundamentals.",
    url: `${site.url}/ipos/nse-ipo`,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: "NSE Share Price (BSE: 544937) & Sept 2026 IPO Recap",
    description: "Issue price ₹1,785, debut ₹1,800, Dec 2026 trading ~₹2,510–₹2,590. Full exchange economics & risks.",
    images: ["/opengraph-image"],
  },
};

const DATA: IpoPageConfig = {
  companyName: "NSE (National Stock Exchange)",
  slug: "nse-ipo",
  category: "Mainboard",
  status: "Listed",
  statusLabel: "Listed 24 Sep 2026 · BSE: 544937",
  lastUpdated: "18 December 2026",
  h1: "NSE IPO & Share Price: Issue Price ₹1,785, BSE Listing & Dec 2026 Performance",
  subtitle:
    "The National Stock Exchange of India debuted exclusively on BSE (scrip code 544937) on 24 September 2026 at ₹1,800 and has climbed over 40% to ~₹2,510–₹2,590 by December 2026.",
  quickAnswer:
    "After receiving SEBI's No Objection Certificate (NOC) in January 2026, NSE launched its 100% Offer for Sale mainboard IPO in September 2026 at a ₹1,700–₹1,785 price band. Shares listed exclusively on BSE (code 544937) on 24 September 2026 at ₹1,800 (+0.84%) and have rallied post-listing to trade around ₹2,510–₹2,590 in mid-December 2026.",
  heroMetrics: [
    { label: "Final Issue Price", value: "₹1,785", hint: "Band ₹1,700 – ₹1,785" },
    { label: "Listing Price (BSE)", value: "₹1,800", hint: "+0.84% debut (24 Sep)" },
    { label: "Dec 2026 Price", value: "~₹2,510–₹2,590", hint: "+40%+ vs issue price", highlight: true },
    { label: "Listing Exchange", value: "BSE: 544937", hint: "100% Offer for Sale" },
  ],
  liveBanner: {
    badge: "Post-Listing Rally",
    title: "BSE: 544937 · Trading +40%+ Above ₹1,785 IPO Issue Price",
    summary:
      "Because exchange regulations prohibit self-listing, NSE shares trade exclusively on BSE under scrip code 544937. After a flat ₹1,800 debut on 24 September 2026, institutional accumulation pushed the stock into the ₹2,510–₹2,590 zone by mid-December 2026.",
    ctaLabel: "Check BSE Status Archive",
    ctaHref: OFFICIAL_REGISTRARS.bse.url,
  },
  details: [
    { label: "Company Name", value: "National Stock Exchange of India Limited (NSE)" },
    { label: "SEBI NOC Milestone", value: "Granted in January 2026" },
    { label: "Price Band & Issue Price", value: "₹1,700 – ₹1,785 per share (Issued at ₹1,785)" },
    { label: "Offer Structure", value: "100% Offer for Sale (institutional & PSU bank sellers)" },
    { label: "Listing Date", value: "24 September 2026" },
    { label: "Listing Price", value: "₹1,800.00 per share on BSE (+0.84%)" },
    { label: "BSE Scrip Code", value: "544937 (Listed exclusively on BSE)" },
    { label: "Mid-Dec 2026 Price Range", value: "Approximately ₹2,510 – ₹2,590 per share" },
  ],
  timeline: [
    { stage: "SEBI NOC Cleared", date: "Jan 2026", note: "Resolved decade-long listing wait" },
    { stage: "DRHP & Bidding", date: "Sep 2026", note: "₹1,700–₹1,785 price band" },
    { stage: "BSE Listing Debut", date: "24 Sep 2026", note: "Listed at ₹1,800 (BSE 544937)" },
    { stage: "Dec 2026 Trading", date: "Dec 2026", note: "~₹2,510–₹2,590 (+40%+ gain)" },
  ],
  aboutParagraphs: [
    "National Stock Exchange of India Limited (NSE) is India's largest securities exchange, commanding dominant market share across equity cash delivery and index derivatives turnover while operating Nifty 50 index licensing and clearing infrastructure.",
    "Following SEBI's landmark January 2026 NOC approval, public sector banks (such as SBI and Bank of Baroda), insurers, and global funds sold partial stakes through a 100% Offer for Sale without fresh dilution.",
    "Because SEBI cross-listing rules bar an exchange from listing on its own platform, NSE debuted solely on BSE (scrip code 544937) on 24 September 2026 and rewarded post-listing holders with >40% appreciation.",
  ],
  strengths: [
    "Near-monopoly derivatives & equity turnover franchise powering high operating leverage and free cash flow.",
    "Owns flagship Nifty benchmark indices (Nifty 50, Bank Nifty) with recurring data & licensing fees.",
    "Direct structural beneficiary of rising Indian retail Demat participation and SIP equity inflows.",
    "Strong post-listing institutional demand lifting shares from ₹1,800 debut to ~₹2,510–₹2,590.",
  ],
  risks: [
    "Regulatory sensitivity around F&O contract sizing, weekly expiry curbs, STT, or exchange transaction fee adjustments.",
    "Cyclical slowdown in retail derivative volumes during prolonged sideways or bear markets directly affects turnover fees.",
    "Valuation rerating above ₹2,500 demands consistent derivatives volume and index-revenue resilience.",
  ],
  registrar: {
    name: "BSE India Investor Portal",
    url: OFFICIAL_REGISTRARS.bse.url,
    steps: [
      "NSE shares are already listed on BSE under scrip code 544937 since 24 September 2026.",
      "Investors can track live market quotes on BSE India or their broker terminal.",
      "Historical IPO allotment records can be referenced via BSE Issue Application Status or MUFG Intime.",
    ],
  },
  faqs: [
    {
      q: "Why did NSE list on BSE instead of NSE?",
      a: "Under SEBI rules barring self-listing of stock exchanges, NSE cannot list its own shares on NSE and therefore listed exclusively on BSE under scrip code 544937 on 24 September 2026.",
    },
    {
      q: "What was NSE's IPO issue price vs current share price?",
      a: "NSE issued shares at ₹1,785 (upper end of ₹1,700–₹1,785), listed at ₹1,800 on 24 September 2026, and trades around ₹2,510–₹2,590 in mid-December 2026.",
    },
    {
      q: "Can retail investors buy NSE shares now?",
      a: "Yes. NSE shares trade freely on BSE (code 544937) through any Indian Demat and trading account.",
    },
  ],
  relatedLinks: [
    { label: "Reliance Jio Listing Recap", href: "/ipos/reliance-jio-ipo" },
    { label: "EAAA India Alternatives (Listed)", href: "/ipos/eaaa-india-alternatives-ipo" },
    { label: "All Open & Upcoming IPOs", href: "/ipos" },
    { label: "Carlsberg India IPO (Open)", href: "/ipos/carlsberg-india-ipo" },
    { label: "Income Tax Calculator", href: "/calculators/income-tax" },
  ],
  datePublished: "2026-09-16",
  dateModified: "2026-12-18",
  headline: "NSE IPO Recap & Share Price (BSE 544937): ₹1,785 Issue to ~₹2,510+ in Dec 2026",
  articleDescription:
    "Verified National Stock Exchange (NSE) post-listing recap: Jan 2026 SEBI NOC, Sept 24 BSE debut at ₹1,800, and Dec 2026 trading around ₹2,510–₹2,590.",
};

export default function NseIpoPage() {
  return <IpoDetailPage data={DATA} />;
}
