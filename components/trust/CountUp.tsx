"use client";

import { useEffect, useRef } from "react";

// The final number is in the HTML. When it scrolls into view it counts up to it.
export function CountUp({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    let raf = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const run = (now: number) => {
          const t = Math.min(1, (now - start) / 1600);
          const eased = 1 - Math.pow(1 - t, 4);
          el.textContent = Math.round(to * eased).toLocaleString("en-IN") + suffix;
          if (t < 1) raf = requestAnimationFrame(run);
        };
        el.textContent = "0" + suffix;
        raf = requestAnimationFrame(run);
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [to, suffix]);

  return <span ref={ref}>{to.toLocaleString("en-IN")}{suffix}</span>;
}
