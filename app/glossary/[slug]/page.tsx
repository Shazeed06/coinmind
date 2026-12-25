import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { site } from "@/lib/site";
import { WEBSITE_ID, publisherRef } from "@/lib/ld";
import {
  GLOSSARY,
  GLOSSARY_SLUGS,
  FULL_FORMS,
  getGlossaryTerm,
  type GlossaryTerm,
} from "@/lib/glossary";
import ArticleMarkdown from "@/components/ArticleMarkdown";
import FaqAccordion from "@/components/FaqAccordion";
import CreditScoreSimulator from "@/components/CreditScoreSimulator";
import NewsletterCard from "@/components/NewsletterCard";
import { AdSlot } from "@/components/AdSlot";
import { IconArrow, IconCheck } from "@/components/icons";

// Only the terms in GLOSSARY are generated; anything else 404s.
export const dynamicParams = false;

export function generateStaticParams() {
  return GLOSSARY_SLUGS.map((slug) => ({ slug }));
}

/** Terms whose search or grammar needs more than the default title and H1. */
const HEADINGS: Record<string, { title: string; h1: string; desc?: string }> = {
  "form-16": {
    title: "Form 16 Sample: Part A and Part B Explained",
    h1: "Form 16 sample: Part A and Part B explained",
    desc: "Form 16 sample with made-up figures for FY 2025-26. See what each line in Part A and Part B means, how to check it, and when Form 130 replaces it.",
  },
  "credit-score": {
    title: "Credit Score Meaning, Range and What a Check Means",
    h1: "Credit score: meaning, range and what a check means",
  },
  "cibil-score": {
    title: "CIBIL Score Meaning, Range and How It Works",
    h1: "CIBIL score: meaning, range and how it works",
  },
  sip: {
    title: "SIP Meaning in Mutual Funds, With an Example",
    h1: "SIP meaning in mutual funds",
  },
  "sip-full-form": {
    title: "SIP Full Form: Systematic Investment Plan",
    h1: "SIP full form: Systematic Investment Plan",
  },
  "new-tax-regime": {
    title: "New Tax Regime Meaning: Slabs and Rules, FY 2026-27",
    h1: "New tax regime: meaning, slabs and rules for FY 2026-27",
  },
  hallmark: {
    title: "Gold Hallmark Meaning: HUID, 916 and How to Check",
    h1: "Gold hallmark: meaning, HUID and how to check it",
  },
  ulip: {
    title: "ULIP Full Form and Meaning: Charges, Lock-in, Tax",
    h1: "ULIP full form and meaning",
  },
  "fixed-deposit": {
    title: "Fixed Deposit (FD) Meaning, Interest and TDS Rules",
    h1: "Fixed deposit (FD): meaning, interest and TDS",
  },
  "recurring-deposit": {
    title: "Recurring Deposit (RD) Meaning, Interest and TDS",
    h1: "Recurring deposit (RD): meaning, interest and TDS",
  },
  "demat-account": {
    title: "Demat Account Meaning, Charges and How to Open One",
    h1: "Demat account: meaning, charges and how to open one",
  },
  "capital-gains": {
    title: "Capital Gains Meaning and Tax Rates in India",
    h1: "Capital gains: meaning and tax rates in India",
  },
  itr: {
    title: "ITR Full Form and Meaning: Income Tax Return",
    h1: "ITR full form and meaning: Income Tax Return",
  },
  stp: {
    title: "STP Full Form in Mutual Funds: Systematic Transfer Plan",
    h1: "STP: Systematic Transfer Plan meaning and example",
  },
  "senior-citizen-savings": {
    title: "SCSS Full Form: Senior Citizens Savings Scheme",
    h1: "SCSS: Senior Citizens Savings Scheme explained",
  },
  "secured-vs-unsecured-loan": {
    title: "Secured vs Unsecured Loan: Meaning and Differences",
    h1: "Secured vs unsecured loan: meaning and differences",
  },
  lumpsum: {
    title: "Lumpsum Investment Meaning, With an Example",
    h1: "Lumpsum investment: meaning and example",
  },
  "gas-fees": {
    title: "What Are Gas Fees in Crypto? Meaning & Example",
    h1: "What are gas fees in crypto?",
  },
  token: {
    title: "What Is a Token in AI? Meaning and Example",
    h1: "What is a token in AI?",
  },
  prompt: {
    title: "What Is a Prompt in AI? Meaning and Examples",
    h1: "What is a prompt in AI?",
  },
  hallucination: {
    title: "What Is an AI Hallucination? Meaning and Examples",
    h1: "What is an AI hallucination?",
  },
};

/** Countable terms, so the question reads "What is an index fund?". */
const ARTICLES: Record<string, "a" | "an" | "the"> = {
  "mutual-fund": "a",
  "index-fund": "an",
  dividend: "a",
  "expense-ratio": "an",
  "emergency-fund": "an",
  "large-language-model": "a",
  "neural-network": "a",
  "ai-agent": "an",
  "credit-report": "a",
  "loan-default": "a",
  "sovereign-gold-bond": "a",
  "gold-etf": "a",
  annuity: "an",
  "4-percent-rule": "the",
  "liquid-fund": "a",
  "debt-fund": "a",
  "balanced-advantage-fund": "a",
  "direct-plan": "a",
  "gilt-fund": "a",
  "pan-card": "a",
  "standard-deduction": "the",
  "trading-account": "a",
  altcoin: "an",
  stablecoin: "a",
  nft: "an",
  "crypto-wallet": "a",
  "smart-contract": "a",
  "decentralized-exchange": "a",
  "crypto-token": "a",
  "liquidity-pool": "a",
};

const nameWithArticle = (term: GlossaryTerm) =>
  ARTICLES[term.slug] ? `${ARTICLES[term.slug]} ${term.term}` : term.term;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const term = getGlossaryTerm(slug);
  if (!term) return {};

  const heading = HEADINGS[slug];
  const fullForm = FULL_FORMS[slug];
  let title =
    heading?.title ??
    (fullForm
      ? `${term.term} Full Form: ${fullForm}`
      : `What Is ${nameWithArticle(term)}? Meaning & Example`);
  if (title.length > 60) {
    title = fullForm
      ? `${term.term} Full Form & Meaning`
      : `${term.term}: Meaning & Example`;
  }
  const rawDesc = heading?.desc ?? term.short;
  const description =
    rawDesc.length > 155 ? rawDesc.slice(0, 152).trimEnd() + "…" : rawDesc;

  const isCrypto = term.category === "Crypto";

  return {
    title: { absolute: title },
    description,
    robots: isCrypto ? { index: false, follow: true } : undefined,
    alternates: { canonical: `/glossary/${slug}` },
    openGraph: {
      type: "article",
      url: `${site.url}/glossary/${slug}`,
      siteName: site.name,
      locale: "en_IN",
      title,
      description,
      images: [
        {
          url: "/opengraph-image.png",
          width: 1200,
          height: 630,
          alt: `${term.term} - meaning and definition`,
        },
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

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const term = getGlossaryTerm(slug);
  if (!term) notFound();

  const heading = HEADINGS[slug];
  const fullForm = FULL_FORMS[slug];

  const relatedTerms = term.related
    .map((s) => getGlossaryTerm(s))
    .filter((t): t is GlossaryTerm => Boolean(t));

  const pageUrl = `${site.url}/glossary/${slug}`;
  const graph: Record<string, unknown>[] = [
    {
      "@type": "WebPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: heading?.h1 ?? term.term,
      inLanguage: "en-IN",
      isPartOf: { "@id": WEBSITE_ID },
      publisher: publisherRef(),
      mainEntity: { "@id": `${pageUrl}#term` },
    },
    {
      "@type": "DefinedTerm",
      "@id": `${pageUrl}#term`,
      name: term.term,
      ...(fullForm ? { alternateName: fullForm } : {}),
      description: term.short,
      inDefinedTermSet: {
        "@type": "DefinedTermSet",
        "@id": `${site.url}/glossary#terms`,
        name: "CoinMind Finance & AI Glossary",
        url: `${site.url}/glossary`,
      },
      url: `${site.url}/glossary/${slug}`,
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: site.url },
        {
          "@type": "ListItem",
          position: 2,
          name: "Glossary",
          item: `${site.url}/glossary`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: term.term,
          item: `${site.url}/glossary/${slug}`,
        },
      ],
    },
  ];

  if (term.faq && term.faq.length > 0) {
    graph.push({
      "@type": "FAQPage",
      mainEntity: term.faq.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    });
  }

  const jsonLd = { "@context": "https://schema.org", "@graph": graph };

  return (
    <div className="container-main pb-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Breadcrumb */}
      <nav className="pt-8 text-sm text-ink-faint flex items-center gap-2 flex-wrap">
        <Link href="/" className="hover:text-forest">
          Home
        </Link>
        <span>/</span>
        <Link href="/glossary" className="hover:text-forest">
          Glossary
        </Link>
        <span>/</span>
        <span className="text-ink">{term.term}</span>
      </nav>

      {/* Header */}
      <header className="mt-6">
        <div className="flex items-center gap-4">
          <span aria-hidden="true" className="grid h-16 min-w-16 max-w-[9rem] shrink-0 place-items-center overflow-hidden rounded-2xl bg-gold px-3 text-2xl font-extrabold text-ink">
            {term.term.length <= 5 ? term.term : term.term.charAt(0)}
        </span>
          <span className="text-sm font-bold text-gold-ink">{term.category} term</span>
        </div>
        {/* The H1 mirrors the query: "<X> Full Form & Meaning" for acronyms,
            "What is X?" otherwise, or the wording set in HEADINGS. */}
        <h1 className="mt-4 text-4xl sm:text-5xl text-ink leading-[1.05]">
          {heading?.h1 ??
            (fullForm
              ? `${term.term} Full Form & Meaning`
              : `What Is ${nameWithArticle(term)}? Meaning & Example`)}
        </h1>
      </header>

      {/* Quick Answer / definition box: the AEO snippet target */}
      <section className="calc-result mt-8 rounded-3xl p-6 sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-wide text-gold-ink">
          Quick answer
        </p>
        <p className="mt-2 text-[1.05rem] leading-relaxed text-ink">
          {fullForm && (
            <>
              <strong>{term.term}</strong> stands for <strong>{fullForm}</strong>.{" "}
            </>
          )}
          {term.short}
        </p>
        {(term.relatedHref || slug === "credit-score" || slug === "cibil-score") && (
          <div className="mt-4 flex flex-wrap gap-2">
            {term.relatedHref && (
              <Link
                href={term.relatedHref}
                className="inline-flex items-center gap-1.5 rounded-full bg-gold px-4 py-2 text-xs font-bold !text-[#0e0e10] transition-opacity hover:opacity-85"
              >
                {term.relatedLabel ?? "Open Tool"} <IconArrow className="h-3.5 w-3.5" />
              </Link>
            )}
            {(slug === "credit-score" || slug === "cibil-score") && (
              <Link
                href="/credit-score"
                className="inline-flex items-center gap-1.5 rounded-full border border-forest/30 bg-card px-4 py-1.5 text-xs font-semibold text-forest transition-colors hover:border-forest"
              >
                Free 90-Day Credit Score Simulator <IconArrow className="h-3.5 w-3.5" />
              </Link>
            )}
          </div>
        )}
      </section>

      {/* Interactive simulator directly on high-traffic credit/CIBIL glossary pages */}
      {(slug === "credit-score" || slug === "cibil-score") && (
        <section className="mt-8">
          <CreditScoreSimulator />
        </section>
      )}

      {/* Explainer + FAQ in the main column with related links in a sticky
          sidebar, so the long-form body reads at a comfortable width while the
          page still uses the full container width. Sidebar stacks on mobile. */}
      <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-8 min-w-0">
          <article className="article">
            <ArticleMarkdown markdown={term.bodyMarkdown} />
          </article>

          {/* FAQs: visible Q&A, mirrored into the FAQPage JSON-LD above */}
          {term.faq && term.faq.length > 0 && (
            <section className="mt-12">
              <h2 className="font-display text-2xl text-ink">{term.term} FAQs</h2>
              <FaqAccordion items={term.faq} className="mt-5" />
            </section>
          )}

          <AdSlot adUnit="glossary-below-faq" width={728} height={90} />
        </div>

        <aside className="lg:col-span-4">
          <div className="space-y-6 lg:sticky lg:top-24">
            {/* Related calculator / tool / guide CTA */}
            {term.relatedHref && (
              <div className="rounded-2xl border border-forest/25 bg-forest-soft p-5">
                <h2 className="font-display text-base text-ink">
                  Put {term.term} into practice
                </h2>
                <p className="mt-1 text-sm text-ink-soft">
                  Try the tool or guide most relevant to this term.
                </p>
                <Link
                  href={term.relatedHref}
                  className="mt-3 inline-flex items-center gap-2 rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-forest-deep"
                >
                  {term.relatedLabel ?? "Open"} <IconArrow className="h-4 w-4" />
                </Link>
              </div>
            )}

            {/* Related terms */}
            {relatedTerms.length > 0 && (
              <div className="rounded-2xl border border-line bg-card p-5 shadow-sm">
                <h2 className="font-display text-base text-ink">Related terms</h2>
                <div className="mt-3 flex flex-wrap gap-2">
                  {relatedTerms.map((r) => (
                    <Link
                      key={r.slug}
                      href={`/glossary/${r.slug}`}
                      className="inline-flex items-center gap-1.5 rounded-full border border-line bg-bg px-3 py-1.5 text-sm text-ink-soft hover:border-forest hover:text-forest transition-colors"
                    >
                      <IconCheck className="h-3.5 w-3.5 text-ink" />
                      {r.term}
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Back to full glossary */}
            <div className="rounded-2xl border border-line bg-paper-2 p-5">
              <h2 className="font-display text-base text-ink">Browse the full glossary</h2>
              <p className="mt-1 text-sm text-ink-soft">
                {GLOSSARY.length} finance &amp; AI terms in plain English.
              </p>
              <Link
                href="/glossary"
                className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-forest hover:underline"
              >
                All terms <IconArrow className="h-3.5 w-3.5" />
              </Link>
            </div>

            <NewsletterCard />
            <AdSlot adUnit="glossary-sidebar" width={300} height={250} />
          </div>
        </aside>
      </div>

      <div className="mt-12 rounded-2xl border border-line bg-paper-2 p-6 text-sm text-ink-soft">
        <strong className="text-ink">A note on accuracy:</strong> this definition
        is for general education, not personalised financial or tax advice.
        Figures are illustrative and rules can change. Confirm anything
        that affects a real decision.
      </div>
    </div>
  );
}
