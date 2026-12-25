import Link from "next/link";
import type { Metadata } from "next";
import { site } from "@/lib/site";
import { authorRef, publisherRef } from "@/lib/ld";
import { OFFICIAL_REGISTRARS, type IpoItem } from "@/lib/ipo-data";
import { getLiveIpos, groupIpos } from "@/lib/ipo-live";
import { shortDate } from "@/lib/ipo-status";
import FaqAccordion from "@/components/FaqAccordion";

const TITLE = "IPO Allotment Status: Check by PAN, BSE & NSE";
const DESCRIPTION =
  "Check IPO allotment status by PAN on BSE, NSE, MUFG Intime, KFintech or Bigshare. See what each message means and what to do if money is still blocked.";

export const metadata: Metadata = {
  title: { absolute: `${TITLE} | CoinMind` },
  description: DESCRIPTION,
  keywords: [
    "IPO allotment status",
    "IPO allotment status check by PAN",
    "KFintech IPO allotment status",
    "MUFG Intime IPO allotment status",
    "Bigshare IPO allotment status",
    "BSE IPO allotment status",
  ],
  alternates: { canonical: `${site.url}/ipos/ipo-allotment-status` },
  openGraph: {
    locale: "en_IN",
    title: TITLE,
    description: DESCRIPTION,
    url: `${site.url}/ipos/ipo-allotment-status`,
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/opengraph-image.png"],
  },
};

const LAST_UPDATED = "24 December 2026";
const PAGE_URL = `${site.url}/ipos/ipo-allotment-status`;
const T3_CIRCULAR =
  "https://www.sebi.gov.in/legal/circulars/aug-2023/reduction-of-timeline-for-listing-of-shares-in-public-issue-from-existing-t-6-days-to-t-3-days_75122.html";

type Portal = { id: string; name: string; url: string; heading: string; intro: string; steps: string[]; note: string };

const KFINTECH: Portal = {
  id: "kfintech",
  name: "KFintech",
  url: "https://ipostatus.kfintech.com/",
  heading: "How to check IPO allotment on KFintech",
  intro: "KFintech (KFin Technologies) shows results only for IPOs where it is the registrar.",
  steps: [
    "Open ipostatus.kfintech.com. The older ris.kfintech.com page now only sends you here.",
    "Choose the company under Select IPO.",
    "Choose Application No, Demat Account or PAN, and type the number.",
    "Enter the captcha and submit. Compare the Applied and Allotted numbers.",
  ],
  note: "If KFintech says \"Your allotment status was not found\", check that you picked the right IPO, then try your application number.",
};

const MUFG: Portal = {
  id: "mufg-intime",
  name: "MUFG Intime",
  url: OFFICIAL_REGISTRARS.linkintime.url,
  heading: "How to check IPO allotment on MUFG Intime (Link Intime)",
  intro: "MUFG Intime is the new name of Link Intime. It is one of the busiest IPO registrars in India.",
  steps: [
    "Open the public issues page on in.mpms.mufg.com.",
    "Choose the company from the list.",
    "Choose PAN, App. No., DP/Client ID, or Account No. with IFSC, and type the details.",
    "Search. The result shows the shares you applied for and the shares allotted.",
  ],
  note: "For help, write to ipo.helpdesk@in.mpms.mufg.com with your application number and PAN.",
};

const BIGSHARE: Portal = {
  id: "bigshare",
  name: "Bigshare",
  url: OFFICIAL_REGISTRARS.bigshare.url,
  heading: "How to check IPO allotment on Bigshare",
  intro: "Bigshare Services handles many SME IPOs and some mainboard ones.",
  steps: [
    "Open the IPO status page on ipo.bigshareonline.com. If it is slow, pick another server on the same page.",
    "Choose the company.",
    "Choose Application No, Beneficiary ID (your demat number) or PAN, and type it.",
    "Search, and compare the Applied and Alloted columns.",
  ],
  note: "For help, call Bigshare on 022-6263 8200 or write to info@bigshareonline.com.",
};

const BSE: Portal = {
  id: "bse",
  name: "BSE",
  url: OFFICIAL_REGISTRARS.bse.url,
  heading: "How to check IPO allotment on BSE",
  intro: "BSE has one page for every registrar, so it is the easiest place to start. It works for applications sent through BSE.",
  steps: [
    "Open Status of Issue Application on bseindia.com.",
    "Choose Equity as the issue type. Mainboard and SME IPOs are both under Equity.",
    "Choose the company under Issue Name.",
    "Enter your application number or your PAN.",
    "Enter the captcha and submit. Look for Allotment Detail to see your shares.",
  ],
  note: "If BSE says the application was not processed through BSE, your broker sent it through NSE. Check NSE or the registrar instead.",
};

const NSE: Portal = {
  id: "nse",
  name: "NSE",
  url: "https://www.nseindia.com/invest/check-trades-bids-verify-ipo-bids",
  heading: "How to check IPO allotment on NSE",
  intro: "NSE shows the bid you placed through NSE and the allotment sent to it by the registrar. You do not need to sign up.",
  steps: [
    "Open the page to verify IPO bids on nseindia.com.",
    "Stay on the Equity & SME IPO bid details tab.",
    "Choose the company symbol.",
    "Enter your PAN or application number and submit.",
  ],
  note: "NSE keeps the details for up to 10 days after the IPO closes. After that, use the registrar.",
};

const PORTALS = [BSE, NSE, MUFG, KFINTECH, BIGSHARE];

const PORTAL_FOR: Partial<Record<IpoItem["registrar"], Portal>> = {
  KFintech: KFINTECH,
  "Link Intime": MUFG,
  Bigshare: BIGSHARE,
};

const STATUS_MESSAGES = [
  {
    message: "Allotted, with a number of shares",
    meaning: "You got that many shares. Money is taken only for them.",
    next: "Look for the shares in your demat account by the evening before listing.",
  },
  {
    message: "Allotted shows fewer shares than Applied",
    meaning: "You got part of what you asked for.",
    next: "The rest of your blocked money is released.",
  },
  {
    message: "Not Allotted, or 0",
    meaning: "You did not get any shares.",
    next: "The full amount is released. You can still buy the share after it lists.",
  },
  {
    message: "No record found, or status not found",
    meaning: "The site could not match your details. This does not prove that you missed out.",
    next: "Check the IPO name and your PAN, then try your application number. If allotment is due today, try again at night.",
  },
  {
    message: "Not bid or processed through BSE",
    meaning: "Your application did not go through BSE.",
    next: "Check on NSE or the registrar's site.",
  },
  {
    message: "The IPO is not in the list",
    meaning: "The result is not out yet, or another registrar handles this IPO.",
    next: "Confirm the registrar in the table above or in the offer document (RHP).",
  },
  {
    message: "Invalid PAN",
    meaning: "The PAN was typed wrongly.",
    next: "Type all 10 characters again, with no spaces.",
  },
];

const TIMELINE = [
  { label: "T: the day bidding closes", desc: "Accept the UPI request by 5 pm. If you do not, the application is not valid." },
  { label: "T+1: allotment is decided", desc: "The registrar finalises allotment by 6 pm and the exchange approves it by 9 pm. Results usually appear that evening or at night." },
  { label: "T+2: money and shares move", desc: "Blocked money must be released by 4 pm. Shares reach demat accounts by 6 pm." },
  { label: "T+3: listing", desc: "The share starts trading on the exchange." },
];

const STUCK_STEPS = [
  "Wait until 4 pm on the second working day after the IPO closed. That is the deadline for banks to release the money.",
  "Open your UPI app or net banking. See if the IPO mandate is still active or the amount still shows as blocked.",
  "Complain to the bank that holds the money. Give the application number, the IPO name, the amount and the date of the mandate.",
  "If the bank says it has no instruction, write to the IPO's registrar or lead manager with the same details and your PAN.",
  "If nobody fixes it, file a complaint on SEBI's SCORES website. If that does not settle it, use the SMART ODR website.",
];

const NO_ALLOTMENT_REASONS = [
  "Too many people applied. When retail applications exceed the lots available, a computer draw gives one lot each to the winners.",
  "You applied more than once with the same PAN. All those applications can be rejected.",
  "The bank account or UPI ID belonged to someone else. It must be yours.",
  "The PAN in your demat account did not match the PAN of the bank account.",
  "You did not accept the UPI request by 5 pm on closing day, or the account did not have enough money.",
];

const FAQS = [
  {
    q: "Does applying for more lots improve my chance of allotment?",
    a: "Not in the retail part when it is heavily oversubscribed. Every valid retail application then has the same chance of one lot, whether you asked for 1 lot or 13.",
  },
  {
    q: "Can I check IPO allotment without a PAN?",
    a: "Yes. BSE, NSE and the registrars also accept your application number, which is in your broker app or bank's IPO receipt. Registrars also accept your demat account number.",
  },
  {
    q: "Can my family members apply for the same IPO?",
    a: "Yes, if each person has their own PAN, demat account and bank account. Each application must be paid from that person's own account or UPI ID.",
  },
  {
    q: "Is it safe to enter my PAN on an allotment site?",
    a: "Enter it only on BSE, NSE or the registrar named in the offer document. An allotment check never needs an OTP, UPI PIN, card number or fee. If a site asks for one, close it.",
  },
];

function Steps({ items }: { items: string[] }) {
  return (
    <ol className="space-y-2">
      {items.map((step, i) => (
        <li key={step} className="flex gap-3 text-sm text-text-muted">
          <span className="h-5 w-5 rounded-full bg-brand/10 text-brand font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">{i + 1}</span>
          <span>{step}</span>
        </li>
      ))}
    </ol>
  );
}

export default async function IpoAllotmentStatusPage() {
  const { open, awaiting, listed } = groupIpos(await getLiveIpos());
  // Results due first, then issues still taking bids, then the newest listings.
  const current = [...awaiting, ...open, ...listed.filter((i) => i.dates).slice(0, 3)].flatMap((ipo) => (ipo.dates ? [{ ipo, dates: ipo.dates }] : []));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: TITLE,
    description: DESCRIPTION,
    url: PAGE_URL,
    author: authorRef(),
    publisher: publisherRef(),
    datePublished: "2026-10-18",
    dateModified: "2026-12-24",
    mainEntityOfPage: PAGE_URL,
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site.url },
      { "@type": "ListItem", position: 2, name: "IPO Tracker", item: `${site.url}/ipos` },
      { "@type": "ListItem", position: 3, name: "IPO Allotment Status", item: PAGE_URL },
    ],
  };

  const howToJsonLd = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: BSE.heading,
    step: BSE.steps.map((text, i) => ({ "@type": "HowToStep", position: i + 1, text })),
  };

  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToJsonLd) }} />

      {/* Hero */}
      <section className="section-pad bg-white border-b border-border">
        <div className="container-main max-w-[900px]">
          <nav className="flex items-center gap-1.5 text-sm text-text-muted mb-6 flex-wrap">
            <Link href="/" className="hover:text-brand">Home</Link>
            <span>›</span>
            <Link href="/ipos" className="hover:text-brand">IPO Tracker</Link>
            <span>›</span>
            <span>IPO Allotment Status</span>
          </nav>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-text tracking-tight leading-tight">
            IPO Allotment Status: How to Check by PAN
          </h1>
          <p className="mt-3 text-text-muted max-w-[680px] leading-relaxed">
            To check your IPO allotment status, open the registrar&apos;s site (MUFG Intime, KFintech or Bigshare), BSE or NSE. Choose the IPO and enter your PAN or application number. Results usually come out in the evening or at night, one working day after bidding closes. If you got no shares, your money is released the next working day.
          </p>
          <p className="mt-2 text-xs text-text-muted">Last updated: {LAST_UPDATED}</p>
        </div>
      </section>

      <div className="bg-paper-2/40">
        <div className="container-main max-w-[900px] py-10 sm:py-14 space-y-8">

          {/* Current IPOs */}
          {current.length > 0 && (
            <div className="rounded-2xl border border-border bg-white p-5">
              <h2 className="font-bold text-text mb-3">Allotment dates and check links for current IPOs</h2>
              <p className="text-sm text-text-muted mb-4">Each IPO has one registrar. Use the link in its row to check your result on that registrar&apos;s own site.</p>
              <div className="overflow-x-auto rounded-xl border border-border">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-paper-2 text-ink-soft border-b border-line">
                      <th className="text-left px-4 py-3 font-semibold">IPO</th>
                      <th className="text-left px-4 py-3 font-semibold">Status</th>
                      <th className="text-left px-4 py-3 font-semibold">Allotment date</th>
                      <th className="text-left px-4 py-3 font-semibold">Listing date</th>
                      <th className="text-left px-4 py-3 font-semibold">Check on</th>
                    </tr>
                  </thead>
                  <tbody>
                    {current.map(({ ipo, dates }) => {
                      const portal = PORTAL_FOR[ipo.registrar] ?? BSE;
                      return (
                        <tr key={ipo.slug} className="border-b border-border last:border-0 align-top">
                          <th scope="row" className="text-left px-4 py-3 font-medium text-text">
                            <Link href={`/ipos/${ipo.slug}`} className="underline underline-offset-2 hover:text-brand">{ipo.name}</Link>
                          </th>
                          <td className="px-4 py-3 text-text-muted">{ipo.statusText}</td>
                          <td className="px-4 py-3 text-text-muted whitespace-nowrap">{shortDate(dates.allot)}</td>
                          <td className="px-4 py-3 text-text-muted whitespace-nowrap">{shortDate(dates.list)}</td>
                          <td className="px-4 py-3">
                            <a href={portal.url} target="_blank" rel="noopener noreferrer" className="text-gold-ink font-semibold underline underline-offset-2">{portal.name}</a>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
              <p className="text-xs text-text-muted mt-3">Dates come from each IPO&apos;s published timetable and can change. The offer document (RHP) names the registrar.</p>
            </div>
          )}

          {/* Portals */}
          {PORTALS.map((portal) => (
            <div key={portal.id} id={portal.id} className="scroll-mt-24 rounded-2xl border border-border bg-white p-5">
              <h2 className="font-bold text-text mb-3">{portal.heading}</h2>
              <p className="text-sm text-text-muted mb-3">{portal.intro}</p>
              <Steps items={portal.steps} />
              <p className="text-sm text-text-muted mt-3">{portal.note}</p>
              <a href={portal.url} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex rounded-full bg-ink text-white px-4 py-2 text-xs font-semibold hover:opacity-90">
                Open the {portal.name} page
              </a>
            </div>
          ))}

          {/* Status messages */}
          <div className="rounded-2xl border border-border bg-white p-5">
            <h2 className="font-bold text-text mb-3">What each IPO allotment message means</h2>
            <p className="text-sm text-text-muted mb-4">The wording differs a little between sites. These are the results you may see and what to do next.</p>
            <div className="overflow-x-auto rounded-xl border border-border">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-paper-2 text-ink-soft border-b border-line">
                    <th className="text-left px-4 py-3 font-semibold">Message</th>
                    <th className="text-left px-4 py-3 font-semibold">What it means</th>
                    <th className="text-left px-4 py-3 font-semibold">What to do</th>
                  </tr>
                </thead>
                <tbody>
                  {STATUS_MESSAGES.map((row) => (
                    <tr key={row.message} className="border-b border-border last:border-0 align-top">
                      <th scope="row" className="text-left px-4 py-3 font-medium text-text">{row.message}</th>
                      <td className="px-4 py-3 text-text-muted">{row.meaning}</td>
                      <td className="px-4 py-3 text-text-muted">{row.next}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Timeline */}
          <div className="rounded-2xl border border-border bg-white p-5">
            <h2 className="font-bold text-text mb-3">When does IPO allotment come out?</h2>
            <p className="text-sm text-text-muted mb-4">
              IPO allotment is decided one working day after bidding closes, and the share lists two working days after that. SEBI&apos;s{" "}
              <a href={T3_CIRCULAR} target="_blank" rel="noopener noreferrer" className="text-gold-ink underline underline-offset-2">T+3 rules</a>{" "}
              set these deadlines. T is the closing day, and weekends and market holidays do not count.
            </p>
            <ol className="relative border-l border-border ml-2">
              {TIMELINE.map((t) => (
                <li key={t.label} className="ml-4 pb-5 last:pb-0">
                  <span className="absolute -left-1.5 h-3 w-3 rounded-full bg-brand border-2 border-white" />
                  <p className="text-sm font-medium text-text">{t.label}</p>
                  <p className="text-sm text-text-muted mt-0.5">{t.desc}</p>
                </li>
              ))}
            </ol>
          </div>

          {/* Money still blocked */}
          <div id="money-blocked" className="scroll-mt-24 rounded-2xl border border-border bg-white p-5">
            <h2 className="font-bold text-text mb-3">IPO money still blocked? What to do</h2>
            <p className="text-sm text-text-muted mb-3">When you apply for an IPO, the money stays in your bank account but you cannot use it. If you get no shares, the bank must release it by 4 pm on T+2.</p>
            <Steps items={STUCK_STEPS} />
            <p className="text-sm text-text-muted mt-3">
              Under SEBI rules, a bank that releases the money late owes you ₹100 a day or interest at 15% a year on the amount, whichever is higher. This runs from T+3 until the money is released.
            </p>
            <div className="mt-4 flex flex-wrap gap-2 text-xs sm:text-sm">
              <a href="https://scores.sebi.gov.in/" target="_blank" rel="noopener noreferrer" className="rounded-full bg-paper-2 border border-line text-ink px-3 py-1 font-medium hover:border-line-strong">SEBI SCORES</a>
              <a href="https://smartodr.in/" target="_blank" rel="noopener noreferrer" className="rounded-full bg-paper-2 border border-line text-ink px-3 py-1 font-medium hover:border-line-strong">SMART ODR</a>
            </div>
          </div>

          {/* Reasons */}
          <div className="rounded-2xl border border-border bg-white p-5">
            <h2 className="font-bold text-text mb-3">Why you did not get IPO shares</h2>
            <p className="text-sm text-text-muted mb-3">Most people miss an IPO allotment because of the draw, not a mistake. These are the usual reasons.</p>
            <ul className="list-disc pl-5 space-y-1.5 text-sm text-text-muted">
              {NO_ALLOTMENT_REASONS.map((reason) => <li key={reason}>{reason}</li>)}
            </ul>
          </div>

          {/* FAQ */}
          <section className="space-y-4">
            <h2 className="font-display text-xl sm:text-2xl text-ink">IPO allotment status: common questions</h2>
            <FaqAccordion items={FAQS} />
          </section>

          {/* Related links */}
          <div className="rounded-2xl border border-line bg-white p-5">
            <h2 className="font-bold text-ink mb-3">Related IPO pages</h2>
            <div className="flex flex-wrap gap-2 text-xs sm:text-sm">
              <Link href="/ipos/upcoming-ipo" className="rounded-full bg-paper-2 border border-line text-ink px-3 py-1 font-medium hover:border-line-strong">Upcoming IPOs and dates</Link>
              <Link href="/ipos/ipo-gmp-today" className="rounded-full bg-paper-2 border border-line text-ink px-3 py-1 font-medium hover:border-line-strong">What IPO GMP means</Link>
              <Link href="/ipos/mainboard-vs-sme-ipo" className="rounded-full bg-paper-2 border border-line text-ink px-3 py-1 font-medium hover:border-line-strong">Mainboard vs SME IPO</Link>
              <Link href="/ipos/jio-ipo-allotment-status" className="rounded-full bg-paper-2 border border-line text-ink px-3 py-1 font-medium hover:border-line-strong">Jio IPO allotment</Link>
              <Link href="/glossary/demat-account" className="rounded-full bg-paper-2 border border-line text-ink px-3 py-1 font-medium hover:border-line-strong">What is a demat account?</Link>
              <Link href="/ipos" className="rounded-full bg-ink text-white px-3 py-1 font-medium hover:opacity-90">All IPOs →</Link>
            </div>
          </div>

          {/* Disclaimer */}
          <div className="rounded-xl border border-line bg-paper-2 p-4">
            <p className="text-sm text-ink-soft">
              <strong>Disclaimer:</strong> CoinMind does not hold allotment results. This page explains how to check them on the official sites. It is for information only and is not investment advice.
            </p>
          </div>

          <div className="text-center">
            <Link href="/ipos" className="inline-flex items-center gap-2 text-sm font-medium text-brand hover:underline underline-offset-2">
              ← View all IPOs on the CoinMind IPO calendar
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
}
