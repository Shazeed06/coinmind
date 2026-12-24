import { site } from "@/lib/site";
import { calculators, posts } from "@/lib/data";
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
    `## Mission & Architecture`,
    `CoinMind is an independent financial technology education and calculator portal built for India.`,
    `All calculators run client-side in the user's browser, preserving user data privacy with zero sign-up required.`,
    `Formulas are verified against authoritative statutory guidelines issued by the Reserve Bank of India (RBI),`,
    `Securities and Exchange Board of India (SEBI), Association of Mutual Funds in India (AMFI), and the Income Tax Department of India.`,
    ``,
    `## Core Financial Calculators & Verified Formulas`,
    ...calculators.filter(c => c.live).map(c => [
      `### ${c.title}`,
      `URL: ${base}/calculators/${c.slug}`,
      `Category: ${c.category}`,
      `Description: ${c.blurb}`,
      ``,
    ].join("\n")),
    ``,
    `## Personal Finance Guides (${posts.length} published guides)`,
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
    `- Transline Technologies IPO (28–30 Dec 2026, ₹252–₹265): ${base}/ipos/transline-technologies-ipo`,
    `- Oswal Cables IPO (28–30 Dec 2026, ₹100–₹106): ${base}/ipos/oswal-cables-ipo`,
    `- Shriram Food Industry IPO (28–30 Dec 2026, ₹52–₹57): ${base}/ipos/shriram-food-industry-ipo`,
    `- Anjali Labtech IPO (closed 22 Dec 2026, listing 28 Dec): ${base}/ipos/anjali-labtech-ipo`,
    `- Supreet Chemicals IPO (closed 24 Dec 2026, listing 30 Dec): ${base}/ipos/supreet-chemicals-ipo`,
    `- Krishna Buildspace IPO (closed 24 Dec 2026, listing 30 Dec): ${base}/ipos/krishna-buildspace-ipo`,
    `- Sagar Defence Engineering IPO (closed 24 Dec 2026, listing 30 Dec): ${base}/ipos/sagar-defence-engineering-ipo`,
    `- Carlsberg India IPO (listed 24 Dec 2026 at ₹509): ${base}/ipos/carlsberg-india-ipo`,
    `- Svatantra Microfin IPO (listed 23 Dec 2026 at ₹112): ${base}/ipos/svatantra-microfin-ipo`,
    `- OYO / PRISM IPO (listed 18 Dec 2026 at ₹13.50): ${base}/ipos/oyo-ipo`,
    `- Tata Sons IPO (no date, listing ordered by RBI): ${base}/ipos/tata-sons-ipo`,
    `- Acko IPO (draft filed 21 Dec 2026): ${base}/ipos/acko-ipo`,
    `- Reliance Jio share price and listing: ${base}/ipos/reliance-jio-ipo`,
    `- NSE share price and listing: ${base}/ipos/nse-ipo`,
    ``,
    `## Editorial Team & Contact`,
    `- Founder & Editor: ${site.author.fullName} (${site.author.credential})`,
    `- Editorial Review: Verified by human finance analysts against Union Budget and RBI notifications.`,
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
