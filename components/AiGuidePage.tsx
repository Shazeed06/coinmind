import Link from "next/link";
import { breadcrumb, faqPage, graph, article } from "@/lib/ld";
import AuthorReviewBox, { type Source } from "@/components/AuthorReviewBox";
import { FinancialDisclaimer } from "@/components/FinancialDisclaimer";
import FaqAccordion from "@/components/FaqAccordion";
import AiGuideCopy from "@/components/AiGuideCopy";
import s from "./AiGuidePage.module.css";

export type Faq = { q: string; a: string };

// Shared shell for the AI explainer/guide pages under /ai-tools (and the
// finance-prompts pages). A gold hero panel, a comfortable reading column,
// a tinted FAQ block, and Article + Breadcrumb + FAQPage structured data.
export default function AiGuidePage({
  slug,
  eyebrow,
  title,
  intro,
  date,
  children,
  faqs,
  sources,
  financeDisclaimer,
}: {
  slug: string;
  eyebrow: string;
  title: string;
  intro: string;
  date: string;
  children: React.ReactNode;
  faqs: Faq[];
  sources?: Source[];
  financeDisclaimer?: boolean;
}) {
  const schema = graph([
    article(title, intro, date),
    breadcrumb([
      { name: "Home", path: "/" },
      { name: "AI Tools", path: "/ai-tools" },
      { name: title, path: `/ai-tools/${slug}` },
    ]),
    ...(faqs.length > 0 ? [faqPage(faqs)] : []),
  ]);

  return (
    <div className={`container-main ${s.wrap}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <nav className={s.crumbs} aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span>/</span>
        <Link href="/ai-tools">AI Tools</Link>
        <span>/</span>
        <span>{title}</span>
      </nav>

      <header className={s.hero}>
        <span className={s.eyebrow}>{eyebrow}</span>
        <h1>{title}</h1>
        <p className={s.intro}>{intro}</p>
        </header>

      <div className={s.col}>
        {financeDisclaimer && (
          <div className={s.disc}>
            <FinancialDisclaimer type="general" />
          </div>
        )}

        <div className={s.body}>{children}</div>

        {faqs.length > 0 && (
          <section className={s.faq}>
            <h2 className="font-display">Frequently asked questions</h2>
            <FaqAccordion items={faqs} />
          </section>
        )}

        <div className={s.author}>
          <AuthorReviewBox sources={sources} />
        </div>
      </div>
    </div>
  );
}

// Section heading used inside the guide body.
export function GuideH2({ id, children }: { id?: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className={s.h2}>
      <span>{children}</span>
    </h2>
  );
}

// A ready-to-paste prompt block with a label and a copy button.
export function PromptBox({ label, prompt }: { label?: string; prompt: string }) {
  return (
    <figure className={s.prompt}>
      <div className={s.promptHead}>
        <figcaption>
          <span className={s.dot} aria-hidden="true" />
        {label ?? "Prompt to paste into Claude"}
      </figcaption>
        <AiGuideCopy text={prompt} className={s.copy} />
      </div>
      <pre>{prompt}</pre>
    </figure>
  );
}
