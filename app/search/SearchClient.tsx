"use client";

import { useState, useMemo, useRef, useEffect } from "react";
import Link from "next/link";
import { IconSearch, IconX, IconArrow } from "@/components/icons";

export type Result = {
  title: string;
  href: string;
  desc: string;
  type: "Calculator" | "Guide" | "Glossary" | "AI Tool" | "Tool";
};

const typeColors: Record<string, string> = {
  Calculator: "bg-blue-soft text-blue",
  Guide: "bg-forest-soft text-forest",
  Glossary: "bg-amber-soft text-amber",
  "AI Tool": "bg-purple-soft text-purple",
  Tool: "bg-sky-soft text-sky",
};

export default function SearchClient({ allResults }: { allResults: Result[] }) {
  const [query, setQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Seed from ?q= so the header's search box can hand off to this page. Read
  // from the URL after mount rather than via useSearchParams, which would put
  // this whole client tree behind a Suspense boundary for one optional value.
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("q");
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (q) setQuery(q);
  }, []);

  useEffect(() => { inputRef.current?.focus(); }, []);

  const results = useMemo(() => {
    const q = query.toLowerCase().trim();
    let items = allResults;
    if (typeFilter) items = items.filter((r) => r.type === typeFilter);
    if (!q) return items.slice(0, 50);
    const terms = q.split(/\s+/).filter(Boolean);
    return items
      .map((r) => {
        // A word in the title counts more than the same word in the description.
        const title = r.title.toLowerCase();
        const desc = r.desc.toLowerCase();
        let score = 0;
        for (const t of terms) score += title.includes(t) ? 3 : desc.includes(t) ? 1 : 0;
        return { ...r, score };
      })
      .filter((r) => r.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 50);
  }, [query, typeFilter, allResults]);

  const types = useMemo(() => {
    const set = new Set(allResults.map((r) => r.type));
    return Array.from(set);
  }, [allResults]);

  return (
    <div className="container-main py-14">
      <h1 className="font-display text-3xl sm:text-4xl text-ink leading-tight mb-6">
        Search CoinMind
      </h1>

      <div className="relative mb-6">
        <IconSearch className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-ink-muted" />
        <input
          ref={inputRef}
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search calculators, tools, guides, glossary..."
          className="w-full rounded-xl border border-line bg-white pl-12 pr-10 py-3.5 text-ink placeholder:text-ink-muted outline-none focus:border-forest focus:ring-2 focus:ring-forest/20 text-base"
        />
        {query && (
          <button type="button" aria-label="Clear search" onClick={() => setQuery("")} className="absolute right-4 top-1/2 -translate-y-1/2 text-ink-muted hover:text-ink">
            <IconX className="h-5 w-5" />
          </button>
        )}
      </div>

      <div role="group" aria-label="Filter results by type" className="flex flex-wrap gap-2 mb-8">
        <button
          type="button"
          aria-pressed={typeFilter === null}
          onClick={() => setTypeFilter(null)}
          className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors ${
            typeFilter === null ? "bg-ink text-white" : "bg-line text-ink-soft hover:bg-line/80"
          }`}
        >
          All
        </button>
        {types.map((t) => (
          <button
            key={t}
            type="button"
            aria-pressed={typeFilter === t}
            onClick={() => setTypeFilter(typeFilter === t ? null : t)}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors ${
              typeFilter === t ? "bg-ink text-white" : "bg-line text-ink-soft hover:bg-line/80"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {results.length === 0 ? (
        <p className="text-ink-soft text-center py-10">No results found for &ldquo;{query}&rdquo;.</p>
      ) : (
        <ul className="space-y-3">
          {results.map((r) => (
            <li key={r.href}>
              <Link
                href={r.href}
                className="block rounded-xl border border-line p-4 hover:border-forest/40 hover:bg-forest-soft/30 transition-colors"
              >
                <div className="flex items-start gap-3">
                  <div className="flex-1 min-w-0">
                    <span className={`inline-block rounded px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${typeColors[r.type]}`}>
                      {r.type}
                    </span>
                    <h3 className="mt-1 font-semibold text-ink leading-snug">{r.title}</h3>
                    <p className="mt-0.5 text-sm text-ink-soft line-clamp-2">{r.desc}</p>
                  </div>
                  <IconArrow className="mt-2 h-4 w-4 flex-shrink-0 text-ink-muted" />
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
