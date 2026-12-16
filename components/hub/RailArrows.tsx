"use client";

import s from "./hub.module.css";

/** Previous / next buttons for a sideways rail of cards. */
export default function RailArrows({ target }: { target: string }) {
  const slide = (dir: number) =>
    document.getElementById(target)?.scrollBy({ left: dir * 316, behavior: "smooth" });
  return (
    <div className={s.arrows}>
      <button type="button" onClick={() => slide(-1)} aria-label="Previous">←</button>
      <button type="button" onClick={() => slide(1)} aria-label="Next">→</button>
    </div>
  );
}
