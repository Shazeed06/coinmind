import type { ReactNode } from "react";
import Link from "next/link";
import { CheckCircle2, AlertCircle, ExternalLink, ArrowRight, ShieldCheck } from "lucide-react";
import { site } from "@/lib/site";
import { authorRef, publisherRef } from "@/lib/ld";
import FaqAccordion from "@/components/FaqAccordion";
import IpoDematCta from "@/components/IpoDematCta";
import { connection } from "next/server";
import { ipoPhase, phaseLabel, type IpoDates } from "@/lib/ipo-status";

export type IpoMetricTile = {
  label: string;
  value: string;
  hint?: string;
  highlight?: boolean;
};

export type IpoTimelineStep = {
  stage: string;
  date: string;
  note?: string;
};

export type IpoLotRow = {
  category: string;
  lots: string;
  shares: string;
  amount: string;
};

export type IpoFinancialRow = {
  metric: string;
  fy24?: string;
  fy25?: string;
  fy26?: string;
  h1fy27?: string;
};

export type IpoPageConfig = {
  companyName: string;
  slug: string;
  category: "Mainboard" | "SME";
  status: "Open" | "Upcoming" | "Closed" | "Allotment Out" | "Listed";
  statusLabel: string;
  /** Confirmed timetable. When set, the badge follows it instead of `status`. */
  dates?: IpoDates;
  lastUpdated: string;
  h1: string;
  subtitle: string;
  quickAnswer: string;
  heroMetrics: IpoMetricTile[];
  liveBanner?: {
    title: string;
    badge: string;
    summary: string;
    ctaLabel?: string;
    ctaHref?: string;
  };
  details: { label: string; value: string }[];
  timeline?: IpoTimelineStep[];
  lots?: IpoLotRow[];
  financials?: IpoFinancialRow[];
  /** Heading of the part-year column. Defaults to "H1 FY27". */
  interimLabel?: string;
  aboutTitle?: string;
  aboutParagraphs: string[];
  strengths: string[];
  risks: string[];
  registrar: {
    name: string;
    url: string;
    steps: string[];
  };
  faqs: { q: string; a: string }[];
  /** Where the figures on the page come from. */
  sources?: { label: string; href: string }[];
  relatedLinks: { label: string; href: string; tag?: string }[];
  datePublished: string;
  dateModified: string;
  headline: string;
  articleDescription: string;
};

export default async function IpoDetailPage({
  data,
  extraSection,
}: {
  data: IpoPageConfig;
  /** Page-specific card, shown after the business overview. */
  extraSection?: ReactNode;
}) {
  let { status, statusLabel } = data;
  if (data.dates) {
    // Render per request: a prerendered page would keep the status it had on deploy day.
    await connection();
    // eslint-disable-next-line react-hooks/purity -- server component, after connection()
    status = ipoPhase(data.dates, Date.now());
    statusLabel = phaseLabel(data.dates, status);
  }
  // With no timetable there is no allotment to check yet.
  const hasAllotment = status !== "Upcoming" || data.dates !== undefined;
  const url = `${site.url}/ipos/${data.slug}`;

  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: data.headline,
    description: data.articleDescription,
    url,
    image: `${site.url}/opengraph-image.png`,
    author: authorRef(),
    publisher: publisherRef(),
    datePublished: data.datePublished,
    dateModified: data.dateModified,
    mainEntityOfPage: url,
  };

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: data.faqs.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
      { "@type": "ListItem", position: 2, name: "IPO Tracker", item: `${site.url}/ipos` },
      { "@type": "ListItem", position: 3, name: data.companyName, item: url },
    ],
  };

  const statusBadgeClass =
    status === "Open"
      ? "bg-gold text-ink"
      : status === "Allotment Out" || status === "Closed"
      ? "bg-gold-soft text-gold-ink border border-gold/40"
      : status === "Listed"
      ? "bg-ink text-white"
      : "bg-paper-2 text-ink border border-line";

  return (
    <div className="bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />

      {/* Minimal Editorial Hero */}
      <section className="py-10 sm:py-12 border-b border-line bg-white">
        <div className="container-main max-w-[920px]">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs sm:text-sm text-ink-faint mb-5 flex-wrap">
            <Link href="/" className="hover:text-gold-ink transition-colors">Home</Link>
            <span>›</span>
            <Link href="/ipos" className="hover:text-gold-ink transition-colors">IPO Tracker</Link>
            <span>›</span>
            <span className="text-ink-soft font-medium">{data.companyName}</span>
          </nav>

          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span className={`inline-flex items-center rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${statusBadgeClass}`}>
              {statusLabel}
            </span>
            <span className="inline-flex items-center rounded-full bg-paper-2 border border-line px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-ink-soft">
              {data.category} IPO
            </span>
            <span className="text-xs text-ink-faint sm:ml-auto">
              Verified {data.lastUpdated} ·{" "}
              <Link href={`/authors/${site.author.slug}`} className="underline hover:text-gold-ink">
                {site.author.fullName}
              </Link>
            </span>
          </div>

          <h1 className="font-display text-3xl sm:text-[2.65rem] font-semibold text-ink tracking-tight leading-[1.08]">
            {data.h1}
          </h1>
          <p className="mt-3 text-base sm:text-lg text-ink-soft leading-relaxed max-w-[66ch]">
            {data.subtitle}
          </p>

          {/* Key Metric Tiles */}
          <div className="mt-7 grid grid-cols-2 sm:grid-cols-4 gap-3">
            {data.heroMetrics.map((m) => (
              <div
                key={m.label}
                className={`rounded-2xl p-4 border min-w-0 ${
                  m.highlight
                    ? "bg-ink text-white border-ink"
                    : "bg-paper-2/70 text-ink border-line"
                }`}
              >
                <p className={`text-[11px] uppercase tracking-wider font-semibold ${m.highlight ? "text-gold" : "text-ink-faint"}`}>
                  {m.label}
                </p>
                <p className={`font-display text-lg sm:text-xl font-semibold mt-1 break-words ${m.highlight ? "text-white" : "text-ink"}`}>
                  {m.value}
                </p>
                {m.hint && (
                  <p className={`text-[11px] mt-1 ${m.highlight ? "text-white/70" : "text-ink-soft"}`}>
                    {m.hint}
                  </p>
                )}
              </div>
            ))}
          </div>

          {/* GEO Quick Answer Block */}
          <div className="mt-6 rounded-2xl border border-line border-l-4 border-l-gold bg-paper-2/60 p-4 sm:p-5">
            <p className="text-[11px] font-bold uppercase tracking-wider text-gold-ink mb-1">
              Quick summary
            </p>
            <p className="text-sm text-ink leading-relaxed">{data.quickAnswer}</p>
          </div>
        </div>
      </section>

      {/* Main Content Flow */}
      <section className="py-10 sm:py-12 bg-paper-2/40">
        <div className="container-main max-w-[920px] space-y-8">
          {/* Optional Status / Live Callout */}
          {data.liveBanner && (
            <div className="rounded-[24px] bg-white border border-line p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                  <span className="rounded-full bg-gold-soft border border-gold/40 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-gold-ink">
                    {data.liveBanner.badge}
                  </span>
                  <h2 className="font-display text-base sm:text-lg font-semibold text-ink">
                    {data.liveBanner.title}
                  </h2>
                </div>
                <p className="text-sm text-ink-soft leading-relaxed">{data.liveBanner.summary}</p>
              </div>
              {data.liveBanner.ctaHref && data.liveBanner.ctaLabel && (
                <a
                  href={data.liveBanner.ctaHref}
                  target={data.liveBanner.ctaHref.startsWith("http") ? "_blank" : undefined}
                  rel={data.liveBanner.ctaHref.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="shrink-0 inline-flex items-center justify-center gap-1.5 rounded-full bg-ink text-white px-5 py-2.5 text-xs font-semibold hover:opacity-90 transition-opacity"
                >
                  {data.liveBanner.ctaLabel}
                  <ExternalLink className="h-3.5 w-3.5 text-gold" />
                </a>
              )}
            </div>
          )}

          {/* Core IPO Snapshot Table */}
          <div className="rounded-[24px] bg-white border border-line overflow-hidden">
            <div className="px-6 py-4 border-b border-line bg-paper-2/70">
              <h2 className="font-display text-lg font-semibold text-ink">
                {data.companyName} IPO key details
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <tbody className="divide-y divide-line">
                  {data.details.map((row) => (
                    <tr key={row.label} className="hover:bg-paper-2/40 transition-colors">
                      <th scope="row" className="px-6 py-3.5 text-left font-medium text-ink-soft w-[42%] sm:w-[38%]">
                        {row.label}
                      </th>
                      <td className="px-6 py-3.5 font-semibold text-ink">{row.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Timeline & Lot Sizing Grid */}
          {(data.timeline?.length || data.lots?.length) && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {data.timeline && data.timeline.length > 0 && (
                <div className="rounded-[24px] bg-white border border-line p-6">
                  <h2 className="font-display text-lg font-semibold text-ink mb-4">
                    {data.companyName} IPO dates
                  </h2>
                  <ol className="space-y-3">
                    {data.timeline.map((step, i) => (
                      <li key={step.stage} className="flex items-start justify-between gap-3 pb-3 border-b border-line last:border-b-0 last:pb-0">
                        <div className="flex items-start gap-2.5 min-w-0">
                          <span className="h-5 w-5 rounded-full bg-gold-soft text-gold-ink font-bold text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                            {i + 1}
                          </span>
                          <div>
                            <p className="text-sm font-semibold text-ink">{step.stage}</p>
                            {step.note && <p className="text-xs text-ink-faint mt-0.5">{step.note}</p>}
                          </div>
                        </div>
                        <span className="text-xs sm:text-sm font-semibold text-ink whitespace-nowrap shrink-0">
                          {step.date}
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>
              )}

              {data.lots && data.lots.length > 0 && (
                <div className="rounded-[24px] bg-white border border-line p-6">
                  <h2 className="font-display text-lg font-semibold text-ink mb-4">
                    {data.companyName} IPO lot size and cost
                  </h2>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-line text-[11px] uppercase tracking-wider text-ink-faint">
                          <th className="py-2 text-left">Category</th>
                          <th className="py-2 text-right">Lots</th>
                          <th className="py-2 text-right">Shares</th>
                          <th className="py-2 text-right">Amount</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-line">
                        {data.lots.map((l) => (
                          <tr key={l.category}>
                            <td className="py-2.5 font-medium text-ink">{l.category}</td>
                            <td className="py-2.5 text-right text-ink-soft">{l.lots}</td>
                            <td className="py-2.5 text-right text-ink-soft">{l.shares}</td>
                            <td className="py-2.5 text-right font-semibold text-ink">{l.amount}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Company Financials Table (when verified DRHP/RHP figures exist) */}
          {data.financials && data.financials.length > 0 && (
            <div className="rounded-[24px] bg-white border border-line overflow-hidden">
              <div className="px-6 py-4 border-b border-line bg-paper-2/70">
                <h2 className="font-display text-lg font-semibold text-ink">
                  {data.companyName} financials
                </h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead>
                    <tr className="border-b border-line text-[11px] uppercase tracking-wider text-ink-faint bg-paper-2/40">
                      <th className="px-6 py-3">Metric</th>
                      {data.financials.some((r) => r.fy24) && <th className="px-4 py-3 text-right">FY24</th>}
                      {data.financials.some((r) => r.fy25) && <th className="px-4 py-3 text-right">FY25</th>}
                      {data.financials.some((r) => r.fy26) && <th className="px-4 py-3 text-right">FY26</th>}
                      {data.financials.some((r) => r.h1fy27) && <th className="px-6 py-3 text-right">{data.interimLabel ?? "H1 FY27"}</th>}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line">
                    {data.financials.map((row) => (
                      <tr key={row.metric}>
                        <th scope="row" className="px-6 py-3 font-medium text-ink">{row.metric}</th>
                        {data.financials!.some((r) => r.fy24) && <td className="px-4 py-3 text-right text-ink-soft">{row.fy24 ?? "—"}</td>}
                        {data.financials!.some((r) => r.fy25) && <td className="px-4 py-3 text-right text-ink-soft">{row.fy25 ?? "—"}</td>}
                        {data.financials!.some((r) => r.fy26) && <td className="px-4 py-3 text-right font-semibold text-ink">{row.fy26 ?? "—"}</td>}
                        {data.financials!.some((r) => r.h1fy27) && <td className="px-6 py-3 text-right font-semibold text-ink">{row.h1fy27 ?? "—"}</td>}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Business Overview */}
          <div className="rounded-[24px] bg-white border border-line p-6 sm:p-7 space-y-3">
            <h2 className="font-display text-xl font-semibold text-ink">
              {data.aboutTitle ?? `What ${data.companyName} does`}
            </h2>
            {data.aboutParagraphs.map((p, idx) => (
              <p key={idx} className="text-sm sm:text-[15px] text-ink-soft leading-relaxed">
                {p}
              </p>
            ))}
          </div>

          {extraSection}

          {/* Strengths & Risks */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="rounded-[24px] bg-white border border-line p-6">
              <div className="flex items-center gap-2 mb-3">
                <CheckCircle2 className="h-5 w-5 text-gold-ink shrink-0" />
                <h2 className="font-display text-lg font-semibold text-ink">Key strengths</h2>
              </div>
              <ul className="space-y-2.5">
                {data.strengths.map((item, i) => (
                  <li key={i} className="flex gap-2.5 text-sm text-ink-soft leading-relaxed">
                    <span className="text-gold-ink font-bold mt-0.5">+</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[24px] bg-white border border-line p-6">
              <div className="flex items-center gap-2 mb-3">
                <AlertCircle className="h-5 w-5 text-ink shrink-0" />
                <h2 className="font-display text-lg font-semibold text-ink">Key risks</h2>
              </div>
              <ul className="space-y-2.5">
                {data.risks.map((item, i) => (
                  <li key={i} className="flex gap-2.5 text-sm text-ink-soft leading-relaxed">
                    <span className="text-ink-faint font-bold mt-0.5">−</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Registrar Allotment Card (Dark Coin Highlight) */}
          {hasAllotment && (
          <div className="rounded-[24px] bg-ink text-white p-6 sm:p-7">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <ShieldCheck className="h-5 w-5 text-gold" />
                  <span className="text-xs font-bold uppercase tracking-wider text-gold">Official allotment page</span>
                </div>
                <h2 className="font-display text-lg sm:text-xl font-semibold text-white">
                  How to check {data.companyName} IPO allotment status
                </h2>
              </div>
              <a
                href={data.registrar.url}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 inline-flex items-center gap-1.5 rounded-full bg-gold text-ink px-4 py-2 text-xs font-bold hover:opacity-95 transition-opacity"
              >
                Open {data.registrar.name} <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
            <ol className="space-y-2 text-sm text-white/80">
              {data.registrar.steps.map((step, i) => (
                <li key={i} className="flex gap-2.5">
                  <span className="h-5 w-5 rounded-full bg-white/15 text-gold font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                    {i + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>
          )}

          <IpoDematCta />

          {/* FAQs */}
          <div className="rounded-[24px] bg-white border border-line p-6 sm:p-7">
            <h2 className="font-display text-xl font-semibold text-ink mb-4">
              Common questions
            </h2>
            <FaqAccordion items={data.faqs} />
          </div>

          {data.sources && data.sources.length > 0 && (
            <div className="rounded-[24px] bg-white border border-line p-6">
              <h2 className="font-display text-base font-semibold text-ink mb-3">Sources</h2>
              <ul className="space-y-1.5 text-sm">
                {data.sources.map((src) => (
                  <li key={src.href}>
                    <a href={src.href} target="_blank" rel="noopener noreferrer" className="text-gold-ink underline underline-offset-2 hover:no-underline">
                      {src.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Internal Links Cluster */}
          <div className="rounded-[24px] bg-white border border-line p-6">
            <h2 className="font-display text-base font-semibold text-ink mb-3">
              More IPO pages and calculators
            </h2>
            <div className="flex flex-wrap gap-2">
              {data.relatedLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="inline-flex items-center gap-1 rounded-full bg-paper-2 border border-line px-3.5 py-1.5 text-xs font-semibold text-ink hover:border-line-strong hover:text-gold-ink transition-colors"
                >
                  <span>{link.label}</span>
                  <ArrowRight className="h-3 w-3 text-ink-faint" />
                </Link>
              ))}
            </div>
            <p className="mt-4 pt-4 border-t border-line text-xs text-ink-faint leading-relaxed">
              Disclaimer: {site.author.sebiDisclaimer} This page is information, not a recommendation to apply for or avoid any IPO. The red herring prospectus on the SEBI, BSE or NSE website is the document that counts.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
