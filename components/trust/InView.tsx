"use client";

import { useEffect, useRef, type ReactNode } from "react";

// Marks a block as seen once it scrolls into view, so CSS can play an
// animation from the data-in attribute. With no JavaScript or with reduced
// motion nothing is hidden: the attribute only ever drives movement.
export function InView({
  children,
  className,
  threshold = 0.25,
  delay,
}: {
  children: ReactNode;
  className?: string;
  threshold?: number;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      el.dataset.in = "yes";
      return;
    }
    const box = el.getBoundingClientRect();
    if (box.top < window.innerHeight * 0.85 && box.bottom > 0) {
      el.dataset.in = "yes";
      return;
    }
    el.dataset.in = "wait";
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.dataset.in = "yes";
          io.disconnect();
        }
      },
      { threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  return (
    <div ref={ref} className={className} style={delay ? ({ "--d": `${delay}ms` } as React.CSSProperties) : undefined}>
      {children}
    </div>
  );
}
