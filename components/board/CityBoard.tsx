"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import s from "./board.module.css";

export type BoardItem = {
  slug: string;
  name: string;
  state: string;
  value: number;
  prefix?: string;
  decimals?: number;
  unit: string;
};

type Sort = "az" | "low" | "high";

/**
 * The city board: every city is a link in the server HTML. The search box and
 * the sort buttons only reorder and hide them, so crawlers and no-JS visitors
 * still get the full list.
 */
export default function CityBoard({ items, base, label }: { items: BoardItem[]; base: string; label: string }) {
  const [q, setQ] = useState("");
  const [sort, setSort] = useState<Sort>("az");
  const lo = Math.min(...items.map((i) => i.value));
  const hi = Math.max(...items.map((i) => i.value));
  const span = hi - lo || 1;
  const ordered = useMemo(() => {
    const a = [...items];
    if (sort === "low") a.sort((x, y) => x.value - y.value);
    if (sort === "high") a.sort((x, y) => y.value - x.value);
    return a;
  }, [items, sort]);
  const needle = q.trim().toLowerCase();
  const shown = ordered.filter((i) => !needle || i.name.toLowerCase().includes(needle) || i.state.toLowerCase().includes(needle));

  return (
    <div>
      <div className={s.tools}>
        <label className={s.find}>
          <Search size={18} aria-hidden="true" />
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Find your city" aria-label={`Find a city in the ${label}`} />
        </label>
        <div className={s.sorts} role="group" aria-label="Sort cities">
          {([["az", "A to Z"], ["low", "Lowest first"], ["high", "Highest first"]] as const).map(([k, t]) => (
            <button key={k} type="button" aria-pressed={sort === k} onClick={() => setSort(k)}>{t}</button>
          ))}
        </div>
      </div>
      <div className={s.board}>
        {ordered.map((c, i) => (
          <Link
            key={c.slug}
            href={`${base}/${c.slug}`}
            className={s.row}
            hidden={!shown.includes(c)}
            style={{ ["--w" as string]: 28 + ((c.value - lo) / span) * 72, ["--i" as string]: i }}
          >
            <span className={s.who}>
              <b>{c.name}</b>
              <small>{c.state}</small>
            </span>
            <span className={s.val}>
              {(c.prefix ?? "₹") + c.value.toLocaleString("en-IN", { minimumFractionDigits: c.decimals ?? 0, maximumFractionDigits: c.decimals ?? 0 })}
              <small>{c.unit}</small>
            </span>
            <i className={s.bar} aria-hidden="true" />
          </Link>
        ))}
      </div>
      {shown.length === 0 && <p className={s.none}>No city matches that search.</p>}
    </div>
  );
}
