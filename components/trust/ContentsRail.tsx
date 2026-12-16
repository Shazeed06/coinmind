"use client";

import { useEffect, useRef, useState } from "react";
import { Printer } from "lucide-react";
import styles from "./contents.module.css";

type Item = { id: string; label: string; num: string };

const slug = (t: string) =>
  t.toLowerCase().replace(/&[a-z]+;/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 48) || "part";

/**
 * Reads the headings of a document that is already on the page and turns them
 * into a contents list that follows the reader (scroll-spy). Nothing in the
 * document is changed except an id on each section so the links can jump.
 */
export function ContentsRail({
  scope,
  heading = "h2",
  numbered = true,
  title = "Contents",
}: {
  scope: string;
  heading?: string;
  numbered?: boolean;
  title?: string;
}) {
  const [items, setItems] = useState<Item[]>([]);
  const [active, setActive] = useState("");
  const [pct, setPct] = useState(0);
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const root = document.querySelector(scope);
    if (!root) return;
    const used = new Set<string>();
    const found: { el: HTMLElement; item: Item }[] = [];
    root.querySelectorAll<HTMLElement>(heading).forEach((h, i) => {
      const raw = (h.textContent || "").trim();
      const own = raw.match(/^(\d+)\.\s+(.*)$/);
      const target = (h.closest("section") as HTMLElement | null) ?? h;
      let id = target.id || slug(own ? own[2] : raw);
      while (used.has(id)) id += "-2";
      used.add(id);
      if (!target.id) target.id = id;
      found.push({
        el: target,
        item: {
          id,
          label: own ? own[2] : raw,
          num: own ? own[1].padStart(2, "0") : numbered ? String(i + 1).padStart(2, "0") : "",
        },
      });
    });
    setItems(found.map((f) => f.item));
    setActive(found[0]?.item.id ?? "");

    let frame = 0;
    const tick = () => {
      frame = 0;
      let cur = found[0]?.item.id ?? "";
      for (const f of found) {
        if (f.el.getBoundingClientRect().top <= 150) cur = f.item.id;
      }
      setActive(cur);
      const r = (root as HTMLElement).getBoundingClientRect();
      const total = r.height - window.innerHeight * 0.5;
      setPct(Math.max(0, Math.min(1, (window.innerHeight * 0.2 - r.top) / Math.max(total, 1))));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };
    tick();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [scope, heading, numbered]);

  // On phones the list is a sideways strip: keep the current chip in view.
  useEffect(() => {
    const ol = list.current;
    const a = ol?.querySelector<HTMLElement>("[aria-current='true']");
    if (!ol || !a || ol.scrollWidth <= ol.clientWidth) return;
    ol.scrollTo({ left: a.offsetLeft - ol.clientWidth / 2 + a.offsetWidth / 2, behavior: "smooth" });
  }, [active]);

  if (!items.length) return null;

  return (
    <nav aria-label={title} className={styles.rail}>
      <p className={styles.railTitle}>{title}</p>
      <span className={styles.meter} aria-hidden="true">
        <i style={{ transform: `scaleX(${pct})` }} />
      </span>
      <ol ref={list} className={styles.railList}>
        {items.map((it) => (
          <li key={it.id}>
            <a href={`#${it.id}`} aria-current={active === it.id ? "true" : undefined}>
              <b>{it.num || "•"}</b>
              <span>{it.label}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** Counts sections and reading time of the document and offers a print button. */
export function DocMeta({ scope, heading = "h2" }: { scope: string; heading?: string }) {
  const [info, setInfo] = useState<{ n: number; min: number } | null>(null);

  useEffect(() => {
    const root = document.querySelector(scope);
    if (!root) return;
    const words = (root.textContent || "").trim().split(/\s+/).length;
    setInfo({ n: root.querySelectorAll(heading).length, min: Math.max(1, Math.round(words / 220)) });
  }, [scope, heading]);

  return (
    <>
      {info && (
        <>
          <span className={styles.chip}>{info.n} sections</span>
          <span className={styles.chip}>{info.min} min read</span>
        </>
      )}
      <button type="button" className={styles.print} onClick={() => window.print()}>
        <Printer aria-hidden="true" size={16} /> Print
      </button>
    </>
  );
}
