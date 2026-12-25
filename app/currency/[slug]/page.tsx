import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import CurrencyConverter from "@/components/calc/CurrencyConverter";
import AuthorReviewBox from "@/components/AuthorReviewBox";
import FaqAccordion from "@/components/FaqAccordion";
import { site } from "@/lib/site";
import { publisherRef } from "@/lib/ld";
import {
  CURRENCY_PAIRS,
  NAMES,
  PAIR_SLUGS,
  pairSlug,
  parsePairSlug,
} from "@/lib/pseo-currency";
import { IconArrow } from "@/components/icons";

// Only the pairs in PAIR_SLUGS exist; anything else 404s.
export const dynamicParams = false;

export function generateStaticParams() {
  return PAIR_SLUGS.map((slug) => ({ slug }));
}

// ---- Data source -----------------------------------------------------------
//
// Every figure on these pages comes from one upstream feed: the free
// open.er-api.com endpoint operated by Exchange Rate API, quoted against USD.
// It is the sole source for all 17 pages, so it is named in the visible copy,
// in the FAQs and in the AuthorReviewBox sources rather than left implicit.
const RATES_ENDPOINT = "https://open.er-api.com/v6/latest/USD";
const SOURCE_NAME = "open.er-api.com";
const SOURCE_ORG = "Exchange Rate API";
const SOURCE_URL = "https://www.exchangerate-api.com";

// Checked-in fallback. These are NOT live figures: they are the open.er-api.com
// USD rates as captured on the date below. They exist so that a build-time or
// run-time upstream failure still ships a page with a usable order-of-magnitude
// number, a full conversion table and every FAQ, instead of a rate-less page
// whose only slug-varying content is the currency codes. Anything rendered from
// this table is labelled approximate in the visible copy, and no current rate is
// emitted in the JSON-LD while it is in use.
const REFERENCE_CAPTURED_ISO = "2026-12-24";
const REFERENCE_RATES: Record<string, number> = {
  USD: 1,
  EUR: 0.936496,
  GBP: 0.784152,
  AED: 3.6725,
  CAD: 1.436984,
  AUD: 1.538821,
  SGD: 1.301187,
  JPY: 161.81486,
  CNY: 6.711443,
  CHF: 0.865858,
  NZD: 1.860891,
  ZAR: 17.792883,
  SAR: 3.75,
  MYR: 4.169958,
  INR: 92.913407,
};

type RatesResponse = {
  rates?: Record<string, number>;
  time_last_update_utc?: string;
};

type RateData = {
  rates: Record<string, number>;
  /** ISO 8601 stamp of the upstream update, null whenever the data is not live. */
  updatedIso: string | null;
  live: boolean;
};

// The upstream stamp arrives as an RFC 1123 string ("Thu, 03 Sep 2026 00:02:31
// +0000"), which is not machine readable in a datetime attribute. Parse it once
// here so the page can render a <time> element with a valid ISO value.
function toIso(raw: string | undefined): string | null {
  if (!raw) return null;
  const parsed = Date.parse(raw);
  return Number.isFinite(parsed) ? new Date(parsed).toISOString() : null;
}

const CACHE_MS = 60 * 60 * 1000;
let lastGood: { at: number; data: RateData } | null = null;

/**
 * connection() keeps this out of the prerender, as in lib/gold-data.ts: the
 * deployed incremental cache is read-only, so `revalidate` would leave the rate
 * frozen at the last deploy while the page called it live. The one-hour cache
 * therefore lives in module memory.
 */
async function getRates(): Promise<RateData> {
  await connection();
  if (lastGood && Date.now() - lastGood.at < CACHE_MS) return lastGood.data;
  try {
    const res = await fetch(RATES_ENDPOINT, {
      cache: "no-store",
      signal: AbortSignal.timeout(4000),
    });
    if (!res.ok) throw new Error("upstream");
    const data: RatesResponse = await res.json();
    if (!data.rates) throw new Error("no rates");
    const result: RateData = {
      rates: data.rates,
      updatedIso: toIso(data.time_last_update_utc),
      live: true,
    };
    lastGood = { at: Date.now(), data: result };
    return result;
  } catch {
    // An older real rate, shown with its own update time, beats the table below.
    if (lastGood) return lastGood.data;
    // Fall back to the checked-in reference table rather than returning nulls.
    // live:false is what every piece of copy on the page keys off, so the
    // approximate figures can never be presented as today's rate.
    return { rates: REFERENCE_RATES, updatedIso: null, live: false };
  }
}

// Rates are keyed to a USD base: rates[X] = units of X per 1 USD.
function computeRate(
  rates: Record<string, number> | null,
  from: string,
  to: string
): number | null {
  if (!rates || !rates[from] || !rates[to]) return null;
  return rates[to] / rates[from];
}

// ---- Formatting ------------------------------------------------------------

function fmtMoney(value: number, currency: string): string {
  const locale = currency === "INR" ? "en-IN" : "en-US";
  const digits = Math.abs(value) > 0 && Math.abs(value) < 1 ? 4 : 2;
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(value);
}

function fmtRate(rate: number): string {
  const digits = rate < 1 ? 4 : 2;
  return rate.toLocaleString("en-US", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
}

// "Sep 3, 2026" / "Sep 3, 2026 at 00:02 UTC": the short-month, day, year form
// the rest of the site uses for dates (see lib/newsArticles.ts, lib/data.ts).
const DAY_FMT = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});
const CLOCK_FMT = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
  timeZone: "UTC",
});

function fmtDay(iso: string): string {
  return DAY_FMT.format(new Date(iso));
}

function fmtStamp(iso: string): string {
  const d = new Date(iso);
  return `${DAY_FMT.format(d)} at ${CLOCK_FMT.format(d)} UTC`;
}

const TABLE_AMOUNTS = [1, 5, 10, 50, 100, 500, 1000, 5000, 10000];

// ---- Metadata --------------------------------------------------------------

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const pair = parsePairSlug(slug);
  if (!pair) return {};

  const { from, to } = pair;
  const fromName = NAMES[from] ?? from;
  const toName = NAMES[to] ?? to;

  const title = `${from} to ${to}: ${fromName} to ${toName} Rate`;
  const description = `${from} to ${to} at the mid-market rate, with the time it was last updated. Convert any amount and see why your bank gives you less.`;
  const canonical = `/currency/${pairSlug(pair)}`;

  return {
    title: { absolute: title },
    description,
    robots: { index: false, follow: true },
    alternates: { canonical },
    openGraph: {
      type: "website",
      url: `${site.url}${canonical}`,
      siteName: site.name,
      locale: "en_IN",
      title,
      description,
      images: [
        { url: "/opengraph-image.png", width: 1200, height: 630, alt: title },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/opengraph-image.png"],
    },
  };
}

// ---- Page ------------------------------------------------------------------

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const pair = parsePairSlug(slug);
  if (!pair) notFound();

  const { from, to } = pair;
  const fromName = NAMES[from] ?? from;
  const toName = NAMES[to] ?? to;

  const data = await getRates();

  // A live response that happens to be missing one of the two currencies is
  // treated exactly like an outage: use the reference table and say so.
  const liveRate = data.live ? computeRate(data.rates, from, to) : null;
  const rate = liveRate ?? computeRate(REFERENCE_RATES, from, to);
  const live = liveRate !== null;
  const updatedIso = live ? data.updatedIso : null;
  const capturedDay = fmtDay(REFERENCE_CAPTURED_ISO);

  const sample = 1000;
  const gap2 = rate !== null ? fmtMoney(sample * rate * 0.02, to) : null;

  const faqs: { q: string; a: string }[] = [
    {
      q: `Why does my bank give a worse ${from} to ${to} rate?`,
      a: `The rate here is the midpoint between the buying and selling price in the interbank market. Banks, cards and transfer services quote a lower rate and keep the difference. Many also charge a fixed fee.${
        gap2 ? ` On ${sample.toLocaleString("en-US")} ${from}, a 2% margin costs about ${gap2}.` : ""
      } To compare providers, ask each one how many ${to} will arrive after all charges.`,
    },
    from === "INR"
      ? {
          q: `How much money can I send abroad from India?`,
          a: `A resident individual can send up to USD 2,50,000 in a financial year under the RBI's Liberalised Remittance Scheme. Your bank may collect tax at source (TCS) above a yearly limit, and the rate depends on the purpose. You can claim TCS back or adjust it in your income tax return. Check the current limit and rate with your bank.`,
        }
      : {
          q: `Is money sent to India in ${from} taxed?`,
          a: `Changing ${fromName} into rupees is not taxed by itself. What matters is why the money was sent. Gifts from close relatives are exempt from income tax, while salary or business income may be taxable. Banks charge GST on the currency conversion service, which is a small amount.`,
        },
    {
      q: `How often does the ${from} to ${to} rate here change?`,
      a: `The source, ${SOURCE_NAME}, publishes new rates once a day, and this page shows the time of its last update. Market rates move all through the working day, so the rate at your bank can already be different.`,
    },
  ];

  const factors = [
    "Interest-rate decisions by the two central banks",
    "Inflation and growth data from each economy",
    "Trade balances, remittances and foreign investment flows",
    "Global risk sentiment and demand for safe-haven currencies",
  ];

  const relatedPairs = CURRENCY_PAIRS.filter((p) => pairSlug(p) !== slug);

  const pageUrl = `${site.url}/currency/${slug}`;

  // Entity node for the thing this page is actually about: the currency pair.
  // A machine-readable currentExchangeRate is emitted ONLY while the feed is
  // live. In the fallback state the node stays, so the page still describes its
  // subject, but it publishes no current rate and its description says the
  // visible figures are approximate and when they were captured.
  const exchangeRateNode: Record<string, unknown> = {
    "@type": "ExchangeRateSpecification",
    "@id": `${pageUrl}#exchange-rate`,
    name: `${from} to ${to} exchange rate`,
    currency: from,
    ...(live && rate !== null
      ? {
          description: `Mid-market (interbank) ${from}/${to} reference rate published by ${SOURCE_NAME} (${SOURCE_ORG}).`,
          currentExchangeRate: {
            "@type": "UnitPriceSpecification",
            price: Number(rate.toFixed(6)),
            priceCurrency: to,
            ...(updatedIso ? { validFrom: updatedIso } : {}),
          },
        }
      : {
          description: `Live data is unavailable; showing reference rate from ${capturedDay}. No live rate published.`,
        }),
  };

  const converterNode = {
    "@type": "WebPage",
    "@id": `${pageUrl}#webpage`,
    name: `${from} to ${to}: ${fromName} to ${toName} rate`,
    url: pageUrl,
    isAccessibleForFree: true,
    about: { "@id": `${pageUrl}#exchange-rate` },
    publisher: publisherRef(),
  };

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      exchangeRateNode,
      converterNode,
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: site.url },
          {
            "@type": "ListItem",
            position: 2,
            name: "Currency Converter",
            item: `${site.url}/calculators/currency-converter`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: `${from} to ${to}`,
            item: pageUrl,
          },
        ],
      },
    ],
  };

  return (
    <div className="container-main">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Breadcrumb */}
      <nav className="pt-8 text-sm text-ink-faint flex items-center gap-2">
        <Link href="/" className="hover:text-forest">
          Home
        </Link>
        <span>/</span>
        <Link
          href="/calculators/currency-converter"
          className="hover:text-forest"
        >
          Currency Converter
        </Link>
        <span>/</span>
        <span className="text-ink">
          {from} to {to}
        </span>
      </nav>

      {/* Header */}
      <header className="mt-6 max-w-3xl">
        <span className="inline-flex items-center gap-2 rounded-full bg-forest-soft px-3 py-1.5 text-xs font-semibold text-forest">
          <span className="h-1.5 w-1.5 rounded-full bg-brass" />
          {live && updatedIso ? `Rate from ${fmtDay(updatedIso)}` : "Saved reference rate"}
        </span>
        <h1 className="mt-4 text-4xl sm:text-5xl text-ink leading-[1.05]">
          {from} to {to}: {fromName} to {toName}
        </h1>
        <p className="mt-3 text-lg text-ink-soft">
          Convert {fromName} ({from}) to {toName} ({to}) at the mid-market rate.
          Your bank or transfer service will give you a little less than this.
        </p>
      </header>

      {/* Current rate */}
      <section className="mt-8 max-w-3xl rounded-2xl border border-line bg-forest-soft p-6 sm:p-7">
        <p className="text-xs font-semibold uppercase tracking-wide text-forest">
          Current rate
        </p>
        {rate !== null ? (
          <>
            {!live && (
              <p className="mt-3 rounded-xl border border-line bg-card px-4 py-3 text-sm text-ink leading-relaxed">
                <strong className="font-600">
                  Live rates are unavailable right now.
                </strong>{" "}
                Every figure on this page is an approximate reference rate
                captured on{" "}
                <time dateTime={REFERENCE_CAPTURED_ISO}>{capturedDay}</time>, not
                today&apos;s rate. Confirm the current rate with your bank or
                provider before you convert or send money.
              </p>
            )}
            <p className="mt-3 text-xl text-ink leading-relaxed">
              1 {fromName} ({from}) ={" "}
              <strong className="font-600">{fmtMoney(rate, to)}</strong>{" "}
              {toName} ({to}){" "}
              {live ? (
                updatedIso ? (
                  <>
                    on <time dateTime={updatedIso}>{fmtDay(updatedIso)}</time>.
                  </>
                ) : (
                  "at the latest published rate."
                )
              ) : (
                <>
                  (approximate, captured{" "}
                  <time dateTime={REFERENCE_CAPTURED_ISO}>{capturedDay}</time>).
                </>
              )}
            </p>
            <p className="mt-2 text-ink-soft">
              To convert {from} to {to}, multiply the {from} amount by{" "}
              {fmtRate(rate)}.
            </p>
            <p className="mt-3 text-xs text-ink-faint">
              {live ? (
                <>
                  Mid-market rate from{" "}
                  <a
                    href={SOURCE_URL}
                    target="_blank"
                    rel="noopener noreferrer nofollow"
                    className="underline underline-offset-2"
                  >
                    {SOURCE_NAME}
                  </a>
                  {updatedIso ? (
                    <>
                      , updated{" "}
                      <time dateTime={updatedIso}>{fmtStamp(updatedIso)}</time>
                    </>
                  ) : null}
                </>
              ) : (
                <>
                  Approximate mid-market rate captured from{" "}
                  <a
                    href={SOURCE_URL}
                    target="_blank"
                    rel="noopener noreferrer nofollow"
                    className="underline underline-offset-2"
                  >
                    {SOURCE_NAME}
                  </a>{" "}
                  on <time dateTime={REFERENCE_CAPTURED_ISO}>{capturedDay}</time>
                  . Not a live rate.
                </>
              )}
            </p>
          </>
        ) : (
          <p className="mt-2 text-ink-soft">
            A {from} to {to} rate cannot be shown right now. Take the current
            rate from your bank or provider instead of relying on this page.
          </p>
        )}
      </section>

      {/* Interactive converter: pre-set to this pair */}
      <div className="mt-8 max-w-3xl">
        <CurrencyConverter initialFrom={from} initialTo={to} />
      </div>

      {/* Conversion table. Rendered in both states: when the feed is down the
          structure stays and the numbers are labelled approximate. */}
      {rate !== null && (
        <section className="mt-12 max-w-3xl">
          <h2 className="font-display text-2xl text-ink">
            {from} to {to} conversion table
          </h2>
          <p className="mt-2 text-ink-soft">
            Common {fromName} amounts converted to {toName} at{" "}
            {live ? (
              "the rate above."
            ) : (
              <>
                an approximate reference rate captured on{" "}
                <time dateTime={REFERENCE_CAPTURED_ISO}>{capturedDay}</time>, not
                today&apos;s rate.
              </>
            )}
          </p>
          <div className="mt-5 overflow-x-auto rounded-2xl border border-line">
            <table className="w-full text-left text-sm">
              <caption className="sr-only">
                {from} to {to} conversion table at{" "}
                {live
                  ? "the current mid-market rate"
                  : `an approximate reference rate captured on ${capturedDay}`}
              </caption>
              <thead className="bg-paper-2 text-ink">
                <tr>
                  <th className="px-4 py-3 font-semibold">
                    {fromName} ({from})
                  </th>
                  <th className="px-4 py-3 font-semibold">
                    {toName} ({to}){live ? "" : " (approximate)"}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {TABLE_AMOUNTS.map((n) => (
                  <tr key={n} className="text-ink-soft">
                    <td className="px-4 py-3">
                      {n.toLocaleString("en-US")} {from}
                    </td>
                    <td className="px-4 py-3 font-medium text-ink">
                      {fmtMoney(n * rate, to)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-xs text-ink-faint">
            Source: {SOURCE_NAME} ({SOURCE_ORG}).{" "}
            {live ? (
              updatedIso ? (
                <>
                  Rates updated{" "}
                  <time dateTime={updatedIso}>{fmtStamp(updatedIso)}</time>.
                </>
              ) : (
                "Latest published rates."
              )
            ) : (
              <>
                Figures captured{" "}
                <time dateTime={REFERENCE_CAPTURED_ISO}>{capturedDay}</time> and
                shown because live data is unavailable.
              </>
            )}
          </p>
        </section>
      )}

      {/* About the pair */}
      <section className="mt-12 max-w-3xl">
        <h2 className="font-display text-2xl text-ink">
          What moves the {from} to {to} rate
        </h2>
        <div className="mt-4 space-y-4 text-ink-soft leading-relaxed">
          <p>
            The rate changes through every trading day. These are the main
            reasons:
          </p>
          <ul className="space-y-1.5 list-disc pl-5">
            {factors.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
          <p>Nobody can forecast short-term moves reliably.</p>
        </div>
      </section>

      {/* FAQ */}
      <section className="mt-12 max-w-3xl">
        <h2 className="font-display text-2xl text-ink">
          Questions about {from} to {to}
        </h2>
        <FaqAccordion items={faqs} className="mt-5" />
      </section>

      {/* Link to the full converter */}
      <section className="mt-10 max-w-3xl">
        <Link
          href="/calculators/currency-converter"
          className="group inline-flex items-center gap-2 rounded-xl border border-line bg-card px-5 py-3 text-sm font-semibold text-forest hover:border-forest transition-colors"
        >
          Open the full Currency Converter (20+ currencies)
          <IconArrow className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </section>

      <div className="mt-12 max-w-3xl">
        <AuthorReviewBox
          sources={[
            { label: `${SOURCE_ORG} (${SOURCE_NAME})`, href: SOURCE_URL },
            { label: "Reserve Bank of India", href: "https://www.rbi.org.in" },
            {
              label: "Income Tax Department (TCS on remittances)",
              href: "https://www.incometax.gov.in",
            },
          ]}
        />
      </div>

      <div className="mt-8 max-w-3xl rounded-2xl border border-line bg-paper-2 p-6 text-sm text-ink-soft leading-relaxed">
        <strong className="text-ink">A note on accuracy:</strong> exchange rates
        move all day, and the figure here is a reference rate, not an offer.
        Confirm the exact {to} amount with your provider before you send money.
      </div>

      {/* Related pairs: internal linking */}
      <section className="mt-14 mb-8">
        <h2 className="font-display text-2xl text-ink">
          Other currency pairs
        </h2>
        <div className="mt-6 grid gap-3 grid-cols-2 sm:grid-cols-3 lg:grid-cols-4">
          {relatedPairs.map((p) => (
            <Link
              key={pairSlug(p)}
              href={`/currency/${pairSlug(p)}`}
              className="group rounded-xl border border-line bg-card px-4 py-3 hover:border-forest transition-colors"
            >
              <span className="font-display text-base font-600 text-ink group-hover:text-forest transition-colors">
                {p.from} to {p.to}
              </span>
              <span className="mt-0.5 block text-xs text-ink-faint">
                {NAMES[p.from] ?? p.from} → {NAMES[p.to] ?? p.to}
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
