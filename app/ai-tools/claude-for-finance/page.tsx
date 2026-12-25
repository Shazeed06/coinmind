import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import AiGuidePage, { GuideH2, PromptBox } from "@/components/AiGuidePage";

const slug = "claude-for-finance";
const title = "How to Use Claude for Personal Finance: 5 Prompts";
const description =
  "Use Claude to sort spending, plan a SIP, compare tax regimes or weigh a loan prepayment. Five prompts to copy, and what never to share with an AI tool.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  keywords: [
    "claude for personal finance", "how to use claude for finance", "claude ai financial advisor",
    "claude for budgeting", "claude for investing", "claude money management",
    "ai for financial decisions", "claude financial planning prompts", "claude for taxes",
  ],
  alternates: { canonical: `/ai-tools/${slug}` },
  openGraph: {
    type: "article", url: `${site.url}/ai-tools/${slug}`, siteName: site.name, locale: "en_IN",
    title: { absolute: title }, description,
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: title }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/opengraph-image.png"] },
};

const faqs = [
  { q: "Can Claude give financial advice?", a: "No. Claude is a general AI assistant and not a SEBI-registered adviser. It can explain a term, lay out options and show the steps in a sum. It can also be wrong, so check the figures and speak to a registered adviser before a large decision." },
  { q: "Is it safe to share my bank statement with Claude?", a: "Remove your name, account number, card number, PAN and Aadhaar first. Amounts, categories and dates are enough for a budget. Read Anthropic's privacy settings to see whether your chats may be used for training." },
  { q: "Do I need a paid Claude plan for this?", a: "The free plan is enough to try the prompts on this page. Pro costs $20 a month, about ₹1,860 before GST and card charges, and raises the usage limit, which helps with long documents." },
];

const sources = [
  { label: "Anthropic: Claude plans and pricing (checked 24 December 2026)", href: "https://claude.com/pricing" },
];

export default function Page() {
  return (
    <AiGuidePage
      slug={slug}
      eyebrow="AI for money"
      title={title}
      intro="Claude can sort a month of spending, show the steps in a SIP estimate, compare tax regimes and lay out both sides of a loan decision. It does not know today's rates unless you give them, and it can get a sum wrong. Use the five prompts below, then check each figure with a calculator."
      date="2026-12-24"
      faqs={faqs}
      sources={sources}
      financeDisclaimer
    >
      <section>
        <GuideH2>1. Sort your spending and build a budget</GuideH2>
        <p className="mt-4 leading-relaxed text-ink-soft">
          Paste a month of expenses without names or account numbers. Claude can group them, show each group as a share of your income and suggest a split such as 50/30/20. If something was a one-off, say so and ask it to redo the table.
        </p>
        <PromptBox prompt={`Here are my expenses for last month (amounts only, no account details):\n[paste your expenses — e.g. Rent 25000, Groceries 9000, Dining 6000, Fuel 3500, EMI 18000, Subscriptions 1200, ...]\n\nMy monthly take-home income is ₹[amount].\n\n1. Group these into clear categories and show the % of income each takes.\n2. Point out the 3 categories where I'm likely overspending.\n3. Build me a realistic monthly budget using the 50/30/20 rule, adjusted to my real fixed costs.\n4. Suggest one specific change that would free up the most money.\nKeep it concise and use a table.`} />
        <p className="mt-4 text-sm text-ink-soft">
          Then size the savings you free up with the{" "}
          <Link href="/tools/budget-planner" className="font-semibold text-brand hover:underline">budget planner</Link> or an{" "}
          <Link href="/calculators/goal-emergency-fund" className="font-semibold text-brand hover:underline">emergency-fund calculator</Link>.
        </p>
      </section>

      <section>
        <GuideH2>2. Plan your investments and retirement</GuideH2>
        <p className="mt-4 leading-relaxed text-ink-soft">
          Give your age, monthly amount and goal. Ask for the result at two or three return rates and not only one, because no return is certain. At 12% a year, ₹10,000 a month for 20 years grows to about ₹1 crore. At 8%, it is about ₹59 lakh.
        </p>
        <PromptBox prompt={`I'm [age], I can invest ₹[amount]/month, and I want to retire at [age] / build a corpus of ₹[amount].\n\n1. Suggest a simple asset allocation (equity / debt / gold) for my age and horizon, and why.\n2. Estimate the corpus I'd reach at 8%, 10% and 12% a year, and say that none of these is certain.\n3. Show how much more I'd have if I stepped up the SIP 10% a year.\n4. List the risks I should plan for.\nAssume Indian products (equity mutual fund SIP, PPF, NPS) and show the maths.`} />
        <p className="mt-4 text-sm text-ink-soft">
          Check its figures against the{" "}
          <Link href="/calculators/sip" className="font-semibold text-brand hover:underline">SIP calculator</Link>,{" "}
          <Link href="/calculators/retirement" className="font-semibold text-brand hover:underline">retirement calculator</Link> and{" "}
          <Link href="/calculators/step-up-sip" className="font-semibold text-brand hover:underline">step-up SIP calculator</Link>.
        </p>
      </section>

      <section>
        <GuideH2>3. Compare two money choices</GuideH2>
        <p className="mt-4 leading-relaxed text-ink-soft">
          Claude can set two choices side by side, such as prepaying a home loan or investing the same money. Ask for the break-even point, which is the return at which both choices give the same result. That tells you more than a yes or no.
        </p>
        <PromptBox prompt={`Help me decide: should I prepay my home loan or invest the surplus?\n\nMy details:\n- Outstanding loan: ₹[amount] at [rate]% for [years] left\n- Monthly surplus I can use: ₹[amount]\n- I'm in the [old/new] tax regime\n\n1. Compare prepaying vs investing that surplus in an equity SIP (assume ~11% return), after tax.\n2. Factor in the home-loan interest deduction if it applies.\n3. Give me the break-even return — above which investing wins.\n4. List what would change the answer for my situation.`} />
        <p className="mt-4 text-sm text-ink-soft">
          Then verify with the{" "}
          <Link href="/comparisons/loan-prepayment-vs-investing" className="font-semibold text-brand hover:underline">prepay vs invest comparison</Link> and{" "}
          <Link href="/calculators/rent-vs-buy" className="font-semibold text-brand hover:underline">rent vs buy calculator</Link>.
        </p>
      </section>

      <section>
        <GuideH2>4. Compare the new and old tax regimes</GuideH2>
        <p className="mt-4 leading-relaxed text-ink-soft">
          Put the current slabs in your prompt, because an AI tool may use old ones. For FY 2026-27, the new regime charges no tax up to ₹12 lakh of taxable income, or ₹12.75 lakh of salary after the ₹75,000 standard deduction. Most deductions, such as 80C and HRA, count only in the old regime.
        </p>
        <PromptBox prompt={`I earn ₹[annual CTC] a year in India, FY 2026-27. My deductions: 80C ₹[amount], 80D ₹[amount], HRA/rent ₹[amount], home-loan interest ₹[amount].\n\nNew regime slabs: 0-4 lakh nil, 4-8 lakh 5%, 8-12 lakh 10%, 12-16 lakh 15%, 16-20 lakh 20%, 20-24 lakh 25%, above 24 lakh 30%. Standard deduction ₹75,000. Rebate makes tax nil up to ₹12 lakh taxable income, with marginal relief. Cess 4%.\n\n1. Compare my tax under the new vs old regime, step by step with the slabs and the Section 87A rebate.\n2. Tell me which regime saves more and by how much.\n3. If I'm in the old regime, suggest the most efficient way to use any 80C headroom I have left.\nShow the maths and keep it simple.`} />
        <p className="mt-4 text-sm text-ink-soft">
          Confirm the figure with the{" "}
          <Link href="/calculators/income-tax" className="font-semibold text-brand hover:underline">income tax calculator</Link> and the{" "}
          <Link href="/tax-regime-break-even" className="font-semibold text-brand hover:underline">old vs new break-even</Link>.
        </p>
      </section>

      <section>
        <GuideH2>5. Set up a monthly money tracker</GuideH2>
        <p className="mt-4 leading-relaxed text-ink-soft">
          Ask Claude to design a simple sheet for income, spending, investments and loans, with a short monthly checklist. You can fill it in yourself, so no bank login is shared.
        </p>
        <PromptBox prompt={`I want to build a simple personal finance tracker I can reuse every month.\n\n1. Design a spreadsheet structure (sheets + columns) for income, expenses, investments and net worth.\n2. Give me a monthly review checklist you'll run each time I paste my latest numbers.\n3. Define a simple "financial health score" (0 to 100) from savings rate, emergency fund, debt and investing, and how to calculate it.\n4. Produce a template monthly report I can fill in.\nKeep it beginner-friendly and India-aware (SIP, PPF, EPF).`} />
        <p className="mt-4 text-sm text-ink-soft">
          Claude can also read files and other services through a connection standard called MCP. Read{" "}
          <Link href="/ai-tools/what-is-mcp" className="font-semibold text-brand hover:underline">what MCP is</Link> and its risks before you connect anything with financial data.
        </p>
      </section>

      <section>
        <GuideH2>What to check before you trust the answer</GuideH2>
        <ul className="mt-4 space-y-2.5 text-ink-soft">
          <li className="flex gap-2.5"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" /><span><strong className="text-ink">Rates and slabs:</strong> give today&rsquo;s interest rate, tax slab or NAV yourself.</span></li>
          <li className="flex gap-2.5"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" /><span><strong className="text-ink">The steps:</strong> ask for the working, so you can see where a wrong number came in.</span></li>
          <li className="flex gap-2.5"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" /><span><strong className="text-ink">Assumptions:</strong> ask what it assumed about returns, inflation and tax.</span></li>
        </ul>
        <p className="mt-5 leading-relaxed text-ink-soft">
          More examples are in our <Link href="/finance-prompts" className="font-semibold text-brand hover:underline">finance prompts</Link>. For plans and limits, see the{" "}
          <Link href="/ai-tools/claude" className="font-semibold text-brand hover:underline">Claude price page</Link>.
        </p>
      </section>
    </AiGuidePage>
  );
}
