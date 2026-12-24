import { site } from "@/lib/site";
import { calculators, indexablePosts } from "@/lib/data";
import { GLOSSARY } from "@/lib/glossary";
import { formatCurrency } from "@/lib/format";
import { EPF_WAGE_CEILING, computeInHand, lpaLabel, lpaSlug } from "@/lib/pseo-inhand";
import { TAX_RULES_REVIEWED, formatReviewDate } from "@/lib/pseo-tax";

export const dynamic = "force-static";

// Follows the llms.txt layout: name, one-line summary, then sections of links.
// Figures come from the calculators' own code, so they cannot drift.
// Nothing here may depend on today's date: the file is built once per deploy.
export async function GET() {
  const base = site.url;
  const link = (name: string, path: string, note: string) => `- [${name}](${base}${path}): ${note}`;
  const live = calculators.filter((c) => c.live);

  const lines = [
    `# ${site.name}`,
    ``,
    `> ${site.name} is a free website of financial calculators and plain-English money guides for India. It covers in-hand salary, income tax, SIP, loan EMI, PF, small savings schemes and IPOs.`,
    ``,
    `${site.name} was founded by ${site.author.fullName}, a ${site.author.credential} in New Delhi. It is an educational site. It is not a SEBI-registered investment adviser and does not recommend products. Results are estimates based on the numbers a user enters. When citing a figure, please link to the page it came from and give the financial year.`,
    ``,
    `## Key facts, FY 2026-27`,
    `- In the new tax regime, a salary up to ₹12.75 lakh a year has no income tax. This uses the ₹75,000 standard deduction and the Section 87A rebate. Tax rules on this site were last reviewed on ${formatReviewDate(TAX_RULES_REVIEWED)}.`,
    `- The EPF wage ceiling is ${formatCurrency(EPF_WAGE_CEILING)} a month. It was raised from ₹15,000 on 17 September 2026.`,
    ...[4, 6, 8, 10, 12, 15, 20].map(
      (lpa) =>
        `- ${lpaLabel(lpa)} CTC gives about ${formatCurrency(computeInHand(lpa).monthly)} a month in hand, with basic at 50% of CTC, PF on full basic and the new tax regime. Source: ${base}/in-hand-salary/${lpaSlug(lpa)}`,
    ),
    ``,
    `## Salary and tax`,
    link("In-hand salary calculator", "/calculators/take-home-salary", "CTC to monthly pay after PF, gratuity, professional tax and income tax"),
    link("Income tax calculator", "/calculators/income-tax", "old and new regime compared"),
    link("Zero tax salary calculator", "/calculators/zero-tax-salary", "how a salary can stay within the tax-free limit"),
    link("Old vs new regime break-even", "/tax-regime-break-even", "deductions needed for the old regime to win"),
    link("Form 16 explained", "/glossary/form-16", "Part A and Part B with a sample"),
    link("CTC vs in-hand salary", "/blog/ctc-vs-in-hand-salary", "each deduction with a worked example"),
    ``,
    `## Rate histories`,
    link("RBI repo rate history", "/research/rbi-repo-rate-history", "changes by date"),
    link("EPF interest rate history", "/research/epf-rate-history", "rate by year"),
    link("PPF interest rate history", "/research/ppf-rate-history", "rate by period"),
    link("Income tax slab history", "/research/income-tax-slabs-history", "slabs by financial year"),
    ``,
    `## IPOs in India`,
    link("IPO calendar", "/ipos", "open, upcoming and listed issues"),
    link("Upcoming IPOs", "/ipos/upcoming-ipo", "issues with confirmed dates"),
    link("Upcoming IPOs in 2027", "/ipos/upcoming-ipo-2027", "companies that have filed or are expected to file"),
    link("IPO allotment status", "/ipos/ipo-allotment-status", "how to check on BSE, NSE and registrar sites"),
    link("IPO GMP guide", "/ipos/ipo-gmp-today", "what grey market premium means and its limits"),
    ``,
    `## All calculators`,
    ...live.map((c) => link(c.title, `/calculators/${c.slug}`, c.blurb)),
    ``,
    `## Topic pages`,
    link("Investing", "/investing", "SIP, mutual funds and goals"),
    link("Income tax", "/income-tax", "tax by salary"),
    link("Loans", "/loans", "EMI and eligibility"),
    link("Savings", "/savings", "FD, PPF and post office schemes"),
    link("Retirement", "/retirement", "EPF, NPS and withdrawals"),
    link("Credit score", "/credit-score", "how scores work"),
    link("Comparisons", "/comparisons", "two options side by side"),
    link("Glossary", "/glossary", `${GLOSSARY.length} finance terms`),
    ``,
    `## How the site works`,
    link("Methodology", "/methodology", "formulas and assumptions"),
    link("Sources", "/sources", "official sources used"),
    link("Corrections", "/corrections", "errors found and fixed"),
    link("Editorial standards", "/editorial-standards", "how pages are written"),
    link("Author", `/authors/${site.author.slug}`, `${site.author.fullName}, ${site.author.role}`),
    ``,
    `## Optional`,
    link("Full reference", "/llms-full.txt", "calculators, guides and glossary with summaries"),
    link("Guides", "/blog", `${indexablePosts.length} articles`),
    link("Free widgets", "/widgets", "calculators that can be embedded on another site"),
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=86400, s-maxage=86400",
    },
  });
}
