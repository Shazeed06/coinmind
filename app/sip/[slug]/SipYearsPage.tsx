import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { site } from "@/lib/site";
import FaqAccordion from "@/components/FaqAccordion";
import { formatCurrency } from "@/lib/format";
import { authorRef, publisherRef } from "@/lib/ld";
import { SIP_AMOUNTS, sipSlug } from "@/lib/pseo-sip";
import {
  SIP_YEARS,
  SIP_HEADLINE_RATE,
  sipYearSlug,
  parseSipYearSlug,
  projectSip,
  rateScenarios,
  delayCost,
  inTodaysPrices,
  INFLATION_ASSUMED,
  longTermEquityTax,
} from "@/lib/pseo-sip-years";
import SipCalculator from "@/components/calc/SipCalculator";
import AuthorReviewBox from "@/components/AuthorReviewBox";
import { IconArrow, IconCalculator, IconCheck } from "@/components/icons";

// Rendered by app/sip/[slug]/page.tsx for the
// "<amount>-per-month-for-<years>-years" slugs. Formerly its own top-level
// /sip-returns section; merged under /sip so the SIP cluster is one hub with
// one child namespace (old URLs 301 in next.config.ts).

export function yearsMetadata(slug: string): Metadata {
  const parsed = parseSipYearSlug(slug);
  if (!parsed) return {};

  const { monthly, years } = parsed;
  const p = projectSip(monthly, years, SIP_HEADLINE_RATE);
  const amt = formatCurrency(monthly);

  const title = `${amt} SIP for ${years} Years: Value at 8% to 15%`;
  const description = `A ${amt} SIP for ${years} years grows to about ${formatCurrency(p.corpus)} at ${SIP_HEADLINE_RATE}% a year, on ${formatCurrency(p.invested)} invested. See 8%, 10% and 15%, tax and the cost of waiting.`;

  return {
    title: { absolute: title },
    description,
    robots: { index: false, follow: true },
    alternates: { canonical: `/sip/${slug}` },
    openGraph: {
      type: "article",
      url: `${site.url}/sip/${slug}`,
      siteName: site.name,
      locale: "en_IN",
      title: `${amt} SIP for ${years} Years: ${formatCurrency(p.corpus)}`,
      description: `What a ${amt} monthly SIP grows to over ${years} years at 8%, 10%, 12% and 15%, and what starting late costs.`,
      images: [
        {
          url: "/opengraph-image.png",
          width: 1200,
          height: 630,
          alt: `${amt} SIP for ${years} years`,
        },
      ],
    },
  };
}

function Row({
  label,
  value,
  accent,
  strong,
}: {
  label: string;
  value: string;
  accent?: "forest" | "brass" | "ink";
  strong?: boolean;
}) {
  const color =
    accent === "forest"
      ? "text-forest"
      : accent === "brass"
        ? "text-brass"
        : "text-ink";
  return (
    <div
      className={`flex items-center justify-between gap-4 py-3 ${
        strong ? "" : "border-b border-line last:border-0"
      }`}
    >
      <span
        className={`text-sm ${strong ? "font-semibold text-ink" : "text-ink-soft"}`}
      >
        {label}
      </span>
      <span
        className={`font-display font-600 ${strong ? "text-2xl" : "text-lg"} ${color}`}
      >
        {value}
      </span>
    </div>
  );
}

export default function SipYearsPage({ slug }: { slug: string }) {
  const parsed = parseSipYearSlug(slug);
  if (!parsed) notFound();

  const { monthly, years } = parsed;
  const p = projectSip(monthly, years, SIP_HEADLINE_RATE);
  const scenarios = rateScenarios(monthly, years);
  const delays = delayCost(monthly, years);
  const amt = formatCurrency(monthly);

  const today = inTodaysPrices(p.corpus, years);
  const tax = longTermEquityTax(p.gain);

  const quickAnswer = `A ${amt} monthly SIP for ${years} years grows to about ${formatCurrency(p.corpus)} if it earns ${SIP_HEADLINE_RATE}% a year. You put in ${formatCurrency(p.invested)}, so ${formatCurrency(p.gain)} is growth. At 8% a year the same SIP reaches about ${formatCurrency(scenarios[0].corpus)}. Fund returns are not guaranteed.`;

  const faqs: { q: string; a: string }[] = [
    {
      q: `How much tax will I pay on a ${amt} SIP after ${years} years?`,
      a:
        tax > 0
          ? `For an equity fund, long-term gains above ₹1.25 lakh a year are taxed at 12.5% plus 4% cess. If you sold everything in one year and the full ${formatCurrency(p.gain)} gain were long term, the tax would be about ${formatCurrency(tax)}, leaving ${formatCurrency(p.corpus - tax)}. Units bought in the last 12 months are short term and taxed at 20%. Selling over more than one financial year can lower the bill.`
          : `Probably none on an equity fund, if you have no other gains that year. The projected gain is ${formatCurrency(p.gain)}, which is within the ₹1.25 lakh a year of long-term equity gains that is tax-free. Units bought in the last 12 months are short term, and gains on those are taxed at 20%.`,
    },
    {
      q: `What will ${formatCurrency(p.corpus)} be worth in ${years} years?`,
      a: `About ${formatCurrency(today)} in today's prices, if inflation averages ${INFLATION_ASSUMED}% a year. Use that figure when you compare the result with a goal you have priced today.`,
    },
    {
      q: `What happens if I stop the ${amt} SIP early?`,
      a: `The units you already hold stay invested and keep rising or falling with the fund. You only lose the instalments you do not make. Mutual funds do not charge a penalty for stopping a SIP, but your bank may charge a fee if a debit fails because the balance is low.`,
    },
    {
      q: `What if the market falls near the end of the ${years} years?`,
      a: `The final value could be well below this projection. The table assumes the same return every year, and real funds do not work that way. A fall in the last year or two hits the whole balance. If you need the money on a fixed date, one common approach is to move it to lower-risk funds in stages before that date.`,
    },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: `${amt} SIP for ${years} Years`,
        description: quickAnswer,
        image: [`${site.url}/opengraph-image.png`],
        author: authorRef(),
        publisher: publisherRef(),
        datePublished: "2026-07-24",
        dateModified: "2026-12-24",
        mainEntityOfPage: `${site.url}/sip/${slug}`,
      },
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
            name: "SIP Calculator",
            item: `${site.url}/calculators/sip`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: `${amt} SIP for ${years} years`,
            item: `${site.url}/sip/${slug}`,
          },
        ],
      },
    ],
  };

  return (
    <div className="container-main pb-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <nav className="pt-8 text-sm text-ink-faint flex items-center gap-2 flex-wrap">
        <Link href="/" className="hover:text-forest">
          Home
        </Link>
        <span>/</span>
        <Link href="/calculators/sip" className="hover:text-forest">
          SIP Calculator
        </Link>
        <span>/</span>
        <span className="text-ink">
          {amt} for {years}y
        </span>
      </nav>

      <header className="mt-6">
        <span className="inline-flex items-center gap-2 rounded-full bg-forest-soft px-3 py-1.5 text-xs font-semibold text-forest">
          <IconCalculator className="h-3.5 w-3.5" /> Monthly SIP for {years}
          years
        </span>
        <h1 className="mt-4 text-4xl sm:text-5xl text-ink leading-[1.05]">
          {amt} SIP for {years} years
        </h1>
        <p className="mt-3 text-lg text-ink-soft leading-relaxed">
          {quickAnswer}
        </p>
      </header>

      <section className="mt-10">
        <div className="rounded-2xl border border-line bg-card p-6 sm:p-7">
          <p className="text-xs font-semibold uppercase tracking-wider text-brass">
            Estimated corpus at {SIP_HEADLINE_RATE}%
          </p>
          <p className="mt-1 font-display text-5xl font-600 text-forest break-words">
            {formatCurrency(p.corpus)}
          </p>
          <p className="mt-1 text-sm text-ink-faint">
            {formatCurrency(p.invested)} invested, {formatCurrency(p.gain)}{" "}
            growth. About {formatCurrency(today)} in today&rsquo;s prices at{" "}
            {INFLATION_ASSUMED}% inflation.
          </p>
        </div>
      </section>

      <section className="mt-10">
        <h2 className="font-display text-2xl text-ink">
          {amt} SIP for {years} years at different returns
        </h2>
        <p className="mt-3 text-ink-soft leading-relaxed">
          Nobody can know the return in advance, so the table shows four rates.
          You invest {formatCurrency(p.invested)} in every row. Only the growth
          changes.
        </p>
        <div className="mt-5 overflow-x-auto rounded-2xl border border-line bg-card">
          <table className="w-full text-sm min-w-[30rem]">
            <thead>
              <tr className="border-b border-line text-left">
                <th className="px-4 py-3 font-semibold text-ink">Annual return</th>
                <th className="px-4 py-3 font-semibold text-ink">Final corpus</th>
                <th className="px-4 py-3 font-semibold text-ink">Growth</th>
                <th className="px-4 py-3 font-semibold text-ink">Multiple</th>
              </tr>
            </thead>
            <tbody>
              {scenarios.map((s) => (
                <tr
                  key={s.rate}
                  className={`border-b border-line last:border-0 ${
                    s.rate === SIP_HEADLINE_RATE ? "bg-forest-soft/40" : ""
                  }`}
                >
                  <td className="px-4 py-3 text-ink-soft whitespace-nowrap">
                    {s.rate}%
                    {s.rate === SIP_HEADLINE_RATE ? " (shown above)" : ""}
                  </td>
                  <td className="px-4 py-3 font-display font-600 text-forest whitespace-nowrap">
                    {formatCurrency(s.corpus)}
                  </td>
                  <td className="px-4 py-3 text-ink-soft whitespace-nowrap">
                    {formatCurrency(s.gain)}
                  </td>
                  <td className="px-4 py-3 text-ink-soft whitespace-nowrap">
                    {s.multiple.toFixed(2)}x
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Cost of delay */}
      <section className="mt-12">
        <h2 className="font-display text-2xl text-ink">
          What starting a {amt} SIP later costs
        </h2>
        <p className="mt-3 text-ink-soft leading-relaxed">
          The end date stays the same, {years} years from now, and so does the{" "}
          {SIP_HEADLINE_RATE}% return. Only the start moves.
        </p>
        <div className="mt-5 rounded-2xl border border-line bg-card p-6">
          <Row
            label="Start today"
            value={formatCurrency(p.corpus)}
            accent="forest"
          />
          {delays.map((d) => (
            <Row
              key={d.delay}
              label={`Start ${d.delay} ${d.delay === 1 ? "year" : "years"} from now`}
              value={`${formatCurrency(d.corpus)}  (−${formatCurrency(d.lost)})`}
              accent="brass"
            />
          ))}
        </div>
        <p className="mt-4 text-sm text-ink-faint leading-relaxed">
          Starting {delays[0].delay} {delays[0].delay === 1 ? "year" : "years"}{" "}
          late means {formatCurrency(delays[0].lost)} less at the end, against{" "}
          {formatCurrency(monthly * delays[0].delay * 12)} of instalments not
          paid. The rest is growth those instalments would have earned.
        </p>
      </section>

      <section className="mt-12">
        <h2 className="font-display text-2xl text-ink">
          Try another amount, rate or period
        </h2>
        <div className="mt-6">
          <SipCalculator />
        </div>
      </section>

      <section className="mt-12">
        <h2 className="font-display text-2xl text-ink">
          What this projection leaves out
        </h2>
        <div className="mt-3 space-y-4 text-ink-soft leading-relaxed">
          <p>
            The {formatCurrency(p.corpus)} figure assumes you pay every
            instalment, take nothing out and earn the same return each year. Real
            returns move up and down, so the result will differ.
          </p>
          <p>
            Costs and tax also reduce what you receive. The fund&rsquo;s{" "}
            <Link
              href="/glossary/expense-ratio"
              className="text-forest underline underline-offset-2"
            >
              expense ratio
            </Link>{" "}
            comes out of its return every year. Gains are taxed when you sell:
            see{" "}
            <Link
              href="/glossary/capital-gains"
              className="text-forest underline underline-offset-2"
            >
              capital gains
            </Link>{" "}
            and the{" "}
            <Link
              href="/calculators/capital-gains"
              className="text-forest underline underline-offset-2"
            >
              capital gains calculator
            </Link>
            .
          </p>
          <p>
            If your income will rise over these {years} years, a{" "}
            <Link
              href="/calculators/step-up-sip"
              className="text-forest underline underline-offset-2"
            >
              step-up SIP
            </Link>{" "}
            lets you raise the instalment each year. If you have a target amount
            in mind, the{" "}
            <Link
              href="/calculators/goal-sip"
              className="text-forest underline underline-offset-2"
            >
              goal SIP calculator
            </Link>{" "}
            works out the instalment. For the basics, read our <Link href="/glossary/sip" className="text-forest underline underline-offset-2">SIP explainer</Link> or the guide on{" "}
            <Link
              href="/blog/sip-vs-lumpsum"
              className="text-forest underline underline-offset-2"
            >
              SIP vs lump sum
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="mt-12">
        <h2 className="font-display text-2xl text-ink">
          More questions about a {amt} SIP for {years} years
        </h2>
        <FaqAccordion items={faqs} className="mt-5" />
      </section>

      {/* Sibling links on both axes: keeps all 91 pages interlinked */}
      <section className="mt-14">
        <h2 className="font-display text-2xl text-ink">
          {amt} SIP over other durations
        </h2>
        <div className="mt-5 flex flex-wrap gap-2.5">
          {SIP_YEARS.filter((y) => y !== years).map((y) => (
            <Link
              key={y}
              href={`/sip/${sipYearSlug(monthly, y)}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-line bg-card px-4 py-2 text-sm text-ink-soft hover:border-forest hover:text-forest transition-colors"
            >
              <IconCheck className="h-3.5 w-3.5 text-ink" />
              {y} years
            </Link>
          ))}
        </div>

        <h2 className="mt-10 text-2xl text-ink">
          Other monthly amounts for {years} years
        </h2>
        <div className="mt-5 flex flex-wrap gap-2.5">
          {SIP_AMOUNTS.filter((m) => m !== monthly).map((m) => (
            <Link
              key={m}
              href={`/sip/${sipYearSlug(m, years)}`}
              className="rounded-full border border-line bg-card px-4 py-2 text-sm text-ink-soft hover:border-forest hover:text-forest transition-colors"
            >
              {formatCurrency(m)}/mo
            </Link>
          ))}
        </div>

        <Link
          href={`/sip/${sipSlug(monthly)}`}
          className="mt-6 inline-flex items-center gap-2 text-forest font-medium hover:underline"
        >
          {amt} a month over 5 to 30 years
          <IconArrow className="h-4 w-4" />
        </Link>
      </section>

      <div className="mt-12">
        <AuthorReviewBox
          sources={[{ label: "AMFI", href: "https://www.amfiindia.com" }]}
        />
      </div>

      <div className="mt-8 rounded-2xl border border-line bg-paper-2 p-6 text-sm text-ink-soft leading-relaxed">
        <strong className="text-ink">A note on accuracy:</strong> these are
        projections from a fixed-rate formula, not forecasts. Mutual fund
        returns are not guaranteed, and past returns do not tell you future ones.
        This is general information, not investment advice.
      </div>
    </div>
  );
}
