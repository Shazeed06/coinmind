import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import SipCalculator from "@/components/calc/SipCalculator";
import FaqAccordion from "@/components/FaqAccordion";
import { formatCurrency } from "@/lib/format";
import { site } from "@/lib/site";
import {
  SIP_AMOUNTS,
  parseSipSlug,
  sipFutureValue,
  sipSlug,
} from "@/lib/pseo-sip";
import { sipYearSlug } from "@/lib/pseo-sip-years";
import { IconArrow, IconCalculator, IconCheck } from "@/components/icons";

// Rendered by app/sip/[slug]/page.tsx for the "<amount>-per-month" slugs.
// Not a route itself, colocated in the route folder alongside SipYearsPage.

// Assumed annual returns (%) used in the copy, the table and the structured data.
const BASE_RATE = 12;
const LOW_RATE = 10;
const HIGH_RATE = 14;
const DURATIONS = [5, 10, 15, 20, 25, 30]; // years shown in the table

// Present a rupee figure in natural "lakh"/"crore" words for prose and AEO
// answers. It is the SAME underlying number as sipFutureValue(), just phrased
// for readability, so it never disagrees with the calculator.
function lakhCrore(value: number): string {
  if (!Number.isFinite(value)) return "-";
  if (value >= 1e7) {
    const cr = (value / 1e7).toFixed(2).replace(/\.?0+$/, "");
    return `₹${cr} crore`;
  }
  const lakh = (value / 1e5).toFixed(2).replace(/\.?0+$/, "");
  return `₹${lakh} lakh`;
}

// First whole year (within 40) at which a SIP of this amount crosses ₹1 crore at
// the base 12% assumption; null if it never does within 40 years.
function yearsToOneCrore(monthly: number): number | null {
  for (let y = 1; y <= 40; y++) {
    if (sipFutureValue(monthly, BASE_RATE, y) >= 1e7) return y;
  }
  return null;
}

// Same SIP with the instalment raised by a fixed percentage after every 12
// months. Mirrors components/calc/StepUpSipCalculator.tsx.
function stepUpFutureValue(
  monthly: number,
  stepUpPct: number,
  annualRatePct: number,
  years: number
): number {
  const i = annualRatePct / 100 / 12;
  let balance = 0;
  let instalment = monthly;
  for (let m = 1; m <= years * 12; m++) {
    balance = (balance + instalment) * (1 + i);
    if (m % 12 === 0) instalment *= 1 + stepUpPct / 100;
  }
  return balance;
}

export function amountMetadata(slug: string): Metadata {
  const monthly = parseSipSlug(slug);
  if (monthly === null) return {};

  const amt = formatCurrency(monthly);
  const c15 = sipFutureValue(monthly, BASE_RATE, 15);
  const c20 = sipFutureValue(monthly, BASE_RATE, 20);

  return {
    title: { absolute: `${amt} per Month SIP: Returns Over 5 to 30 Years` },
    description: `A ${amt} a month SIP at 12% a year grows to about ${lakhCrore(
      c15
    )} in 15 years and ${lakhCrore(
      c20
    )} in 20 years. See 5 to 30 years at 10%, 12% and 14%.`,
    robots: { index: false, follow: true },
    alternates: { canonical: `/sip/${slug}` },
    openGraph: {
      type: "article",
      url: `${site.url}/sip/${slug}`,
      siteName: site.name,
      locale: "en_IN",
      title: `${amt} per Month SIP: Returns Over 5 to 30 Years`,
      description: `What a ${amt} monthly SIP grows to at 10%, 12% and 14% over 5 to 30 years.`,
      images: [
        {
          url: "/opengraph-image.png",
          width: 1200,
          height: 630,
          alt: `${amt} monthly SIP returns`,
        },
      ],
    },
  };
}

export default function SipAmountPage({ slug }: { slug: string }) {
  const monthly = parseSipSlug(slug);
  if (monthly === null) notFound();

  const amt = formatCurrency(monthly);

  // Every figure below flows from the shared sipFutureValue() formula.
  const rows = DURATIONS.map((years) => ({
    years,
    invested: monthly * 12 * years,
    low: sipFutureValue(monthly, LOW_RATE, years),
    base: sipFutureValue(monthly, BASE_RATE, years),
    high: sipFutureValue(monthly, HIGH_RATE, years),
  }));

  const c15 = sipFutureValue(monthly, BASE_RATE, 15);
  const c20 = sipFutureValue(monthly, BASE_RATE, 20);
  const inv15 = monthly * 12 * 15;
  const low20 = sipFutureValue(monthly, LOW_RATE, 20);
  const stepUp20 = stepUpFutureValue(monthly, 10, BASE_RATE, 20);
  const inv20 = monthly * 12 * 20;
  const growth20 = c20 - inv20;
  const croreYear = yearsToOneCrore(monthly);

  const faqs = [
    {
      q: `How long does a ${amt} SIP take to reach ₹1 crore?`,
      a: croreYear
        ? `About ${croreYear} years at 12% a year. At a lower return it takes longer, and raising the instalment each year makes it shorter.`
        : `More than 40 years at 12% a year. To reach ₹1 crore in a shorter time you would need a larger instalment or a yearly increase.`,
    },
    {
      q: `What if I raise the ${amt} SIP by 10% every year?`,
      a: `At 12% a year, a SIP that starts at ${amt} and rises by 10% each year reaches about ${lakhCrore(
        stepUp20
      )} in 20 years, against ${lakhCrore(
        c20
      )} if the instalment never changes. You also pay in more, because the instalment keeps growing. The step-up SIP calculator shows both amounts.`,
    },
    {
      q: `How is a ${amt} SIP taxed?`,
      a: `You pay tax only when you sell, and only on the gain. Each instalment has its own purchase date. For equity funds, units held over 12 months are taxed at 12.5% on gains above ₹1.25 lakh a year, and units held for less are taxed at 20%. Cess of 4% is added.`,
    },
    {
      q: `What happens if I miss a ${amt} instalment?`,
      a: `The fund does not charge a penalty, but your bank may charge a fee for the failed debit. Fund houses cancel a SIP after a few failed debits in a row, so pause it yourself if you expect to be short of money.`,
    },
  ];

  const faqJson = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  const breadcrumbJson = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site.url },
      {
        "@type": "ListItem",
        position: 2,
        name: "SIP Calculator",
        item: `${site.url}/calculators/sip`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: `${amt} per month SIP`,
        item: `${site.url}/sip/${sipSlug(monthly)}`,
      },
    ],
  };

  return (
    <div className="container-main">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJson) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJson) }}
      />

      {/* Breadcrumb */}
      <nav className="pt-8 text-sm text-ink-faint flex items-center gap-2 flex-wrap">
        <Link href="/" className="hover:text-forest">
          Home
        </Link>
        <span>/</span>
        <Link href="/calculators/sip" className="hover:text-forest">
          SIP Calculator
        </Link>
        <span>/</span>
        <span className="text-ink">{amt}/month</span>
      </nav>

      {/* Header */}
      <header className="mt-6 max-w-3xl">
        <span className="inline-flex items-center gap-2 rounded-full bg-forest-soft px-3 py-1.5 text-xs font-semibold text-forest">
          <IconCalculator className="h-3.5 w-3.5" /> SIP projection
        </span>
        <h1 className="mt-4 text-4xl sm:text-5xl text-ink leading-[1.05]">
          {amt} per month SIP
        </h1>
        <p className="mt-3 text-lg text-ink-soft">
          A {amt} monthly SIP grows to about {lakhCrore(c15)} in 15 years at 12%
          a year, on {formatCurrency(inv15)} invested. In 20 years it reaches
          about {lakhCrore(c20)}, on {formatCurrency(inv20)} invested. At 10% a
          year the 20-year figure is {lakhCrore(low20)}. Fund returns are not
          guaranteed.
        </p>
      </header>

      {/* Returns table */}
      <section className="mt-12 max-w-3xl">
        <h2 className="font-display text-2xl text-ink">
          {amt} SIP returns by duration
        </h2>
        <p className="mt-2 text-ink-soft leading-relaxed">
          What a {amt} monthly SIP is worth at the end of each period, at three
          assumed yearly returns. None of the three is a forecast.
        </p>
        <div className="mt-5 overflow-x-auto rounded-2xl border border-line">
          <table className="w-full min-w-[600px] border-collapse text-sm">
            <caption className="sr-only">
              Projected corpus for a {amt} monthly SIP at 10%, 12% and 14% annual
              returns over 5 to 30 years, alongside the amount invested.
            </caption>
            <thead>
              <tr className="bg-paper-2 text-left">
                <th scope="col" className="px-4 py-3 font-600 text-ink">
                  Duration
                </th>
                <th scope="col" className="px-4 py-3 font-600 text-ink">
                  You invest
                </th>
                <th scope="col" className="px-4 py-3 font-600 text-ink">
                  At 10%
                </th>
                <th scope="col" className="px-4 py-3 font-600 text-forest">
                  At 12%
                </th>
                <th scope="col" className="px-4 py-3 font-600 text-ink">
                  At 14%
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.years} className="border-t border-line">
                  <th
                    scope="row"
                    className="px-4 py-3 font-medium text-ink whitespace-nowrap"
                  >
                    {r.years} years
                  </th>
                  <td className="px-4 py-3 text-ink-soft whitespace-nowrap">
                    {formatCurrency(r.invested)}
                  </td>
                  <td className="px-4 py-3 text-ink-soft whitespace-nowrap">
                    {formatCurrency(r.low)}
                  </td>
                  <td className="px-4 py-3 font-600 text-forest whitespace-nowrap">
                    {formatCurrency(r.base)}
                  </td>
                  <td className="px-4 py-3 text-ink-soft whitespace-nowrap">
                    {formatCurrency(r.high)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-ink-faint">
          Figures assume the amount is invested every month and returns compound
          monthly. They are estimates for illustration only. Actual mutual fund
          returns vary year to year and are not guaranteed.
        </p>
      </section>

      {/* Interactive calculator */}
      <section className="mt-14">
        <div className="max-w-3xl">
          <h2 className="font-display text-2xl text-ink">
            Try another amount, rate or period
          </h2>
        </div>
        <div className="mt-6">
          <SipCalculator />
        </div>
      </section>

      {/* Explainer */}
      <section className="mt-14 max-w-3xl">
        <h2 className="font-display text-2xl text-ink">
          Where the growth in a {amt} SIP comes from
        </h2>
        <div className="mt-4 space-y-4 text-ink-soft leading-relaxed">
          <p>
            Over 20 years you pay in {formatCurrency(inv20)}. At 12% a year the
            SIP is worth about {lakhCrore(c20)}, so {formatCurrency(growth20)} is
            growth. Most of that growth comes in the later years, because each
            year&rsquo;s return is earned on a larger balance.
          </p>
          <p>
            For a single period, see{" "}
            {[10, 15, 20].map((y, i) => (
              <span key={y}>
                {i > 0 ? (i === 2 ? " and " : ", ") : ""}
                <Link
                  href={`/sip/${sipYearSlug(monthly, y)}`}
                  className="text-forest underline underline-offset-2"
                >
                  {amt} for {y} years
                </Link>
              </span>
            ))}
            .
          </p>
        </div>

        <div className="mt-6 rounded-2xl border border-line bg-paper-2 p-6 text-sm text-ink-soft leading-relaxed">
          <strong className="text-ink">Returns are not guaranteed.</strong> The
          figures on this page assume the same return every year. Real fund
          returns change from year to year and can be negative. This is general
          information, not investment advice.
        </div>
      </section>

      {/* FAQ */}
      <section className="mt-12 max-w-3xl">
        <h2 className="font-display text-2xl text-ink">
          More questions about a {amt} SIP
        </h2>
        <FaqAccordion items={faqs} className="mt-5" />
      </section>

      {/* Related tools */}
      <section className="mt-16 mb-8 max-w-3xl">
        <h2 className="font-display text-2xl text-ink">
          Related calculators
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <Link
            href="/calculators/sip"
            className="group rounded-2xl border border-line bg-card p-5 hover:border-forest transition-colors"
          >
            <h3 className="font-display text-lg text-ink flex items-center gap-2">
              <IconCalculator className="h-5 w-5 text-ink" /> Full SIP
              Calculator
            </h3>
            <p className="mt-1.5 text-sm text-ink-soft">
              Any amount, return and period, with a yearly breakdown.
            </p>
            <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-forest">
              Open <IconArrow className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </span>
          </Link>
          <Link
            href="/calculators/step-up-sip"
            className="group rounded-2xl border border-line bg-card p-5 hover:border-forest transition-colors"
          >
            <h3 className="font-display text-lg text-ink flex items-center gap-2">
              <IconCheck className="h-5 w-5 text-ink" /> Step-up SIP
              Calculator
            </h3>
            <p className="mt-1.5 text-sm text-ink-soft">
              What happens if you raise the {amt} instalment every year.
            </p>
            <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-forest">
              Open <IconArrow className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </span>
          </Link>
        </div>

        {/* Other SIP amounts: sibling internal links so every /sip page has
            incoming links (no orphan pages) and shares link equity. */}
        <div className="mt-8">
          <h3 className="font-display text-lg text-ink">
            Other SIP amounts
          </h3>
          <div className="mt-4 flex flex-wrap gap-2.5">
            {SIP_AMOUNTS.filter((a) => a !== monthly).map((a) => (
              <Link
                key={a}
                href={`/sip/${sipSlug(a)}`}
                className="rounded-full border border-line bg-card px-4 py-2 text-sm font-medium text-ink-soft transition-colors hover:border-forest hover:text-forest"
              >
                {formatCurrency(a)}/mo
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
