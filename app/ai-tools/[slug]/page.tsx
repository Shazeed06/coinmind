import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { aiTools } from "@/lib/data";
import { aiToolDetails, detailBySlug, detailByName } from "@/lib/aiToolDetails";
import { site } from "@/lib/site";
import ArticleMarkdown from "@/components/ArticleMarkdown";
import FaqAccordion from "@/components/FaqAccordion";
import st from "../aitools.module.css";
import { IconArrow, IconStar, IconCheck, IconX, IconBolt } from "@/components/icons";

export function generateStaticParams() {
  return aiToolDetails.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const detail = detailBySlug(slug);
  const tool = detail && aiTools.find((t) => t.name === detail.name);
  if (!detail || !tool) return {};
  const endsWithAi = /\bAI$/i.test(tool.name.trim());
  const reviewLabel = endsWithAi ? tool.name : `${tool.name} AI`;
  const title = `${reviewLabel} Review (2026): Free Access, India Pricing & Verdict`;
  const description = `Complete ${reviewLabel} review (2026): free limits, INR pricing plans, real benchmarks, limitations, and best India alternatives compared.`;
  return {
    title: { absolute: title },
    description,
    robots: { index: true, follow: true },
    alternates: { canonical: `/ai-tools/${slug}` },
    openGraph: {
      type: "article",
      url: `${site.url}/ai-tools/${slug}`,
      siteName: site.name,
      locale: "en_IN",
      title: `${tool.name} Review: Pricing & Features`,
      description,
      images: [
        { url: "/opengraph-image", width: 1200, height: 630, alt: `${tool.name} review` },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/opengraph-image"],
    },
  };
}


export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const detail = detailBySlug(slug);
  const tool = detail && aiTools.find((t) => t.name === detail.name);
  if (!detail || !tool) notFound();

  const related = aiTools
    .filter((t) => t.region === tool.region && t.name !== tool.name)
    .slice(0, 3);

  const graph: Record<string, unknown>[] = [
    {
      "@type": "SoftwareApplication",
      name: tool.name,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      // Editorial score (our own review), expressed as a single Review/Rating,
      // NOT an AggregateRating, which would require real user-review counts.
      review: {
        "@type": "Review",
        reviewRating: {
          "@type": "Rating",
          ratingValue: tool.rating,
          bestRating: 5,
        },
        author: { "@type": "Organization", name: site.name },
      },
      publisher: { "@type": "Organization", name: tool.maker },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: site.url },
        { "@type": "ListItem", position: 2, name: "AI Tools", item: `${site.url}/ai-tools` },
        { "@type": "ListItem", position: 3, name: tool.name, item: `${site.url}/ai-tools/${slug}` },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: detail.faq.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ];
  const json = { "@context": "https://schema.org", "@graph": graph };

  const pct = Math.max(0, Math.min(1, tool.rating / 5));
  const R = 80;
  const LEN = 2 * Math.PI * R;

  return (
    <div className={`container-main ${st.wrap}`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(json) }}
      />

      <nav className={st.crumbs} aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span>/</span>
        <Link href="/ai-tools">AI Tools</Link>
        <span>/</span>
        <span>{tool.name}</span>
      </nav>

      <header className={st.rhero}>
          <div>
            {/* "<Tool> Review" matches the query these pages target; a bare
                product name competes with the vendor's own homepage. */}
          <h1>{tool.name} Review</h1>
          <p className={st.by}>
              by {tool.maker} · {tool.category} · {tool.region}
            </p>
          <p className={st.lede}>{tool.tagline}</p>
          <div className={st.cta}>
            <a
              href={detail.website}
              target="_blank"
              rel="noopener noreferrer nofollow"
              className={st.btn}
            >
              Visit {tool.name} <IconArrow className="h-4 w-4" />
            </a>
            <span className={st.ctaNote}>
              Pricing: <strong>{tool.pricing}</strong>
            </span>
          </div>
        </div>
        <div className={st.ring} role="img" aria-label={`Score ${tool.rating.toFixed(1)} out of 5, ${tool.tier}`}>
          <svg viewBox="0 0 200 200" aria-hidden="true">
            <circle className={st.ringBg} cx="100" cy="100" r={R} />
            <circle
              className={st.ringFg}
              cx="100"
              cy="100"
              r={R}
              style={{ ["--len" as string]: LEN, ["--p" as string]: pct }}
            />
          </svg>
          <div className={st.ringNum}>
            <b>{tool.rating.toFixed(1)}</b>
            <small>/ 5</small>
            <span className={`${st.tier} ${tool.tier === "Free" ? st.tierFree : tool.tier === "Freemium" ? st.tierFreemium : st.tierPaid}`}>
              {tool.tier}
            </span>
          </div>
        </div>
      </header>

      <div className={st.layout}>
        <div className={st.main}>
      <section>
            <h2 className="font-display">What is {tool.name}?</h2>
            <p className={st.txt}>{detail.overview}</p>
      </section>

          <section className="article-body">
        <ArticleMarkdown markdown={detail.bodyMarkdown} />
      </section>

          <section>
            <h2 className="font-display">{tool.name} pros and cons</h2>
            <div className={st.two}>
              <div className={`${st.panel} ${st.pro}`}>
                <h3 className="font-display">Pros</h3>
                <ul>
              {detail.pros.map((p) => (
                    <li key={p}>
                      <span className={st.ic}><IconCheck className="h-3.5 w-3.5" /></span>
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>
              <div className={`${st.panel} ${st.con}`}>
                <h3 className="font-display">Cons</h3>
                <ul>
              {detail.cons.map((c) => (
                    <li key={c}>
                      <span className={st.ic}><IconX className="h-3.5 w-3.5" /></span>
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

          <section className={st.fit}>
            <div>
              <small>Best for</small>
              <p>{detail.bestFor}</p>
        </div>
            <div>
              <small>Not for</small>
              <p>{detail.notFor}</p>
        </div>
      </section>

          <section>
            <h2 className="font-display">Why people like {tool.name}</h2>
            <ul className={st.chips}>
          {tool.benefits.map((b) => (
                <li key={b}>
                  <IconCheck className="h-4 w-4" />
              {b}
            </li>
          ))}
        </ul>
      </section>

          <section>
            <h2 className="font-display">Best {tool.name} use cases</h2>
            <ol className={st.steps}>
          {detail.useCases.map((u, i) => (
                <li key={u}>
                  <b>{i + 1}</b>
                  <span>{u}</span>
                </li>
          ))}
            </ol>
      </section>

          <section>
            <h2 className="font-display">{tool.name} tips &amp; hacks</h2>
            <ul className={st.hacks}>
          {detail.hacks.map((h) => (
                <li key={h}>
                  <IconBolt className="h-4 w-4" />
              <span>{h}</span>
            </li>
          ))}
        </ul>
      </section>

          <section>
            <h2 className="font-display">{tool.name} pricing</h2>
            <p className={st.txt}>{tool.pricing}</p>
            <p className={st.txt} style={{ fontSize: "0.85rem" }}>
          Pricing is indicative and can change, so always confirm on the{" "}
              <a href={detail.website} target="_blank" rel="noopener noreferrer nofollow" className="font-semibold underline decoration-gold decoration-2 underline-offset-4">
            official {tool.name} website
          </a>
          .
        </p>
      </section>

          <section className={st.verdict}>
            <h2 className="font-display">
              <IconStar className="h-6 w-6" /> Our verdict on {tool.name}
        </h2>
            <p>{detail.verdict}</p>
            <span className={st.sc}>
          {site.name} score: {tool.rating.toFixed(1)} / 5
            </span>
      </section>

          <section className={st.faqBlock}>
            <h2 className="font-display">{tool.name} FAQs</h2>
            <p className={st.txt}>
          The questions people most often ask about {tool.name}, answered for
          Indian users.
        </p>
        <FaqAccordion items={detail.faq} className="mt-5" />
      </section>

          <div className={st.note}>
            <strong>Note:</strong> {site.name} reviews are based
            on hands-on research and publicly available information. We may add
            affiliate links in future; if we do, they will never affect our ratings.
          </div>
        </div>

        <aside className={st.rail}>
          <div className={st.facts}>
            <p className={`font-display ${st.factsTitle}`}>At a glance</p>
            <dl>
              <div><dt>Score</dt><dd>{tool.rating.toFixed(1)} / 5</dd></div>
              <div><dt>Maker</dt><dd>{tool.maker}</dd></div>
              <div><dt>Plan</dt><dd>{tool.tier}</dd></div>
              <div><dt>Pricing</dt><dd>{tool.pricing}</dd></div>
            </dl>
              <a
                href={detail.website}
                target="_blank"
                rel="noopener noreferrer nofollow"
              className={st.btn}
              >
                Visit {tool.name} <IconArrow className="h-4 w-4" />
              </a>
            </div>

            {related.length > 0 && (
            <div className={st.more}>
              <h2 className="font-display">More {tool.region} tools</h2>
                  {related.map((t) => {
                    const d = detailByName(t.name);
                    return (
                  <Link key={t.name} href={d ? `/ai-tools/${d.slug}` : "/ai-tools"}>
                        <span>
                          {t.name}
                      <small>{t.category}</small>
                        </span>
                    <IconArrow className="h-4 w-4 shrink-0" />
                      </Link>
                    );
                  })}
                </div>
            )}
        </aside>
      </div>
    </div>
  );
}
