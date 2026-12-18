import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import FaqAccordion from "@/components/FaqAccordion";

export const metadata: Metadata = {
  title: { absolute: "Upcoming IPO India 2026–2027: December Calendar & DRHP Pipeline | CoinMind" },
  description:
    "Upcoming IPO list India (Dec 2026 – Q1 2027): Anjali Labtech, Carlsberg India, Sagar Defence Engineering, Supreet Chemicals, Krishna Buildspace, Razorpay & PhonePe.",
  keywords: [
    "upcoming IPO",
    "upcoming IPO India 2026",
    "upcoming IPO list December 2026",
    "upcoming IPO 2027 India",
    "new IPO opening this week",
  ],
  alternates: { canonical: `${site.url}/ipos/upcoming-ipo` },
  openGraph: {
    locale: "en_IN",
    title: "Upcoming IPO India (Dec 2026 – Early 2027): Open Dates & Pipeline",
    description:
      "Track confirmed Dec 16–24 mainboard IPOs plus 2027 DRHP/UDRHP pipeline including Razorpay, PhonePe & Zepto.",
    url: `${site.url}/ipos/upcoming-ipo`,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Upcoming IPO India: Dec 2026 Calendar & 2027 Pipeline",
    description: "Confirmed Dec 16–24 dates + 2027 UDRHP/DRHP watchlist.",
    images: ["/opengraph-image"],
  },
};

export const revalidate = 3600;

const DECEMBER_CALENDAR = [
  { name: "Anjali Labtech", band: "₹512 – ₹539", size: "₹1,100 Cr", dates: "18–22 Dec 2026", slug: "anjali-labtech-ipo", note: "MPCVD lab-grown diamonds · GMP ~₹303" },
  { name: "Carlsberg India", band: "₹404 – ₹425", size: "₹3,672.80 Cr (OFS)", dates: "17–21 Dec 2026", slug: "carlsberg-india-ipo", note: "Tuborg & Carlsberg brewer · GMP ~₹90" },
  { name: "Svatantra Microfin", band: "₹104 – ₹110", size: "₹2,116.21 Cr", dates: "16–18 Dec 2026", slug: "svatantra-microfin-ipo", note: "Ananya Birla NBFC-MFI · Closes Dec 18" },
  { name: "Sagar Defence Engineering", band: "₹93 – ₹98", size: "₹3,409.29 Cr", dates: "22–24 Dec 2026", slug: "sagar-defence-engineering-ipo", note: "Unmanned defence tech · GMP ~₹27" },
  { name: "Supreet Chemicals", band: "₹134 – ₹142", size: "₹400.00 Cr (Fresh)", dates: "22–24 Dec 2026", slug: "supreet-chemicals-ipo", note: "Vapi specialty chemicals · Zero OFS" },
  { name: "Krishna Buildspace", band: "₹129 – ₹136", size: "₹134.64 Cr", dates: "22–24 Dec 2026", slug: "krishna-buildspace-ipo", note: "Integrated Gujarat EPC contractor" },
];

const PIPELINE_2027 = [
  { name: "Razorpay Software", sector: "UDRHP-I Public Dec 2026", note: "₹2,700 Cr fresh + up to 30.64 Cr OFS · Eyeing ~Feb 2027 (~$5B).", slug: "razorpay-ipo" },
  { name: "PhonePe", sector: "UDRHP Addendum Filed", note: "H1 FY27 group net profit milestone · Eyeing Feb–Mar 2027 ($12B–$15B).", slug: "phonepe-ipo" },
  { name: "Zepto", sector: "Confidential SEBI Route", note: "Unit-economics scaling ahead of ~₹11,000 Cr ($7–8B) public RHP.", slug: "zepto-ipo" },
  { name: "Hero FinCorp", sector: "Re-filing Awaited", note: "Previous SEBI observation lapsed 30 Sep 2026; fresh filing awaited.", slug: "hero-fincorp-ipo" },
];

const FAQS = [
  {
    q: "Which upcoming IPOs open between December 22 and December 24, 2026?",
    a: "Sagar Defence Engineering (₹93–₹98, ₹3,409.29 Cr), Supreet Chemicals (₹134–₹142, ₹400 Cr 100% fresh), and Krishna Buildspace (₹129–₹136, ₹134.64 Cr) all open from 22 to 24 December 2026.",
  },
  {
    q: "Which major 2026 pipeline companies have already listed?",
    a: "Reliance Jio Platforms (NSE: JPL), National Stock Exchange (BSE: 544937), EAAA India Alternatives (NSE: EDELALTS), SFC Environmental (NSE: SFCTECH), and SS Retail (NSE: SSRETAIL) listed between September and November 2026, while OYO (PRISMOYO) lists on 18 December 2026.",
  },
  {
    q: "What big Indian tech IPOs are expected in early 2027?",
    a: "Razorpay (UDRHP-I published December 2026) and PhonePe (UDRHP addendums reporting H1 FY27 net profit) lead early-2027 expectations, followed by Zepto.",
  },
];

export default function UpcomingIpoPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Upcoming IPO India 2026–2027: December Calendar & DRHP Pipeline",
    description: "Confirmed Dec 16–24 mainboard IPO dates alongside Q1 2027 fintech & tech pipeline.",
    url: `${site.url}/ipos/upcoming-ipo`,
    author: { "@type": "Person", name: site.author.fullName },
    publisher: { "@type": "Organization", name: site.name, url: site.url },
    datePublished: "2026-10-18",
    dateModified: "2026-12-18",
    mainEntityOfPage: `${site.url}/ipos/upcoming-ipo`,
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  };

  return (
    <div className="bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      <section className="py-10 sm:py-12 border-b border-line bg-white">
        <div className="container-main max-w-[920px]">
          <nav className="flex items-center gap-1.5 text-xs sm:text-sm text-ink-faint mb-5 flex-wrap">
            <Link href="/" className="hover:text-gold-ink">Home</Link>
            <span>›</span>
            <Link href="/ipos" className="hover:text-gold-ink">IPO Tracker</Link>
            <span>›</span>
            <span className="text-ink-soft font-medium">Upcoming IPOs</span>
          </nav>

          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="rounded-full bg-gold text-ink px-3 py-1 text-[11px] font-bold uppercase tracking-wider">
              Updated 18 Dec 2026
            </span>
          </div>

          <h1 className="font-display text-3xl sm:text-[2.6rem] font-semibold text-ink tracking-tight leading-[1.08]">
            Upcoming IPO List India: Late Dec 2026 &amp; Q1 2027 Pipeline
          </h1>
          <p className="mt-3 text-base sm:text-lg text-ink-soft leading-relaxed max-w-[66ch]">
            Every confirmed mainboard IPO open or opening this December 2026 alongside verified SEBI filing statuses for early-2027 contenders.
          </p>
        </div>
      </section>

      <section className="py-10 sm:py-12 bg-paper-2/40">
        <div className="container-main max-w-[920px] space-y-10">
          <div>
            <h2 className="font-display text-xl sm:text-2xl font-semibold text-ink mb-4">
              December 2026 Confirmed Mainboard IPOs
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {DECEMBER_CALENDAR.map((item) => (
                <Link
                  key={item.slug}
                  href={`/ipos/${item.slug}`}
                  className="rounded-[22px] border border-line bg-white p-5 hover:border-line-strong transition-colors block min-w-0"
                >
                  <span className="inline-block rounded-full bg-gold-soft text-gold-ink px-2.5 py-0.5 text-[11px] font-bold">
                    {item.dates}
                  </span>
                  <h3 className="font-display text-lg font-semibold text-ink mt-2">{item.name}</h3>
                  <p className="text-xs font-semibold text-ink mt-1">
                    {item.band} · {item.size}
                  </p>
                  <p className="text-xs text-ink-soft mt-2 leading-relaxed">{item.note}</p>
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h2 className="font-display text-xl sm:text-2xl font-semibold text-ink mb-4">
              Early 2027 Mainboard Watchlist (DRHP / UDRHP)
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {PIPELINE_2027.map((item) => (
                <Link
                  key={item.slug}
                  href={`/ipos/${item.slug}`}
                  className="rounded-[22px] border border-line bg-white p-5 hover:border-line-strong transition-colors block min-w-0"
                >
                  <span className="inline-block rounded-full bg-paper-2 border border-line px-2.5 py-0.5 text-[11px] font-semibold text-ink-soft">
                    {item.sector}
                  </span>
                  <h3 className="font-display text-lg font-semibold text-ink mt-2">{item.name}</h3>
                  <p className="text-xs text-ink-soft mt-1.5 leading-relaxed">{item.note}</p>
                </Link>
              ))}
            </div>
          </div>

          <div className="rounded-[24px] bg-white border border-line p-6 sm:p-7">
            <h2 className="font-display text-xl font-semibold text-ink mb-4">Frequently Asked Questions</h2>
            <FaqAccordion items={FAQS} />
          </div>
        </div>
      </section>
    </div>
  );
}
