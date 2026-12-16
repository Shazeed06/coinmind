import Link from "next/link";
import { newsArticles } from "@/lib/newsArticles";
import { ArrowRight } from "lucide-react";
import { Pill, Breadcrumb } from "@/components/ui";
import s from "./news.module.css";
import { NEWS } from "@/lib/seo";
import { site } from "@/lib/site";
import type { Metadata } from "next";

export const metadata: Metadata = NEWS;

export default function Page() {
  const itemListJson = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Finance & AI News",
    itemListElement: newsArticles.map((a, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: a.title,
      url: `${site.url}/news/${a.slug}`,
    })),
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJson) }}
      />

      <div className={s.wrap}>
        <section className={s.top}>
          <Breadcrumb items={[{ label: "News" }]} />
          <span className={s.live}><span className={s.dot} aria-hidden="true" /><Pill>News</Pill></span>
          <h1>Finance &amp; AI News</h1>
          <p>
            Original, plain-English explainers of the finance and AI news that matters.
            Every story is a full article: what changed, why it matters, and what to do
            about it.
          </p>
      </section>

        <ol className={s.line}>
          {newsArticles.map((item, i) => (
            <li key={item.slug} className={s.item} style={{ ["--i" as string]: Math.min(i, 8) }}>
              <span className={s.date}>{item.date}</span>
              <Link href={`/news/${item.slug}`} className={s.story}>
                <ArrowRight className={`h-5 w-5 ${s.arrow}`} aria-hidden="true" />
                <div className={s.chips}>
                  <span className={s.cat}>{item.category}</span>
                  <span className={s.tag}>{item.tag}</span>
                  </div>
                <h2>{item.title}</h2>
                <p>{item.summary}</p>
                <span className={s.src}>{item.source} · {item.readMinutes} min read</span>
              </Link>
            </li>
          ))}
        </ol>
                </div>
    </div>
  );
}
