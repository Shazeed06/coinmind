#!/usr/bin/env node
/**
 * CoinMind AI-search on-page audit
 *
 * Usage:
 *   node scripts/ai-search-audit.mjs [baseUrl] [--out report.json] [--cache dir]
 *   node scripts/ai-search-audit.mjs http://localhost:3000 --out report.json
 *
 * Reads <baseUrl>/sitemap.xml (default https://coinmind.in), fetches every page
 * and scores its SERVER HTML (no JavaScript is run) from 0 to 10 on six items:
 *   1 fanout    query fan-out            4 network   semantic content network
 *   2 schema    schema markup            5 passages  passage optimisation
 *   3 entities  entity stacking          6 triples   semantic triples
 *
 * IMPORTANT: these scores are our own heuristics. They are not Google, OpenAI,
 * Perplexity or any other vendor's metric, and no vendor publishes such a score.
 * A 10 means "passes our checks", not "will rank" or "will be cited". The script
 * cannot tell whether a fact is TRUE. Use the reasons to find work; do not write
 * text to please the number.
 *
 * --cache dir   keep fetched HTML in dir and reuse it (for re-scoring offline;
 *               delete the folder to fetch again).
 */

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "fs";
import { createHash } from "crypto";
import { dirname, join, resolve } from "path";

// ── thresholds (one-line reason each) ────────────────────────────────────────

const T = {
  concurrency: 12, // enough to finish 500 pages in under a minute without straining the worker
  timeoutMs: 20000, // a page slower than 20 s is a failure for a crawler too

  // 1. Fan-out: distinct questions a page of this type should answer for full marks.
  fanoutTarget: {
    article: 8, // a guide should cover the main question plus the usual follow-ups
    news: 6, // what changed, from when, who is affected, how much, what to do, source
    comparison: 6, // verdict, tax, risk, lock-in, liquidity, who each option suits
    calculator: 6, // what, formula, example, inputs, tax effect, limits
    salary: 6, // monthly figure, tax, PF, regime, city or allowance effect, next slab
    ipo: 6, // dates, price, lot size, allotment, listing, how to apply
    aitool: 7, // what it is, price, uses, limits, setup, safety, alternatives
    research: 4, // current value, history, who sets it, why it changed
    rates: 4, // rate today, how it is built up, tax, what moves it
    glossary: 5, // meaning, how it works, example, limits or tax, common mix-up
    hub: 5, // a topic hub answers the first questions, then sends people on
    home: 4, // what the site is, who runs it, cost, how figures are checked
    index: 2, // a listing page mainly routes; it only has to explain itself
    tool: 4, // what it does, how, limits, privacy
  },
  answerMinWords: 12, // below this an answer is a label, not something quotable
  dupQuestionOverlap: 0.8, // share of meaning words two questions may have in common before they are one question
  dupPenalty: 1, // points lost per near-duplicate pair (max 3): repeats dilute the page

  // 2. Schema: points lost per distinct problem, so one mistake repeated 20 times costs once.
  schemaError: 2.5, // broken or untrue markup can be ignored or make the page ineligible
  schemaWarn: 0.75, // valid but incomplete or badly linked
  faqAnswerMatch: 0.85, // share of the answer's words that must be visible; allows small formatting differences

  // 3. Entities
  acronymInTitle: true, // an acronym in the H1 must be spelled out once in the text so the entity is unambiguous

  // 4. Network
  minInlinks: 3, // with fewer, a page hangs from one card and is hard to discover
  minRelated: 3, // the brief asks for 2-4 closely related links plus the hub
  relatedCosine: 0.12, // TF-IDF similarity under which two pages do not share a topic (tuned on this site)
  anchorGoodShare: 0.9, // a stray "read more" is fine, a pattern is not

  // 5. Passages
  answerWindowWords: 60, // the answer must be complete inside the first 60 words of main text
  sectionMinWords: 25, // shorter sections (with no table or list) do not stand alone
  sectionMaxWords: 320, // longer runs without a subheading mix several answers in one passage
  sectionOkShare: 0.85, // allow the odd short or long section
  headingNamedShare: 0.6, // some headings are naturally short; most should say what they are about

  // 6. Triples
  tripleWindowWords: 220, // "near the top": roughly the first screen and a half
  tripleShare: 0.4, // two in five opening claims should be checkable; the rest may explain, so nobody stuffs numbers in
  tripleMin: 4, // stops one fact in a two-sentence intro from scoring full marks

  weakestShown: 40,
};

// ── site constants ───────────────────────────────────────────────────────────

const SITE = "https://coinmind.in";
const ORG_ID = `${SITE}/#organization`;
const WEBSITE_ID = `${SITE}/#website`;
const PERSON_ID = `${SITE}/#person`;
const BRAND = "CoinMind";
const AUTHOR = "MD Sahil";

const ITEMS = ["fanout", "schema", "entities", "network", "passages", "triples"];
const LABEL = {
  fanout: "Query fan-out",
  schema: "Schema",
  entities: "Entity stacking",
  network: "Content network",
  passages: "Passages",
  triples: "Triples",
};
const DISCLAIMER =
  "Scores are CoinMind's own heuristics, not Google or AI-vendor metrics. They do not check whether facts are true and do not predict rankings or citations.";

const HUBS = new Set(["/sip", "/income-tax", "/investing", "/loans", "/savings", "/retirement", "/budgeting", "/credit-score", "/gold"]);
const INDEXES = new Set(["/calculators", "/tools", "/glossary", "/news", "/blog", "/comparisons", "/research", "/ai-tools", "/widgets", "/finance-prompts"]);
const TRUST = new Set(["/about", "/contact", "/privacy", "/disclaimer", "/terms", "/methodology", "/corrections", "/editorial-policy", "/editorial-standards", "/affiliate-disclosure", "/financial-review-process", "/sources"]);

function pageType(path) {
  if (path === "/") return "home";
  if (HUBS.has(path)) return "hub";
  if (INDEXES.has(path)) return "index";
  if (TRUST.has(path) || path.startsWith("/authors/")) return "trust";
  if (path === "/tax-regime-break-even" || path.startsWith("/calculators/")) return "calculator";
  if (path.startsWith("/blog/")) return "article";
  if (path.startsWith("/news/")) return "news";
  if (path.startsWith("/glossary/")) return "glossary";
  if (path.startsWith("/comparisons/")) return "comparison";
  if (path.startsWith("/research/")) return "research";
  if (/^\/(in-hand-salary|income-tax|sip)\//.test(path)) return "salary";
  if (path.startsWith("/ipos")) return "ipo";
  if (/^\/(ai-tools|finance-prompts)\//.test(path)) return "aitool";
  if (/^\/(gold-rate|silver-rate|petrol-price|diesel-price|currency|finance-today)/.test(path)) return "rates";
  return "tool";
}

// Hub(s) each page type should link back to; any one of them is enough.
const HUB_FOR = {
  article: ["/blog", ...HUBS],
  news: ["/news"],
  glossary: ["/glossary"],
  comparison: ["/comparisons"],
  research: ["/research"],
  calculator: ["/calculators", ...HUBS],
  salary: ["/calculators/take-home-salary", "/calculators/income-tax", "/calculators/sip", "/calculators", "/income-tax", "/sip"],
  ipo: ["/ipos"],
  aitool: ["/ai-tools", "/finance-prompts"],
  rates: ["/gold", "/gold-rate", "/finance-today", "/calculators", "/investing"],
  tool: ["/tools", "/calculators"],
};

// Main JSON-LD type(s) that describe each page type; any one is enough.
const SUITED = {
  article: ["Article", "BlogPosting"],
  news: ["NewsArticle", "Article"],
  glossary: ["DefinedTerm"],
  comparison: ["Article"],
  research: ["Article", "Dataset"],
  calculator: ["WebPage", "WebApplication", "SoftwareApplication", "Article"],
  salary: ["Article", "WebPage"],
  ipo: ["Article", "WebPage", "NewsArticle"],
  aitool: ["Article", "Review", "SoftwareApplication", "TechArticle"],
  rates: ["Article", "WebPage", "CollectionPage", "Dataset"],
  tool: ["WebPage", "WebApplication", "SoftwareApplication"],
  hub: ["CollectionPage", "WebPage", "Article"],
  index: ["CollectionPage", "WebPage", "ItemList"],
  home: ["WebPage", "CollectionPage"],
  trust: ["AboutPage", "WebPage", "ContactPage", "ProfilePage"],
};
const NEEDS_AUTHOR = new Set(["article", "news", "comparison", "research", "salary", "ipo", "aitool"]);

// Fields we require per type. "a|b" = either. "?" suffix = warning, not error.
const REQUIRED = {
  Article: ["headline", "author", "publisher", "datePublished", "dateModified?", "image?", "description?"],
  Organization: ["name"],
  Person: ["name"],
  WebSite: ["name", "url"],
  WebPage: ["name|@id"],
  AboutPage: ["name"],
  ProfilePage: ["mainEntity"],
  CollectionPage: ["name"],
  BreadcrumbList: ["itemListElement"],
  ItemList: ["itemListElement"],
  FAQPage: ["mainEntity"],
  Question: ["name", "acceptedAnswer"],
  Answer: ["text"],
  HowTo: ["name", "step"],
  HowToStep: ["text|name"],
  SoftwareApplication: ["name", "applicationCategory", "offers"],
  WebApplication: ["name", "applicationCategory", "offers"],
  Offer: ["price", "priceCurrency"],
  Review: ["author", "itemReviewed", "reviewRating?"],
  Rating: ["ratingValue"],
  DefinedTerm: ["name", "description", "inDefinedTermSet?"],
  Dataset: ["name", "description", "creator", "license?", "temporalCoverage?"],
  FinancialProduct: ["name", "description"],
};
for (const t of ["NewsArticle", "BlogPosting", "TechArticle"]) REQUIRED[t] = REQUIRED.Article;
const ARTICLE_TYPES = new Set(["Article", "NewsArticle", "BlogPosting", "TechArticle"]);

// Properties seen in this codebase that schema.org does not define for the type.
const INVALID_PROPS = { Person: ["qualifications"], DefinedTerm: ["inLanguage", "publisher", "author"] };

// Acronym -> the full form(s) we accept. The first is the house form.
const FULL_FORM = {
  PPF: ["public provident fund"],
  EPF: ["employees provident fund", "employee provident fund"],
  EPS: ["employees pension scheme", "employee pension scheme"],
  NPS: ["national pension system"],
  UPS: ["unified pension scheme"],
  SIP: ["systematic investment plan"],
  SWP: ["systematic withdrawal plan"],
  STP: ["systematic transfer plan"],
  ELSS: ["equity linked savings scheme", "equity linked saving scheme"],
  EMI: ["equated monthly instalment", "equated monthly installment"],
  FD: ["fixed deposit"],
  RD: ["recurring deposit"],
  HRA: ["house rent allowance"],
  TDS: ["tax deducted at source"],
  LTCG: ["long term capital gain"],
  STCG: ["short term capital gain"],
  CAGR: ["compound annual growth rate", "compounded annual growth rate"],
  XIRR: ["extended internal rate of return"],
  GST: ["goods and services tax"],
  ITR: ["income tax return"],
  AIS: ["annual information statement"],
  IPO: ["initial public offering"],
  GMP: ["grey market premium"],
  SME: ["small and medium enterprise"],
  CTC: ["cost to company"],
  LPA: ["lakh per annum", "lakhs per annum", "lakh a year", "lakh per year"],
  ULIP: ["unit linked insurance plan"],
  NSC: ["national savings certificate"],
  SCSS: ["senior citizen savings scheme", "senior citizens savings scheme"],
  SSY: ["sukanya samriddhi yojana"],
  KVP: ["kisan vikas patra"],
  UAN: ["universal account number"],
  KYC: ["know your customer"],
  UPI: ["unified payments interface"],
  NAV: ["net asset value"],
  ETF: ["exchange traded fund"],
  SGB: ["sovereign gold bond"],
  MCP: ["model context protocol"],
  LLM: ["large language model"],
  FIRE: ["financial independence"],
  VPF: ["voluntary provident fund"],
};
// Names that are wrong or off house style; one entity should have one name.
const NAME_VARIANTS = [
  [/\b(?:Coin Mind|Coinmind|COINMIND)\b(?!\.in)/g, BRAND],
  [/\b(?:Mohd\.? Sahil|Mohammad Sahil|Md\.? Sahil|M\.?D\.? Sahil)\b/g, AUTHOR],
  [/\bNational Pension Scheme\b/gi, "National Pension System"],
  [/\bPersonal Provident Fund\b/gi, "Public Provident Fund"],
  [/\bSystematic Investment Planning\b/gi, "Systematic Investment Plan"],
  [/\bUnified Payment Interface\b/gi, "Unified Payments Interface"],
  [/\bGoods (?:and|&) Service Tax\b/gi, "Goods and Services Tax"],
  [/\bgray market premium\b/gi, "grey market premium"],
  [/\bSecurit(?:y|ies) (?:and|&) Exchange Board of (?!India)/gi, "Securities and Exchange Board of India"],
];

// ── text helpers ─────────────────────────────────────────────────────────────

const ENT = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", ndash: "–", mdash: "—", rsquo: "’", lsquo: "‘", ldquo: "“", rdquo: "”", hellip: "…", rarr: "→", larr: "←", times: "×", minus: "−", middot: "·" };
const decode = (s) =>
  s.replace(/&(#x?[0-9a-f]+|[a-z]+);/gi, (m, e) => {
    if (e[0] !== "#") return ENT[e.toLowerCase()] ?? m;
    const n = /^#x/i.test(e) ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
    return Number.isFinite(n) ? String.fromCodePoint(n) : m;
  });
const clean = (s) => s.replace(/\s+/g, " ").trim();
const words = (s) => clean(s).split(" ").filter((w) => /[\p{L}\p{N}]/u.test(w));
const norm = (s) => clean(s.toLowerCase().replace(/[’‘']/g, "").replace(/[^\p{L}\p{N}%₹.]+/gu, " ").replace(/\.(?!\d)/g, " "));
const cut = (s, n = 90) => (s.length > n ? s.slice(0, n - 1) + "…" : s);
const arr = (x) => (x === undefined || x === null ? [] : Array.isArray(x) ? x : [x]);
const clamp = (n) => Math.max(0, Math.min(10, Math.round(n * 10) / 10));

const STOP = new Set("a an the and or of to in on for with at by from as is are was were be been being do does did can could will would should may might must has have had i me my we our you your it its this that these those they their there here if so then than but not no nor about into over under up out off per vs versus through between during after before just also only very more most much many any all each every some such own same too get gets got make makes use uses using used need needs what which who whom whose when where why how".split(" "));
const GENERIC = new Set("india indian guide guides calculator calculators online free best top complete latest new 2024 2025 2026 2027 today explained meaning full form example examples tips list tool tools page home step steps work works overview details important key right real".split(" "));
const stem = (w) => (w.length > 4 ? w.replace(/(ies)$/, "y").replace(/(?:ing|ed|es|s)$/, "") : w.length > 3 ? w.replace(/s$/, "") : w);
const tokens = (s) => norm(s).split(" ").map((w) => w.replace(/^\.+|\.+$/g, "")).filter((w) => w && !STOP.has(w));
const topicTokens = (s) => tokens(s).filter((w) => !GENERIC.has(w)).map(stem);

function sentences(text) {
  // Protect decimals, abbreviations and initials before splitting.
  const safe = text
    .replace(/\b(Rs|vs|No|Dr|Mr|Ms|Mrs|St|Pvt|Ltd|approx|etc|i\.e|e\.g|p\.a|a\.m|p\.m|Sec|Cr|Inc)\./gi, (m) => m.replace(/\./g, "\u0001"))
    .replace(/(\d)\.(\d)/g, "$1\u0001$2")
    .replace(/\.(in|com|org|ai|gov|io)\b/gi, "\u0001$1");
  return safe.split(/(?<=[.!?])["”’)]*\s+(?=["“‘(₹]?[\p{Lu}\p{N}₹])/u).map((s) => clean(s.replace(/\u0001/g, "."))).filter(Boolean);
}

// ── tiny HTML parser (server HTML from React is well formed) ─────────────────

const VOID = new Set("area base br col embed hr img input link meta param source track wbr".split(" "));
const RAW = new Set(["script", "style", "textarea", "title"]);

function parseHtml(html) {
  const root = { tag: "#root", attrs: {}, kids: [] };
  const stack = [root];
  const re = /<!--[\s\S]*?-->|<!doctype[^>]*>|<(\/?)([a-zA-Z][\w:-]*)((?:"[^"]*"|'[^']*'|[^'">])*)>|([^<]+|<)/gi;
  let m;
  while ((m = re.exec(html))) {
    const top = stack[stack.length - 1];
    if (m[4] !== undefined) {
      top.kids.push(decode(m[4]));
      continue;
    }
    if (!m[2]) continue;
    const tag = m[2].toLowerCase();
    if (m[1]) {
      for (let i = stack.length - 1; i > 0; i--) if (stack[i].tag === tag) { stack.length = i; break; }
      continue;
    }
    const attrs = {};
    for (const a of m[3].matchAll(/([^\s=/]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+)))?/g)) attrs[a[1].toLowerCase()] = decode(a[2] ?? a[3] ?? a[4] ?? "");
    const node = { tag, attrs, kids: [] };
    top.kids.push(node);
    if (RAW.has(tag)) {
      const end = html.toLowerCase().indexOf(`</${tag}`, re.lastIndex);
      const stop = end < 0 ? html.length : end;
      node.kids.push(html.slice(re.lastIndex, stop));
      re.lastIndex = end < 0 ? html.length : html.indexOf(">", end) + 1;
    } else if (!VOID.has(tag) && !/\/\s*$/.test(m[3])) stack.push(node);
  }
  return root;
}

const find = (node, test, out = []) => {
  for (const k of node.kids) if (typeof k !== "string") { if (test(k)) out.push(k); find(k, test, out); }
  return out;
};
const HIDE = new Set(["script", "style", "svg", "noscript", "template", "iframe"]);
const INLINE = new Set("a abbr b bdi br cite code em i img kbd mark q s small span strong sub sup time u var".split(" "));
const isInline = (n) => typeof n === "string" || (INLINE.has(n.tag) && n.kids.every(isInline)) || HIDE.has(n.tag);
const hidden = (n) => "hidden" in n.attrs || n.attrs["aria-hidden"] === "true";

// Visible text of a node. Adjacent elements with no text between them are laid
// out side by side in this design, so they get a space; "₹<!-- -->12" does not.
function textOf(node) {
  if (typeof node === "string") return node;
  if (HIDE.has(node.tag) || hidden(node)) return "";
  if (node.tag === "br") return " ";
  let out = "";
  let prevEl = false;
  for (const k of node.kids) {
    const isEl = typeof k !== "string";
    const t = textOf(k);
    if (isEl && (prevEl || !isInline(k))) out += " ";
    out += t;
    if (isEl && !isInline(k)) out += " ";
    prevEl = isEl;
  }
  return out;
}

// ── page model: ordered blocks, headings, FAQs and links inside <main> ───────

const SKIP_TEXT = new Set(["nav", "button", "select", "input", "label", "dialog", "figure"]);
const isQuestion = (s) => /\?\s*$/.test(s) || /^(?:what|which|who|when|where|why|how|is|are|can|do|does|did|should|will|would|has|have)\b/i.test(s);

function modelPage(html) {
  const root = parseHtml(html);
  const main = find(root, (n) => n.tag === "main")[0] || find(root, (n) => n.tag === "body")[0] || root;
  const blocks = []; // {kind: heading|p|li|cell|loose|faq|input, level, text, id}
  const links = []; // {href, text, nav, prose}
  const ids = new Set();
  find(root, (n) => n.attrs.id && ids.add(n.attrs.id));

  const addLink = (a, ctx) => {
    if (!a.attrs.href) return;
    const heading = find(a, (n) => /^h[1-6]$/.test(n.tag))[0];
    const alt = find(a, (n) => n.tag === "img" && n.attrs.alt)[0]?.attrs.alt;
    const text = clean(textOf(heading || a)) || a.attrs["aria-label"] || alt || "";
    links.push({ href: a.attrs.href, text: clean(text.replace(/[→←›»↗]/g, "")), label: a.attrs["aria-label"] || "", nav: ctx.nav, prose: ctx.prose });
  };
  const gather = (n, ctx) => {
    if (typeof n === "string" || HIDE.has(n.tag)) return;
    if (n.tag === "a") addLink(n, ctx);
    n.kids.forEach((k) => gather(k, ctx));
  };
  const push = (kind, text, extra = {}) => {
    const t = clean(text);
    if (t) blocks.push({ kind, text: t, ...extra });
  };

  const walk = (n, ctx) => {
    if (HIDE.has(n.tag) || hidden(n)) return;
    if (n.tag === "input" && !/hidden|checkbox/.test(n.attrs.type || "")) blocks.push({ kind: "input", text: "" });
    if (SKIP_TEXT.has(n.tag) || (n.tag === "aside" && find(n, (x) => x.tag === "nav").length)) return gather(n, { ...ctx, nav: true });
    if (/^h[1-6]$/.test(n.tag)) {
      gather(n, ctx);
      return push("heading", textOf(n), { level: +n.tag[1], id: n.attrs.id, card: ctx.inA });
    }
    if (n.tag === "details") {
      const sum = n.kids.find((k) => k.tag === "summary");
      const q = clean(sum ? textOf(sum) : "");
      const rest = { ...n, tag: "div", kids: n.kids.filter((k) => k !== sum) };
      if (isQuestion(q)) {
        gather(rest, { ...ctx, prose: true });
        return blocks.push({ kind: "faq", text: q, answer: clean(textOf(rest)) });
      }
      push("heading", q, { level: 4, card: ctx.inA });
      return walk(rest, ctx);
    }
    if (n.tag === "tr") {
      gather(n, ctx);
      return push("cell", n.kids.map(textOf).map(clean).filter(Boolean).join(" | "));
    }
    const kind = { p: "p", li: "li", dd: "li", dt: "loose", blockquote: "p", figcaption: "loose", pre: "loose" }[n.tag];
    if (kind && n.kids.every(isInline)) {
      gather(n, { ...ctx, prose: !ctx.inA });
      return push(ctx.inA ? "loose" : kind, textOf(n));
    }
    if (n.tag === "a") {
      addLink(n, ctx);
      ctx = { ...ctx, inA: true };
    }
    // Container: join runs of inline children, recurse into block children.
    let run = [];
    const flush = () => {
      if (run.length) {
        const fake = { tag: "span", attrs: {}, kids: run };
        if (n.tag !== "a") gather(fake, ctx);
        push(kind && !ctx.inA ? kind : "loose", textOf(fake));
      }
      run = [];
    };
    for (const k of n.kids) {
      if (isInline(k)) run.push(k);
      else { flush(); walk(k, ctx); }
    }
    flush();
  };
  walk({ ...main, attrs: {} }, { nav: false, prose: false, inA: false });

  // Helper text around form fields ("Set 0 for a flat SIP") is interface, not
  // copy. Under a heading the whole group counts; under the H1, only what
  // follows the first field, because the intro comes before it.
  for (let i = 0; i < blocks.length; i++) {
    if (blocks[i].kind !== "input") continue;
    let a = i;
    while (a > 0 && blocks[a - 1].kind !== "heading") a--;
    if (!a || blocks[a - 1].level === 1) a = i;
    for (; a < blocks.length && blocks[a].kind !== "heading"; a++) blocks[a].widget = true;
  }

  const h1i = blocks.findIndex((b) => b.kind === "heading" && b.level === 1);
  const h1 = h1i >= 0 ? blocks[h1i].text : "";
  const meta = (name) => find(root, (n) => n.tag === "meta" && (n.attrs.name || "").toLowerCase() === name).map((n) => n.attrs.content || "").join(", ");
  return {
    title: clean(find(root, (n) => n.tag === "title").map((n) => decode(n.kids.join("")))[0] || ""),
    robots: `${meta("robots")}, ${meta("googlebot")}`,
    canonical: find(root, (n) => n.tag === "link" && n.attrs.rel === "canonical")[0]?.attrs.href || "",
    h1,
    h1Count: blocks.filter((b) => b.kind === "heading" && b.level === 1).length,
    blocks,
    body: blocks.slice(h1i + 1),
    links,
    ids,
    visible: norm(textOf({ ...main, attrs: {} })),
    ld: find(root, (n) => n.tag === "script" && /ld\+json/.test(n.attrs.type || "")).map((n) => n.kids.join("")),
  };
}

// ── sections ─────────────────────────────────────────────────────────────────

// Headings that organise the page rather than answer something.
const FURNITURE = /^(?:.{0,40}\bfaqs?\b.*|.*frequently asked questions.*|(?:common |people also ask|more )?questions(?: .*)?|related\b.*|sources?\b.*|references|further reading|see also|read next|next steps?.*|pros|cons|change the numbers.*|put .* into practice|your (?:investment|details|numbers|inputs?|results?)|keep (?:reading|learning|exploring).*|explore\b.*|more .*|on this page|in this (?:guide|article)|key takeaways?|summary|the bottom line|bottom line|conclusion|glossary|disclaimer|about the author|share\b.*|popular .*|you may also .*|official (?:sources?|links?)\b.*|try (?:these|the|our)\b.*|.* glossary terms|.*calculators? (?:you|to) .*|other .*|all .*)$/i;

function sectionsOf(page) {
  const out = [];
  let cur = null;
  for (const b of page.body) {
    if (b.kind === "heading" && !b.card && b.level > 1) {
      cur = { heading: b.text, level: b.level, blocks: [], cards: 0 };
      out.push(cur);
    } else if (cur) {
      if (b.kind === "heading") cur.cards++;
      cur.blocks.push(b);
    }
  }
  for (const s of out) {
    const text = s.blocks.filter((b) => b.kind !== "input" && b.kind !== "faq").map((b) => b.text).join(" ");
    s.text = text;
    s.words = words(text).length;
    s.prose = s.blocks.filter((b) => b.kind === "p" || b.kind === "li");
    s.table = s.blocks.some((b) => b.kind === "cell");
    s.widget = s.blocks.some((b) => b.kind === "input");
    s.linksOnly = s.cards > 1 && !s.prose.length;
    s.furniture = FURNITURE.test(s.heading);
    s.faqs = s.blocks.filter((b) => b.kind === "faq").length;
  }
  let h2 = "";
  for (const s of out) {
    if (s.level === 2) h2 = s.heading;
    else s.under = h2;
  }
  out.forEach((s, i) => {
    s.parent = !!out[i + 1] && out[i + 1].level > s.level;
    // A heading is answered by its own text plus its subsections.
    s.full = s.text;
    for (let j = i + 1; j < out.length && out[j].level > s.level; j++) s.full += ` ${out[j].text}`;
  });
  return out;
}

// ── facts ────────────────────────────────────────────────────────────────────

const MONTH = "(?:Jan(?:uary)?|Feb(?:ruary)?|Mar(?:ch)?|Apr(?:il)?|May|June?|July?|Aug(?:ust)?|Sep(?:t(?:ember)?)?|Oct(?:ober)?|Nov(?:ember)?|Dec(?:ember)?)";
const NUM = "\\d[\\d,.]*";
const VALUE = new RegExp(
  [
    `(?:₹|Rs\\.?|INR|\\$|£|€)\\s?~?${NUM}`, // money
    `${NUM}\\s?(?:%|per ?cent|bps|basis points)`, // rate
    `\\b(?:${NUM}|one|two|three|four|five|six|seven|eight|nine|ten|twelve|fifteen|twenty|thirty)[- ](?:financial |calendar |working |business |equity )?(?:years?|months?|weeks?|days?|hours?|minutes?|seconds?|lakhs?|crores?|LPA|million|billion|trillion|shares?|lots?|grams?|kg|km|litres?|MB|GB|KB|px|pixels|words|characters|tokens?|people|users|cities|slabs|units?|times|x|instal?lments?|EMIs?|points?|pages|files|images|categories|companies|bidders|investors)\\b`, // quantity
    `\\b\\d{1,2}(?:st|nd|rd|th)?\\s(?:of\\s)?${MONTH}\\b`, `\\b${MONTH}\\s\\d{1,4}\\b`, // date
    `\\bFY\\s?\\d{4}`, `\\b(?:in|since|from|until|by|before|after)\\s(?:19|20)\\d{2}\\b`, `\\bT\\+\\d\\b`,
    `\\b\\d+(?:\\.\\d+)?\\s?(?:x|times|to|:|/)\\s?\\d+`, // ratio or range
  ].join("|"),
  "i",
);
const RULE = /\b(?:Section|Sec\.?|Rule|Form|Article|Schedule|Regulation|Clause)\s\d+[A-Z]{0,3}\b|\bITR-\d\b|\b(?:80[A-Z]{1,4}|87A|10\(\d+[A-Z]*\)|24\(b\)|194[A-Z]{0,2}|234[A-F])\b|\b(?:Income[- ]Tax Act|Finance Act|Companies Act|Code on Social Security|Code on Wages|EPF Scheme|DPDP Act|RBI|SEBI|EPFO|PFRDA|DICGC|CBDT|IRDAI|AMFI|NPCI|UIDAI|BSE|NSE|Income Tax Department|Ministry of Finance|Government of India|National Savings Institute|Reserve Bank of India)\b/;
const STATUS = /\b(?:tax[- ]free|tax[- ]exempt|exempt from|fully taxable|not taxable|nil tax|zero tax|no tax|mandatory|not allowed|not deductible|free (?:for|of) \w+|no (?:charge|fee|penalty|lock-in|upper limit))\b/i;
const hasValue = (s) => VALUE.test(s) || RULE.test(s) || STATUS.test(s);

// Words that can only be the relation in a sentence.
const VERB_SURE = /\b(?:is|are|was|were|isn['’]t|aren['’]t|has|have|had|does|do|doesn['’]t|don['’]t|did|can|cannot|can['’]t|will|won['’]t|must|may|should|would|could|gives?|pays|paid|earns?|costs|charged|allows?|requires?|provides?|includes?|equals?|means|stands for|refers|applies|applied|started|ended|opens|opened|closes|closed|ran|takes|took|grows|grew|fell|rises|rose|remains?|stays|stayed|stood|becomes?|became|gets|got|goes|went|comes|came|raised|raises|reduces|reduced|increased|doubles|doubled|capped|adds|added|deducts|deducted|saves|saved|leaves|left|keeps|kept|makes|made|builds|built|puts|holds|held|buys|bought|sells|sold|listed|launched|introduced|replaced|replaces|announced|notified|declared|compounds|lets|helps|attracts|comprises?|contains?|produces?|supports|shows|crosse[sd]|reache[sd]|qualif(?:y|ies)|exceeds?|depends?|varies|vary|begins|began|accounts for|receives|received|issued|issues|manufactures|operates|sits|lands|jumps|jumped|totalled|calculates|estimates|converts|compares|tracks|splits|works|needs|falls|yielded|returned|matches|matched|moves|moved|loses|lost|filed|files|hits|jump|beats|costing|attracted|dropped|slipped|declared|clears|cleared|expires|matures|lasts|lasted|charges(?= (?:₹|Rs|\d|a|an|no|up)))\b/i;
// Words that are often nouns ("post-tax returns", "making charges"); they count
// as the relation only when an object, preposition or figure follows.
const VERB_MAYBE = /\b(?:starts?|ends?|open|runs?|caps?|cuts?|limits?|returns?|yields?|charges?|cost|offers?|covers?|uses?|used|lists?|counts?|ranges?|drops?|totals?|sets?|increases?|grow|fall|rise|reach|need|pay|take|get|go|stay|save|keep|hold|earn|work)(?=\s+(?:the|a|an|to|from|at|by|on|for|about|around|roughly|only|up|out|down|no|your|all|between|every|each|₹|Rs|\d|~))/i;
const relation = (s) => {
  const sure = s.match(VERB_SURE);
  const maybe = s.match(VERB_MAYBE);
  return sure && (!maybe || sure.index <= maybe.index) ? sure : maybe || sure;
};
const VERB = { test: (s) => !!relation(s) };
const PRONOUN = /^(?:["“‘(]*)(?:it|its|it['’]s|this|that|these|those|they|their|he|she|such|here|here['’]s|there|there['’]s|we|we['’]\w+|our|i|you|you['’]\w+|your|what|which|who|when|if|while|whether|so|but|and|or|because|although|however)\b/i;
const IMPERATIVE = /^(?:(?:use|calculate|compare|see|find|get|learn|read|try|enter|choose|pick|keep|build|estimate|convert|explore|discover|understand|know|note|remember|consider|avoid|make|ask|add|download|upload|paste|click|tap|visit|treat|invest|save|create|generate|browse|upgrade|let|navigate|verify|cross-verify|select|submit|follow|move|go|take|give|put|don['’]t|do not|never|always)\b|(?:check|start|open|plan|run|set|look|pay|track|review|stop|turn|file|apply|claim|tag|spend|split|share|type|drag|copy|match|test|hold)\s+(?:a|an|the|your|each|every|all|this|it|any|one|only|up|out|for|with|at|in|on|to|by|how|what|whether|\d|₹))/i;
const EXPLETIVE = /^it(?:['’]s| is| was| can be| may be)\s(?:also\s|usually\s|often\s|not\s)?(?:worth|possible|important|easy|hard|common|better|best|safe|legal|illegal|tempting|a good idea|a mistake|fine|sensible|wise|natural|true|clear|useful|helpful|hard|difficult|cheaper|smart|rare|normal)\b/i;
const SELF_TALK = /\b(?:this (?:guide|article|page|post|hub|calculator|tool)|we (?:explain|cover|compare|break|look|show|walk)|here['’]s (?:what|how|everything|the|a)|here (?:is|are)\b|in this|below[.,]|read on|you['’]ll (?:learn|find|see)|let['’]s|everything you need)\b/i;
const DEFINES = /\b(?:is|are)\s(?:an?|the|one of)\s\w+|\bstands for\b|\bmeans\b|\brefers to\b|\bis short for\b/i;

/** Is this sentence a checkable subject-relation-value statement? */
function triple(sentence, namesSubject) {
  if (words(sentence).length < 5 || /\?\s*$/.test(sentence)) return false;
  let s = sentence;
  // "Under the new regime, salary up to ..." and "For FY 2026-27, ...": judge the main clause.
  const lead = s.match(/^(?:in|on|from|for|under|at|with|as of|since|after|before|by|over|if|when|to|because|while|unlike|until|once)\b[^,]{2,110},\s+(?=\S)/i);
  if (lead) s = s.slice(lead[0].length);
  if (IMPERATIVE.test(s) || SELF_TALK.test(sentence)) return false;
  // "You can withdraw 50% of a PPF balance" is clear because the sentence names the scheme.
  if (/^you\b/i.test(s) ? !namesSubject(sentence) : PRONOUN.test(s)) return false;
  const v = relation(s);
  if (!v || v.index === 0) return false;
  const subj = s.slice(0, v.index);
  const n = words(subj).length;
  if (n < 1 || n > 22) return false;
  // Subject must contain a noun-like word: a name, number, topic word or 4+ letter word.
  if (!/^you\b/i.test(s) && !topicTokens(subj).some((w) => w.length >= 2)) return false;
  const rest = sentence.slice(lead ? 0 : v.index);
  if (hasValue(rest)) return "value";
  if (namesSubject(subj) && /^(?:is|are|stands for|means|refers)$/i.test(v[0]) && DEFINES.test(s)) return "definition";
  return false;
}

// ── JSON-LD ──────────────────────────────────────────────────────────────────

function readLd(blocks) {
  const roots = [];
  const errors = [];
  blocks.forEach((raw, i) => {
    let data;
    try {
      data = JSON.parse(raw);
    } catch (e) {
      return errors.push(`JSON-LD block ${i + 1} does not parse: ${e.message}`);
    }
    for (const d of arr(data)) {
      if (!/schema\.org/.test(JSON.stringify(d["@context"] ?? ""))) errors.push(`JSON-LD block ${i + 1} has no schema.org @context`);
      roots.push(...(d["@graph"] ? arr(d["@graph"]) : [d]));
    }
  });
  const all = []; // every typed node, with its parent property
  const refs = []; // {"@id"} only references
  const visit = (n, prop, parent, top) => {
    if (Array.isArray(n)) return n.forEach((x) => visit(x, prop, parent, top));
    if (!n || typeof n !== "object") return;
    const types = arr(n["@type"]);
    if (types.length) all.push({ n, types, prop, parent, top });
    else if (n["@id"] && Object.keys(n).length === 1) refs.push({ id: n["@id"], prop, parent });
    else if (top) errors.push("top-level JSON-LD node has no @type");
    for (const [k, v] of Object.entries(n)) if (v && typeof v === "object") visit(v, k, n, false);
  };
  roots.forEach((r) => visit(r, "", null, true));
  return { roots, all, refs, errors };
}

const filled = (v) => v !== undefined && v !== null && v !== "" && !(Array.isArray(v) && !v.length);

// ── network ──────────────────────────────────────────────────────────────────

const args = process.argv.slice(2);
const opt = (name) => (args.includes(name) ? args[args.indexOf(name) + 1] : undefined);
const base = (args.find((a, i) => !a.startsWith("--") && !(args[i - 1] || "").startsWith("--")) || SITE).replace(/^(?!https?:\/\/)/, "https://").replace(/\/+$/, "");
const outFile = opt("--out");
const cacheDir = opt("--cache");
if (cacheDir) mkdirSync(cacheDir, { recursive: true });

async function get(url, follow = false) {
  const file = cacheDir && join(cacheDir, createHash("sha1").update(url).digest("hex") + ".json");
  if (file && existsSync(file)) return JSON.parse(readFileSync(file, "utf-8"));
  let res = { status: 0, body: "", location: "", error: "" };
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const r = await fetch(url, {
        redirect: follow ? "follow" : "manual",
        headers: { "user-agent": "Mozilla/5.0 (compatible; CoinMindAudit/1.0)" },
        signal: AbortSignal.timeout(T.timeoutMs),
      });
      res = { status: r.status, body: await r.text(), location: r.headers.get("location") || "", xrobots: r.headers.get("x-robots-tag") || "", type: r.headers.get("content-type") || "" };
      if (r.status < 500 && r.status !== 429) break;
    } catch (e) {
      res = { status: 0, body: "", location: "", error: e.name === "TimeoutError" ? "timeout" : e.message };
    }
    await new Promise((r) => setTimeout(r, 1500));
  }
  if (file && res.status && res.status < 500) writeFileSync(file, JSON.stringify(res));
  return res;
}

async function pool(list, fn) {
  let i = 0;
  await Promise.all(Array.from({ length: T.concurrency }, async () => { while (i < list.length) await fn(list[i++]); }));
}

const ownHosts = new Set([new URL(SITE).host, `www.${new URL(SITE).host}`, new URL(base).host]);
/** Internal href -> site path ("/x"), or null for external, mailto and the like. */
function toPath(href, from = "/") {
  let u;
  try {
    u = new URL(href, base + from);
  } catch {
    return null;
  }
  if (!/^https?:$/.test(u.protocol) || !ownHosts.has(u.host)) return null;
  let path = u.pathname;
  try {
    path = decodeURI(path);
  } catch { /* keep the raw path when it is badly encoded */ }
  return path.replace(/\/+$/, "") || "/";
}

const isNoindex = (p) => /noindex|none\b/i.test(p.robots) || /noindex/i.test(p.xrobots || "");

// ── scoring ──────────────────────────────────────────────────────────────────

function subjectOf(p) {
  const head = p.h1.split(/\s[-–—|]\s|[:(|?]/)[0];
  const slug = p.path.split("/").pop().replace(/-/g, " ");
  const area = { "in-hand-salary": "salary in-hand take-home ctc", ipos: "ipo" }[p.path.split("/")[1]] || "";
  const set = new Set(topicTokens(`${slug} ${head} ${area}`));
  for (const [a, full] of Object.entries(FULL_FORM)) {
    const la = stem(a.toLowerCase());
    const last = full[0].split(" ");
    if (set.has(la)) set.add(`=${full[0]}`);
    else if (norm(`${slug} ${head}`).includes(full[0]) || last.every((w) => set.has(stem(w)))) set.add(la);
  }
  return set;
}
const namer = (subject) => (text) => {
  const t = norm(text);
  return topicTokens(text).some((w) => subject.has(w)) || [...subject].some((s) => s[0] === "=" && t.includes(s.slice(1)));
};

const INTENT = [
  [/\bhow (?:much|many)\b/i, "howmuch"],
  [/\b(?:how (?:is|are|do|does|to|can|should)|how)\b/i, "how"],
  [/\b(?:when|by when|deadline|last date)\b/i, "when"],
  [/\bwho\b/i, "who"],
  [/\bwhy\b/i, "why"],
  [/\bwhere\b/i, "where"],
  [/\b(?:which|better|best)\b/i, "which"],
  [/^(?:is|are|can|do|does|did|should|will|would|has|have)\b/i, "yesno"],
  [/\b(?:what|meaning|full form)\b/i, "what"],
];
function questionKey(text) {
  // The earliest question word decides: "What is X and how does it work?" asks "what".
  const intent = INTENT.map(([re, name]) => [text.search(re), name]).filter(([at]) => at >= 0).sort((a, b) => a[0] - b[0])[0]?.[1] || "topic";
  const toks = new Set(tokens(text).filter((w) => !["india", "indian", "2026", "fy", "meaning", "mean", ...(intent === "what" ? ["work", "works"] : []), "current", "exactly", "actually", "really", "difference", "better", "best"].includes(w)).map(stem));
  // Different figures, a "not", or an opposite (old/new) make it a different question.
  const nums = [...toks].filter((w) => /\d/.test(w)).sort().join();
  const flip = (text.toLowerCase().match(/\b(?:not|cannot|without|new|old|online|offline|maximum|minimum|before|after|buy|sell|short|long|next|non)\b|n['’]t\b/g) || []).sort().join();
  return { intent, toks, nums: `${nums}/${flip}` };
}
function sameQuestion(a, b) {
  if (a.nums !== b.nums) return false; // "tax on 10 lakh" and "tax on 12 lakh" are different questions
  if (a.intent !== b.intent && a.intent !== "topic" && b.intent !== "topic") return false;
  const inter = [...a.toks].filter((w) => b.toks.has(w)).length;
  const union = new Set([...a.toks, ...b.toks]).size;
  // One shared word ("PPF") is a topic, not a repeated question, unless the intent matches too.
  if (inter < 2 && a.intent !== b.intent) return false;
  return union > 0 && inter / union >= T.dupQuestionOverlap;
}

function scoreFanout(p) {
  const target = T.fanoutTarget[p.type];
  if (!target) return null;
  const reasons = [];
  const subs = [];
  for (const s of p.sections) {
    // "Step 3: submit" is part of one answer, not another question.
    if (s.furniture || s.widget || s.linksOnly || /^step \d/i.test(s.heading)) continue;
    subs.push({ q: s.heading, under: s.under, src: "heading", answer: s.full, n: words(s.full).length, table: s.table });
  }
  for (const b of p.body) if (b.kind === "faq") subs.push({ q: b.text, src: "faq", answer: b.answer, n: words(b.answer).length });
  // FAQs not built with <details>: take them from FAQPage markup, only if the question is on the page.
  const seen = new Set(subs.map((s) => norm(s.q)));
  for (const { n, types } of p.ld_.all) {
    if (!types.includes("Question") || seen.has(norm(n.name || "")) || !p.visible.includes(norm(n.name || "~"))) continue;
    const a = String(arr(n.acceptedAnswer)[0]?.text || "").replace(/<[^>]+>/g, " ");
    subs.push({ q: n.name, src: "faq", answer: a, n: words(a).length });
  }
  const kept = [];
  const dups = [];
  const thin = [];
  let value = 0;
  for (const s of subs) {
    s.key = questionKey(s.q);
    // "Limitations" under ChatGPT is not "Limitations" under Gemini.
    const twin = kept.find((k) => !(k.under && s.under && k.under !== s.under) && sameQuestion(k.key, s.key));
    if (twin) {
      dups.push([twin.q, s.q]);
      continue;
    }
    if (s.n < T.answerMinWords && !s.table) {
      if (s.src === "faq" || isQuestion(s.q)) thin.push(s.q);
      continue;
    }
    kept.push(s);
    // An answer with no figure, date, rule, plain yes/no or table, or one that never
    // mentions the question's subject, is worth half: it can be padding.
    const about = new Set(topicTokens(s.q));
    const onTopic = !about.size || p.names(s.answer) || topicTokens(s.answer).some((w) => about.has(w));
    s.specific = onTopic && (s.table || hasValue(s.answer) || /^(?:yes|no|not)\b/i.test(s.answer));
    value += s.specific ? 1 : 0.5;
  }
  let score = 10 * Math.min(1, value / target);
  if (value < target) reasons.push(`answers ${kept.length} distinct sub-questions (${value} after halving vague ones), target ${target} for ${p.type}`);
  if (dups.length) {
    score -= Math.min(3, dups.length * T.dupPenalty);
    reasons.push(`near-duplicate questions: ${dups.slice(0, 3).map(([a, b]) => `"${cut(a, 60)}" / "${cut(b, 60)}"`).join("; ")}${dups.length > 3 ? ` (+${dups.length - 3})` : ""}`);
  }
  if (thin.length) reasons.push(`answers under ${T.answerMinWords} words, not counted: ${thin.slice(0, 2).map((q) => `"${cut(q, 60)}"`).join("; ")}${thin.length > 2 ? ` (+${thin.length - 2})` : ""}`);
  return { score: clamp(score), reasons, detail: { distinct: kept.length, weighted: value, target, duplicates: dups, thin, questions: kept.map((k) => k.q) } };
}

function scoreSchema(p, site) {
  const { all, roots, refs, errors: parseErrors } = p.ld_;
  const errors = [...parseErrors];
  const warns = [];
  const has = (...t) => all.some((x) => x.types.some((y) => t.includes(y)));
  const pageNodes = roots.filter((r) => ![ORG_ID, WEBSITE_ID, PERSON_ID].includes(r["@id"]));

  for (const { n, types, prop, parent, top } of all) {
    const t = types[0];
    const what = `${t}${prop ? ` (${prop})` : ""}`;
    for (const f of REQUIRED[t] || []) {
      const soft = f.endsWith("?");
      if (f.replace("?", "").split("|").some((k) => filled(n[k]))) continue;
      if (t === "Review" && f === "itemReviewed" && prop === "review") continue; // the parent is the item
      // A nested stub is allowed to be short; only judge the author/publisher fields that matter.
      if (n["@id"] && [ORG_ID, WEBSITE_ID, PERSON_ID].includes(n["@id"]) && !top) continue;
      (soft ? warns : errors).push(`${what} has no ${f.replace("?", "")}`);
    }
    for (const bad of INVALID_PROPS[t] || []) if (bad in n) errors.push(`${t}.${bad} is not a schema.org property`);

    // Google's app result needs a real rating. We never want one invented, so point to WebPage.
    if (/^(?:Software|Web)Application$/.test(t) && !n.review && !n.aggregateRating) warns.push(`${t} has no review or rating, so Google's app result will not accept it; WebPage fits unless real ratings exist`);

    if (t === "BreadcrumbList") {
      const list = arr(n.itemListElement);
      list.forEach((li, i) => {
        if (Number(li.position) !== i + 1) errors.push("breadcrumb positions are not 1, 2, 3…");
        const name = li.name || li.item?.name;
        const url = typeof li.item === "string" ? li.item : li.item?.["@id"] || li.item?.url;
        if (!name) errors.push("breadcrumb item has no name");
        if (!url) {
          if (i < list.length - 1) errors.push(`breadcrumb "${name}" has no item URL`);
          return;
        }
        if (!/^https?:/.test(url)) return errors.push(`breadcrumb URL is relative: ${url}`);
        const path = toPath(url);
        if (path === null) errors.push(`breadcrumb URL is off-site: ${url}`);
        else if (!site.sitemap.has(path)) {
          const s = site.status(path);
          (s.startsWith("ok") ? warns : errors).push(`breadcrumb URL ${path} is not in the sitemap (${s.startsWith("ok") ? "the page itself loads" : s})`);
        }
        if (i === list.length - 1 && list.length > 1 && path !== p.path) errors.push(`last breadcrumb points to ${path}, not to this page`);
      });
    }

    if (t === "Question" && parent && arr(parent["@type"]).includes("FAQPage")) {
      const q = norm(String(n.name || ""));
      const a = norm(String(arr(n.acceptedAnswer)[0]?.text || "").replace(/<[^>]+>/g, " "));
      if (q && !p.visible.includes(q) && p.questions.some((x) => overlap(q, x) >= 0.7 || overlap(x, q) >= 0.7)) warns.push(`FAQ question is worded differently on the page: "${cut(String(n.name), 70)}"`);
      else if (q && !p.visible.includes(q)) errors.push(`FAQ question not visible on the page: "${cut(String(n.name), 70)}"`);
      else if (a && !p.visible.includes(a) && overlap(a, p.answerFor(q)) < T.faqAnswerMatch) errors.push(`FAQ answer differs from the visible answer: "${cut(String(n.name), 70)}"`);
    }
    if (t === "HowToStep") {
      const x = [n.name, n.text].filter(Boolean).map((s) => norm(String(s)));
      if (x.length && !x.some((s) => p.visible.includes(s)) && !x.some((s) => overlap(s, p.visible) >= 0.95 && s.split(" ").length > 6)) errors.push(`HowTo step not visible on the page: "${cut(String(n.name || n.text), 70)}"`);
    }
    if (t === "Dataset") {
      if (!p.body.some((b) => b.kind === "cell")) errors.push("Dataset markup but no data table in the HTML");
      if (overlap(norm(String(n.name || "")), p.visible) < 0.6) warns.push("Dataset name does not match the visible text");
    }
    if (t === "DefinedTerm" && top && overlap(norm(String(n.name || "")), norm(p.h1)) < 0.5) warns.push(`DefinedTerm name "${n.name}" does not match the H1`);
    if (ARTICLE_TYPES.has(t) && top !== false) {
      const h = new Set(topicTokens(String(n.headline || "")));
      const h1 = new Set(topicTokens(p.h1));
      if (h.size && h1.size && [...h].filter((w) => h1.has(w)).length / Math.min(h.size, h1.size) < 0.5) warns.push(`headline "${cut(String(n.headline), 60)}" says something different from the H1`);
    }

    for (const k of ["datePublished", "dateModified", "dateCreated", "startDate", "validFrom", "uploadDate"]) {
      if (!(k in n)) continue;
      const v = String(n[k]);
      const d = Date.parse(v);
      if (!/^\d{4}-\d{2}-\d{2}(?:T[\d:.]+(?:Z|[+-]\d{2}:?\d{2})?)?$/.test(v) || Number.isNaN(d)) errors.push(`${t}.${k} is not an ISO date: "${v}"`);
      else if (/Published|Modified|Created|upload/.test(k) && v.slice(0, 10) > site.today) errors.push(`${t}.${k} is in the future: ${v}`);
    }
    if (n.datePublished && n.dateModified && Date.parse(n.dateModified) < Date.parse(n.datePublished)) errors.push(`${t}.dateModified is before datePublished`);

    if (isOwnOrg(n, types) && n["@id"] !== ORG_ID) errors.push(`second Organization "${n.name}" (${prop || "top level"} of ${arr(parent?.["@type"])[0] || "page"}) without @id ${ORG_ID}`);
    if (isOwnPerson(n, types) && n["@id"] !== PERSON_ID) errors.push(`second Person "${n.name}" (${prop || "top level"} of ${arr(parent?.["@type"])[0] || "page"}) without @id ${PERSON_ID}`);
  }

  for (const t of ["FAQPage", "BreadcrumbList", "WebSite", "WebApplication"]) if (roots.filter((r) => arr(r["@type"]).includes(t)).length > 1) errors.push(`${t} is declared more than once`);
  const defined = new Set(all.map((x) => x.n["@id"]).filter(Boolean));
  for (const r of refs) if (!defined.has(r.id)) warns.push(`${r.prop} points at ${r.id}, which is not defined on the page`);
  if (!pageNodes.length) errors.push(`no JSON-LD about the page itself, expected ${SUITED[p.type].join(" or ")}`);
  else if (!has(...SUITED[p.type])) errors.push(`no main type for a ${p.type} page, expected ${SUITED[p.type].join(" or ")}`);
  if (!["home", "index", "trust"].includes(p.type) && !has("BreadcrumbList")) warns.push("no BreadcrumbList");

  // Same kind of mistake counts once; the full list stays in the JSON.
  const kinds = (list) => new Set(list.map((e) => (/^second (?:Org|Per)/.test(e) ? "inline entity" : e).replace(/"[^"]*"/g, "").replace(/https?:\S+|\/\S+/g, ""))).size;
  const E = [...new Set(errors)];
  const W = [...new Set(warns)];
  return { score: clamp(10 - kinds(E) * T.schemaError - kinds(W) * T.schemaWarn), reasons: [...E, ...W], detail: { errors: E, warnings: W, types: [...new Set(all.flatMap((x) => x.types))] } };
}

const isOwnOrg = (n, types) => types.some((t) => /Organization$/.test(t)) && norm(String(n.name || "")).startsWith(BRAND.toLowerCase());
const isOwnPerson = (n, types) => types.includes("Person") && /sahil/i.test(String(n.name || ""));

/** Share of a's words that also occur in b. */
function overlap(a, b) {
  const A = a.split(" ").filter(Boolean);
  const B = new Set(b.split(" "));
  return A.length ? A.filter((w) => B.has(w)).length / A.length : 0;
}

function scoreEntities(p) {
  const { roots, all } = p.ld_;
  const reasons = [];
  const top = (id) => roots.find((r) => r["@id"] === id);
  let got = 0;
  let max = 0;
  const part = (w, share, why) => {
    max += w;
    got += w * share;
    if (share < 1) reasons.push(why);
  };

  const missing = [[ORG_ID, "Organization"], [WEBSITE_ID, "WebSite"], [PERSON_ID, "Person"]].filter(([id]) => !top(id));
  part(2, 1 - missing.length / 3, `site node missing or without its id: ${missing.map((m) => m[1]).join(", ")}`);

  const SITE_IDS = [ORG_ID, WEBSITE_ID, PERSON_ID];
  const pageNodes = roots.filter((r) => !SITE_IDS.includes(r["@id"]));
  const inPage = all.filter((x) => !SITE_IDS.includes(x.n["@id"]) && !SITE_IDS.includes(x.parent?.["@id"]));
  // A reviewed app is published by its maker, so only our own organisation counts here.
  const own = (x) => SITE_IDS.includes(x["@id"]) || isOwnOrg(x, arr(x["@type"]));
  const pub = inPage.flatMap((x) => arr(x.n.publisher).concat(arr(x.n.creator))).filter(own);
  const linkIds = SITE_IDS.filter((id) => JSON.stringify(pageNodes).includes(`"${id}"`));
  if (pub.some((x) => x["@id"] === ORG_ID)) part(3, 1, "");
  else if (linkIds.length && !pub.length) part(3, 0.7, "page markup links to a shared id but names no publisher");
  else part(3, 0, pub.length ? `publisher is written inline without ${ORG_ID}` : "no page-level node points at #organization, #website or #person");

  if (NEEDS_AUTHOR.has(p.type)) {
    const authors = inPage.flatMap((x) => arr(x.n.author));
    if (authors.some((x) => [PERSON_ID, ORG_ID].includes(x["@id"]))) part(3, 1, "");
    else part(3, 0, authors.length ? `author "${authors[0].name || "?"}" is written inline without ${authors[0]["@type"] === "Organization" ? ORG_ID : PERSON_ID}` : "no author in the page markup");
  }

  const text = p.blocks.map((b) => `${b.text} ${b.answer || ""}`).join(" ");
  const wrong = [];
  for (const [re, right] of NAME_VARIANTS) for (const m of text.match(re) || []) if (m !== right && !wrong.some((w) => w[0] === m)) wrong.push([m, right]);
  part(1, wrong.length ? 0 : 1, `off-style names: ${wrong.map(([a, b]) => `"${a}" should be "${b}"`).join("; ")}`);
  if (T.acronymInTitle) {
    const flat = norm(text).replace(/\bequity linked\b/g, "equity linked");
    const acr = [...new Set((p.h1.match(/\b[A-Z]{2,5}\b/g) || []).filter((a) => FULL_FORM[a]))];
    const bare = acr.filter((a) => !FULL_FORM[a].some((f) => flat.includes(f)));
    if (acr.length) part(1, 1 - bare.length / acr.length, `H1 acronym never spelled out: ${bare.map((a) => `${a} (${FULL_FORM[a][0]})`).join(", ")}`);
  }
  const names = new Set(all.filter((x) => isOwnOrg(x.n, x.types)).map((x) => x.n.name));
  if (names.size > 1) { got -= 1; reasons.push(`organisation has several names in markup: ${[...names].join(", ")}`); }
  return { score: clamp((10 * got) / max), reasons, detail: { sharedIdsUsed: linkIds, wrongNames: wrong } };
}

const VAGUE = /^(?:here|click here|this|link|read|read more|more|learn more|know more|see more|view|view all|see all|details|full details|open|go|start|try|try now|try it|open calculator|open tool|calculate|check|check now|source|website|visit|explore|continue|next|previous|back|\d+)$/i;

function scoreNetwork(p, site) {
  const reasons = [];
  let got = 0;
  let max = 0;
  const part = (w, share, why) => {
    max += w;
    got += w * Math.min(1, share);
    if (share < 1) reasons.push(why);
  };
  const internal = p.links.map((l) => ({ ...l, path: l.href.startsWith("#") ? null : toPath(l.href, p.path) })).filter((l) => l.path && l.path !== p.path);
  const targets = [...new Set(internal.map((l) => l.path))];

  const hubs = HUB_FOR[p.type];
  if (hubs) part(2, hubs.some((h) => h !== p.path && targets.includes(h)) ? 1 : 0, `no link in <main> to its hub (${hubs.slice(0, 2).join(" or ")})`);

  const content = targets.filter((t) => site.pages.has(t) && !["index", "trust", "home"].includes(site.pages.get(t).type));
  const related = content.filter((t) => site.related(p.path, t));
  if (p.type !== "trust") {
    const need = ["home", "hub", "index"].includes(p.type) ? 5 : T.minRelated;
    // On hubs, indexes and the home page every content link is part of the job.
    const have = ["home", "hub", "index"].includes(p.type) ? content.length : related.length;
    part(3, have / need, `${have} of ${need} links to closely related pages${content.length > have ? ` (${content.length - have} other content links are off-topic)` : ""}`);
  }

  const inl = site.inlinks.get(p.path) || new Set();
  if (!["trust", "home", "index"].includes(p.type)) {
    part(3, inl.size / T.minInlinks, `${inl.size} inlinks from other content pages, want ${T.minInlinks}`);
  }

  const vague = internal.filter((l) => !l.nav).filter((l) => {
    const t = l.text.replace(/[^\p{L}\p{N}% ]/gu, " ").trim();
    if (!t) return true;
    if (VAGUE.test(clean(t))) return !(l.label && words(l.label).length > 2);
    return /^(?:https?:|www\.|\/)/.test(l.text);
  });
  const judged = internal.filter((l) => !l.nav).length;
  if (judged) {
    const share = 1 - vague.length / judged;
    part(2, share / T.anchorGoodShare, `${vague.length} of ${judged} links have vague anchors: ${[...new Set(vague.map((l) => `"${l.text}" -> ${l.path}`))].slice(0, 3).join("; ")}`);
  }

  const bad = targets.map((t) => [t, site.status(t)]).filter(([, s]) => !/^ok/.test(s));
  const dead = bad.filter(([, s]) => /^(?:4|5|failed)/.test(s));
  const noidx = bad.filter(([, s]) => s === "noindex");
  const moved = bad.filter(([, s]) => /^redirect/.test(s));
  const anchors = [...new Set(p.links.filter((l) => /^#./.test(l.href)).map((l) => l.href.slice(1)))].filter((id) => !p.ids.has(id) && !p.ids.has(decodeURIComponent(id)));
  let score = max ? (10 * got) / max : 10;
  if (dead.length) { score -= Math.min(5, 2.5 * dead.length); reasons.push(`links to missing pages: ${dead.map(([t, s]) => `${t} (${s})`).slice(0, 4).join(", ")}`); }
  if (noidx.length) { score -= Math.min(3, noidx.length); reasons.push(`links to noindex pages: ${noidx.map((x) => x[0]).slice(0, 4).join(", ")}${noidx.length > 4 ? ` (+${noidx.length - 4})` : ""}`); }
  if (moved.length) { score -= Math.min(2, 0.5 * moved.length); reasons.push(`links to redirects: ${moved.map(([t, s]) => `${t} (${s})`).slice(0, 4).join(", ")}`); }
  if (anchors.length) { score -= Math.min(1, 0.25 * anchors.length); reasons.push(`jump links to missing ids: ${anchors.slice(0, 4).map((a) => `#${a}`).join(", ")}`); }
  if (!["trust", "home"].includes(p.type) && !site.anyInlink.has(p.path)) { score = Math.min(score, 3); reasons.unshift("orphan: no page links here from its main content"); }
  return { score: clamp(score), reasons, detail: { inlinks: inl.size, related, offTopic: content.filter((t) => !related.includes(t)), dead, noindexTargets: noidx.map((x) => x[0]), redirects: moved, vague: vague.map((l) => ({ text: l.text, path: l.path })), missingIds: anchors } };
}

// Bylines, dates and update notes sit under the H1 but are not the answer.
const BYLINE = /^(?:last (?:updated|reviewed|verified)|updated|verified|published|reviewed|source[s]?:|by\s[A-Z])|CA \(Final\)|\bmin read\b|not investment advice/i;
const LINK_LABEL = /^(?:quick (?:answer|verdict|summary)|key takeaways?|in short|tl;?dr|summary|verdict|the short answer|at a glance)\b[^.]{0,40}:?$/i;

function opening(p, limit) {
  const out = [];
  let n = 0;
  for (const b of p.body) {
    if (n >= limit) break;
    if (b.widget || !["p", "li"].includes(b.kind) || BYLINE.test(b.text) || LINK_LABEL.test(b.text)) continue;
    // Stat cards ("Lot size", "105 shares") are not sentences.
    if (words(b.text).length < 6 && !/[.!?]$/.test(b.text)) continue;
    for (const s of sentences(b.text)) {
      if (n >= limit) break;
      out.push({ s, start: n });
      n += words(s).length;
    }
  }
  return out;
}

const OPENER_BAD = /^(?:["“‘(]*)(?:as (?:mentioned|noted|discussed|explained|described|shown|stated|seen|covered) (?:above|earlier|before|previously|in)|as above|the above|(?:like|similar to) the above|the (?:former|latter)|both of (?:these|them))\b/i;
const OPENER_PRON = /^(?:["“‘(]*)(it|its|it['’]s|this|that|that['’]s|these|those|they|they['’]re|he|she|such)\b\s*(\S*)\s*(\S*)/i;

function unresolved(sentence, heading, subject) {
  if (OPENER_BAD.test(sentence)) return true;
  const m = sentence.match(OPENER_PRON);
  if (!m || EXPLETIVE.test(sentence) || /^that (?:said|being said)\b/i.test(sentence)) return false;
  // "This deduction ..." is resolved when the heading or the page subject names the noun.
  if (/^(?:this|that|these|those|such)$/i.test(m[1])) {
    const known = new Set([...topicTokens(heading), ...subject, ...tokens(heading).map(stem)]);
    if ([m[2], m[3]].some((w) => w && tokens(w).some((t) => known.has(stem(t)) || known.has(t)))) return false;
    if (/^(?:guide|page|article|calculator|tool|table|section|chart|list|year|month|week)s?\b/i.test(m[2])) return false;
  }
  // "It takes 15 years to ..." has no antecedent to resolve.
  if (/^it$/i.test(m[1]) && /\b(?:takes|depends on whether|makes sense to|pays to)\b/i.test(`${m[2]} ${m[3]}`)) return false;
  return true;
}

function scorePassages(p) {
  if (p.type === "trust") return null;
  const reasons = [];
  let got = 0;
  let max = 0;
  const part = (w, share, why) => {
    max += w;
    got += w * Math.min(1, share);
    if (share < 1) reasons.push(why);
  };

  // Direct answer: a complete sentence that names the subject and states a value or definition.
  const top = opening(p, T.answerWindowWords);
  let best = 0;
  let why = "";
  let answer = "";
  const direct = top.find(({ s, start }) => {
    if (start + words(s).length > T.answerWindowWords + 15) return false; // finishes well outside the window
    return p.names(s) && !/\?$/.test(s) && !SELF_TALK.test(s) && !IMPERATIVE.test(s) && VERB.test(s) && (hasValue(s) || DEFINES.test(s));
  });
  if (direct) {
    best = 1;
    answer = direct.s;
  } else if (top.some(({ s }) => p.names(s) && VERB.test(s) && !IMPERATIVE.test(s) && !SELF_TALK.test(s))) {
    best = 0.5;
    why = `first ${T.answerWindowWords} words name the subject but give no figure, date, rule or definition`;
  } else if (top.some(({ s }) => hasValue(s) && !IMPERATIVE.test(s))) {
    best = 0.4;
    why = `first ${T.answerWindowWords} words give a value but no sentence names the subject with it`;
  } else why = top.length ? `no direct answer in the first ${T.answerWindowWords} words; opens with "${cut(top[0].s, 80)}"` : "no opening sentence in the HTML";
  part(4, best, why);

  const secs = p.sections.filter((s) => !s.furniture && !s.linksOnly && s.level <= 3);
  const sized = secs.filter((s) => !s.widget && !s.faqs);
  if (sized.length) {
    const short = sized.filter((s) => s.words < T.sectionMinWords && !s.table && !s.parent && !s.blocks.some((b) => b.kind === "li"));
    const long = sized.filter((s) => s.words > T.sectionMaxWords && !s.table);
    const ok = 1 - (short.length + long.length) / sized.length;
    part(2, ok / T.sectionOkShare, [short.length && `${short.length} sections under ${T.sectionMinWords} words ("${cut(short[0].heading, 50)}")`, long.length && `${long.length} sections over ${T.sectionMaxWords} words ("${cut(long[0].heading, 50)}")`].filter(Boolean).join("; "));
  }
  const h = secs.filter((s) => s.level === 2);
  if (h.length) {
    const blank = h.filter((s) => !p.names(s.heading) && !hasValue(s.heading) && !/\b[A-Z]{2,}\b/.test(s.heading));
    const share = 1 - blank.length / h.length;
    part(2, share / T.headingNamedShare, `${blank.length} of ${h.length} H2s do not name the subject: ${blank.slice(0, 3).map((s) => `"${cut(s.heading, 45)}"`).join(", ")}`);
  }
  const opened = secs.filter((s) => s.prose.length);
  const lost = opened.filter((s) => unresolved(sentences(s.prose[0].text)[0] || "", s.heading, p.subject));
  if (opened.length) part(2, Math.max(0, 1 - lost.length / Math.min(4, opened.length)), `${lost.length} sections open with an unresolved reference: ${lost.slice(0, 2).map((s) => `"${cut(s.heading, 40)}" -> "${cut(s.prose[0].text, 50)}"`).join("; ")}`);
  return { score: clamp((10 * got) / max), reasons, detail: { answer, sections: secs.length, unresolved: lost.map((s) => s.heading) } };
}

function scoreTriples(p) {
  if (["trust", "index", "home"].includes(p.type)) return null;
  // Judge claims only: leave out questions, instructions, formulas and verbless labels.
  const top = [...new Set(opening(p, T.tripleWindowWords).map((x) => x.s))].filter((s) => words(s).length >= 5 && !/\?$/.test(s) && !IMPERATIVE.test(s) && !/[=^]|:$/.test(s) && VERB.test(s));
  const found = [];
  const seen = new Set();
  let defs = 0;
  for (const s of top) {
    const t = triple(s, p.names);
    if (!t) continue;
    if (t === "definition" && ++defs > 2) continue; // definitions alone cannot fill the page
    const key = [...new Set(topicTokens(s))].sort().join(" ");
    if (seen.has(key)) continue;
    seen.add(key);
    found.push(s);
  }
  const share = top.length ? found.length / top.length : 0;
  const score = 6 * Math.min(1, share / T.tripleShare) + 4 * Math.min(1, found.length / T.tripleMin);
  const reasons = [];
  if (!top.length) reasons.push("no sentences near the top of the page");
  else if (score < 10) {
    const vague = top.filter((s) => !found.includes(s))[0];
    reasons.push(`${found.length} of ${top.length} opening claims state a subject, relation and value (want ${T.tripleShare * 100}% and ${T.tripleMin}+)${vague ? `; e.g. not counted: "${cut(vague, 80)}"` : ""}`);
  }
  return { score: clamp(score), reasons, detail: { sentences: top.length, triples: found, notCounted: top.filter((s) => !found.includes(s)) } };
}

// ── run ──────────────────────────────────────────────────────────────────────

const started = Date.now();
console.log(`\nCoinMind AI-search audit of ${base}`);
console.log(DISCLAIMER);

const sm = await get(`${base}/sitemap.xml`, true);
if (sm.status !== 200) {
  console.error(`Could not read ${base}/sitemap.xml: ${sm.status || sm.error}`);
  process.exit(1);
}
const locsOf = (xml) => [...xml.matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/g)].map((m) => decode(m[1]));
let locs = locsOf(sm.body);
if (/<sitemapindex/.test(sm.body)) {
  const parts = [];
  await pool(locs, async (l) => parts.push(...locsOf((await get(base + toPath(l), true)).body)));
  locs = parts;
}
const paths = [...new Set(locs.map((l) => toPath(l)).filter(Boolean))];
console.log(`${paths.length} URLs in the sitemap`);

const pages = new Map(); // indexable pages by path
const statuses = new Map(); // path -> "ok" | "404" | "noindex" | "redirect -> x" | ...
const notScored = [];

const classify = (path, r) => {
  if (r.status >= 300 && r.status < 400) return `redirect -> ${toPath(r.location, path) ?? r.location}`;
  if (r.status !== 200) return r.status ? String(r.status) : `failed: ${r.error}`;
  if (!/html/.test(r.type || "html")) return "ok (file)";
  return null;
};

await pool(paths, async (path) => {
  const r = await get(base + (path === "/" ? "/" : encodeURI(path)));
  const s = classify(path, r);
  if (s) {
    statuses.set(path, s);
    return notScored.push({ path, why: s });
  }
  const p = { path, url: SITE + (path === "/" ? "" : path), type: pageType(path), xrobots: r.xrobots, ...modelPage(r.body) };
  if (isNoindex(p)) {
    statuses.set(path, "noindex");
    return notScored.push({ path, why: "noindex but listed in the sitemap" });
  }
  const canon = p.canonical && toPath(p.canonical);
  if (canon && canon !== path) {
    statuses.set(path, `redirect -> ${canon} (canonical)`);
    return notScored.push({ path, why: `canonical points to ${canon}` });
  }
  statuses.set(path, "ok");
  p.ld_ = readLd(p.ld);
  p.sections = sectionsOf(p);
  p.subject = subjectOf(p);
  p.names = namer(p.subject);
  const faqText = new Map(p.body.filter((b) => b.kind === "faq").map((b) => [norm(b.text), norm(b.answer)]));
  p.questions = [...faqText.keys(), ...p.sections.map((s) => norm(s.heading))];
  p.answerFor = (q) => faqText.get(q) ?? p.visible.slice(p.visible.indexOf(q) + q.length, p.visible.indexOf(q) + q.length + 1500);
  pages.set(path, p);
});

// Internal targets that are not in the sitemap still have to exist and be indexable.
const extra = new Set();
for (const p of pages.values()) {
  for (const l of p.links) {
    const t = l.href.startsWith("#") ? null : toPath(l.href, p.path);
    if (t && !statuses.has(t)) extra.add(t);
  }
  for (const { n, types } of p.ld_.all) {
    if (types.includes("BreadcrumbList")) for (const li of arr(n.itemListElement)) {
      const t = typeof li.item === "string" ? toPath(li.item) : null;
      if (t && !statuses.has(t)) extra.add(t);
    }
  }
}
console.log(`${pages.size} indexable pages; checking ${extra.size} linked URLs that are not in the sitemap`);
const unlisted = [];
await pool([...extra], async (path) => {
  const r = await get(base + encodeURI(path));
  let s = classify(path, r);
  if (!s) {
    const robots = [...r.body.matchAll(/<meta[^>]+name="(?:robots|googlebot)"[^>]*>/gi)].map((m) => m[0]).join(" ");
    s = /noindex/i.test(robots) || /noindex/i.test(r.xrobots || "") ? "noindex" : "ok, not in sitemap";
  }
  statuses.set(path, s);
  // Indexable but missing from the sitemap: not scored, but its links still count.
  if (s === "ok, not in sitemap") unlisted.push({ path, links: modelPage(r.body).links });
});

// Topic similarity (TF-IDF cosine) decides whether a link is "closely related".
const df = new Map();
for (const p of pages.values()) {
  const tf = new Map();
  const add = (text, w) => topicTokens(text).forEach((t) => t.length > 1 && !/^[\d.,₹%]+$/.test(t) && tf.set(t, (tf.get(t) || 0) + w));
  add(p.blocks.filter((b) => b.kind !== "loose").map((b) => `${b.text} ${b.answer || ""}`).join(" "), 1);
  add(`${p.title} ${p.h1} ${p.path.replace(/[/-]/g, " ")}`, 6); // what the page says it is about counts most
  p.tf = tf;
  for (const t of tf.keys()) df.set(t, (df.get(t) || 0) + 1);
}
for (const p of pages.values()) {
  let sum = 0;
  p.vec = new Map([...p.tf].map(([t, n]) => {
    const w = (1 + Math.log(n)) * Math.log(pages.size / df.get(t));
    sum += w * w;
    return [t, w];
  }));
  p.len = Math.sqrt(sum) || 1;
}
const cosine = (a, b) => {
  let dot = 0;
  for (const [t, w] of a.vec) dot += w * (b.vec.get(t) || 0);
  return dot / (a.len * b.len);
};

const inlinks = new Map(); // from content pages only
const anyInlink = new Set();
for (const p of pages.values()) {
  for (const l of p.links) {
    const t = l.href.startsWith("#") ? null : toPath(l.href, p.path);
    if (!t || t === p.path) continue;
    anyInlink.add(t);
    if (["home", "index", "trust"].includes(p.type)) continue; // listings link to everything, so they prove little
    if (!inlinks.has(t)) inlinks.set(t, new Set());
    inlinks.get(t).add(p.path);
  }
}

for (const u of unlisted) for (const l of u.links) { const t = toPath(l.href, u.path); if (t && t !== u.path) anyInlink.add(t); }

const site = {
  sitemap: new Set(paths),
  pages,
  inlinks,
  anyInlink,
  status: (t) => statuses.get(t) || "failed: not checked",
  related: (a, b) => cosine(pages.get(a), pages.get(b)) >= T.relatedCosine,
  today: new Date(Date.now() + 5.5 * 3600e3).toISOString().slice(0, 10), // India time
};

const results = [...pages.values()].map((p) => {
  const items = {
    fanout: scoreFanout(p),
    schema: scoreSchema(p, site),
    entities: scoreEntities(p),
    network: scoreNetwork(p, site),
    passages: scorePassages(p),
    triples: scoreTriples(p),
  };
  if (p.h1Count !== 1 && items.passages) items.passages.reasons.push(`${p.h1Count} H1 headings`);
  const used = ITEMS.filter((k) => items[k]);
  return { path: p.path, type: p.type, section: p.path.split("/")[1] || "home", title: p.title, h1: p.h1, score: Math.round((10 * used.reduce((s, k) => s + items[k].score, 0)) / used.length) / 10, items };
});

// ── report ───────────────────────────────────────────────────────────────────

const mean = (list) => (list.length ? Math.round((10 * list.reduce((a, b) => a + b, 0)) / list.length) / 10 : null);
const summarise = (list) => ({
  pages: list.length,
  overall: mean(list.map((r) => r.score)),
  ...Object.fromEntries(ITEMS.map((k) => [k, mean(list.filter((r) => r.items[k]).map((r) => r.items[k].score))])),
});
const groups = {};
for (const r of results) (groups[["trust", "hub", "index"].includes(r.type) ? `(${r.type} pages)` : r.section] ??= []).push(r);
const sections = Object.fromEntries(Object.entries(groups).sort((a, b) => b[1].length - a[1].length).map(([k, v]) => [k, summarise(v)]));
const summary = summarise(results);

// Same reason on many pages usually means one template to fix.
const patterns = {};
for (const r of results) for (const k of ITEMS) for (const why of r.items[k]?.reasons || []) {
  const key = `${LABEL[k]}: ${why.replace(/"[^"]*"/g, "…").replace(/(^|\s)\/[\w/-]+/g, "$1/…").replace(/\d+(?:\.\d+)?/g, "N").replace(/(?:…[;,/ ]*)+/g, "… ").replace(/\(\+N\)/g, "").slice(0, 110).trim()}`;
  (patterns[key] ??= []).push(r.path);
}
const topPatterns = Object.entries(patterns).sort((a, b) => b[1].length - a[1].length).slice(0, 40).map(([reason, p]) => ({ reason, pages: p.length, examples: p.slice(0, 5) }));

const line = (name, s) => `${name.padEnd(22)}${String(s.pages).padStart(6)}${String(s.overall).padStart(9)}` + ITEMS.map((k) => String(s[k] ?? "n/a").padStart(10)).join("");
console.log(`\n${"section".padEnd(22)}${"pages".padStart(6)}${"overall".padStart(9)}${ITEMS.map((k) => k.padStart(10)).join("")}`);
for (const [k, s] of Object.entries(sections)) console.log(line(k, s));
console.log(line("ALL", summary));

if (notScored.length) {
  console.log(`\nIn the sitemap but not scored (${notScored.length}):`);
  for (const n of notScored.slice(0, 20)) console.log(`  ${n.path}  ${n.why}`);
}

if (unlisted.length) {
  console.log(`\nLinked and indexable but missing from the sitemap (${unlisted.length}): ${unlisted.slice(0, 20).map((u) => u.path).join(", ")}`);
}

console.log("\nMost common problems (often one template):");
for (const t of topPatterns.slice(0, 20)) console.log(`  ${String(t.pages).padStart(4)}  ${t.reason}`);

const weakest = [...results].sort((a, b) => a.score - b.score || a.path.localeCompare(b.path)).slice(0, T.weakestShown);
console.log(`\n${weakest.length} weakest pages:`);
for (const r of weakest) {
  console.log(`\n  ${r.score.toFixed(1)}  ${r.path}  [${ITEMS.filter((k) => r.items[k]).map((k) => `${k} ${r.items[k].score}`).join(", ")}]`);
  for (const k of ITEMS.filter((x) => r.items[x]?.score < 8).sort((a, b) => r.items[a].score - r.items[b].score)) for (const why of r.items[k].reasons.slice(0, 2)) console.log(`       - ${LABEL[k]}: ${cut(why, 200)}`);
}

if (outFile) {
  const file = resolve(outFile);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, JSON.stringify({ note: DISCLAIMER, generatedAt: new Date().toISOString(), base, thresholds: T, summary, sections, commonProblems: topPatterns, notScored, missingFromSitemap: unlisted.map((u) => u.path), weakest: weakest.map((r) => r.path), pages: results.sort((a, b) => a.score - b.score) }, null, 1));
  console.log(`\nFull results: ${file}`);
}
console.log(`\n${DISCLAIMER}`);
console.log(`Done in ${((Date.now() - started) / 1000).toFixed(1)} s`);
