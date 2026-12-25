import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ReactNode } from "react";
import { posts, indexablePosts, type Post, NOINDEX_POST_SLUGS } from "@/lib/data";
import { site } from "@/lib/site";
import { authorRef, publisherRef } from "@/lib/ld";
import { ChevronRight } from "lucide-react";
import { resolveCoverImageUrl } from "@/components/CoverArt";
import ArticleMarkdown from "@/components/ArticleMarkdown";
import FaqAccordion from "@/components/FaqAccordion";
import AuthorReviewBox from "@/components/AuthorReviewBox";
import KeyTakeaways from "@/components/KeyTakeaways";
import ArticleShareBar from "@/components/ArticleShareBar";
import ArticleCalcWidget, { type CalcWidgetType } from "@/components/ArticleCalcWidget";
import CreditScoreSimulator from "@/components/CreditScoreSimulator";
import RelatedArticles from "@/components/RelatedArticles";
import NewsletterCard from "@/components/NewsletterCard";
import { AdSlot } from "@/components/AdSlot";
import { Prose } from "@/components/ui";
import ArticleTOC from "@/components/ArticleTOC";
import { getKeyTakeaways } from "@/lib/takeaways";
import s from "../blog.module.css";

export const dynamicParams = false;

function cleanTitle(t: string, maxLen = 60): string {
  if (!t) return "";
  const cleaned = t.trim();
  if (cleaned.length <= maxLen) return cleaned;
  // Cut cleanly at the last whole word within maxLen instead of discarding everything after ":".
  const sub = cleaned.slice(0, maxLen);
  const lastSpace = sub.lastIndexOf(" ");
  const cut = (lastSpace > 28 ? sub.slice(0, lastSpace) : sub)
    .replace(/[\s:|–—,&-]+$/, "")
    .trim();
  return cut || cleaned.slice(0, maxLen).trim();
}

function cleanDesc(d: string, maxLen = 155): string {
  if (!d) return "";
  const cleaned = d.trim();
  if (cleaned.length <= maxLen) return cleaned;
  const sentences = cleaned.split(/(?<=[.?!])\s+/);
  let acc = "";
  for (const s of sentences) {
    if ((acc + (acc ? " " : "") + s).length <= maxLen) {
      acc += (acc ? " " : "") + s;
    } else {
      break;
    }
  }
  if (acc.length >= 110) return acc;
  const sub = cleaned.slice(0, maxLen);
  const lastSpace = sub.lastIndexOf(" ");
  return (lastSpace > 40 ? sub.slice(0, lastSpace) : sub).trim() + ".";
}

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) return {};
  const metaTitle = cleanTitle(post.metaTitle ?? post.title);
  const metaDesc = cleanDesc(post.excerpt);
  return {
    title: { absolute: metaTitle },
    description: metaDesc,
    keywords: post.keywords,
    robots: NOINDEX_POST_SLUGS.has(post.slug) ? { index: false, follow: true } : undefined,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      url: `${site.url}/blog/${post.slug}`,
      siteName: site.name,
      locale: "en_IN",
      title: metaTitle,
      description: metaDesc,
      images: [
        { url: "/opengraph-image.png", width: 1200, height: 630, alt: post.title },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: metaTitle,
      description: metaDesc,
      images: ["/opengraph-image.png"],
    },
  };
}

// Article bodies. Written as real, human editorial content.
const bodies: Record<string, ReactNode> = {
  "work-faster-with-ai": (
    <>
      <p>
        The people getting the most out of AI aren&apos;t using secret tools.
        They&apos;re using ordinary ones with better habits. Here&apos;s the
        practical playbook.
      </p>
      <h2>Give it a role and a goal</h2>
      <p>
        Instead of &ldquo;write an email,&rdquo; try &ldquo;you&apos;re a
        support lead; write a calm reply to this frustrated customer that offers
        a refund and keeps them.&rdquo; The more context you give, the less you
        edit afterwards.
      </p>
      <h2>Make it do the first draft, always</h2>
      <p>
        A blank page is the slowest part of any task. Let AI produce a rough
        first version of the report, the plan, the code. Then spend your energy
        improving it rather than starting it. Editing is far faster than
        creating.
      </p>
      <h2>Build a prompt library</h2>
      <p>
        Save the prompts that work. The professionals who look fast have simply
        stopped re-typing the same instructions. They keep a note of proven
        prompts and reuse them.
      </p>
      <p>
        None of this requires a paid plan or technical skill. It just requires
        treating AI like a capable junior teammate: brief it well, check its
        work, and keep the good stuff.
      </p>
    </>
  ),

  "chatgpt-vs-claude-vs-gemini": (
    <>
      <p>
        These three assistants dominate the AI world, and most people only need
        one. Here&apos;s how they compare on the things that actually matter, so
        you can pick without paying for all three.
      </p>
      <h2>Writing and reasoning</h2>
      <p>
        Claude tends to lead on long-form writing, nuanced tone and careful
        reasoning, making it a favourite for anyone who writes or analyses for a
        living. ChatGPT is a superb all-rounder with the widest ecosystem. Gemini
        is close behind and improving fast.
      </p>
      <h2>Coding</h2>
      <p>
        Claude and ChatGPT are both excellent for coding, with Claude often
        preferred for larger codebases thanks to its big context window. Gemini
        is strong too and integrates neatly with Google&apos;s developer tools.
      </p>
      <h2>Research and up-to-date facts</h2>
      <p>
        Gemini has a natural edge here through its tie-in with Google Search,
        while ChatGPT and Claude both browse the web well. For source-cited
        research, many people add {""}
        <Link href="/ai-tools/perplexity" className="link-editorial text-forest">
          Perplexity
        </Link>{" "}
        alongside whichever assistant they choose.
      </p>
      <h2>Value for money</h2>
      <p>
        All three offer a capable free tier and a roughly $20/month paid plan.
        The free tiers are genuinely good. Start there, and only upgrade once you
        hit limits on the specific tasks you care about.
      </p>
      <h2>The verdict</h2>
      <p>
        For writing and analysis, Claude. For an everyday all-rounder with the
        biggest ecosystem, ChatGPT. For deep Google integration and multimodal
        tasks, Gemini. You can&apos;t go badly wrong. Try the free versions on
        your own real tasks and trust what feels best.
      </p>
    </>
  ),

  "best-free-ai-tools": (
    <>
      <p>
        You don&apos;t need a stack of subscriptions to get real value from AI.
        These free tools cover most of what people actually need day to day.
      </p>
      <h2>For writing and everyday help</h2>
      <p>
        ChatGPT, Claude and Gemini all have strong free tiers that handle
        drafting, summarising, brainstorming and answering questions. For most
        people, one of these is all they need.
      </p>
      <h2>For research</h2>
      <p>
        Perplexity&apos;s free tier gives you answers with cited sources, ideal
        when you need facts you can verify rather than a confident guess.
      </p>
      <h2>For images and design</h2>
      <p>
        Free image generators and tools like Canva&apos;s AI features let you
        create graphics, social posts and simple visuals without design skills.
      </p>
      <h2>For voice and audio</h2>
      <p>
        Free tiers from voice tools can narrate videos and create audio content,
        enough to test the waters before paying for more.
      </p>
      <h2>For coding</h2>
      <p>
        GitHub Copilot and Cursor both offer free tiers that help you write and
        understand code faster, which is a gift for students and hobbyists.
      </p>
      <p>
        Explore all of these and more in our{" "}
        <Link href="/ai-tools" className="link-editorial text-forest">
          AI tools directory
        </Link>
        , where we tag exactly which ones are free.
      </p>
    </>
  ),

};

// ---------------------------------------------------------------------------
// FAQ visibility
//
// The FAQPage node below used to be emitted for every post carrying a `faq`
// array while the page rendered nothing for it, which is exactly Google's
// "marked-up content is not visible to users" violation. The fix is to render
// the FAQs, matching the section in app/news/[slug]/page.tsx.
//
// The wrinkle: 20 posts also carry their own FAQ section inside bodyMarkdown,
// and those markdown sections have drifted out of sync with the array (they
// cover some of the questions, never all of them). Blanket-rendering the array
// on those posts would print the same Q and A twice.
//
// The rule chosen is per question rather than per post:
//   1. A question whose text already appears in the visible body is skipped.
//      The markdown section is its visible answer, so the markup is honest.
//   2. Every other question is rendered in the FAQ block below the article.
//   3. If the body happens to cover all of them, nothing extra is rendered and
//      the JSON-LD is still fully backed by visible text.
// Either way the FAQPage node and the visible page carry the same set of
// questions, with nothing duplicated. No FAQPage node is ever emitted for
// questions a reader cannot see.
// ---------------------------------------------------------------------------

const FAQ_HEADING =
  /^#{1,6}\s*(?:(?:frequently asked questions|faqs?|common questions)\b.*|.*\bfaq(?:s)?\b.*)$/im;

function normalizeText(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

const FAQ_STOP = new Set(["the", "a", "an", "is", "are", "in", "for", "to", "of", "and", "or", "can", "i", "my", "do", "how", "what", "when", "does", "will"]);

function faqTokens(q: string): string[] {
  return normalizeText(q)
    .split(" ")
    .filter((w) => w.length > 1 && !FAQ_STOP.has(w));
}

function faqToRender(post: Post) {
  const markdown = post.bodyMarkdown ?? "";
  const bodyText = normalizeText(markdown);
  // Extract markdown FAQ questions (### / #### / **Q: ...**) to prevent near-duplicate FAQs
  const bodyQuestions = markdown
    .split("\n")
    .map((l) => l.trim())
    .filter((l) => /^#{3,4}\s+/.test(l) || /^\*\*Q\d*\s*[:.]/.test(l))
    .map((l) => new Set(faqTokens(l)));

  const items = (post.faq ?? []).filter((f) => {
    if (bodyText.includes(normalizeText(f.q))) return false;
    const tokens = faqTokens(f.q);
    if (tokens.length >= 3) {
      for (const bSet of bodyQuestions) {
        const hits = tokens.filter((t) => bSet.has(t)).length;
        if (hits / tokens.length >= 0.75) return false;
      }
    }
    return true;
  });
  return { items, bodyHasFaqSection: FAQ_HEADING.test(markdown) };
}

// ---------------------------------------------------------------------------
// "Keep reading"
//
// This was posts.filter(...).slice(0, 3), so all 159 posts recommended the
// same first three entries in lib/data.ts. Scored instead: same category wins,
// then exact shared keywords, then shared keyword words, then the more recent
// post, then original data order. Every tiebreak is deterministic because
// these pages are statically generated and must not change between builds.
// ---------------------------------------------------------------------------

const KEYWORD_STOPWORDS = new Set([
  "the", "and", "for", "with", "your", "how", "what", "why", "best", "top",
  "vs", "guide", "india", "indian", "2024", "2025", "2026", "calculator",
  "online", "free", "new", "list",
]);

function keywordWords(keywords: string[]) {
  const words = new Set<string>();
  for (const keyword of keywords) {
    for (const word of keyword.toLowerCase().split(/[^a-z0-9]+/)) {
      if (word.length > 2 && !KEYWORD_STOPWORDS.has(word)) words.add(word);
    }
  }
  return words;
}

function relatedPosts(post: Post, limit = 6) {
  const exactKeywords = new Set(post.keywords.map((k) => k.toLowerCase()));
  const words = keywordWords(post.keywords);

  // Recommend only indexable posts, so a crawlable article never links out to a
  // noindexed traffic post.
  return indexablePosts
    .map((candidate, index) => ({ candidate, index }))
    .filter(({ candidate }) => candidate.slug !== post.slug)
    .map(({ candidate, index }) => {
      const exact = candidate.keywords.filter((k) =>
        exactKeywords.has(k.toLowerCase()),
      ).length;
      let overlap = 0;
      for (const word of keywordWords(candidate.keywords)) {
        if (words.has(word)) overlap++;
      }
      return {
        candidate,
        index,
        score:
          (candidate.category === post.category ? 100 : 0) +
          exact * 10 +
          overlap,
        time: Date.parse(candidate.date) || 0,
      };
    })
    .sort(
      (a, b) => b.score - a.score || b.time - a.time || a.index - b.index,
    )
    .slice(0, limit)
    .map(({ candidate }) => candidate);
}

function getRelatedResources(category: string, slug: string) {
  const s = slug.toLowerCase();
  const c = category.toLowerCase();
  // Short words must match a whole slug word: "rd" is inside "card", "emi" inside "premium".
  const words = new Set(s.split("-"));

  if (s.includes("crypto") || s.includes("bitcoin") || c.includes("crypto")) {
    return {
      calc: { label: "Crypto Tax Calculator", href: "/calculators/crypto-tax", desc: "Calculate 30% flat tax on VDA gains" },
      hub: { label: "Investing Hub", href: "/investing" },
    };
  }
  if (s.includes("hra")) {
    return {
      calc: { label: "HRA Calculator", href: "/calculators/hra", desc: "Calculate your HRA tax exemption amount" },
      hub: { label: "Income Tax Hub", href: "/income-tax" },
    };
  }
  if (s.includes("tax") || s.includes("itr") || s.includes("regime") || s.includes("deduction") || c.includes("tax")) {
    return {
      calc: { label: "Income Tax Calculator", href: "/calculators/income-tax", desc: "Compare new vs old regime tax liability" },
      hub: { label: "Income Tax Hub", href: "/income-tax" },
    };
  }
  if (s.includes("salary") || s.includes("in-hand") || s.includes("take-home") || s.includes("ctc")) {
    return {
      calc: { label: "In-Hand Salary Calculator", href: "/calculators/take-home-salary", desc: "Calculate exact monthly take-home pay" },
      hub: { label: "Income Tax Hub", href: "/income-tax" },
    };
  }
  if (s.includes("loan") || words.has("emi") || s.includes("mortgage") || s.includes("prepayment") || c.includes("loan")) {
    return {
      calc: { label: "Loan EMI Calculator", href: "/calculators/emi", desc: "Calculate monthly EMI, interest and tenure" },
      hub: { label: "Loans Hub", href: "/loans" },
    };
  }
  if (s.includes("ppf") || s.includes("public-provident") || c.includes("ppf")) {
    return {
      calc: { label: "PPF Calculator", href: "/calculators/ppf", desc: "Calculate PPF maturity and tax-free interest" },
      hub: { label: "Savings Hub", href: "/savings" },
    };
  }
  if (words.has("fd") || s.includes("fixed-deposit") || words.has("rd") || s.includes("saving") || c.includes("saving")) {
    return {
      calc: { label: "FD Calculator", href: "/calculators/fd", desc: "Calculate fixed deposit maturity returns" },
      hub: { label: "Savings Hub", href: "/savings" },
    };
  }
  if (words.has("nps") || c.includes("nps")) {
    return {
      calc: { label: "NPS Calculator", href: "/calculators/nps", desc: "Calculate pension corpus and monthly annuity" },
      hub: { label: "Retirement Hub", href: "/retirement" },
    };
  }
  if (s.includes("epf") || s.includes("provident-fund") || c.includes("epf")) {
    return {
      calc: { label: "EPF Calculator", href: "/calculators/epf", desc: "Calculate EPF maturity balance & employer share" },
      hub: { label: "Retirement Hub", href: "/retirement" },
    };
  }
  if (s.includes("retirement") || s.includes("pension") || words.has("fire") || c.includes("retirement")) {
    return {
      calc: { label: "Retirement Calculator", href: "/calculators/retirement", desc: "Plan retirement corpus & FIRE target" },
      hub: { label: "Retirement Hub", href: "/retirement" },
    };
  }
  if (words.has("sip") || s.includes("mutual-fund") || c.includes("sip") || c.includes("mutual fund")) {
    return {
      calc: { label: "SIP Calculator", href: "/calculators/sip", desc: "See monthly mutual fund wealth growth" },
      hub: { label: "SIP Hub", href: "/sip" },
    };
  }
  if (words.has("ai") || c === "ai" || c === "ai tools") {
    return {
      calc: { label: "AI Tools Directory", href: "/ai-tools", desc: "Compare AI tools by use, price and limits" },
      hub: { label: "Finance Prompts", href: "/finance-prompts" },
    };
  }
  if (s.includes("silver")) {
    return {
      calc: { label: "Live Silver Rate & Bill Calculator", href: "/silver-rate", desc: "Check 999 & 925 silver rate + 3% GST bill" },
      hub: { label: "Live Gold Rate Hub", href: "/gold-rate" },
    };
  }
  if (s.includes("gold") || s.includes("sgb")) {
    return {
      calc: { label: "Live Gold Rate & Bill Calculator", href: "/gold-rate", desc: "Today's 22K/24K rate + making charges + GST" },
      hub: { label: "Gold Guide Hub", href: "/gold" },
    };
  }
  if (s.includes("youtube")) {
    return {
      calc: { label: "YouTube Earnings Calculator", href: "/calculators/youtube-earnings", desc: "Estimate India RPM & 1M views payout" },
      hub: { label: "All Calculators", href: "/calculators" },
    };
  }
  if (s.includes("credit-score") || s.includes("cibil") || s.includes("credit-card")) {
    return {
      calc: { label: "Loan Eligibility Calculator", href: "/calculators/home-loan-eligibility", desc: "Check borrowing eligibility by credit" },
      hub: { label: "Credit Score Hub", href: "/credit-score" },
    };
  }
  if (s.includes("budget") || s.includes("50-30-20")) {
    return {
      calc: { label: "Budget Planner", href: "/tools/budget-planner", desc: "Track expenses with 50-30-20 rule" },
      hub: { label: "Budgeting Hub", href: "/budgeting" },
    };
  }
  return {
    calc: { label: "SIP Calculator", href: "/calculators/sip", desc: "See monthly mutual fund wealth growth" },
    hub: { label: "Investing Hub", href: "/investing" },
  };
}

// Maps the topic-matched calculator to the live widget variant it can compute
// in the sidebar. Anything without a quick formula falls back to a CTA card.
function calcTypeFor(href: string): CalcWidgetType {
  if (href.includes("/calculators/sip")) return "sip";
  if (href.includes("/calculators/emi")) return "emi";
  if (href.includes("/calculators/fd")) return "fd";
  if (href.includes("/calculators/ppf")) return "ppf";
  if (href.includes("/calculators/compound-interest")) return "lumpsum";
  return "cta";
}

function extractToc(markdown?: string): { id: string; label: string }[] {
  if (!markdown) return [];
  const items: { id: string; label: string }[] = [];
  for (const line of markdown.replace(/\r\n/g, "\n").split("\n")) {
    const m = line.trim().match(/^##\s+(.+)$/);
    if (!m) continue;
    const raw = m[1].replace(/\*\*([^*]+)\*\*/g, "$1").trim();
    if (/^disclaimer$/i.test(raw)) continue;
    const id = raw
      .toLowerCase()
      .replace(/[^\w\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/^-+|-+$/g, "");
    if (id && raw) items.push({ id, label: raw });
  }
  return items;
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();

  const body = post.bodyMarkdown ? (
    <>
      <ArticleMarkdown markdown={post.bodyMarkdown} faqVariant="bleep" />
      {post.slug === "how-to-improve-credit-score" && <CreditScoreSimulator />}
    </>
  ) : (
    bodies[post.slug]
  );
  const more = relatedPosts(post);
  const { items: faqItems, bodyHasFaqSection } = faqToRender(post);
  const related = getRelatedResources(post.category, post.slug);
  const calcType = calcTypeFor(related.calc.href);
  const keyTakeaways = getKeyTakeaways(post);
  const tocItems = extractToc(post.bodyMarkdown);
  const articleUrl = `${site.url}/blog/${post.slug}`;

  const graph: Record<string, unknown>[] = [
    {
      "@type": "Article",
      headline: post.title,
      description: post.excerpt,
      image: [`${site.url}/opengraph-image.png`],
      author: authorRef(),
      publisher: publisherRef(),
      publishingPrinciples: `${site.url}/editorial-standards`,
      datePublished: new Date(post.date).toISOString(),
      dateModified: new Date(post.updated ?? post.date).toISOString(),
      mainEntityOfPage: `${site.url}/blog/${post.slug}`,
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: site.url },
        { "@type": "ListItem", position: 2, name: "Guides", item: `${site.url}/blog` },
        { "@type": "ListItem", position: 3, name: post.title, item: `${site.url}/blog/${post.slug}` },
      ],
    },
  ];
  // Every question here is visible on the page: the ones in `faqItems` render
  // in the FAQ section below, the rest are already spelled out in the body.
  if (post.faq?.length) {
    graph.push({
      "@type": "FAQPage",
      mainEntity: post.faq.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    });
  }
  const articleJson = { "@context": "https://schema.org", "@graph": graph };

  return (
    <div className="bleep-article">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJson) }} />
      <div className={s.progress} aria-hidden="true" />

      {/* Title on the left, uncropped picture on the right. */}
      <header className={`container-main ${s.head}`}>
        <div className="min-w-0">
          <nav className={s.crumbs} aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link href="/blog">Guides</Link>
            <ChevronRight className="h-3.5 w-3.5 shrink-0" />
            <span className="text-ink">{post.category}</span>
          </nav>

          <h1>{post.title}</h1>

          <p className={s.lead}>{post.excerpt}</p>

          <div className={s.by}>
            <div className={s.byRow}>
              <Link href={`/authors/${site.author.slug}`} className={s.avatar} aria-label={site.author.fullName}>
                  {site.author.fullName.charAt(0)}
              </Link>
              <div>
                <p className="font-semibold text-ink">
                  <Link href={`/authors/${site.author.slug}`} className="hover:underline">
                    {site.author.fullName}
                  </Link>
                  <span className="font-normal text-ink-soft"> · {site.author.credential}</span>
                </p>
                <small>{post.updated ? `Updated ${post.updated}` : post.date} · {post.readMinutes} min read</small>
              </div>
            </div>
            <ArticleShareBar url={articleUrl} title={post.title} />
          </div>
        </div>
        <div className={s.cover}>
          <img
            src={resolveCoverImageUrl(post.slug, post.category, post.art.variant)}
            alt={`${post.category} editorial cover`}
            width={1200}
            height={675}
            />
          </div>
      </header>

      {/* Contents down the side on wide screens, article beside it. */}
      <div className={`container-main ${s.body}`}>
        <aside className={s.side}>
          <div className={s.sideIn}>
            {tocItems.length >= 3 && <ArticleTOC items={tocItems} />}
        </div>
        </aside>
        <article id={`post-${post.slug}`} className="min-w-0 scroll-mt-24">
          {keyTakeaways.length ? <KeyTakeaways items={keyTakeaways} /> : null}

          <div className={s.tool}>
            <div className="min-w-0">
              <small>Free Tool</small>
              <strong>{related.calc.label}</strong>
              <span>{related.calc.desc}</span>
            </div>
            <div className={s.toolBtns}>
              <Link href={related.calc.href} className="btn btn-accent py-2 px-4 text-xs sm:text-sm">
                {related.calc.href.startsWith("/ai-tools") ? "Open Directory →" : "Open Calculator →"}
              </Link>
              <Link href={related.hub.href} className="btn btn-outline py-2 px-3.5 text-xs sm:text-sm">
                {related.hub.label}
              </Link>
            </div>
          </div>

          {tocItems.length >= 3 && (
            <nav aria-label="In this guide" className={s.mobileToc}>
              <p>In this guide</p>
              <ol>
                {tocItems.slice(0, 10).map((item, idx) => (
                  <li key={item.id}>
                    <a href={`#${item.id}`}>
                      <span>{idx + 1}.</span>
                      <span>{item.label}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          )}

          <Prose>{body}</Prose>

          {faqItems.length > 0 && (
            <section className={s.faq} id="faq">
              <h2>
                {bodyHasFaqSection
                  ? "More frequently asked questions"
                  : "Frequently asked questions"}
              </h2>
              <FaqAccordion items={faqItems} variant="bleep" className="mt-5" />
            </section>
          )}

          <AdSlot adUnit="blog-mid-content" width={728} height={90} />
          <div className={s.stack}>
            <ArticleCalcWidget
              type={calcType}
              href={related.calc.href}
              label={related.calc.label}
              desc={related.calc.desc}
            />
            <NewsletterCard />
          </div>

          <div className={s.divider}>
            <AuthorReviewBox />
          </div>

          <div className={s.trust}>
            <strong>A note on trust:</strong> this guide is for education, not personalised financial advice.
            Figures are illustrative. Confirm anything that affects a real decision.
          </div>

          <AdSlot adUnit="blog-footer" width={728} height={90} />
        </article>
      </div>

      <RelatedArticles posts={more} />
    </div>
  );
}
