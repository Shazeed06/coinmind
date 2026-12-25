import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import VsBand from "@/components/VsBand";
import FaqAccordion from "@/components/FaqAccordion";
import { site } from "@/lib/site";
import { graph, article, breadcrumb, faqPage } from "@/lib/ld";

/** What every comparison page shares: the route, the search title and the meta description. */
export type CompareMeta = { path: string; title: string; desc: string; keywords: string[] };

export function compareMetadata({ path, title, desc, keywords }: CompareMeta): Metadata {
  return {
    title: { absolute: title },
    description: desc,
    keywords,
    alternates: { canonical: `${site.url}${path}` },
    openGraph: {
      locale: "en_IN",
      title,
      description: desc,
      url: `${site.url}${path}`,
      images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: site.name }],
    },
    twitter: { card: "summary_large_image", title, description: desc, images: ["/opengraph-image.png"] },
  };
}

type Grid = { heading: string; intro?: ReactNode; head: string[]; rows: string[][]; note?: ReactNode };
type Side = { title: string; items: string[] };

type Props = {
  meta: CompareMeta;
  /** Last breadcrumb item */
  crumb: string;
  h1: string;
  /** First paragraph: the direct answer */
  lead: ReactNode;
  sides: string[];
  /** Shown on the "checked" line */
  sources: string;
  verdict: ReactNode;
  /** The same amount in both options, with tax */
  example: Grid;
  table: Grid;
  chooseHeading: string;
  choose: [Side, Side];
  faqHeading: string;
  faqs: { q: string; a: string }[];
  links: { label: string; href: string }[];
  note: string;
  children?: ReactNode;
};

function DataTable({ head, rows }: Pick<Grid, "head" | "rows">) {
  return (
    <div className="mt-4 overflow-x-auto rounded-xl border border-line">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-paper-2">
            {head.map((h) => (
              <th key={h} scope="col" className="text-left px-4 py-3 font-semibold text-ink">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={row[0]} className={i % 2 === 0 ? "bg-card" : "bg-paper-2"}>
              {row.map((cell, j) => (
                <td key={head[j]} className={j === 0 ? "px-4 py-3 text-ink-soft font-medium" : "px-4 py-3 text-ink"}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** One titled block of running text on a comparison page. */
export function CompareSection({ heading, children }: { heading: string; children: ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="font-display text-2xl text-ink">{heading}</h2>
      <div className="mt-2 max-w-3xl space-y-3 text-ink-soft">{children}</div>
    </section>
  );
}

export function InlineLink({ href, children }: { href: string; children: ReactNode }) {
  return <Link href={href} className="text-forest underline">{children}</Link>;
}

export default function ComparePage(p: Props) {
  const schema = graph([
    { ...article(p.meta.title, p.meta.desc, "2026-11-25"), dateModified: "2026-12-24" },
    breadcrumb([
      { name: "Home", path: "/" },
      { name: "Comparisons", path: "/comparisons" },
      { name: p.crumb, path: p.meta.path },
    ]),
    faqPage(p.faqs),
  ]);

  return (
    <main className="cmp container-main py-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div className="mb-2">
        <Link href="/comparisons" className="text-xs text-ink-faint hover:text-forest">← All comparisons</Link>
      </div>

      <h1 className="font-display text-3xl sm:text-4xl text-ink mt-4">{p.h1}</h1>
      <p className="mt-3 text-ink-soft max-w-3xl">{p.lead}</p>
      <p className="mt-1 text-xs text-ink-faint">Checked 24 December 2026 · Sources: {p.sources}</p>

      <VsBand sides={p.sides} />

      <div className="mt-8 rounded-2xl border border-forest/30 bg-forest-soft p-5">
        <p className="text-sm font-semibold text-forest-deep">Quick verdict</p>
        <p className="mt-1 text-sm text-forest-deep">{p.verdict}</p>
      </div>

      <section className="mt-10">
        <h2 className="font-display text-2xl text-ink">{p.example.heading}</h2>
        {p.example.intro && <p className="mt-2 max-w-3xl text-ink-soft">{p.example.intro}</p>}
        <DataTable head={p.example.head} rows={p.example.rows} />
        {p.example.note && <p className="mt-3 max-w-3xl text-sm text-ink-soft">{p.example.note}</p>}
      </section>

      <section className="mt-10">
        <h2 className="font-display text-2xl text-ink">{p.table.heading}</h2>
        {p.table.intro && <p className="mt-2 max-w-3xl text-ink-soft">{p.table.intro}</p>}
        <DataTable head={p.table.head} rows={p.table.rows} />
        {p.table.note && <p className="mt-3 max-w-3xl text-sm text-ink-soft">{p.table.note}</p>}
      </section>

      {p.children}

      <section className="mt-10">
        <h2 className="font-display text-2xl text-ink mb-4">{p.chooseHeading}</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {p.choose.map((side, i) => (
            <div key={side.title} className={`rounded-xl border p-5 ${i === 0 ? "border-forest/30 bg-forest-soft" : "border-brass/30 bg-paper-2"}`}>
              <p className="font-semibold mb-3">{side.title}</p>
              <ul className="space-y-2 text-sm list-disc pl-5">
                {side.items.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-10 space-y-3">
        <h2 className="font-display text-xl text-ink">{p.faqHeading}</h2>
        <FaqAccordion items={p.faqs} />
      </section>

      <section className="mt-10 pt-6 border-t border-line">
        <p className="text-xs font-semibold uppercase tracking-wider text-ink-faint mb-3">Related pages</p>
        <div className="flex flex-wrap gap-2">
          {p.links.map((l) => (
            <Link key={l.href} href={l.href} className="rounded-full border border-line px-3 py-1.5 text-sm text-ink-soft hover:border-forest hover:text-forest transition-colors">
              {l.label}
            </Link>
          ))}
        </div>
      </section>

      <p className="mt-6 text-xs text-ink-faint">
        {p.note} This page is general information, not investment or tax advice. See our <Link href="/disclaimer" className="underline">disclaimer</Link>.
      </p>
    </main>
  );
}
