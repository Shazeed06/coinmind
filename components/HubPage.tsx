import Link from "next/link";
import type { CSSProperties } from "react";
import ArticleMarkdown from "@/components/ArticleMarkdown";
import CalcIcon from "@/components/CalcIcon";
import HubArt, { type HubKind } from "@/components/hub/HubArt";
import RailArrows from "@/components/hub/RailArrows";
import { IconArrow, IconCalculator, IconChart, IconSparkle } from "@/components/icons";
import { WEBSITE_ID, authorRef, breadcrumb, collectionPage, faqPage, graph, publisherRef } from "@/lib/ld";
import { site } from "@/lib/site";
import s from "@/components/hub/hub.module.css";

type HubLink = { title: string; href: string; desc: string };

export type HubFaq = { q: string; a: string };
export type { HubKind };

type HubSectionDef = {
  title: string;
  links: HubLink[];
  columns?: 2 | 3 | 4;
};

/** Each hub gets its own panel tone; the illustration comes from `kind`. */
const TONE: Record<HubKind, "ink" | "gold" | "soft"> = {
  budgeting: "gold",
  "credit-score": "ink",
  investing: "soft",
  loans: "gold",
  "income-tax": "gold",
  sip: "ink",
  savings: "soft",
  retirement: "soft",
  gold: "ink",
};

const slugify = (t: string) =>
  t
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

type Variant = "tiles" | "rail" | "terms" | "pills";

/** Pick the layout that suits what a section holds. */
function variantOf(links: HubLink[]): Variant {
  const n = links.length;
  const count = (re: RegExp) => links.filter((l) => re.test(l.href)).length;
  const blog = count(/^\/blog\//);
  const glossary = count(/^\/glossary\//);
  const calc = count(/^\/calculators\/[^/]+$/);
  if (n >= 10 && calc === 0) return "pills";
  if (glossary * 2 > n) return "terms";
  if (blog * 2 >= n) return "rail";
  return "tiles";
}

function tileIcon(href: string) {
  const m = href.match(/^\/calculators\/([^/]+)/);
  if (m) return <CalcIcon slug={m[1]} size={40} />;
  if (href.startsWith("/tools")) return <IconCalculator className="h-8 w-8" />;
  if (/^\/(sip|gold|savings|investing|income-tax|loans|retirement)/.test(href)) return <IconChart className="h-8 w-8" />;
  return <IconSparkle className="h-8 w-8" />;
}

const GoDot = () => (
  <span className={s.go} aria-hidden="true">
    <IconArrow className="h-4 w-4" />
  </span>
);

function SectionBody({ links, columns, id }: { links: HubLink[]; columns?: number; id: string }) {
  const v = variantOf(links);

  if (v === "tiles") {
  return (
      <ul className={s.tiles} data-cols={columns ?? 3}>
        {links.map((l) => (
          <li key={l.href + l.title}>
            <Link href={l.href} className={s.tile}>
              <span className={s.icon}>{tileIcon(l.href)}</span>
              <h3>{l.title}</h3>
              {l.desc && <p>{l.desc}</p>}
              <GoDot />
            </Link>
          </li>
        ))}
      </ul>
  );
}

  if (v === "rail") {
    const rid = `rail-${id}`;
  return (
      <div className={s.railBox}>
        <ul className={s.rail} id={rid}>
        {links.map((l) => (
            <li key={l.href + l.title}>
              <Link href={l.href} className={s.card}>
                <h3>{l.title}</h3>
                {l.desc && <p>{l.desc}</p>}
                <GoDot />
              </Link>
            </li>
          ))}
        </ul>
        {links.length > 2 && <RailArrows target={rid} />}
            </div>
    );
  }

  if (v === "terms") {
    return (
      <ul className={s.terms}>
        {links.map((l) => (
          <li key={l.href + l.title}>
            <Link href={l.href} className={s.term}>
              <span className={s.letter} aria-hidden="true">
                {l.title.trim().charAt(0).toUpperCase()}
              </span>
              <span>
                <h3>{l.title}</h3>
                {l.desc && <p>{l.desc}</p>}
              </span>
          </Link>
          </li>
        ))}
      </ul>
    );
  }

  return (
    <ul className={s.pills}>
      {links.map((l) => (
        <li key={l.href + l.title}>
          <Link href={l.href} className={s.pill}>
            <h3>{l.title}</h3>
            {l.desc && <p>{l.desc}</p>}
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** One stop on the hub's journey: a numbered heading and its links. */
export function HubSection({ title, links, columns, index = 0 }: HubSectionDef & { index?: number }) {
  const id = slugify(title);
  return (
    <section className={s.step} id={id} aria-labelledby={`${id}-h`}>
      <div className={s.stepHead}>
        <span className={s.num} aria-hidden="true">
          {String(index + 1).padStart(2, "0")}
        </span>
        <h2 id={`${id}-h`}>{title}</h2>
      </div>
      <div className={s.stepBody}>
        <SectionBody links={links} columns={columns} id={id} />
      </div>
    </section>
  );
}

type HubPageProps = {
  title: string;
  description: string;
  badge: string;
  sections: HubSectionDef[];
  relatedHubs?: { title: string; href: string }[];
  /** Picks the hub's illustration and panel tone. */
  kind?: HubKind;
  /** Short lead paragraph rendered directly under the h1 description. */
  intro?: string;
  /** Long-form markdown body rendered after the link sections. */
  bodyMarkdown?: string;
  /** Visible FAQ section + FAQPage structured data. */
  faqs?: HubFaq[];
};

// Typography for the long-form markdown body, matched to the hub design tokens.
const bodyProse = [
  "[&>*:first-child]:mt-0",
  "[&_h2]:font-display [&_h2]:text-2xl sm:[&_h2]:text-3xl [&_h2]:font-extrabold [&_h2]:tracking-tight [&_h2]:text-ink [&_h2]:mt-12 [&_h2]:mb-4 [&_h2]:leading-tight",
  "[&_h3]:font-display [&_h3]:text-lg sm:[&_h3]:text-xl [&_h3]:font-bold [&_h3]:text-ink [&_h3]:mt-7 [&_h3]:mb-2",
  // The body column is wide so its tables have room, but a paragraph would run
  // far past a readable line length. Cap running text and keep tables full width.
  "[&_p]:text-ink-soft [&_p]:leading-relaxed [&_p]:mb-4 [&_p]:max-w-[640px]",
  "[&_ul]:list-disc [&_ul]:pl-5 [&_ul]:mb-4 [&_ul]:space-y-1.5 [&_ul]:text-ink-soft [&_ul]:max-w-[600px] [&_ul]:marker:text-gold-ink",
  "[&_ol]:list-decimal [&_ol]:pl-5 [&_ol]:mb-4 [&_ol]:space-y-1.5 [&_ol]:text-ink-soft [&_ol]:max-w-[600px] [&_ol]:marker:font-bold [&_ol]:marker:text-gold-ink",
  "[&_li]:leading-relaxed",
  // <ArticleMarkdown/> wraps every table in .table-scroll, but the rule that
  // makes that wrapper scroll lives at `.article-body .table-scroll`, and this
  // column is not .article-body. The wrapper carries its own overflow here, so
  // wide tables scroll inside it instead of pushing the page sideways.
  "[&_.table-scroll]:my-6 [&_.table-scroll]:overflow-x-auto [&_.table-scroll]:rounded-2xl [&_.table-scroll]:border [&_.table-scroll]:border-line",
  "[&_table]:w-full [&_table]:min-w-[560px] [&_table]:border-collapse [&_table]:text-sm [&_table]:my-6",
  "[&_.table-scroll_table]:my-0",
  "[&_th]:border-b [&_th]:border-line [&_th]:bg-paper-2 [&_th]:px-3 [&_th]:py-2.5 [&_th]:text-left [&_th]:font-semibold [&_th]:text-ink [&_th]:align-bottom",
  "[&_td]:border-b [&_td]:border-line [&_td]:px-3 [&_td]:py-2.5 [&_td]:text-ink-soft [&_td]:align-top",
  "[&_strong]:text-ink [&_strong]:font-semibold",
].join(" ");

const delay = (sec: number) => ({ "--d": `${sec}s` }) as CSSProperties;

export default function HubPage({
  title,
  description,
  badge,
  sections,
  relatedHubs,
  kind = "budgeting",
  intro,
  bodyMarkdown,
  faqs,
}: HubPageProps) {
  // Hub pages own their structured data. Every hub lives at /<kind>, so the
  // kind gives the page its url.
  const url = `${site.url}/${kind}`;
  const hubLinks = [...new Map(sections.flatMap((sec) => sec.links).map((l) => [l.href, l])).values()];
  const schemaGraph = graph([
    {
      ...collectionPage(title, description, hubLinks.map((l) => ({ name: l.title, url: l.href }))),
      "@id": `${url}#webpage`,
      url,
      inLanguage: "en-IN",
      isPartOf: { "@id": WEBSITE_ID },
      author: authorRef(),
      publisher: publisherRef(),
    },
    breadcrumb([{ name: "Home", path: "/" }, { name: title }]),
    ...(faqs && faqs.length > 0 ? [faqPage(faqs)] : []),
  ]);
  const hasRead = Boolean(bodyMarkdown) || Boolean(relatedHubs && relatedHubs.length > 0);

  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaGraph) }} />

      <header className={`${s.hero} ${s[TONE[kind]]}`}>
        <div className={s.inner}>
          <div>
            <p className={`${s.badge} ${s.rise}`}>{badge}</p>
            <h1 className={s.rise} style={delay(0.08)}>
              {title}
            </h1>
            <p className={`${s.lead} ${s.rise}`} style={delay(0.16)}>
              {description}
            </p>
            {intro && (
              <p className={`${s.intro} ${s.rise}`} style={delay(0.22)}>
                {intro}
              </p>
            )}
            {sections.length > 1 && (
              <nav aria-label="On this page" className={s.rise} style={delay(0.3)}>
                <ul className={s.jump}>
                  {sections.map((sec) => (
                    <li key={sec.title}>
                      <a href={`#${slugify(sec.title)}`}>{sec.title}</a>
                    </li>
                  ))}
                </ul>
              </nav>
            )}
          </div>
          <div className={`${s.art} ${s.artIn}`}>
            <HubArt kind={kind} />
          </div>
        </div>
      </header>

      <div className={s.wrap}>
        <div className={s.journey}>
          {sections.map((sec, i) => (
            <HubSection key={sec.title} {...sec} index={i} />
        ))}
        </div>

        {hasRead && (
          <div className={s.read}>
            <div className={s.prose}>
              {bodyMarkdown && (
                <div className={bodyProse}>
                  <ArticleMarkdown markdown={bodyMarkdown} />
                </div>
              )}
            </div>

            <aside className={s.side}>
                {relatedHubs && relatedHubs.length > 0 && (
                <div className={s.dark}>
                  <h2>Related topics</h2>
                  <ul>
                      {relatedHubs.map((r) => (
                      <li key={r.href}>
                        <Link href={r.href}>
                          {r.title}
                          <IconArrow className="h-4 w-4 shrink-0" />
                        </Link>
                      </li>
                      ))}
                  </ul>
                  </div>
                )}

              <div className={s.cta}>
                <p className={s.eyebrow}>Free tools</p>
                <p className={s.big}>Put the numbers to work</p>
                <p className={s.small}>CoinMind&apos;s calculators are free and need no sign-up.</p>
                <Link href="/calculators">
                  Browse calculators <IconArrow className="h-4 w-4" />
                  </Link>
              </div>
            </aside>
          </div>
        )}

        {faqs && faqs.length > 0 && (
          <section className={s.faq} aria-labelledby="hub-faq">
            <div className={s.faqHead}>
              <span className={s.mark} aria-hidden="true">
                ?
              </span>
              <h2 id="hub-faq">Frequently asked questions</h2>
            </div>
            <div className={s.qs}>
              {faqs.map((f, i) => (
                <details key={f.q} name={`faq-${kind}`} className={s.q} open={i === 0}>
                  <summary>
                    <span className={s.qn} aria-hidden="true">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className={s.qt}>{f.q}</span>
                    <span className={s.plus} aria-hidden="true" />
                  </summary>
                  <div className={s.ans}>
                    <p>{f.a}</p>
                  </div>
                </details>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
