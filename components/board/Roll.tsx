"use client";

import { useLayoutEffect, useRef } from "react";

/**
 * A price that counts up to its real value when it scrolls into view.
 * The server HTML already holds the final figure, so search engines, screen
 * readers and no-JS visitors always see the true number. With reduced motion
 * nothing moves.
 */
export default function Roll({
  value,
  prefix = "",
  suffix = "",
  decimals = 0,
  className,
}: {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const text = (n: number) =>
    prefix +
    n.toLocaleString("en-IN", { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) +
    suffix;

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const from = value * 0.86;
    let raf = 0;
    let watch: IntersectionObserver | undefined;
    el.textContent = text(from);
    const play = () => {
      const t0 = performance.now();
      const tick = (now: number) => {
        const k = Math.min(1, (now - t0) / 1300);
        const eased = 1 - Math.pow(1 - k, 4);
        el.textContent = text(k === 1 ? value : from + (value - from) * eased);
        if (k < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };
    watch = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          watch?.disconnect();
          play();
        }
      },
      { threshold: 0.4 },
    );
    watch.observe(el);
    return () => {
      watch?.disconnect();
      cancelAnimationFrame(raf);
      el.textContent = text(value);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, prefix, suffix, decimals]);

  return (
    <span ref={ref} className={className} suppressHydrationWarning>
      {text(value)}
    </span>
  );
}
