import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { FINANCE_PROMPTS, PROMPT_CATEGORIES } from "@/lib/financePrompts";
import { breadcrumb, collectionPage, graph } from "@/lib/ld";
import { ArrowRight, Sparkles } from "lucide-react";
import s from "./prompts.module.css";

const title = "20 Finance Prompts for ChatGPT, Claude and Gemini (India)";
const description =
  "20 finance prompts to copy into ChatGPT, Claude or Gemini: budget, tax regime, loan prepayment, SIP goals and insurance, plus calculators to check them.";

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
    title: { absolute: title }, description,
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: title }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/opengraph-image.png"] },
};

export default function Page() {
  const schema = graph([
    collectionPage(title, description, FINANCE_PROMPTS.map((p) => ({ name: p.title, url: `/finance-prompts/${p.slug}` }))),
    breadcrumb([{ name: "Home", path: "/" }, { name: "Finance Prompts", path: "/finance-prompts" }]),
  ]);

  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <div className={s.wrap}>
        <section className={s.hero}>
          <p className={s.kicker}><Sparkles size={14} aria-hidden="true" /> For Claude · ChatGPT · Gemini</p>
          <h1>
            Finance prompts you can <span>copy and check</span>
          </h1>
          <p className={s.lede}>
            Here are {FINANCE_PROMPTS.length} prompts for ChatGPT, Claude and Gemini that cover budgets, tax, loans, investing and insurance. Copy one, replace the text in [brackets] with your own amounts and send it. AI tools make mistakes with numbers and tax rules, so check the result with a calculator. Never paste PAN, Aadhaar, account numbers or passwords.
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
            <h2>Check the numbers</h2>
            <p>CoinMind&rsquo;s calculators show the tax, EMI or SIP value, so you can compare it with what the AI gave you.</p>
          </div>
          <Link href="/calculators" className={s.pill}>
            Explore calculators <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </section>
        </div>
    </div>
  );
}
