import type { Metadata } from "next";
import Link from "next/link";
import IpoGmpTracker from "@/components/IpoGmpTracker";
import { site } from "@/lib/site";
import FaqAccordion from "@/components/FaqAccordion";

export const metadata: Metadata = {
  title: { absolute: "IPO Calendar India 2026: Open IPOs, Upcoming Dates & Allotment | CoinMind" },
  description:
    "Track open and upcoming Indian IPOs in December 2026: Carlsberg India, Anjali Labtech, Svatantra Microfin, Sagar Defence, Supreet Chemicals, OYO, Jio & NSE listing prices.",
  keywords: [
    "upcoming IPO India 2026",
    "open IPO today India",
    "IPO GMP today",
    "Carlsberg India IPO",
    "Anjali Labtech IPO",
    "Sagar Defence IPO",
    "Reliance Jio IPO",
    "NSE IPO share price",
    "IPO allotment status check",
  ],
  alternates: { canonical: `${site.url}/ipos` },
  openGraph: {
    locale: "en_IN",
    title: "IPO Tracker India: Open Issues, Upcoming Dates & Listing Prices (Dec 2026)",
    description:
      "Live Indian mainboard IPO calendar for December 2026: Open issues, upcoming Dec 22–24 IPOs, recent listing prices & official registrar portals.",
    url: `${site.url}/ipos`,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: "IPO Tracker India: Open Issues, Upcoming Dates & Listing Prices",
    description: "Carlsberg India, Anjali Labtech, Svatantra Microfin, Sagar Defence, Jio, NSE & official allotment links.",
    images: ["/opengraph-image"],
  },
};

export const revalidate = 3600;

const OPEN_AND_UPCOMING = [
  { name: "Anjali Labtech", sector: "Opens 18–22 Dec · GMP ~₹303", slug: "anjali-labtech-ipo", note: "₹512–₹539 | ₹1,100 Cr | 27 shares (₹14,553). Lab-grown diamond MPCVD leader." },
  { name: "Carlsberg India", sector: "Open 17–21 Dec · GMP ~₹90", slug: "carlsberg-india-ipo", note: "₹404–₹425 | ₹3,672.80 Cr OFS | 35 shares (₹14,875). Tuborg & Carlsberg brewer." },
  { name: "Svatantra Microfin", sector: "Closes 18 Dec · Last Day", slug: "svatantra-microfin-ipo", note: "₹104–₹110 | ₹2,116.21 Cr | 136 shares (₹14,960). AUM ₹25,932.67 Cr NBFC-MFI." },
  { name: "Sagar Defence Engineering", sector: "Opens 22–24 Dec · GMP ~₹27", slug: "sagar-defence-engineering-ipo", note: "₹93–₹98 | ₹3,409.29 Cr | 153 shares (₹14,994). Autonomous defence systems." },
  { name: "Supreet Chemicals", sector: "Opens 22–24 Dec · 100% Fresh", slug: "supreet-chemicals-ipo", note: "₹134–₹142 | ₹400 Cr Fresh | 105 shares (₹14,910). Vapi specialty chemicals." },
  { name: "Krishna Buildspace", sector: "Opens 22–24 Dec · 91% Fresh", slug: "krishna-buildspace-ipo", note: "₹129–₹136 | ₹134.64 Cr | 110 shares (₹14,960). Integrated Gujarat EPC." },
  { name: "OYO (PRISM / Oravel Stays)", sector: "Listing Today · 18 Dec 2026", slug: "oyo-ipo", note: "₹12–₹13 | ₹3,350 Cr Fresh | 1,153 shares. Subscribed ~1.89x; PRISMOYO." },
  { name: "2027 Tech Pipeline", sector: "Razorpay · PhonePe · Zepto", slug: "upcoming-ipo", note: "UDRHP/DRHP status for Razorpay (Feb 2027 est.), PhonePe, Zepto & Hero FinCorp." },
];

const RECENTLY_LISTED = [
  { name: "Reliance Jio Platforms", slug: "reliance-jio-ipo", issue: "₹1,119", listing: "₹1,358 (+21.4%)", current: "~₹1,360–₹1,380", date: "Listed 28 Oct 2026 · NSE: JPL" },
  { name: "NSE India", slug: "nse-ipo", issue: "₹1,785", listing: "₹1,800 (+0.8%)", current: "~₹2,510–₹2,590", date: "Listed 24 Sep 2026 · BSE: 544937" },
  { name: "EAAA India Alternatives", slug: "eaaa-india-alternatives-ipo", issue: "₹1,665", listing: "₹1,675.50 (+0.6%)", current: "~₹1,904", date: "Listed 2 Nov 2026 · NSE: EDELALTS" },
  { name: "SFC Environmental Tech", slug: "sfc-environmental-technologies-ipo", issue: "₹330", listing: "₹355.10 (+7.6%)", current: "~₹465–₹478", date: "Listed 3 Nov 2026 · NSE: SFCTECH" },
  { name: "SS Retail", slug: "ss-retail-ipo", issue: "₹424", listing: "₹639.10 (+50.7%)", current: "~₹634–₹652", date: "Listed 23 Sep 2026 · NSE: SSRETAIL" },
  { name: "NTPC Green Energy", slug: "ntpc-green-energy-ipo", issue: "₹108", listing: "₹111.50 (+3.2%)", current: "~₹79.85–₹80.34", date: "Listed 27 Nov 2024 · NSE: NTPCGREEN" },
];

export default function IposPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "IPO Calendar India 2026 — Open Issues, Upcoming Dates & Allotment",
    description:
      "Track open December 2026 IPOs, upcoming issues opening Dec 22–24, recently listed stocks like Jio & NSE, and official SEBI registrar allotment links.",
    url: `${site.url}/ipos`,
    author: { "@type": "Person", name: site.author.fullName, url: `${site.url}/authors/${site.author.slug}` },
    publisher: { "@type": "Organization", name: site.name, url: site.url },
    dateModified: "2026-12-18",
  };

  return (
    <div className="bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Minimal Coin Header */}
      <section className="py-10 sm:py-12 border-b border-line bg-white">
        <div className="container-main">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="inline-flex items-center rounded-full bg-gold-soft border border-gold/40 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-gold-ink">
              December 2026 · Live Mainboard Desk
            </span>
            <span className="inline-flex items-center rounded-full bg-paper-2 border border-line px-3 py-1 text-[11px] font-medium text-ink-soft">
              Verified 18 Dec 2026
            </span>
          </div>
          <h1 className="font-display text-3xl sm:text-[2.75rem] font-semibold text-ink tracking-tight leading-[1.08]">
            Indian IPO Calendar, Live GMP &amp; Listing Prices
          </h1>
          <p className="mt-3 text-base sm:text-lg text-ink-soft max-w-[68ch] leading-relaxed">
            Compare open and upcoming December 2026 mainboard IPOs, price bands, retail lot math, unofficial GMP trends, post-listing share prices, and verified BSE/NSE/registrar allotment portals.
          </p>
          <div className="mt-5 flex flex-wrap gap-2 text-xs font-medium text-ink-soft">
            <Link href="/ipos/upcoming-ipo" className="rounded-full bg-paper-2 border border-line px-3.5 py-1.5 hover:border-line-strong text-ink font-semibold">
              Upcoming Pipeline (2026–27)
            </Link>
            <Link href="/ipos/best-upcoming-ipos-2026" className="rounded-full bg-paper-2 border border-line px-3.5 py-1.5 hover:border-line-strong text-ink font-semibold">
              Top Shortlist
            </Link>
            <Link href="/ipos/ipo-allotment-status" className="rounded-full bg-paper-2 border border-line px-3.5 py-1.5 hover:border-line-strong text-ink font-semibold">
              Allotment Check Guide
            </Link>
            <Link href="/ipos/ipo-gmp-today" className="rounded-full bg-paper-2 border border-line px-3.5 py-1.5 hover:border-line-strong text-ink font-semibold">
              How GMP Works
            </Link>
            <Link href="/ipos/mainboard-vs-sme-ipo" className="rounded-full bg-paper-2 border border-line px-3.5 py-1.5 hover:border-line-strong text-ink font-semibold">
              Mainboard vs SME
            </Link>
          </div>
        </div>
      </section>

      <section className="py-10 sm:py-12 bg-paper-2/40">
        <div className="container-main space-y-10">
          {/* Featured Dark Coin Spotlight */}
          <div className="rounded-[26px] bg-ink text-white p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2 mb-2.5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-ink bg-gold rounded-full px-3 py-1">
                  Active This Week
                </span>
                <span className="text-xs font-medium text-white/75">
                  3 Open Mainboard IPOs · 3 Opening Dec 22 · OYO Listing Dec 18
                </span>
              </div>
              <h2 className="font-display text-xl sm:text-2xl font-semibold text-white">
                Carlsberg India, Anjali Labtech &amp; Sagar Defence Lead Late-Dec Bidding
              </h2>
              <p className="text-sm text-white/75 mt-2 max-w-[66ch] leading-relaxed">
                Track confirmed RHP price bands for Svatantra Microfin (closes 18 Dec), Carlsberg India (17–21 Dec, ₹3,672.80 Cr), Anjali Labtech (18–22 Dec, ~₹303 GMP), and the Dec 22–24 batch featuring Sagar Defence Engineering (₹3,409.29 Cr).
              </p>
            </div>
            <div className="flex flex-wrap gap-2 shrink-0 text-xs">
              <Link href="/ipos/anjali-labtech-ipo" className="rounded-full bg-gold text-ink px-4 py-2 font-bold hover:opacity-95">
                Anjali Labtech
              </Link>
              <Link href="/ipos/carlsberg-india-ipo" className="rounded-full bg-white/10 border border-white/20 text-white px-4 py-2 font-semibold hover:bg-white/20">
                Carlsberg India
              </Link>
              <Link href="/ipos/sagar-defence-engineering-ipo" className="rounded-full bg-white/10 border border-white/20 text-white px-4 py-2 font-semibold hover:bg-white/20">
                Sagar Defence
              </Link>
            </div>
          </div>

          {/* Interactive Search & Filter Table */}
          <IpoGmpTracker />

          {/* Open & Upcoming December 2026 Cards */}
          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
              <h2 className="font-display text-xl sm:text-2xl font-semibold text-ink">
                Open &amp; Upcoming IPOs (December 2026 – Q1 2027)
              </h2>
              <Link href="/ipos/upcoming-ipo" className="text-xs font-semibold text-gold-ink hover:underline">
                View 2027 pipeline →
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {OPEN_AND_UPCOMING.map((co) => (
                <Link
                  key={co.name}
                  href={`/ipos/${co.slug}`}
                  className="rounded-[20px] border border-line bg-white p-5 hover:border-line-strong transition-colors block min-w-0"
                >
                  <p className="font-display font-semibold text-ink text-base">{co.name}</p>
                  <p className="text-xs font-semibold text-gold-ink mt-1">{co.sector}</p>
                  <p className="text-xs text-ink-soft mt-2 leading-relaxed">{co.note}</p>
                </Link>
              ))}
            </div>
          </div>

          {/* Recently Listed IPO Tracker Cards */}
          <div>
            <h2 className="font-display text-xl sm:text-2xl font-semibold text-ink mb-4">
              Recently Listed IPOs — Listing &amp; Current Share Price
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {RECENTLY_LISTED.map((item) => (
                <Link
                  key={item.slug}
                  href={`/ipos/${item.slug}`}
                  className="rounded-[20px] border border-line bg-white p-5 hover:border-line-strong transition-colors block min-w-0"
                >
                  <div className="flex items-start justify-between gap-2">
                    <p className="font-display font-semibold text-ink">{item.name}</p>
                    <span className="rounded-full bg-paper-2 border border-line px-2 py-0.5 text-[10px] font-bold uppercase text-ink-soft shrink-0">
                      Listed
                    </span>
                  </div>
                  <p className="text-[11px] text-ink-faint mt-1">{item.date}</p>
                  <div className="mt-3 pt-3 border-t border-line grid grid-cols-3 gap-2 text-xs">
                    <div>
                      <span className="block text-[10px] uppercase text-ink-faint">Issue</span>
                      <span className="font-semibold text-ink">{item.issue}</span>
                    </div>
                    <div>
                      <span className="block text-[10px] uppercase text-ink-faint">Listed</span>
                      <span className="font-semibold text-gold-ink">{item.listing}</span>
                    </div>
                    <div>
                      <span className="block text-[10px] uppercase text-ink-faint">Dec Price</span>
                      <span className="font-semibold text-ink">{item.current}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Step-by-Step Guide */}
          <div className="rounded-[24px] border border-line bg-white p-6 sm:p-7">
            <h2 className="font-display text-lg sm:text-xl font-semibold text-ink mb-4">
              How to Apply for an IPO in India
            </h2>
            <ol className="space-y-3.5 text-sm text-ink-soft">
              {[
                { step: "1", title: "Open a Demat + Trading Account", body: "You need an active SEBI-registered Demat account and PAN before applying for any mainboard or SME IPO." },
                { step: "2", title: "Link your bank account (ASBA / UPI)", body: "IPO bids block money via ASBA or UPI mandates rather than debiting immediately. Funds leave your account only if allotted." },
                { step: "3", title: "Bid during the official RHP window", body: "Log in to your broker app → IPO section → Select the issue → Choose lot size → Approve your UPI mandate or ASBA request before cut-off time." },
                { step: "4", title: "Check basis of allotment", body: "Verify allotment strictly on BSE, NSE, or the RHP registrar portal (MUFG Intime / KFintech / Bigshare) using your PAN." },
                { step: "5", title: "Demat credit & listing day", body: "Under SEBI's T+3 rule, shares are credited one day before listing and unallotted mandates are released automatically." },
              ].map((item) => (
                <li key={item.step} className="flex gap-3">
                  <span className="h-6 w-6 rounded-full bg-gold-soft text-gold-ink font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                    {item.step}
                  </span>
                  <div>
                    <p className="font-semibold text-ink">{item.title}</p>
                    <p className="mt-0.5 leading-relaxed">{item.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* FAQs */}
          <section className="rounded-[24px] border border-line bg-white p-6 sm:p-7 space-y-4">
            <h2 className="font-display text-xl sm:text-2xl font-semibold text-ink">
              Frequently Asked Questions
            </h2>
            <FaqAccordion
              items={[
                {
                  q: "Which mainboard IPOs are open or opening in late December 2026?",
                  a: "Carlsberg India (17–21 Dec, ₹404–₹425), Svatantra Microfin (16–18 Dec, ₹104–₹110), and Anjali Labtech (18–22 Dec, ₹512–₹539) are active in mid-December, followed by Sagar Defence Engineering (₹93–₹98), Supreet Chemicals (₹134–₹142), and Krishna Buildspace (₹129–₹136) opening 22–24 December 2026.",
                },
                {
                  q: "How do I check confirmed IPO open and close dates?",
                  a: "Confirmed dates and price bands are published in a company's Red Herring Prospectus (RHP) and BSE/NSE public issue circulars 3 to 5 working days before opening.",
                },
                {
                  q: "What is IPO GMP (Grey Market Premium)?",
                  a: "GMP is an informal, unregulated off-market premium quoted ahead of listing. It reflects speculative sentiment rather than guaranteed listing-day performance.",
                },
                {
                  q: "What is the minimum investment for a mainboard IPO?",
                  a: "SEBI sizes mainboard retail lots around ₹14,000–₹15,000 at the upper price band based on the lot quantity declared in the RHP.",
                },
                {
                  q: "How is retail IPO allotment decided?",
                  a: "When retail demand exceeds the reserved quota, allotment proceeds by a computerised random lottery ensuring equal odds per valid PAN application for one minimum lot.",
                },
              ]}
            />
          </section>
        </div>
      </section>
    </div>
  );
}
