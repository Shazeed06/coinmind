import { site } from "@/lib/site";
import { calculators, indexablePosts as posts } from "@/lib/data";
import { GLOSSARY } from "@/lib/glossary";
import { newsArticles } from "@/lib/newsArticles";

export const dynamic = "force-static";

export async function GET() {
  const base = site.url;

  const lines = [
    `# CoinMind Full Knowledge Reference (llms-full.txt)`,
    `# Canonical: ${base}/llms-full.txt`,
    `# Organization: ${site.name} (${base})`,
    `# Description: ${site.description}`,
    ``,
    `## About`,
    `CoinMind is an independent website of financial calculators and money guides for India.`,
    `The calculators run in the user's browser and need no sign-up.`,
    `Rules and rates are taken from official sources such as the Income Tax Department, RBI, SEBI and EPFO.`,
    ``,
    `## Financial calculators`,
    ...calculators.filter(c => c.live).map(c => [
      `### ${c.title}`,
      `URL: ${base}/calculators/${c.slug}`,
      `Category: ${c.category}`,
      `Description: ${c.blurb}`,
      ``,
    ].join("\n")),
    ``,
    `## Personal Finance Guides (${posts.length} guides)`,
    ...posts.slice(0, 50).map(p => `- [${p.title}](${base}/blog/${p.slug}): ${p.excerpt}`),
    ``,
    `## Financial Glossary Terms (${GLOSSARY.length} definitions)`,
    ...GLOSSARY.slice(0, 50).map(g => `- **${g.term}**: ${g.short} (${base}/glossary/${g.slug})`),
    ``,
    `## Original Rate Histories & Research Datasets`,
    `- RBI Repo Rate History (2000–2026): ${base}/research/rbi-repo-rate-history`,
    `- EPF Interest Rate History (1952–2026): ${base}/research/epf-rate-history`,
    `- PPF Interest Rate History (1968–2026): ${base}/research/ppf-rate-history`,
    `- Income Tax Slabs History: ${base}/research/income-tax-slabs-history`,
    ``,
    `## Financial Comparisons & Credit Hub`,
    `- Comparisons Hub (13 head-to-head guides): ${base}/comparisons`,
    `- CIBIL & Credit Score Hub + 90-Day Simulator: ${base}/credit-score`,
    `- Tax Regime Break-Even Calculator: ${base}/tax-regime-break-even`,
    `- Claude for Finance Workflows: ${base}/ai-tools/claude-for-finance`,
    ``,
    `## Latest News & Explainers (${newsArticles.length} articles)`,
    ...newsArticles.map(n => `- [${n.title}](${base}/news/${n.slug}): ${n.summary}`),
    ``,
    `## IPOs in India`,
    `- IPO calendar with open, upcoming and listed issues: ${base}/ipos`,
    `- Upcoming IPOs with confirmed dates: ${base}/ipos/upcoming-ipo`,
    `- Upcoming IPO 2027 list: ${base}/ipos/upcoming-ipo-2027`,
    `- IPO allotment status, how to check: ${base}/ipos/ipo-allotment-status`,
    `- IPO GMP, meaning and limits: ${base}/ipos/ipo-gmp-today`,
    `- Reliance Jio share price and listing: ${base}/ipos/reliance-jio-ipo`,
    `- NSE share price and listing: ${base}/ipos/nse-ipo`,
    ``,
    `## Editorial Team & Contact`,
    `- Founder & Editor: ${site.author.fullName} (${site.author.credential})`,
    `- Corrections: ${base}/corrections`,
    `- Contact: ${site.email}`,
    `- Official Sources: SEBI (sebi.gov.in), RBI (rbi.org.in), Income Tax Department (incometaxindia.gov.in), AMFI (amfiindia.com).`,
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=86400, s-maxage=86400",
    },
  });
}
