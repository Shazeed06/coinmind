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
  const title = p.title;
  const description = p.description;
  return {
    title: { absolute: title },
    description,
    robots: { index: false, follow: true },
    keywords: p.keywords,
    alternates: { canonical: `/finance-prompts/${slug}` },
    openGraph: {
      type: "article", url: `${site.url}/finance-prompts/${slug}`, siteName: site.name, locale: "en_IN",
      title, description, images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: p.title }],
    },
    twitter: { card: "summary_large_image", title, description, images: ["/opengraph-image.png"] },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = promptBySlug(slug);
  if (!p) notFound();

  const faqs = [
    { q: "Which AI can I use this prompt with?", a: `You can paste it into ${p.bestWith.join(", ")} or a similar assistant. We have not compared their answers. Check the figures whichever one you use.` },
    { q: "Is the result financial advice?", a: "No. An AI tool can get numbers and rules wrong, and it only knows what you type. Check each figure, and speak to a SEBI-registered adviser or a tax professional before a large decision." },
    { q: "Is it safe to paste my financial details?", a: "Share amounts, categories and rates only. Never paste account numbers, card numbers, passwords, OTPs, PAN or Aadhaar." },
  ];

  const related = FINANCE_PROMPTS.filter((x) => x.slug !== p.slug && x.category === p.category).slice(0, 3);
  const fallback = FINANCE_PROMPTS.filter((x) => x.slug !== p.slug).slice(0, 3);
  const more = related.length ? related : fallback;

  const schema = graph([
    article(p.title, p.description, "2026-12-24"),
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
          <span className={s.best}>Works in {p.bestWith.join(" · ")}</span>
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
          <h2>Tips</h2>
          <ul className={s.tips}>
            {p.tips.map((t, i) => (
              <li key={i}><span>{t}</span></li>
            ))}
          </ul>
          {p.relatedCalc && (
            <p className={s.verify}>
              Check the numbers with CoinMind&rsquo;s{" "}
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
