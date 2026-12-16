import Link from "next/link";
import type { Post } from "@/lib/data";
import { resolveCoverImageUrl } from "@/components/CoverArt";
import s from "@/app/blog/blog.module.css";

// "Related Articles": large full-width picture rows with very little text. The
// picture is shown at its natural 16:9 ratio, never cropped. Posts are chosen by
// the page (topic-scored), so this is purely presentational.
export default function RelatedArticles({
  posts,
  heading = "Related Articles",
  viewAllHref = "/blog",
}: {
  posts: Post[];
  heading?: string;
  viewAllHref?: string;
}) {
  if (!posts.length) return null;
  return (
    <section className={s.relatedSec} aria-label={heading}>
      <div className="container-main">
        <div className={s.relatedHead}>
          <p className={s.relatedTitle}>{heading}</p>
          <Link href={viewAllHref}>View All &rarr;</Link>
      </div>
        <div className={s.relatedList}>
        {posts.map((p) => (
            <Link key={p.slug} href={`/blog/${p.slug}`} className={s.rel}>
              <div className={s.shotBox}>
            <img
                  src={resolveCoverImageUrl(p.slug, p.category, p.art.variant)}
                  alt={`${p.category} editorial cover`}
                  width={1200}
                  height={675}
              loading="lazy"
              decoding="async"
                  className={s.shot}
            />
              </div>
              <div>
                <p className={s.cat}>{p.category} · {p.readMinutes} min read</p>
                <h3>{p.title}</h3>
              </div>
          </Link>
        ))}
      </div>
    </div>
    </section>
  );
}
