"use client";

import Link from "next/link";
import { useState } from "react";
import { Search } from "lucide-react";
import CalcIcon from "@/components/CalcIcon";
import type { Calculator } from "@/lib/data";
import s from "./calculators.module.css";

// Passed in by page.tsx, so the article text in lib/data never reaches the browser.
export type CalcItem = Pick<Calculator, "slug" | "title" | "blurb" | "category" | "region" | "keywords">;

const PER_SECTION = 6;

const CAT_META = [
  { key: "Investing", sub: "See what a SIP or one-time investment could grow to, and what a goal needs each month." },
  { key: "Loans", sub: "Check the EMI, total interest and how much you can borrow." },
  { key: "Tax", sub: "Work out income tax, take-home pay, HRA, GST and capital gains." },
  { key: "Savings", sub: "Compare FD, RD, PPF, EPF and other savings schemes." },
  { key: "Utility", sub: "Count days, find your age, work out percentages, discounts and more." },
];
// The questions people arrive with, each pointing at the calculator that answers it.
const QUESTIONS = [
  { q: "What will I take home from my CTC?", slug: "take-home-salary" },
  { q: "How much income tax will I pay?", slug: "income-tax" },
  { q: "What will my loan EMI be?", slug: "emi" },
  { q: "How big a home loan can I get?", slug: "home-loan-eligibility" },
  { q: "What will my SIP grow to?", slug: "sip" },
  { q: "What will a one-time investment become?", slug: "lumpsum" },
  { q: "How much should I save for a goal?", slug: "goal" },
  { q: "Should I rent or buy a home?", slug: "rent-vs-buy" },
  { q: "What changes with the ₹25,000 PF limit?", slug: "epf-wage-ceiling" },
  { q: "How much of my HRA is tax-free?", slug: "hra" },
  { q: "What gratuity will I get when I leave?", slug: "gratuity" },
  { q: "How many days are between two dates?", slug: "date-difference-calculator" },
];
// Shown in the orbit: outer ring, then inner ring.
const OUTER = ["sip", "emi", "income-tax", "gst", "fd", "ppf"];
const INNER = ["hra", "nps", "percentage-calculator"];

function Row({ c, full }: { c: CalcItem; full: boolean }) {
  return (
    <li>
      <Link href={`/calculators/${c.slug}`}>
        <span className={s.mono}><CalcIcon slug={c.slug} size={full ? 32 : 25} /></span>
        {full ? (
          <div>
            <div className={s.name}>
              <h3>{c.title}</h3>
              <small>{c.region === "IN" ? "India" : "Global"}</small>
      </div>
            <p>{c.blurb}</p>
            <em className={s.open}>Open calculator</em>
      </div>
        ) : (
          <span>{c.title}</span>
        )}
        <i className={s.go} aria-hidden="true">&rarr;</i>
    </Link>
    </li>
  );
}

export default function CalculatorBrowser({ items: LIVE }: { items: CalcItem[] }) {
  const CATS = CAT_META.filter((c) => LIVE.some((x) => x.category === c.key));
  const title = (slug: string) => LIVE.find((c) => c.slug === slug)?.title ?? slug;
  const [activeCat, setActiveCat] = useState("All");
  const [search, setSearch] = useState("");
  const [paused, setPaused] = useState(false);

    const q = search.trim().toLowerCase();
  const found = LIVE.filter(
    (c) =>
      (activeCat === "All" || c.category === activeCat) &&
      (!q || c.title.toLowerCase().includes(q) || c.blurb.toLowerCase().includes(q) || c.keywords.some((k) => k.includes(q))),
        );
  // With nothing selected, each category leads with six and the rest are listed
  // together below, so every calculator stays linked from this page.
  const browsing = activeCat === "All" && !q;
  const sections = CATS.map((meta) => {
    const items = found.filter((c) => c.category === meta.key);
    return { ...meta, items: browsing ? items.slice(0, PER_SECTION) : items };
  }).filter((x) => x.items.length);
  const more = browsing ? CATS.flatMap((meta) => found.filter((c) => c.category === meta.key).slice(PER_SECTION)) : [];

  const pick = (cat: string) => {
    setActiveCat(cat);
    setSearch("");
  };

  return (
    <div>
      <div className={`${s.wrap} ${s.hero}`}>
        <div>
          <p className={s.kicker}>Free, no sign-up</p>
          <h1>Financial calculators{" "}<br />for <span className={s.mark}>India</span></h1>
          <p className={s.lede}>
            Use {LIVE.length} free calculators for SIP, EMI, income tax, take-home pay, FD, PPF and everyday sums. Every calculator page explains how the answer is worked out.
          </p>
          <div className={s.find}>
            <Search size={20} aria-hidden="true" />
            <input
              type="search"
              value={search}
              onChange={(e) => {
                // the results sit below the hero: bring them into view as typing starts
                if (!search && e.target.value) e.target.parentElement?.scrollIntoView({ block: "start" });
                setSearch(e.target.value); setActiveCat("All");
              }}
              placeholder="Search, for example EMI"
              aria-label="Search calculators"
          />
          </div>
          <ul className={s.points}>
            <li><b>{LIVE.length} calculators</b>All free</li>
            <li><b>Made for India</b>Indian tax rules</li>
            <li><b>No sign-up</b>Use at once</li>
            <li><b>Method shown</b>Check the maths</li>
          </ul>
        </div>
        <div className={s.orbitBox}>
          <div className={`${s.orbit} ${paused ? s.paused : ""}`}>
            {[OUTER, INNER].map((ring, r) =>
              ring.map((slug, i) => (
                <Link
                  key={slug}
                  href={`/calculators/${slug}`}
                  className={r ? s.i : s.o}
                  style={{ "--a": `${Math.round((i * 360) / ring.length) + r * 30}deg` } as React.CSSProperties}
                  aria-label={title(slug)}
                  title={title(slug)}
                >
                  <CalcIcon slug={slug} size="56%" />
                </Link>
              )),
            )}
            <p className={s.core}><b>{LIVE.length}</b><span>calculators</span></p>
          </div>
          <button type="button" className={s.pause} onClick={() => setPaused(!paused)} aria-pressed={paused}>
            {paused ? "Play animation" : "Pause animation"}
          </button>
        </div>
        </div>

      <div className={s.tools}>
        <div className={`${s.wrap} ${s.row}`} role="group" aria-label="Category">
          <button type="button" onClick={() => pick("All")} aria-pressed={activeCat === "All"}>All<sup>{LIVE.length}</sup></button>
          {CATS.map(({ key }) => (
            <button key={key} type="button" onClick={() => pick(key)} aria-pressed={activeCat === key}>
              {key}<sup>{LIVE.filter((c) => c.category === key).length}</sup>
            </button>
          ))}
          <span className={s.count} aria-live="polite">{browsing ? "" : `${found.length} ${found.length === 1 ? "calculator" : "calculators"}`}</span>
        </div>
            </div>

      {browsing && (
        <section className={`${s.wrap} ${s.cat}`}>
          <header>
            <h2>Start with your question</h2>
            <p>Pick the one closest to what you want to know.</p>
          </header>
          <ul className={`${s.list} ${s.names}`}>
            {QUESTIONS.map(({ q: question, slug }) => (
              <li key={slug}>
                <Link href={`/calculators/${slug}`}>
                  <span className={s.mono}><CalcIcon slug={slug} size={25} /></span>
                  <span>{question}</span>
                  <i className={s.go} aria-hidden="true">&rarr;</i>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {sections.map(({ key, sub, items }) => (
        <section key={key} id={`cat-${key}`} className={`${s.wrap} ${s.cat}`}>
          <header>
            <h2>{key === "Utility" ? "Everyday" : key} calculators</h2>
            <p>{sub}</p>
            {browsing && LIVE.filter((c) => c.category === key).length > PER_SECTION && (
              <button type="button" className={s.only} onClick={() => pick(key)}>View all {key.toLowerCase()} calculators →</button>
            )}
          </header>
          <ul className={s.list}>{items.map((c) => <Row key={c.slug} c={c} full />)}</ul>
        </section>
      ))}

      {more.length > 0 && (
        <section className={`${s.wrap} ${s.cat}`}>
          <header><p className={s.catTitle}>More calculators</p></header>
          <ul className={`${s.list} ${s.names}`}>{more.map((c) => <Row key={c.slug} c={c} full={false} />)}</ul>
        </section>
      )}

      {found.length === 0 && (
        <div className={`${s.wrap} ${s.none}`}>
          <p>No calculators match your search.</p>
          <button type="button" className={s.only} onClick={() => pick("All")}>Clear filters</button>
                  </div>
      )}

      <div className={`${s.wrap} ${s.ask}`}>
        <h2>Not sure which calculator to use?</h2>
        <p>Search by name above, or read a guide that explains the topic first.</p>
        <div>
          <button type="button" onClick={() => { pick("All"); window.scrollTo({ top: 0, behavior: "smooth" }); }}>See all calculators</button>
          <Link href="/blog">Read guides</Link>
            </div>
          </div>
        </div>
  );
}
