"use client";

import { useState } from "react";
import styles from "./compare.module.css";

interface Props {
  /** Short names of the two sides, e.g. ["ELSS", "PPF"] */
  sides: [string, string];
  /** The two headings, e.g. "Choose ELSS if…" */
  titles: [string, string];
  /** The existing "choose this if" lines of each side */
  lists: [string[], string[]];
  /** Optional hint above the chips */
  hint?: string;
}

/**
 * "Winner by situation": every existing bullet is a tickable chip. The balance bar
 * moves towards the side whose situations match the reader. Without JS it is two plain lists.
 */
export default function SituationPicker({ sides, titles, lists, hint = "Tick what fits you" }: Props) {
  const [picked, setPicked] = useState<Record<string, boolean>>({});
  const count = (s: 0 | 1) => lists[s].filter((_, i) => picked[`${s}-${i}`]).length;
  const a = count(0);
  const b = count(1);
  const total = a + b;
  const lead = a === b ? -1 : a > b ? 0 : 1;
  const share = total === 0 ? 50 : Math.round((a / total) * 100);

  return (
    <div className={styles.picker}>
      <div className={styles.meter}>
        <p className={styles.meterHint}>{hint}</p>
        <div className={styles.meterTrack} aria-hidden="true">
          <span className={styles.meterInk} style={{ flexGrow: Math.max(share, 8) }} />
          <span className={styles.meterGold} style={{ flexGrow: Math.max(100 - share, 8) }} />
        </div>
        <output className={styles.meterScore} aria-live="polite">
          <b data-lead={lead === 0}>{sides[0]} {a}</b>
          <b data-lead={lead === 1}>{sides[1]} {b}</b>
        </output>
      </div>
      <div className={styles.pickerGrid}>
        {([0, 1] as const).map((s) => (
          <div key={s} className={`${styles.pickerSide} ${s === 0 ? styles.sideInk : styles.sideGold}`} data-lead={lead === s}>
            <h3 className={styles.pickerTitle}>{titles[s]}</h3>
            <ul className={styles.chips}>
              {lists[s].map((text, i) => {
                const id = `${s}-${i}`;
                return (
                  <li key={id}>
                    <label className={styles.chip}>
                      <input
                        type="checkbox"
                        checked={!!picked[id]}
                        onChange={(e) => setPicked((p) => ({ ...p, [id]: e.target.checked }))}
                      />
                      <span className={styles.chipTick} aria-hidden="true" />
                      <span>{text}</span>
                    </label>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
