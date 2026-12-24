import Link from "next/link";
import { posts } from "@/lib/data";
import s from "./home.module.css";

const CATEGORIES = ["Investing", "Tax", "Personal Finance", "Credit", "AI + Money", "AI Tools"];

const FEATURED_SLUGS = [
  "belated-vs-revised-itr-31-december-2026-deadline",
  "ctc-vs-in-hand-salary",
  "year-end-tax-saving-plan-fy-2026-27",
  "income-tax-refund-status",
  "epf-withdrawal-online-2026",
  "youtube-earnings-per-million-views-india",
];

export default function LearningHub() {
  const bySlug = new Map(posts.map((p) => [p.slug, p]));
  const guides = FEATURED_SLUGS.map((slug) => bySlug.get(slug)).filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <section className={`${s.wrap} ${s.sec}`}>
      <div className={s.guides}>
        <div className={s.ghead}>
          <p className={s.kicker}>Guides</p>
          <h2 className={s.h2}>Money guides in plain English</h2>
          <p className={s.sub}>Tax, salary, PF and investing, explained step by step for India.</p>
          <div className={s.gbtns}>
            <Link href="/blog" className={s.btn}>View all guides</Link>
              </div>
          <details className={s.more}>
            <summary>Topics</summary>
            <div className={s.topicChips}>
              {CATEGORIES.map((cat) => (
                <Link key={cat} href={`/blog?category=${encodeURIComponent(cat.toLowerCase())}`}>
                  {cat} <small>{posts.filter((p) => p.category === cat).length}</small>
            </Link>
          ))}
        </div>
          </details>
        </div>
        <ul className={s.glist}>
          {guides.map((g) => (
            <li key={g.slug}>
              <Link href={`/blog/${g.slug}`}>
                <small>{g.category} · {g.readMinutes} min · {g.date}</small>
                <h3>{g.title}</h3>
                <p>{g.excerpt}</p>
                <i aria-hidden="true">→</i>
                  </Link>
            </li>
          ))}
        </ul>
            </div>
    </section>
  );
}
