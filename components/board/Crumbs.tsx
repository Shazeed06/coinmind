import Link from "next/link";
import s from "./board.module.css";

export type Crumb = { label: string; href?: string };

export default function Crumbs({ items }: { items: Crumb[] }) {
  return (
    <nav className={s.crumbs} aria-label="Breadcrumb">
      <Link href="/">Home</Link>
      {items.map((c, i) => (
        <span key={i} className={s.crumb}>
          <span aria-hidden="true">/</span>
          {c.href ? <Link href={c.href}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}
        </span>
      ))}
    </nav>
  );
}
