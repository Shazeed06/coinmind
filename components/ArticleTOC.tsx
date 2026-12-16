"use client";

import { useEffect, useState } from "react";

type TOCItem = { id: string; label: string };

// "On this page" list with scroll-spy. Unlike ui/StickyTOC this does NOT pin
// itself, so it sits safely among other sidebar blocks (calculator, related,
// newsletter) and scrolls with them instead of overlapping.
export default function ArticleTOC({ items }: { items: TOCItem[] }) {
  const [active, setActive] = useState("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-80px 0px -60% 0px" },
    );
    items.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [items]);

  return (
    <nav aria-label="On this page" className="hidden lg:block">
      <p className="eyebrow text-text-muted mb-3">On this page</p>
      <div className="space-y-0.5 border-l border-line">
        {items.map(({ id, label }) => (
          <a
            key={id}
            href={`#${id}`}
            className={`-ml-px block border-l-[3px] py-1.5 pl-4 text-sm leading-snug transition-all duration-300 ${
              active === id
                ? "border-gold font-bold text-ink"
                : "border-transparent text-text-muted hover:border-line-strong hover:pl-5 hover:text-text"
            }`}
            aria-current={active === id ? "true" : undefined}
          >
            {label}
          </a>
        ))}
      </div>
    </nav>
  );
}
