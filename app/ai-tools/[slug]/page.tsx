import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { aiTools } from "@/lib/data";
import { AI_TOOLS_CHECKED, aiToolDetails, detailBySlug, detailByName } from "@/lib/aiToolDetails";
import { site } from "@/lib/site";
import { WEBSITE_ID, authorRef, publisherRef } from "@/lib/ld";
import ArticleMarkdown from "@/components/ArticleMarkdown";
import FaqAccordion from "@/components/FaqAccordion";
import st from "../aitools.module.css";
import { IconArrow, IconCheck, IconX } from "@/components/icons";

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
  const { title, description } = detail;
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
      title,
      description,
      images: [
        { url: "/opengraph-image.png", width: 1200, height: 630, alt: tool.name },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/opengraph-image.png"],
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
      "@type": "WebPage",
      name: detail.title,
      url: `${site.url}/ai-tools/${slug}`,
      isPartOf: { "@id": WEBSITE_ID },
      author: authorRef(),
      publisher: publisherRef(),
      about: { "@type": "Thing", name: tool.name },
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
          <h1>{detail.title}</h1>
          <p className={st.by}>
              by {detail.maker} · {tool.category} · {tool.region}
            </p>
          <p className={st.lede}>{detail.overview}</p>
          <div className={st.cta}>
            {detail.website && (
              <a
                href={detail.website}
                target="_blank"
                rel="noopener noreferrer nofollow"
                className={st.btn}
              >
                Visit {tool.name} <IconArrow className="h-4 w-4" />
              </a>
            )}
            <span className={st.ctaNote}>
              Price: <strong>{detail.price}</strong>
            </span>
          </div>
        </div>
      </header>

      <div className={st.layout}>
        <div className={st.main}>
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
            <h2 className="font-display">Common uses of {tool.name}</h2>
            <ol className={st.steps}>
          {detail.useCases.map((u, i) => (
                <li key={u}>
                  <b>{i + 1}</b>
                  <span>{u}</span>
                </li>
          ))}
            </ol>
      </section>

          <section className={st.verdict}>
            <h2 className="font-display">
              Is {tool.name} worth trying?
        </h2>
            <p>{detail.verdict}</p>
      </section>

          <section className={st.faqBlock}>
            <h2 className="font-display">{tool.name} FAQs</h2>
        <FaqAccordion items={detail.faq} className="mt-5" />
      </section>

          <div className={st.note}>
            <strong>Note:</strong> this page is based on published information, not
            on our own testing. We last checked it on {AI_TOOLS_CHECKED}. Prices and
            limits change often, so confirm them with {tool.name} before you pay. See
            our{" "}
            <Link href="/editorial-standards" className="underline underline-offset-4">editorial standards</Link>{" "}
            and the full <Link href="/ai-tools" className="underline underline-offset-4">list of AI tools</Link>.
          </div>
        </div>

        <aside className={st.rail}>
          <div className={st.facts}>
            <p className={`font-display ${st.factsTitle}`}>At a glance</p>
            <dl>
              <div><dt>Maker</dt><dd>{detail.maker}</dd></div>
              <div><dt>Price</dt><dd>{detail.price}</dd></div>
              <div><dt>Checked</dt><dd>{AI_TOOLS_CHECKED}</dd></div>
            </dl>
            {detail.website && (
              <a
                href={detail.website}
                target="_blank"
                rel="noopener noreferrer nofollow"
                className={st.btn}
              >
                Visit {tool.name} <IconArrow className="h-4 w-4" />
              </a>
            )}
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
