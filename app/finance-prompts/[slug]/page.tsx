import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { site } from "@/lib/site";
import { FINANCE_PROMPTS, promptBySlug } from "@/lib/financePrompts";
import { article, breadcrumb, faqPage, graph } from "@/lib/ld";
import PromptPanel from "../PromptPanel";
import s from "../prompts.module.css";
import AuthorReviewBox from "@/components/AuthorReviewBox";
import FaqAccordion from "@/components/FaqAccordion";
import { FinancialDisclaimer } from "@/components/FinancialDisclaimer";
import { ArrowRight } from "lucide-react";

export function generateStaticParams() {
  return FINANCE_PROMPTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = promptBySlug(slug);
  if (!p) return {};
  const rawTitle = `${p.title} | AI Finance Prompt`;
  const title = rawTitle.length > 60 ? p.title.slice(0, 56) + "…" : rawTitle;
  const rawDesc = `${p.description} Copy-paste prompt, how to use it, and tips. Free.`;
  const description = rawDesc.length > 155 ? rawDesc.slice(0, 152) + "…" : rawDesc;
  return {
    title: { absolute: title },
    description,
    robots: { index: false, follow: true },
    keywords: p.keywords,
    alternates: { canonical: `/finance-prompts/${slug}` },
    openGraph: {
      type: "article", url: `${site.url}/finance-prompts/${slug}`, siteName: site.name, locale: "en_IN",
      title, description, images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: p.title }],
    },
    twitter: { card: "summary_large_image", title, description, images: ["/opengraph-image"] },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = promptBySlug(slug);
  if (!p) notFound();

  const faqs = [
    { q: `Which AI is best for the ${p.title} prompt?`, a: `It works on ${p.bestWith.join(", ")}. ${p.bestWith[0]} is a strong first choice for this kind of task. Paste the prompt, fill in your numbers, and ask follow-up questions to refine the output.` },
    { q: "Is the result financial advice?", a: "No. These prompts make an AI reason like an analyst, but AI can make mistakes and does not know your full situation. Treat the output as educational, verify every number (CoinMind's free calculators help), and consult a SEBI-registered adviser or a licensed professional before any major decision." },
    { q: "Is it safe to paste my financial details?", a: "Share amounts, categories and rates — never account numbers, passwords, card numbers, PAN or Aadhaar. You don't need identifiers for the analysis." },
  ];

  const related = FINANCE_PROMPTS.filter((x) => x.slug !== p.slug && x.category === p.category).slice(0, 3);
  const fallback = FINANCE_PROMPTS.filter((x) => x.slug !== p.slug).slice(0, 3);
  const more = related.length ? related : fallback;

  const schema = graph([
    article(p.title, p.description, "2026-10-27"),
    breadcrumb([
      { name: "Home", path: "/" },
      { name: "Finance Prompts", path: "/finance-prompts" },
      { name: p.title, path: `/finance-prompts/${slug}` },
    ]),
    faqPage(faqs),
  ]);

  return (
    <div className={s.wrap}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <nav className={s.crumbs} aria-label="Breadcrumb">
        <Link href="/">Home</Link><span>/</span>
        <Link href="/finance-prompts">Finance Prompts</Link><span>/</span>
        <span>{p.title}</span>
      </nav>

      <header className={s.head}>
        <div className={s.badges}>
          <span className={s.cat}>{p.category}</span>
          <span className={s.best}>Best with {p.bestWith.join(" · ")}</span>
          </div>
        <h1 className="h1-article">{p.title}</h1>
        <p className={s.desc}>{p.description}</p>
        </header>

      <div className={s.narrow}>
        <PromptPanel label={`Prompt: paste into ${p.bestWith[0]}`} prompt={p.prompt} />

        <div className="mt-6">
          <FinancialDisclaimer type="general" />
        </div>

        <section className={s.sec}>
          <h2>How to use it</h2>
          <ol className={s.steps}>
            {p.howToUse.map((st, i) => (
              <li key={i}><b>{i + 1}</b><span>{st}</span></li>
            ))}
          </ol>
        </section>

        <section className={s.sec}>
          <h2>Pro tips</h2>
          <ul className={s.tips}>
            {p.tips.map((t, i) => (
              <li key={i}><span>{t}</span></li>
            ))}
          </ul>
          {p.relatedCalc && (
            <p className={s.verify}>
              Verify the numbers with CoinMind&rsquo;s{" "}
              <Link href={p.relatedCalc.href}>{p.relatedCalc.label}</Link>.
            </p>
          )}
        </section>

        <section className={s.sec}>
          <h2>More finance prompts</h2>
          <div className={s.more}>
            {more.map((m) => (
              <Link key={m.slug} href={`/finance-prompts/${m.slug}`}>
                <strong>{m.title}</strong>
                <p>{m.tagline}</p>
                <em>Open <ArrowRight size={14} aria-hidden="true" /></em>
              </Link>
            ))}
          </div>
          <Link href="/finance-prompts" className={s.all}>
            All {FINANCE_PROMPTS.length} finance prompts <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </section>

        <section className={s.sec}>
          <h2>Frequently asked questions</h2>
          <FaqAccordion items={faqs} />
        </section>

        <div className={s.sec}>
          <AuthorReviewBox />
        </div>
      </div>

      <div className={s.bottom} />
    </div>
  );
}
