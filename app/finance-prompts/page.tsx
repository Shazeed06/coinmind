import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { FINANCE_PROMPTS, PROMPT_CATEGORIES } from "@/lib/financePrompts";
import { breadcrumb, collectionPage, graph } from "@/lib/ld";
import { ArrowRight, Sparkles } from "lucide-react";
import s from "./prompts.module.css";

const title = "Finance Prompts for Claude, ChatGPT & Gemini — 20 Premium Prompts";
const description =
  "20 advanced, copy-paste finance prompts for Claude, ChatGPT and Gemini — financial plans, portfolio x-ray, tax optimisation, debt payoff, FIRE and more. Expert-grade, not basic. Free, for India and worldwide.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  keywords: [
    "finance prompts", "ai finance prompts", "chatgpt prompts for finance", "claude finance prompts",
    "best ai prompts for money", "financial planning prompts", "chatgpt prompts for investing",
    "ai prompts for personal finance india", "gemini finance prompts",
  ],
  alternates: { canonical: "/finance-prompts" },
  openGraph: {
    type: "website", url: `${site.url}/finance-prompts`, siteName: site.name, locale: "en_IN",
    title: { absolute: "AI Finance Prompts for Claude, ChatGPT & Gemini" }, description,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: title }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/opengraph-image"] },
};

export default function Page() {
  const schema = graph([
    collectionPage(title, description, FINANCE_PROMPTS.map((p) => ({ name: p.title, url: `${site.url}/finance-prompts/${p.slug}` }))),
    breadcrumb([{ name: "Home", path: "/" }, { name: "Finance Prompts", path: "/finance-prompts" }]),
  ]);

  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <div className={s.wrap}>
        <section className={s.hero}>
          <p className={s.kicker}><Sparkles size={14} aria-hidden="true" /> For Claude · ChatGPT · Gemini</p>
          <h1>
            Premium finance prompts that do the <span>real work</span>
          </h1>
          <p className={s.lede}>
            {FINANCE_PROMPTS.length} copy-paste prompts that turn any AI into a financial analyst — full plans, portfolio x-rays, tax optimisation, debt strategy and more. Not the basic &ldquo;make me a budget&rdquo; ones: each assigns an expert role, takes your numbers, and returns an adviser-grade result. Free, and built for India and worldwide.
          </p>
        </section>
        </div>

      <nav className={s.chips} aria-label="Prompt categories">
        <div className={s.wrap}>
          <div className={s.chipRow}>
            {PROMPT_CATEGORIES.map((cat, i) => (
              <a key={cat} href={`#cat-${i}`} className={s.chip}>
                {cat} <small>{FINANCE_PROMPTS.filter((p) => p.category === cat).length}</small>
              </a>
            ))}
          </div>
        </div>
      </nav>

      <div className={s.wrap}>
        <section className={s.lib}>
          {PROMPT_CATEGORIES.map((cat, i) => {
            const items = FINANCE_PROMPTS.filter((p) => p.category === cat);
            return (
              <div key={cat} id={`cat-${i}`} className={s.group}>
                <div className={s.groupHead}>
                  <h2>{cat}</h2>
                  <small>{items.length}</small>
                </div>
                <div className={s.grid}>
                  {items.map((p) => (
                    <Link key={p.slug} href={`/finance-prompts/${p.slug}`} className={s.card}>
                      <span className={s.tag}>{p.bestWith.join(" · ")}</span>
                      <h3>{p.title}</h3>
                      <p>{p.tagline}</p>
                      <span className={s.go}>Get the prompt <ArrowRight size={16} aria-hidden="true" /></span>
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
      </section>

        <section className={s.cta}>
          <div>
            <h2>Prefer the maths done for you?</h2>
            <p>Use CoinMind&rsquo;s free calculators to verify any number the AI gives you.</p>
          </div>
          <Link href="/calculators" className={s.pill}>
            Explore calculators <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </section>
        </div>
    </div>
  );
}
