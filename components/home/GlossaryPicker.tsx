"use client";

import Link from "next/link";
import { useState } from "react";
import s from "./home.module.css";

const ALPHABETS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
const starts = (term: string, letter: string) => term.toUpperCase().startsWith(letter);

type Term = { slug: string; term: string; short: string };

export default function GlossaryPicker({ terms: TERMS }: { terms: Term[] }) {
  const [letter, setLetter] = useState("");
  const [picked, setPicked] = useState(TERMS[0].slug);
  const visible = TERMS.filter((t) => !letter || starts(t.term, letter));
  const current = visible.find((t) => t.slug === picked) ?? visible[0];

  return (
    <section className={`${s.wrap} ${s.sec}`}>
      <div className={s.mid}>
        <p className={s.kicker}>Glossary</p>
        <h2 className={s.h2}>Finance terms, A to Z</h2>
        <p className={s.sub}>Short, clear meanings with Indian examples.</p>
      </div>
      <div className={s.az} role="group" aria-label="Filter by letter">
        {ALPHABETS.map((l) => (
          <button key={l} type="button" disabled={!TERMS.some((t) => starts(t.term, l))} aria-pressed={letter === l}
            onClick={() => setLetter(letter === l ? "" : l)}>{l}</button>
          ))}
        </div>
      <div className={s.terms} role="tablist" aria-label="Terms">
        {visible.map((t) => (
          <button key={t.slug} type="button" role="tab" id={`term-${t.slug}`} aria-controls={`mean-${t.slug}`}
            aria-selected={t.slug === current?.slug} onClick={() => setPicked(t.slug)}
            onPointerEnter={(e) => e.pointerType === "mouse" && setPicked(t.slug)}>
            {t.term}
          </button>
        ))}
      </div>
      {TERMS.map((t) => (
        <div key={t.slug} className={s.meaning} role="tabpanel" id={`mean-${t.slug}`} aria-labelledby={`term-${t.slug}`} hidden={t.slug !== current?.slug}>
          <p>{t.short}</p>
          <Link href={`/glossary/${t.slug}`} className={s.textLink}>{t.term} →</Link>
        </div>
      ))}
      <p style={{ textAlign: "center", marginTop: 32 }}>
        <Link href="/glossary" className={s.btn}>Browse full glossary</Link>
      </p>
    </section>
  );
}
