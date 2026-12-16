"use client";

import { useState } from "react";
import styles from "./compare.module.css";

export interface FaqDeckItem {
  q: string;
  a: string;
}

/**
 * FAQ as numbered question cards: the open card flips to ink and its answer unrolls.
 * Every answer stays in the server HTML (hidden with CSS only).
 */
export default function FaqDeck({ items }: { items: FaqDeckItem[] }) {
  const [open, setOpen] = useState(0);
  return (
    <ol className={styles.deck}>
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <li key={item.q} className={styles.card} data-open={isOpen}>
            <h3 className={styles.cardQ}>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`faq-a-${i}`}
                id={`faq-q-${i}`}
                onClick={() => setOpen(isOpen ? -1 : i)}
              >
                <span className={styles.cardNum} aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                <span className={styles.cardText}>{item.q}</span>
                <span className={styles.cardPlus} aria-hidden="true" />
              </button>
            </h3>
            <div id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`} className={styles.cardA}>
              <div>
                <p>{item.a}</p>
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
