"use client";

import Link from "next/link";
import { useState, useMemo } from "react";
import { ArrowRight, Search } from "lucide-react";
import { Pill, EmptyState } from "@/components/ui";
import s from "./blog.module.css";
import { site } from "@/lib/site";

const ALL_CATEGORIES = ["All", "Investing", "Tax", "Credit", "Personal Finance", "AI + Money", "AI Tools", "Productivity"] as const;
const PER_PAGE = 12;

// Only what the list shows. The page passes these in, so article bodies never
// reach the browser.
export type PostCard = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readMinutes: number;
  cover: string;
};

export default function BlogIndex({ posts }: { posts: PostCard[] }) {
  const [activeCat, setActiveCat] = useState("All");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  // No newsletter backend yet, so the sign-up hands off to the reader's mail
  // client the same way the contact form does. Swap for a real endpoint later.
  const subscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent("Newsletter signup");
    const body = encodeURIComponent(`Please add ${email} to the CoinMind newsletter.`);
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
    setSubscribed(true);
  };

  const lead = posts[0];
  const rest = useMemo(() => posts.slice(1), [posts]);

  const filtered = useMemo(() => {
    return rest.filter((p) => {
      if (activeCat !== "All" && p.category !== activeCat) return false;
      if (search) {
        const q = search.toLowerCase();
        return p.title.toLowerCase().includes(q) || p.excerpt.toLowerCase().includes(q);
      }
      return true;
    });
  }, [activeCat, search, rest]);

  const paginated = filtered.slice(0, page * PER_PAGE);
  const hasMore = paginated.length < filtered.length;

  // Count over the same list the grid filters (`rest`), not all posts. The lead
  // post is pulled out above and never appears in the grid, so counting it here
  // made every badge for its category one too high.
  const categoryCount = useMemo(() => {
    const map = new Map<string, number>();
    posts.slice(1).forEach((p) => map.set(p.category, (map.get(p.category) || 0) + 1));
    return map;
  }, [posts]);

  // Every guide is linked here in the initial HTML, because the grid above only
  // renders its first page until a reader clicks "Load more".
  const archive = useMemo(() => {
    const groups = new Map<string, PostCard[]>();
    posts.forEach((p) => {
      const list = groups.get(p.category);
      if (list) list.push(p);
      else groups.set(p.category, [p]);
    });
    return [...groups.entries()];
  }, [posts]);

  return (
    <div>
      <div className={s.wrap}>
        <section className={s.top}>
          <Pill>Guides</Pill>
          <h1>Personal finance guides for India</h1>
          <p>
            Plain guides to income tax, salary, mutual funds, credit scores, loans and AI tools, written
            for readers in India. Most include a worked example and a calculator you can use with your own
            numbers. Search or pick a topic below.
          </p>
      </section>

      {lead && (
          <Link href={`/blog/${lead.slug}`} className={s.feature}>
            <div className={s.shotBox}>
              <img src={lead.cover} alt={`${lead.category} editorial cover`} width={1200} height={675} className={s.shot} />
                </div>
            <div>
              <span className={s.tag}>{lead.category}</span>
              <span className={s.meta}>{lead.readMinutes} min read</span>
              <h2>{lead.title}</h2>
              <p>{lead.excerpt}</p>
              <span className={s.go}>Read guide <ArrowRight className="h-4 w-4" /></span>
              </div>
            </Link>
        )}
          </div>

      <div className={s.rail}>
        <div className={`${s.wrap} ${s.railIn}`}>
          <div className={s.search}>
            <Search className="h-4 w-4" aria-hidden="true" />
            <input
              type="text"
              value={search}
              onChange={(e) => { setSearch(e.target.value); setPage(1); }}
              placeholder="Search guides..."
              aria-label="Search guides"
            />
          </div>
          <div className={s.chips}>
            {ALL_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                aria-pressed={activeCat === cat}
                onClick={() => { setActiveCat(cat); setPage(1); }}
                className={s.chip}
              >
                {cat}
                {cat !== "All" && <sup>{categoryCount.get(cat) || 0}</sup>}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className={s.wrap}>
          {paginated.length === 0 ? (
          <div className="py-12">
            <EmptyState message="No guides match your filters." onClear={() => { setSearch(""); setActiveCat("All"); }} />
          </div>
          ) : (
            <>
            <div className={s.grid}>
              {paginated.map((p, i) => (
                <Link key={p.slug} href={`/blog/${p.slug}`} className={s.card} style={{ ["--i" as string]: i % PER_PAGE }}>
                  <div className={s.shotBox}>
                    <img src={p.cover} alt={`${p.category} editorial cover`} width={1200} height={675} loading="lazy" decoding="async" className={s.shot} />
                    </div>
                  <p className={s.cat}>{p.category} · {p.readMinutes} min</p>
                  <h3>{p.title}</h3>
                  <p>{p.excerpt}</p>
                  <span className={s.go}>Read <ArrowRight className="h-4 w-4" /></span>
                  </Link>
                ))}
              </div>

              {hasMore && (
              <div className={s.more}>
                <button type="button" onClick={() => setPage((p) => p + 1)} className={s.moreBtn}>
                    Load more guides ({filtered.length - paginated.length} remaining)
                  </button>
                </div>
              )}
            </>
          )}
        </div>

      <section className={s.archive} aria-labelledby="all-guides">
        <div className={s.wrap}>
          <h2 id="all-guides">All guides</h2>
          <p>The complete index, grouped by topic. Every guide on the site is linked here.</p>
            {archive.map(([category, items]) => (
            <div key={category} className={s.group}>
              <h3>
                {category} <small>({items.length})</small>
                </h3>
              <ul>
                  {items.map((p) => (
                    <li key={p.slug}>
                    <Link href={`/blog/${p.slug}`}>{p.title}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
      </section>

      <div className={s.wrap}>
        <section className={s.news}>
          <h2>Stay <span>Updated</span></h2>
          <p>Get the latest guides and money tips delivered to your inbox.</p>
          {subscribed ? (
            <p role="status">
              Your email app should have opened with the request. If it did not, write to{" "}
              <strong>{site.email}</strong> and we will add you.
            </p>
          ) : (
            <form onSubmit={subscribe}>
              <label htmlFor="newsletter-email" className="sr-only">Email address</label>
              <input
                id="newsletter-email"
                name="email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
              />
              <button type="submit">Subscribe</button>
            </form>
          )}
        </section>
        </div>
    </div>
  );
}
