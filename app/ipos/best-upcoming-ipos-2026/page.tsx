import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import FaqAccordion from "@/components/FaqAccordion";

export const metadata: Metadata = {
  title: { absolute: "Best Upcoming IPOs (Dec 2026 – Early 2027): Ranked Watchlist | CoinMind" },
  description:
    "Editorial shortlist of standout open and upcoming IPOs in India (Dec 2026 – Q1 2027): Anjali Labtech, Carlsberg India, Sagar Defence Engineering, Supreet Chemicals, Razorpay & PhonePe.",
  keywords: [
    "best upcoming IPO 2026",
    "best IPO to apply December 2026",
    "upcoming IPO with high GMP",
    "best IPO 2027 India",
  ],
  alternates: { canonical: `${site.url}/ipos/best-upcoming-ipos-2026` },
  openGraph: {
    locale: "en_IN",
    title: "Best Open & Upcoming IPOs (Dec 2026 – Early 2027): Watchlist",
    description:
      "Compare issue size, business moat, GMP context, and core investment risks across top December 2026 & early-2027 Indian IPOs.",
    url: `${site.url}/ipos/best-upcoming-ipos-2026`,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Best Open & Upcoming IPOs in India (Dec 2026 Watchlist)",
    description: "Anjali Labtech, Carlsberg India, Sagar Defence, Supreet Chemicals, Razorpay & PhonePe.",
    images: ["/opengraph-image"],
  },
};

export const revalidate = 3600;

type WatchItem = {
  rank: number;
  name: string;
  slug: string;
  tag: string;
  issueSize: string;
  band: string;
  highlight: string;
  risk: string;
};

const SHORTLIST: WatchItem[] = [
  {
    rank: 1,
    name: "Anjali Labtech",
    slug: "anjali-labtech-ipo",
    tag: "Open 18–22 Dec · GMP ~₹303 (+56%)",
    issueSize: "₹1,100 Cr (₹925 Cr Fresh + ₹175 Cr OFS)",
    band: "₹512 – ₹539",
    highlight: "India's largest MPCVD lab-grown diamond equipment maker with vertical retail brand Geer and 84% fresh growth capital.",
    risk: "Global wholesale lab-grown diamond price compression and Surat facility concentration.",
  },
  {
    rank: 2,
    name: "Sagar Defence Engineering",
    slug: "sagar-defence-engineering-ipo",
    tag: "Opens 22–24 Dec · GMP ~₹27 (+27.6%)",
    issueSize: "₹3,409.29 Cr (₹1,199.79 Cr Fresh + OFS)",
    band: "₹93 – ₹98",
    highlight: "Autonomous maritime/aerial defence-tech maker with ₹254.59 Cr FY26 revenue, ₹87.90 Cr PAT, and ₹890+ Cr order book.",
    risk: "Large 64.8% OFS mix and sovereign defence procurement cyclicality.",
  },
  {
    rank: 3,
    name: "Carlsberg India",
    slug: "carlsberg-india-ipo",
    tag: "Open 17–21 Dec · GMP ~₹90 (+21%)",
    issueSize: "₹3,672.80 Cr (100% OFS)",
    band: "₹404 – ₹425",
    highlight: "Marquee Tuborg & Carlsberg consumer brand holding ~21.9% share across 16 states with ₹534.51 Cr FY26 PAT.",
    risk: "100% Offer for Sale (zero fresh cash into company) plus state excise duty sensitivity.",
  },
  {
    rank: 4,
    name: "Supreet Chemicals",
    slug: "supreet-chemicals-ipo",
    tag: "Opens 22–24 Dec · 100% Fresh Issue",
    issueSize: "₹400.00 Cr (100% Fresh)",
    band: "₹134 – ₹142",
    highlight: "Clean 100% fresh issue for 34-year-old Vapi specialty & pharma chemical intermediate manufacturer.",
    risk: "Feedstock volatility and global specialty chemical pricing competition.",
  },
  {
    rank: 5,
    name: "Svatantra Microfin",
    slug: "svatantra-microfin-ipo",
    tag: "Closes 18 Dec · QIB 1.08x",
    issueSize: "₹2,116.21 Cr",
    band: "₹104 – ₹110",
    highlight: "India's #2 NBFC-MFI (₹25,932.67 Cr AUM) founded by Ananya Birla with ₹695.31 Cr PAT in H1 FY27.",
    risk: "88.1% unsecured JLG microfinance loan mix and muted grey market (₹1–₹6).",
  },
  {
    rank: 6,
    name: "Razorpay & PhonePe (Early 2027)",
    slug: "razorpay-ipo",
    tag: "2027 Fintech Pipeline",
    issueSize: "UDRHP Stages",
    band: "RHP Awaited",
    highlight: "Razorpay published Dec 2026 UDRHP-I (₹2,700 Cr fresh + OFS); PhonePe reported H1 FY27 net profit ahead of early-2027 targets.",
    risk: "High OFS exits, zero-MDR UPI rules, and RHP valuation multiples yet to be set.",
  },
];

const FAQS = [
  {
    q: "Which late-December 2026 IPOs have the strongest grey market sentiment?",
    a: "Based on mid-December 2026 unofficial trackers, Anjali Labtech (~₹303 / +56%), Sagar Defence Engineering (~₹27 / +27.6%), and Carlsberg India (~₹90 / +21%) lead early GMP sentiment—though GMP is unregulated and not investment advice.",
  },
  {
    q: "Which upcoming December IPOs bring fresh capital rather than pure OFS?",
    a: "Supreet Chemicals is a 100% fresh issue (₹400 Cr), Krishna Buildspace is ~91% fresh (₹122.40 Cr of ₹134.64 Cr), and Anjali Labtech is 84% fresh (₹925 Cr of ₹1,100 Cr), whereas Carlsberg India is 100% OFS.",
  },
];

export default function BestUpcomingIposPage() {
  return (
    <div className="bg-white">
      <section className="py-10 sm:py-12 border-b border-line bg-white">
        <div className="container-main max-w-[920px]">
          <nav className="flex items-center gap-1.5 text-xs sm:text-sm text-ink-faint mb-5 flex-wrap">
            <Link href="/" className="hover:text-gold-ink">Home</Link>
            <span>›</span>
            <Link href="/ipos" className="hover:text-gold-ink">IPO Tracker</Link>
            <span>›</span>
            <span className="text-ink-soft font-medium">Top IPO Shortlist</span>
          </nav>

          <span className="inline-block rounded-full bg-gold text-ink px-3 py-1 text-[11px] font-bold uppercase tracking-wider mb-3">
            Verified 18 December 2026
          </span>
          <h1 className="font-display text-3xl sm:text-[2.6rem] font-semibold text-ink tracking-tight leading-[1.08]">
            Top Open &amp; Upcoming IPOs in India (Dec 2026 – Early 2027)
          </h1>
          <p className="mt-3 text-base sm:text-lg text-ink-soft leading-relaxed max-w-[66ch]">
            A concise editorial shortlist comparing confirmed December 2026 mainboard offerings and Q1 2027 filings by business quality, capital mix, and risk. Not SEBI investment advice.
          </p>
        </div>
      </section>

      <section className="py-10 sm:py-12 bg-paper-2/40">
        <div className="container-main max-w-[920px] space-y-5">
          {SHORTLIST.map((item) => (
            <div key={item.rank} className="rounded-[24px] border border-line bg-white p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="h-8 w-8 rounded-full bg-ink text-white font-display font-semibold text-sm flex items-center justify-center shrink-0">
                    {item.rank}
                  </span>
                  <Link href={`/ipos/${item.slug}`} className="font-display text-xl font-semibold text-ink hover:text-gold-ink">
                    {item.name}
                  </Link>
                </div>
                <span className="rounded-full bg-gold-soft border border-gold/40 px-3 py-1 text-xs font-bold text-gold-ink">
                  {item.tag}
                </span>
              </div>
              <p className="text-xs font-semibold text-ink-soft mb-2">
                Price Band: <span className="text-ink">{item.band}</span> · Issue Size: <span className="text-ink">{item.issueSize}</span>
              </p>
              <p className="text-sm text-ink leading-relaxed mb-2">{item.highlight}</p>
              <p className="text-xs text-ink-soft leading-relaxed">
                <strong className="text-ink">Key risk:</strong> {item.risk}
              </p>
              <div className="mt-4">
                <Link href={`/ipos/${item.slug}`} className="inline-flex rounded-full bg-paper-2 border border-line px-4 py-1.5 text-xs font-semibold text-ink hover:border-line-strong">
                  Read Full IPO Breakdown →
                </Link>
              </div>
            </div>
          ))}

          <div className="rounded-[24px] bg-white border border-line p-6 sm:p-7">
            <h2 className="font-display text-xl font-semibold text-ink mb-4">Frequently Asked Questions</h2>
            <FaqAccordion items={FAQS} />
          </div>
        </div>
      </section>
    </div>
  );
}
