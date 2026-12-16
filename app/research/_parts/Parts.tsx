import Link from "next/link";
import s from "../research.module.css";

export function Crumb() {
  return <Link href="/research" className={s.crumb}>← Research Hub</Link>;
}

/** Sticky mini-contents: plain anchor links, no JS. */
export function JumpNav({ items }: { items: { id: string; label: string }[] }) {
  return (
    <nav className={s.jump} aria-label="On this page">
      <div className={s.jumpRow}>
        {items.map((i) => (
          <a key={i.id} href={`#${i.id}`}>{i.label}</a>
        ))}
      </div>
    </nav>
  );
}

export function ChipLinks({ items }: { items: { label: string; href: string }[] }) {
  return (
    <div className={s.chips}>
      {items.map((l) => (
        <Link key={l.href} href={l.href}>{l.label}</Link>
      ))}
    </div>
  );
}

export function Stats({ items }: { items: { label: string; value: string; sub: string }[] }) {
  return (
    <div className={s.stats}>
      {items.map((x, i) => (
        <div key={x.label} className={s.stat} style={{ ["--i" as string]: i }}>
          <p className={s.statValue}>{x.value}</p>
          <p className={s.statLabel}>{x.label}</p>
          <p className={s.statSub}>{x.sub}</p>
        </div>
      ))}
    </div>
  );
}
