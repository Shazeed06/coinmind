// Full-length, original news explainers with article bodies.
//
// These replace the old headline-only `news` array in lib/data.ts as the source
// for /news and the new /news/[slug] detail pages. Every item is an evergreen,
// plain-English explainer written for an Indian reader, no live auto-fetch
// pipeline, so nothing here claims to be breaking or "updated today".
//
// Body content is markdown rendered by components/ArticleMarkdown.tsx
// (## / ### headings, paragraphs, **bold**, [links](/path), pipe tables,
// and - bullet lists). Do NOT use triple-backtick code fences here.

export type NewsArticle = {
  slug: string;
  title: string;
  summary: string;
  category: "Finance" | "AI";
  source: string;
  tag: string;
  date: string; // e.g. "Sep 3, 2026"
  readMinutes: number;
  keywords: string[];
  bodyMarkdown: string;
  faq: { q: string; a: string }[];
};

export const newsArticles: NewsArticle[] = [
  {
    slug: "rbi-repo-rate-pause-emi-fd-impact",
    title: "What an RBI repo rate pause means for your EMI and FD",
    summary:
      "In a repo rate pause, a repo-linked home loan EMI stays the same at the next reset and FD rates usually level off. The last pause ended on 7 October 2026.",
    category: "Finance",
    source: "Market wire",
    tag: "Rates",
    date: "Sep 3, 2026",
    readMinutes: 3,
    keywords: [
      "rbi repo rate pause",
      "repo rate unchanged meaning",
      "repo rate pause emi",
      "fd rates when repo rate unchanged",
      "eblr reset",
    ],
    bodyMarkdown:
      "**Updated 24 December 2026.**\n\nThe pause this article first described is over. The RBI raised the repo rate from 5.25 percent to 5.50 percent on 7 October 2026 and to 6.00 percent on 4 December 2026. For the current effect on your money, read [what the December 2026 repo rate means for EMIs and FDs](/blog/rbi-repo-rate-december-2026-emi-fd-impact).\n\nA repo rate pause means the RBI keeps its lending rate to banks unchanged at a policy meeting. A home loan linked to the repo rate keeps the same rate at its next reset, unless the bank changes your risk premium. Fixed deposit rates usually level off, but each bank still sets its own rates.\n\n## What the RBI did in 2026\n\nThe repo rate stayed at 5.25 percent through the February, April, June and August 2026 meetings. It then rose twice.\n\n| Meeting | Repo rate | Change |\n|---|---|---|\n| February to August 2026 | 5.25 percent | None (pause) |\n| 7 October 2026 | 5.50 percent | Up 0.25 points |\n| 4 December 2026 | 6.00 percent | Up 0.50 points |\n\nThe next decision is due on 5 February 2027. Earlier changes are in our [RBI repo rate history](/research/rbi-repo-rate-history).\n\n## What happens to your home loan EMI in a pause\n\nBanks have linked new floating-rate home loans to an outside benchmark since October 2019, usually the repo rate. The loan rate is the repo rate plus the bank's spread. The spread includes a charge for your credit risk.\n\nA pause keeps the repo part the same. The RBI requires these loans to reset at least once every three months, so an earlier rate change can still reach you during a pause if your reset date has not come yet.\n\n| Loan type | What a pause does |\n|---|---|\n| Repo-linked (EBLR) | Rate stays the same at the next reset |\n| MCLR-linked | Depends on the bank's own MCLR and your yearly or half-yearly reset |\n| Base rate or BPLR | Depends on the bank's own review |\n| Fixed rate | No change during the fixed period |\n\n## What happens to FD rates in a pause\n\nAn existing fixed deposit keeps its rate until it matures, whatever the RBI does. A pause only affects new deposits and renewals. Banks may still raise or cut FD rates during a pause because they compete for deposits.\n\nA pause does not tell you which way rates will move next. The 2026 pause was followed by two increases. Splitting money across one, two and three-year deposits means you do not depend on one guess. Compare payouts in the [FD calculator](/calculators/fd).\n\n## How to use a pause if you have a loan\n\n- **Check your benchmark.** Your loan statement shows whether the loan follows the repo rate, MCLR or the base rate. Ask the bank what it charges to move an older loan to the repo rate.\n- **Compare your rate.** Look at what the same bank offers new borrowers with a similar credit score. If the gap is large, ask for a lower spread.\n- **Think about prepaying.** On a Rs 50 lakh loan at 8.5 percent for 20 years, the EMI is Rs 43,391. Paying one extra EMI each year closes the loan about 3 years and 3 months early and saves about Rs 10.3 lakh in interest.\n\nTest your own loan in the [EMI calculator](/calculators/emi) or see how [prepayment compares with investing](/comparisons/loan-prepayment-vs-investing).\n\n## What a rate change costs when a pause ends\n\nOn a Rs 50 lakh loan with 20 years left, a rise of 0.25 points adds about Rs 790 a month at rates near 8.5 percent. The two 2026 increases add up to 0.75 points. Going from 8 percent to 8.75 percent takes the EMI from Rs 41,822 to Rs 44,186, or Rs 2,364 more each month.\n\n## Disclaimer\n\nThis article is for general education and is not financial advice. Rates, spreads and reset dates differ by lender. Check the current terms with your bank before you act.",
    faq: [
      {
        q: "Can my bank raise my loan rate during a repo rate pause?",
        a: "It can change the spread it offers to new borrowers at any time. For an existing repo-linked loan, the credit risk part can change if your credit profile changes. The benchmark part stays the same while the repo rate is unchanged.",
      },
      {
        q: "Do senior citizens still get a higher FD rate in a pause?",
        a: "Yes. Most banks pay senior citizens extra, often 0.50 points above the regular rate. Each bank sets this margin itself, and it does not depend on the RBI decision.",
      },
      {
        q: "Should I change my SIP because of an RBI decision?",
        a: "A policy decision alone does not change what a long-term SIP is for. Review a SIP when your goal, income or time horizon changes.",
      },
      {
        q: "Can I ask for a higher EMI instead of a longer loan?",
        a: "Yes. When the rate resets, RBI rules say the lender must give you a choice between a higher EMI, a longer tenure or a mix of both. The new tenure must not lead to unpaid interest being added to the loan.",
      },
    ],
  },
  {
    slug: "new-ai-model-reasoning-benchmarks",
    title: "AI reasoning benchmarks explained: what the scores mean",
    summary:
      "An AI reasoning benchmark scores a model on maths, coding or science problems. See what the score means, what it misses and how to test a model yourself.",
    category: "AI",
    source: "Tech desk",
    tag: "Models",
    date: "Sep 2, 2026",
    readMinutes: 5,
    keywords: [
      "ai reasoning benchmarks",
      "ai benchmark meaning",
      "ai model comparison",
      "how to test an ai model",
      "llm benchmarks explained",
    ],
    bodyMarkdown:
      "**Updated 24 December 2026.**\n\nAn AI reasoning benchmark is a fixed set of maths, coding or science problems with known answers. The score is the share a model gets right. A high score shows skill on that test, not on your work. Before you pay for a model, try it on ten to twenty tasks of your own.\n\n## What a reasoning benchmark measures\n\nA benchmark is a fixed set of problems with known answers. The model attempts them, and the score is the percentage it gets right. The common types are:\n\n- **Mathematics sets**, which run from school-level word problems to competition mathematics. These test multi-step symbolic reasoning where a single arithmetic slip ruins the answer.\n- **Coding sets**, which ask the model to write functions that must pass hidden test cases, or to resolve real issues from open-source repositories.\n- **Graduate-level knowledge sets**, which pose expert questions in physics, biology and chemistry that are deliberately hard to answer by pattern-matching alone.\n- **Agentic and tool-use sets**, which score whether a model can complete a task requiring several actions in sequence rather than a single response.\n\nThe last category is the most commercially relevant and the newest. A model that answers well but cannot chain five steps together without losing the plot is not much use for automating real work.\n\n## Why the headline number deserves scepticism\n\nBenchmark scores are real, but they are not the whole story. Four caveats matter:\n\n**Contamination.** If benchmark problems leaked into training data, the model may be recalling rather than reasoning. Labs test for this, but the internet is large and the checks are imperfect.\n\n**Scaffolding.** The same model can score very differently depending on how many attempts it gets, whether it can use tools, and how much it is allowed to think before answering. Comparisons are only meaningful when the setup is identical, and it often is not.\n\n**Saturation.** Once every serious model scores above 90 percent on a benchmark, the remaining gap is noise and edge cases. A harder test is then needed to tell the models apart.\n\n**Relevance.** Competition mathematics is a poor proxy for drafting a client email, summarising a 60-page policy document, or explaining a tax rule correctly. The benchmark that matters is your own work.\n\n## What is a reasoning model?\n\nA reasoning model spends more effort on a hard problem before it answers. Rather than producing tokens at a fixed rate, a reasoning model can work through intermediate steps internally, check itself, and revise before committing to an answer.\n\nThis is why the gains have been concentrated in mathematics, coding and structured logic: domains where a verifiable intermediate step exists. It is also why the gains are smaller in taste-dependent work like creative writing, where there is nothing to check against.\n\nThe trade-off is cost and latency. A model that thinks longer costs more per query and takes longer to reply. Most providers now expose this as a dial, letting you pay for more deliberation only when the task warrants it.\n\n| Task type | Benefit from a reasoning model | Worth the extra cost? |\n|---|---|---|\n| Multi-step maths, finance calculations | Large | Usually yes |\n| Debugging code across several files | Large | Usually yes |\n| Analysing a long document for contradictions | Moderate to large | Often |\n| Drafting an email or social post | Minimal | No |\n| Summarising an article | Minimal | No |\n| Translating between languages | Minimal | No |\n\n## Do you need the newest AI model?\n\nOften you do not. AI companies regularly release smaller, cheaper versions of their best models, and free plans get better over time. Models you can download, called open-weight models, add more low-cost choices. Read our comparison of [open-source and paid AI tools](/news/open-source-ai-tools-narrow-the-gap).\n\nPay for a top model only if it does a task you need that the free ones fail.\n\n## How to evaluate a model for your own work\n\nMake a small test from your own work. It tells you more than a public score.\n\n1. Collect ten to twenty real tasks you actually do: a document you had to summarise, a spreadsheet formula you needed, an email you had to write, a bug you had to fix.\n2. Write down what a good answer looks like for each, before you test anything.\n3. Run the same prompts through two or three candidate models without changing a word.\n4. Score the outputs yourself against your own criteria, not against how impressive they sound.\n5. Re-run the set whenever you consider switching or upgrading.\n\n## Where models still fail\n\nA high benchmark score does not remove these problems:\n\n- **Confident errors.** A wrong answer is delivered in exactly the same tone as a right one. There is no built-in signal of uncertainty you can rely on.\n- **Recency.** Training data has a cutoff. Anything about a rule that changed last month is unreliable unless the model can search.\n- **Arithmetic on your data.** Models can reason about a calculation and still mis-add. For anything involving your actual money, use a calculator, not a chatbot.\n- **Indian specificity.** Tax slabs, scheme rules and state rules change often, so check any answer about them against an official source.\n\nFor tax questions, use a model to understand a rule and use the [income tax calculator](/calculators/income-tax) for the amount.\n\n## A note on model versions\n\nOne practical annoyance deserves mention. Providers frequently update a model behind the same product name, so the assistant you used last month may not be the one answering today. Outputs can shift in tone, length and even accuracy without any announcement you would notice.\n\nIf you have built a workflow that depends on consistent behaviour (a prompt that produces a specific format, a script that parses the reply), pin to a versioned model identifier through the API rather than relying on the consumer app. Consumer interfaces are optimised for the average user, not for reproducibility.\n\nFor everyone else the implication is simpler: if an AI tool suddenly seems worse or better at something you do regularly, the model probably changed. Re-run your private test set before concluding that you imagined it, and before switching providers on the strength of one bad week.\n\n## Disclaimer\n\nThis article is for educational purposes and describes general trends rather than specific product recommendations. Model capabilities, benchmark results and pricing change frequently. Verify current details on official provider documentation before making a purchasing decision, and never rely on AI output for financial, legal or medical decisions without independent verification.",
    faq: [
      {
        q: "What are agentic benchmarks?",
        a: "They score whether a model can complete a multi-step task using tools, such as browsing, running code or editing files, rather than producing a single response. They are the closest proxy available for whether a model can automate real work.",
      },
      {
        q: "Who runs AI benchmarks?",
        a: "Universities, independent groups and the AI companies themselves. A score published by the company that made the model is worth checking against an independent test.",
      },
      {
        q: "Why do two websites show different scores for one model?",
        a: "They may use different settings, such as more attempts, longer thinking time or tools like code and search. Compare scores only when the test setup is the same.",
      },
    ],
  },
  {
    slug: "nifty-sensex-moves-what-it-means-for-sips",
    title: "Why the Nifty and Sensex move, and what it means for SIPs",
    summary:
      "Profits, interest rates, foreign money and news move the Nifty and Sensex. See how a SIP works when prices fall, with an example, and when to review it.",
    category: "Finance",
    source: "Market wire",
    tag: "Markets",
    date: "Sep 1, 2026",
    readMinutes: 5,
    keywords: [
      "why nifty and sensex move",
      "why stock market falls",
      "sip when market falls",
      "rupee cost averaging example",
      "nifty vs sensex",
    ],
    bodyMarkdown:
      "**Updated 24 December 2026.**\n\nThe Nifty and Sensex move because of company profits, interest rates, foreign investor money, the rupee, oil prices and news. A SIP invests a fixed amount each month, so it buys more units when prices fall and fewer when they rise. Daily moves in the index are rarely a reason to stop a long-term SIP.\n\n## What the Nifty and Sensex actually are\n\nThe Sensex is a basket of 30 large companies listed on the BSE. The Nifty 50 is a basket of 50 large companies listed on the NSE. Both are weighted by free-float market capitalisation, meaning the largest companies with the most freely tradable shares move the index most.\n\nTwo consequences follow. First, the indices are concentrated: a handful of heavyweight financial, IT and energy names drive a disproportionate share of the movement. Second, they do not cover the whole market. Mid-cap and small-cap shares can move in a different direction on the same day.\n\n## The five forces that move the indices\n\n**Corporate earnings.** Ultimately a share is a claim on a company's future profits. Quarterly results, and more importantly the guidance management gives about the next few quarters, are the most fundamental driver. Earnings season produces the most justified moves.\n\n**Interest rates and bond yields.** When bond yields rise, the risk-free return available without owning equity goes up, and equities have to compete. Higher yields also raise the discount rate applied to future profits, which mathematically reduces what those profits are worth today. This is why the market reacts to central bank meetings in India and abroad.\n\n**Foreign portfolio flows.** Foreign institutional investors move large sums in and out of Indian equities based on global risk appetite, currency expectations and relative valuations. Sustained FPI selling can push the indices down even when domestic fundamentals are fine. Domestic institutional buying, much of it funded by monthly SIP inflows, has increasingly acted as a counterweight.\n\n**Currency and commodities.** The rupee's level affects importers, exporters and foreign investors' returns. Crude oil prices matter disproportionately to India because of the import bill, feeding into inflation, the fiscal position and margins across sectors.\n\n**Sentiment and positioning.** Elections, geopolitical events, global market moves overnight and simple crowd psychology can move the indices several percent with no change in underlying fundamentals at all.\n\n| Driver | Typical time horizon | Should a SIP investor react? |\n|---|---|---|\n| Corporate earnings | Quarters to years | No: this is what you are buying |\n| Interest rate cycle | 1 to 3 years | No: cycles turn |\n| Foreign flows | Weeks to months | No |\n| Currency and crude | Months | No |\n| Sentiment and news | Days | No |\n\n## How a SIP works when prices rise and fall\n\nA systematic investment plan buys a fixed rupee amount at a fixed interval. When the index falls, the same Rs 10,000 buys more units. When it rises, it buys fewer. Over a full cycle this produces an average purchase price lower than the average market price, the mechanism known as rupee-cost averaging.\n\nA simple illustration. Suppose you invest Rs 10,000 a month and the NAV moves as follows:\n\n| Month | NAV (Rs) | Units bought |\n|---|---|---|\n| 1 | 100 | 100.0 |\n| 2 | 80 | 125.0 |\n| 3 | 70 | 142.9 |\n| 4 | 90 | 111.1 |\n| 5 | 110 | 90.9 |\n\nYou invested Rs 50,000 and hold 569.9 units. The average NAV across those five months was Rs 90, but your average cost was about Rs 87.7. The lower prices in months two and three gave you the extra units.\n\nBuying more units at lower prices does not guarantee a profit. If the price stays below your average cost, you still have a loss. Try different returns in the [SIP calculator](/calculators/sip), or compare [SIP with a lump sum](/comparisons/sip-vs-lumpsum).\n\n## When to change your SIP\n\nThese are good reasons to review a SIP:\n\n- **Your goal timeline changed.** Shares can stay down for years, so money you need within three years is at risk in an equity fund.\n- **Your allocation drifted.** If equity has run up and now makes up 80 percent of a portfolio you intended to be 60 percent equity, rebalance.\n- **The fund changed.** A change in mandate, a manager exit, or persistent underperformance against its own benchmark over three or more years is worth reviewing. One bad year is not.\n- **Your income changed.** A raise is a reason to step up the SIP amount. Many platforms let you set an automatic annual increase.\n\n## A note on index concentration\n\nBecause the Nifty and Sensex are weighted by size, a small group of very large companies dominates. If you hold an index fund, you own that concentration. That is a reasonable, low-cost way to own Indian equity, but it is worth knowing rather than assuming an index fund is automatically diversified across the whole economy.\n\nA flexi-cap or mid-cap fund can add companies outside the index. Check how many of the same shares the funds hold before you add one.\n\n## What a 25 percent fall means for a long-running SIP\n\nTake a person who has paid Rs 15,000 a month for twelve years when the market falls 25 percent. The value on the statement drops, but the number of units stays the same. If the NAV falls from Rs 100 to Rs 75, each new instalment buys 200 units and not 150, which is one third more.\n\nThe loss becomes final only if the units are sold at the lower price. How long a recovery takes is not known in advance, and the market has taken several years to recover from some past falls. That is why the time you have left matters more than the size of one fall.\n\n## Disclaimer\n\nThis article is for educational purposes only and is not investment advice. Past market behaviour does not predict future returns, and all figures used are illustrative. Equity investments carry risk of capital loss. Consult a SEBI-registered investment adviser before making investment decisions.",
    faq: [
      {
        q: "What is the difference between the Nifty and the Sensex?",
        a: "The Sensex tracks 30 large companies on the BSE. The Nifty 50 tracks 50 large companies on the NSE. The two usually move in the same direction because they share many of the largest companies.",
      },
      {
        q: "Can I pause a SIP and restart it later?",
        a: "Yes. Many fund houses and apps let you pause a SIP for a few months. The units you already hold stay invested.",
      },
      {
        q: "What happens if a SIP instalment fails?",
        a: "The fund buys no units for that month. Your bank may charge a fee for the failed debit, and the fund house may cancel the SIP after several failures in a row.",
      },
      {
        q: "Is an index fund fully diversified?",
        a: "It spreads money across 30 or 50 large companies, but the biggest ones carry the most weight. It does not include smaller companies.",
      },
    ],
  },
  {
    slug: "ai-agents-move-into-real-workplaces",
    title: "AI agents at work: what they do well and where they fail",
    summary:
      "An AI agent completes a task in steps using tools, while a chatbot only answers. See which work tasks suit agents, why they fail and what to check first.",
    category: "AI",
    source: "Tech desk",
    tag: "Agents",
    date: "Aug 30, 2026",
    readMinutes: 5,
    keywords: [
      "ai agents at work",
      "what is an ai agent",
      "ai agent vs chatbot",
      "ai agents for small business india",
      "ai agent risks",
    ],
    bodyMarkdown:
      "**Updated 24 December 2026.**\n\nAn AI agent is software that completes a task in several steps, using tools such as email, a database or a browser. A chatbot only gives an answer. Agents work best on repeated tasks with clear rules and results that are easy to check. They are weak on long, unclear tasks, so a person should approve important actions.\n\n## What makes something an agent\n\nA chatbot responds. An agent acts. The practical difference comes down to four capabilities:\n\n- **Tool use.** The system can call software (search a database, run a query, send an email, update a record) rather than only producing text.\n- **Planning.** It can break a goal into steps and decide the order to do them in.\n- **Memory.** It can carry context across steps and, in better implementations, across sessions.\n- **Self-correction.** It can notice that a step failed and try a different approach rather than confidently reporting success.\n\nThe fourth is where most deployments still struggle. An agent that fails loudly is manageable. An agent that fails silently and reports completion is worse than no agent at all.\n\n## Which work tasks suit an AI agent\n\nGood tasks for an agent have four things in common: many similar cases, clear inputs, a clear finish and a cheap way to check the result.\n\n| Function | Typical agent task | Why it works |\n|---|---|---|\n| Customer support | Resolving tier-one tickets end to end, including lookups and refunds within policy | High volume, repetitive, clear rules, easy escalation path |\n| Finance operations | Invoice matching, expense flagging, reconciliation exceptions | Structured data, verifiable against source records |\n| Software engineering | Writing tests, fixing lint errors, drafting routine pull requests | Tests provide automatic verification |\n| Sales operations | Enriching CRM records, drafting follow-ups, summarising calls | Low cost of a mediocre draft, human reviews before sending |\n| Recruitment screening | First-pass CV sorting against explicit criteria | Volume is the bottleneck, though bias risk is real |\n| Internal knowledge | Answering policy questions from company documents with citations | Verifiable because sources are linked |\n\nAll of these results are easy to check. If checking the work takes as long as doing it, an agent saves little.\n\n## Why AI agents fail\n\nThese problems are common:\n\n**Long chains compound errors.** If each step is 95 percent reliable, a ten-step task succeeds only about 60 percent of the time. This is why serious implementations keep chains short and insert checkpoints.\n\n**Ambiguity is not handled well.** Agents perform poorly when the correct action depends on unstated context: an exception a colleague would know about, a client relationship that changes the answer, a rule that is written but not followed.\n\n**Too much access is risky.** An agent with write access to production systems can cause real damage quickly. A safer setup lets the agent read data and suggest an action, and a person approves any change.\n\n**Cost is not trivial.** A reasoning-heavy agent making dozens of model calls per task can be more expensive than the labour it replaces for low-volume work. The economics only work at scale.\n\n**Prompt injection is unsolved.** If an agent reads content from an email, a web page or a document, instructions hidden in that content can hijack its behaviour. This is the main reason to limit what an agent can access.\n\n## Which jobs AI agents may change\n\nAgents automate tasks, and most jobs are a mix of many tasks. No one can say for sure how many jobs will change or how fast.\n\nRoles composed almost entirely of routine, verifiable tasks are the most exposed: basic data entry, first-line ticket triage, routine document processing, simple bookkeeping. Roles that combine judgment, relationships, accountability and physical presence are far less exposed.\n\nWhen a first draft costs little, the skill that matters more is knowing whether the draft is right. Steps you can take:\n\n- Learn to direct and audit these systems rather than compete with them on production speed.\n- Deepen domain knowledge, because judging output correctly requires knowing the domain better than the model does.\n- Take on the parts of your work that involve accountability and relationships, which do not automate.\n- Try the tools on small, low-risk tasks.\n\n## What it means for Indian businesses\n\nA small business can use an agent to draft support replies, sort invoices or prepare reports, with a person checking the work.\n\nThe risks are equally concrete: data leaving the country, vendor lock-in, over-reliance on output nobody checks, and duties under India's data protection law. Most [DPDP Act duties start on 13 May 2027](/news/india-ai-regulation-dpdp-act-explained). Any deployment touching personal data needs a clear answer on where that data goes and who is accountable for it.\n\n## How to evaluate an agent deployment\n\nA reasonable checklist before committing:\n\n1. **Define done.** If you cannot state precisely what a successful output looks like, the agent cannot either.\n2. **Measure the baseline first.** Record how long the task takes humans and how often they get it wrong today. Without this, any claimed improvement is unverifiable.\n3. **Start read-only.** Let the agent propose actions for a few weeks before letting it take them.\n4. **Instrument everything.** Log every action, every input and every output. You will need this when something goes wrong.\n5. **Keep a human in the loop for anything irreversible.** Money movement, external communication and record deletion should never be fully automated.\n6. **Review monthly.** Agent performance drifts as underlying models, data and processes change.\n\n## Questions to ask a vendor\n\nA demo uses chosen examples, so ask about your own tasks:\n\n- What is the measured success rate on tasks like mine, and how was success defined?\n- What happens when the agent fails: does it stop and escalate, or does it report completion?\n- What permissions does it need, and can it run in a proposal-only mode first?\n- Where is my data processed and stored, and is it used to improve the vendor's models?\n- Can I see a full audit log of every action taken?\n- What is the cost per completed task at my expected volume, not per seat?\n\nThe cost question matters too. Seat-based pricing can look cheap while per-task compute costs make a high-volume deployment uneconomic, and that only becomes visible after rollout.\n\n## Disclaimer\n\nThis article is for educational purposes and describes general industry trends rather than specific product recommendations. Adoption outcomes vary widely by organisation. Any deployment involving personal or financial data should be reviewed for compliance with applicable Indian law, including the Digital Personal Data Protection Act, before going live.",
    faq: [
      {
        q: "Do I need to know coding to use an AI agent?",
        a: "Not always. Many office tools now include agents you set up in plain language. Connecting an agent to your own database or software usually needs a developer.",
      },
      {
        q: "Who is responsible if an AI agent makes a mistake?",
        a: "Usually the business that uses it. Check what the vendor contract says about errors, and keep a log of each action the agent takes.",
      },
    ],
  },
  {
    slug: "should-gold-be-part-of-your-portfolio",
    title: "How much gold should you hold in your portfolio?",
    summary:
      "Many investors keep 5 to 15 percent of their savings in gold. See why, how gold ETFs, coins, jewellery and gold bonds compare, and how each one is taxed.",
    category: "Finance",
    source: "Commodities",
    tag: "Commodities",
    date: "Aug 28, 2026",
    readMinutes: 3,
    keywords: [
      "how much gold in portfolio",
      "gold allocation percentage",
      "gold etf vs physical gold",
      "gold tax india",
      "digital gold risk",
    ],
    bodyMarkdown:
      "**Updated 24 December 2026.**\n\nMany investors keep between 5 and 15 percent of their savings in gold. Gold pays no interest or dividend, so it is held to spread risk and not for income. Count coins, ETFs and gold bonds in that share. Family jewellery also rises and falls with the gold price, even if you never plan to sell it.\n\n## Why a small share of gold can help\n\nGold and shares often move at different times. When shares fall and gold holds its value, you have something to sell that has not dropped as much. This only helps if you bring the mix back to your target from time to time.\n\nThere is no single correct share. Two limits explain the common range:\n\n- **Below about 5 percent,** a change in the gold price barely affects your total savings.\n- **Above about 15 percent,** a large part of your money earns no income and can go years without a gain.\n\n## Example of rebalancing gold\n\nSay you have Rs 10 lakh with a 10 percent target for gold. You hold Rs 1 lakh in gold and Rs 9 lakh in other assets. If gold rises 50 percent and the rest does not move, gold is worth Rs 1.5 lakh out of Rs 10.5 lakh, or 14.3 percent. Selling Rs 45,000 of gold brings it back to 10 percent.\n\n## Ways to own gold in India\n\n| Form | Main cost | Main point to check |\n|---|---|---|\n| Jewellery | Making charge plus 3 percent GST on the gold | The making charge is usually lost when you sell |\n| Coins and bars | Seller's premium plus 3 percent GST | Purity, hallmark and buy-back terms |\n| Gold ETF | Yearly expense ratio and brokerage | Needs a demat account |\n| Gold fund | Expense ratio, slightly higher than an ETF | No demat account needed |\n| Sovereign Gold Bond | Market price on the exchange | No new issue since February 2024 and few buyers and sellers |\n\nCompare the choices in detail in [gold bonds vs physical gold vs gold ETF](/blog/sgb-vs-physical-gold-vs-gold-etf). For today's price, see the [gold rate page](/gold-rate).\n\n## Is digital gold safe?\n\nOn 8 November 2025, SEBI warned the public that digital gold sold on online platforms is outside its rules. It is not a security or a regulated commodity derivative. If the platform fails, SEBI's investor protection does not apply. Gold ETFs and electronic gold receipts are the regulated options SEBI named.\n\n## How gold is taxed\n\n| What you sell | Long term after | Long-term tax |\n|---|---|---|\n| Listed gold ETF | 12 months | 12.5 percent |\n| Jewellery, coins, digital gold or a gold fund | 24 months | 12.5 percent |\n\nA sale before that period is taxed at your income tax slab rate. The long-term rate has no inflation adjustment, and cess is extra.\n\nGold bonds have their own rule. From 1 April 2026, only a person who bought the bond in the original issue and held it to maturity gets the tax-free gain. A buyer from the stock exchange pays capital gains tax. The 2.5 percent yearly interest is taxed at slab rates.\n\n## Risks of holding gold\n\n- The price can stay flat or fall for years.\n- The rupee price also depends on the dollar and on import duty, which has been 15 percent since 13 May 2026. A cut in duty would lower the Indian price.\n- Gold at home can be stolen, and a bank locker has a yearly fee.\n- Gold is a weak match for month-to-month inflation.\n\n## How to add gold step by step\n\n1. Decide your target share and write it down.\n2. Add up the gold you already own.\n3. Choose one form that suits you on cost and ease of selling.\n4. Spread the purchase over several months if you are worried about paying a high price.\n5. Check the share once a year and bring it back to target.\n\nYou can compare a single purchase with other assets in the [lumpsum calculator](/calculators/lumpsum), or read more in the [gold guide](/gold).\n\n## Disclaimer\n\nThis article is for general education and is not investment advice. Gold prices change daily and tax rules can change. Speak to a SEBI-registered adviser or a tax professional about your own case.",
    faq: [
      {
        q: "Can I still buy Sovereign Gold Bonds?",
        a: "The government has not issued new ones since February 2024. You can buy older bonds from other investors on the NSE or BSE through a demat account, but trading is thin.",
      },
      {
        q: "Can I take a loan against gold I hold?",
        a: "Yes. Banks and NBFCs lend against jewellery and some coins. The lender can auction the gold if you do not repay, so check the rate, the fees and the repayment date first.",
      },
      {
        q: "Do I get GST back when I sell gold?",
        a: "No. An individual who sells gold does not get back the 3 percent GST paid when buying it.",
      },
    ],
  },
  {
    slug: "open-source-ai-tools-narrow-the-gap",
    title: "Open-source AI vs paid AI tools: which do you need?",
    summary:
      "Open-source AI models can run on your own laptop, so private files stay with you. See which tasks they handle well, the cost and when paid tools help.",
    category: "AI",
    source: "Tech desk",
    tag: "Open source",
    date: "Aug 26, 2026",
    readMinutes: 6,
    keywords: [
      "open source ai vs paid ai",
      "open source ai models",
      "run ai locally on laptop",
      "free ai tools",
      "open weight model meaning",
    ],
    bodyMarkdown:
      "**Updated 24 December 2026.**\n\nOpen-source AI models can be downloaded and run on your own computer, so your files stay with you. They are good enough for many everyday jobs, such as drafting, summarising and turning speech into text. Paid tools are often easier to use and stronger on hard, multi-step problems. Many people can start with free tools.\n\n## What does open-source AI mean?\n\nPeople use three terms for different things:\n\n- **Open weights** means the trained model file is downloadable and you can run it yourself. This is what most people mean by open-source AI. The training data and code are usually not released.\n- **Open licence** varies considerably. Some models permit unrestricted commercial use; others restrict use above a revenue threshold or prohibit certain applications. Read the licence before building a business on one.\n- **Free to use** is different again. Many proprietary models offer generous free tiers without being open in any sense. You get access, not control.\n\nThe practical distinction is control. With open weights you can run the model on your own hardware or a hosting provider of your choice, which means your data never leaves infrastructure you selected. That is the strongest argument for open models in regulated or privacy-sensitive work.\n\n## Where open models are good enough today\n\n| Task | Open model verdict | Notes |\n|---|---|---|\n| Drafting and editing English text | Good enough | Quality difference is small for routine writing |\n| Summarising documents | Good enough | Reliable for structured content |\n| Code generation and debugging | Good enough | Strong coding models are widely available |\n| Mathematics and structured reasoning | Close | Top proprietary reasoning models still lead |\n| Image generation | Good enough | Open image models are highly capable and customisable |\n| Speech to text | Good enough | Open transcription models are excellent |\n| Hindi and regional Indian languages | Weaker | Mixed quality; test on your own text before relying on it |\n| Long, complex, multi-step reasoning | Weaker | Proprietary frontier models retain a real lead |\n| Reliable web search and citation | Weaker | Depends on the surrounding tooling, not the model |\n\nThese are general ratings, not test results. Models change often, so try one on your own work before you decide.\n\n## Three ways to use open-source AI\n\n**1. Hosted, through a provider.** Several services host open models and expose them through a chat interface or an API, often at a small fraction of proprietary pricing. This requires no technical skill and no hardware. Your data goes to the provider, so read their retention policy.\n\n**2. Locally on your own machine.** Desktop applications now make this genuinely approachable: install, download a model, and chat offline. A laptop with 16 GB of RAM can run useful mid-sized models; 8 GB will run smaller ones with reduced quality. Nothing leaves your device, which is the strongest privacy position available.\n\n**3. Self-hosted on a server.** For a business that needs open models integrated into internal systems with data staying under its own control, deploying on a cloud instance is the standard approach. This needs real technical capability and the cost of the instance often exceeds API pricing at small scale.\n\nFor most individuals, option one or two covers everything.\n\n## What laptop you need to run AI locally\n\n- A small model of a few billion parameters will run on most modern laptops and handles simple summarising, rewriting and question answering acceptably.\n- A mid-sized model needs roughly 16 GB of memory to run comfortably at usable speed, and delivers noticeably better quality.\n- A large model approaching the quality of a proprietary flagship generally needs a costly graphics card with a lot of memory.\n\nQuantisation, compressing model weights to lower precision, is what makes local running practical. It reduces memory requirements substantially at a modest quality cost, and it is the reason a consumer laptop can run anything useful at all.\n\nIf you already own a suitable laptop, a free online plan plus a local model for private files may cover what you need without a subscription.\n\n## Privacy and India's data protection law\n\nUnder India's Digital Personal Data Protection framework, an organisation handling personal data carries obligations regardless of which vendor processes it. Most of these [duties start on 13 May 2027](/news/india-ai-regulation-dpdp-act-explained).\n\nRunning an open model on your own computer keeps the data with you. You still have to protect it, use it only for its purpose and delete it on time. For a chartered accountant reviewing client documents, a clinic handling patient notes, or a law firm processing case files, this is frequently the deciding factor rather than cost.\n\nFor individuals the same logic applies to bank statements, salary slips and identity documents. The safest default is simple: anything you would not email to a stranger should not go into a hosted AI service.\n\n## Where paid AI tools are stronger\n\n- **Peak capability** on the hardest reasoning tasks still belongs to proprietary frontier models.\n- **Integrated tooling** (reliable web search, code execution, document handling, image understanding in one interface) is more polished and requires no assembly.\n- **Indian language quality** is generally better, particularly for Hindi output that stays in Hindi rather than drifting into English.\n- **Reliability and support** matter for a business. A hosted service with an uptime commitment is a different proposition from a model you maintain yourself.\n\n## A sensible setup for most people\n\n1. Use the free tier of one major proprietary assistant for general questions, Indian-context queries and Hindi work.\n2. Install a local open model for anything involving personal, financial or client data.\n3. Use an open transcription model for audio, since quality is excellent and files are often sensitive.\n4. Pay for a subscription only after you have identified a specific recurring task where the free options measurably fail.\n5. Check again every six months, because both free and paid tools change.\n\n## What open-source AI costs to run\n\n| Approach | Upfront cost | Ongoing cost | Practical for |\n|---|---|---|---|\n| Local on an existing laptop | Nothing | Electricity only | Individuals, private documents |\n| Local on a new machine with a GPU | Substantial hardware spend | Electricity | Heavy daily users, developers |\n| Hosted open model via a provider | Nothing | Per-token, typically a fraction of proprietary rates | Small businesses, variable volume |\n| Self-hosted on a cloud GPU instance | Setup time | Hourly instance cost, which runs whether you use it or not | Teams with steady volume and privacy needs |\n\nThe trap is the last row. A cloud GPU instance billed by the hour is expensive if it sits idle. Self-hosting is justified by data control and predictable high volume, rarely by cost alone at small scale.\n\n## Disclaimer\n\nThis article is for educational purposes and describes general capability trends rather than endorsing specific products. Model quality, licence terms and hardware requirements change frequently. Verify licence conditions before commercial use, and ensure any handling of personal data complies with applicable Indian law.",
    faq: [
      {
        q: "Can I use open-source AI models for business?",
        a: "It depends on the licence. Some allow any business use. Others limit large companies or ban certain uses. Read the licence before you build a product on one.",
      },
      {
        q: "Does a local AI model need the internet?",
        a: "Only to download the model and its updates. After that it can work offline, but it will not know recent news or rules.",
      },
      {
        q: "How much storage does a local AI model need?",
        a: "Small models take a few gigabytes. Larger ones can take tens of gigabytes. The download page shows the exact size.",
      },
    ],
  },
  {
    slug: "rbi-repo-rate-2026-transmission-explained",
    title: "How long an RBI repo rate change takes to reach your EMI",
    summary:
      "A repo rate change reaches a repo-linked home loan at its next reset, within three months. MCLR loans take 6 to 12 months and existing FDs do not change.",
    category: "Finance",
    source: "Market wire",
    tag: "Policy",
    date: "Sep 3, 2026",
    readMinutes: 3,
    keywords: [
      "how long repo rate change takes to affect emi",
      "monetary policy transmission india",
      "repo rate 2026",
      "eblr reset period",
      "basis points explained",
    ],
    bodyMarkdown:
      "**Updated 24 December 2026.**\n\nA change in the RBI repo rate reaches a repo-linked home loan at its next reset date, which must come at least once every three months. MCLR loans usually wait for a 6 or 12-month reset. Existing fixed deposits do not change at all. Debt fund prices react the same day.\n\nThe repo rate is 6.00 percent after the RBI raised it on 7 October 2026 (to 5.50 percent) and on 4 December 2026. It had been 5.25 percent since December 2025. A borrower whose quarterly reset falls in January or February 2027 may see both increases at once.\n\n## When each rate moves after an RBI decision\n\n| What you hold | When it changes |\n|---|---|\n| Debt mutual funds | Same day, as bond prices move |\n| New loan offers | Days to weeks |\n| Repo-linked floating loan | Next reset, within three months |\n| New FD rates | Weeks to months, at the bank's choice |\n| MCLR-linked loan | Next reset, often 6 or 12 months |\n| Existing FD or fixed-rate loan | No change until it ends |\n\n## What 25 basis points means in rupees\n\nA basis point is one hundredth of a percentage point, so 25 basis points is 0.25 percent. This table shows the rise in EMI when a 20-year loan goes from 8.50 percent to 8.75 percent.\n\n| Loan | Extra EMI a month | Extra interest over 20 years |\n|---|---|---|\n| Rs 25 lakh | Rs 397 | Rs 0.95 lakh |\n| Rs 50 lakh | Rs 794 | Rs 1.91 lakh |\n| Rs 75 lakh | Rs 1,192 | Rs 2.86 lakh |\n| Rs 1 crore | Rs 1,589 | Rs 3.81 lakh |\n\nEnter your own balance and remaining years in the [EMI calculator](/calculators/emi).\n\n## Why your loan rate may not move by the full amount\n\nYour loan rate has a benchmark and a spread. Only the benchmark follows the RBI. Three things can change the result:\n\n- **MCLR follows the bank's own cost of funds.** It moves later and often by less than the repo rate.\n- **The risk part of the spread can change** if your credit profile changes.\n- **Fixed-rate loans do not follow the repo rate** until the fixed period ends.\n\n## Why FD rates move at a different speed\n\nNo rule ties deposit rates to the repo rate. A bank raises FD rates when it needs deposits and cuts them when it does not. That is why two banks can pay different rates in the same week. Your existing deposit keeps its booked rate until maturity.\n\nIf you plan to break an old FD for a higher rate, subtract the penalty for early withdrawal first. Compare both outcomes in the [FD calculator](/calculators/fd).\n\n## EMI or tenure: which one your bank changes\n\nWhen a floating rate rises, many banks keep the EMI the same and add months to the loan. That feels easier but costs more interest. RBI rules require the lender to tell you the effect of a reset and let you choose a higher EMI, a longer tenure or a mix. You can also repay part or all of the loan. Floating-rate loans to individuals for non-business use carry no prepayment charge.\n\nWhen rates fall, keeping the EMI unchanged closes the loan sooner and saves more interest than a lower EMI.\n\n## How to ask for a lower loan rate\n\n1. Find your current rate, benchmark and spread on the loan statement.\n2. Check the rate the same bank offers new borrowers with a similar loan.\n3. Get a quote from another lender.\n4. Write to your bank and ask for a lower spread, quoting both rates.\n5. Compare the conversion fee with the interest saved before you agree.\n\nMoving the loan to a new lender brings a processing fee, valuation and legal checks. Include these costs in the comparison.\n\n## Where to follow the next change\n\nThe next RBI decision is due on 5 February 2027. See every past change in the [RBI repo rate history](/research/rbi-repo-rate-history), and the latest one in [our December 2026 repo rate guide](/blog/rbi-repo-rate-december-2026-emi-fd-impact).\n\n## Disclaimer\n\nThis article is for general education and is not financial advice. EMI figures are rounded and assume a fixed rate for the full term. Check your loan agreement and your lender's current terms.",
    faq: [
      {
        q: "How do I find my loan reset date?",
        a: "It is in the loan agreement and usually on the loan statement or in the bank app. Banks may count the quarter from the date of the first payout or use fixed calendar dates, so ask if it is not clear.",
      },
      {
        q: "How do rate changes affect debt mutual funds?",
        a: "Bond prices fall when market rates rise and climb when rates fall. Funds that hold longer bonds move the most. Liquid and overnight funds move very little.",
      },
      {
        q: "Do car and personal loans follow the repo rate?",
        a: "Most are fixed-rate loans, so the EMI does not change. A floating-rate personal or car loan from a bank follows its external benchmark, like a home loan.",
      },
    ],
  },
  {
    slug: "india-ai-regulation-dpdp-act-explained",
    title: "DPDP Act and AI in India: dates, duties and penalties",
    summary:
      "Most DPDP Act duties for businesses start on 13 May 2027. See what they mean for AI tools that handle customer data, and penalties of up to Rs 250 crore.",
    category: "AI",
    source: "Policy desk",
    tag: "Regulation",
    date: "Aug 24, 2026",
    readMinutes: 4,
    keywords: [
      "dpdp act",
      "dpdp rules 2025",
      "dpdp act compliance date",
      "ai regulation india",
      "dpdp act penalty",
    ],
    bodyMarkdown:
      "**Updated 24 December 2026.**\n\nIndia has no single AI law. The main law for AI tools that use personal data is the Digital Personal Data Protection Act, 2023, or DPDP Act. Its Rules were notified in November 2025. Most duties for businesses start on 13 May 2027, with penalties of up to Rs 250 crore.\n\n## DPDP Act timeline\n\n| Date | What starts |\n|---|---|\n| 13 November 2025 | Rules notified and the Data Protection Board provisions begin |\n| 13 November 2026 | Registration of consent managers |\n| 13 May 2027 | Notice, consent, security, breach reporting, erasure and user rights |\n\nIn early 2026 the government discussed a shorter deadline. We found no notified change to the 13 May 2027 date as of 24 December 2026.\n\n## Who is responsible when you use an AI tool\n\nThe business that decides why and how personal data is used is called the data fiduciary. An AI vendor that works on its instructions is usually a data processor. The law puts the duties on the fiduciary. If you paste customer records into a chatbot, your business answers for that use.\n\n## What businesses must do from May 2027\n\n- **Give a clear notice.** Say what data you take, why you take it, and how a person can withdraw consent or complain.\n- **Get valid consent** or have another legal ground listed in the Act. Consent must be for a stated purpose.\n- **Use only the data you need** for that purpose.\n- **Protect the data** and keep logs for at least one year.\n- **Report breaches.** Tell affected people and the Board without delay, and send the Board full details within 72 hours.\n- **Delete data** when the purpose is over, unless another law says you must keep it.\n- **Sign a contract** with any vendor that processes the data.\n- **Get a parent's verifiable consent** before using the data of anyone under 18.\n\n## DPDP Act penalties\n\n| Failure | Maximum penalty |\n|---|---|\n| Weak security that leads to a breach | Rs 250 crore |\n| Not reporting a breach | Rs 200 crore |\n| Breaking the rules on children's data | Rs 200 crore |\n| Most other failures | Rs 50 crore |\n\nThese are upper limits. The Data Protection Board decides the amount after looking at how serious the failure was.\n\n## Where AI tools cause problems\n\n**Training is a separate purpose.** If you collected data to deliver an order, using it to train a model is usually a new purpose that needs its own consent.\n\n**A model cannot easily forget.** You can delete a row in a database. Removing its effect from a trained model is much harder. The safer way is to remove personal details before training.\n\n**Data may leave India.** The Act allows transfers abroad except to countries the government restricts. Other rules can be stricter. RBI rules on storing payment data in India apply separately.\n\n**Plans differ.** Some AI services may use chats from free or personal plans to improve their models, and exclude business or API plans. Read the vendor's terms before you use customer data.\n\n## Rules for AI-made images, audio and video\n\nA separate change to the IT Rules took effect on 20 February 2026. Online platforms must make sure AI-made audio, images and video are clearly labelled. Tools that create such content have duties too. This applies whether or not personal data is involved.\n\n## A simple plan for a small business\n\n1. List the personal data you hold and why you hold it.\n2. List every AI tool your staff use, including free ones.\n3. Move customer data off personal plans.\n4. Write one page on what staff may and may not paste into AI tools.\n5. Set a date to delete each type of data.\n6. Update your privacy notice and vendor contracts before May 2027.\n\n## What you can do as a user\n\nFrom May 2027 you can ask a business for a summary of your data, ask it to correct or erase the data, and name someone to act for you. Until then, do not paste identity papers, bank statements or salary slips into a public AI tool. Turn off chat training in the settings if the tool allows it. See what [ChatGPT](/ai-tools/chatgpt) and [Gemini](/ai-tools/gemini) do before you choose one.\n\n## Disclaimer\n\nThis article is for general education and is not legal advice. Dates and rules can change by notification. Ask a lawyer about your own duties.",
    faq: [
      {
        q: "Does the DPDP Act apply to paper records?",
        a: "Only if the records are later digitised. The Act covers digital personal data.",
      },
      {
        q: "Does the DPDP Act apply to foreign companies?",
        a: "Yes, if they process personal data outside India to offer goods or services to people in India.",
      },
      {
        q: "Does the DPDP Act apply to personal use of AI?",
        a: "No. The Act does not cover personal data that an individual processes for a personal or domestic purpose.",
      },
    ],
  },
  {
    slug: "upi-new-rules-2026-what-changes",
    title: "UPI rules in 2026: limits, charges and what changed",
    summary:
      "Sending money by UPI from a bank account is still free. See the 2026 UPI limits, the new Rs 10,000 biometric cap, UPI Lite, autopay and refund rules.",
    category: "Finance",
    source: "Payments desk",
    tag: "Payments",
    date: "Aug 22, 2026",
    readMinutes: 4,
    keywords: [
      "upi new rules 2026",
      "upi transaction limit",
      "upi charges",
      "upi lite limit",
      "upi autopay limit",
      "upi failed transaction refund",
    ],
    bodyMarkdown:
      "**Updated 24 December 2026.**\n\nSending money by UPI from your bank account is still free. The usual limit is Rs 1 lakh for a payment to a person. Taxes, insurance and share market payments can go up to Rs 5 lakh each. Since 7 August 2026, fingerprint or face approval works for payments up to Rs 10,000, up from Rs 5,000.\n\n## UPI transaction limits\n\nNPCI sets the upper limits. Your bank can set lower ones, and the lower limit applies.\n\n| Payment | Limit per payment |\n|---|---|\n| To another person | Rs 1 lakh |\n| Regular merchant | Rs 1 lakh |\n| Tax payments | Rs 5 lakh |\n| Insurance premium | Rs 5 lakh |\n| Mutual funds, shares and other capital market payments | Rs 5 lakh |\n| Fingerprint or face approval on the phone | Rs 10,000 |\n| UPI Lite | Rs 1,000 |\n\nThe Rs 5 lakh limits work only with verified merchants. Many banks also cap the number of transfers in a day and allow a much smaller amount in the first 24 hours after you set up UPI on a new phone. Your bank's website or app shows its own limits.\n\n## Does UPI charge money in 2026?\n\nYou pay nothing to send money from a bank account to a person or to pay a shop. Three things get confused with a UPI charge:\n\n- **Wallet payments.** When a shop accepts more than Rs 2,000 from a prepaid wallet through UPI, a fee called interchange is paid between the businesses. It is not added to your bill.\n- **RuPay credit card on UPI.** The merchant may pay a card fee. Your card's own charges still apply.\n- **App fees.** Some apps charge a platform fee for recharges or credit card bill payments. The app shows it before you confirm.\n\nPress reports in 2026 also described a possible fee on merchants for larger UPI payments. It would be a cost to the merchant, not a fee on people who pay.\n\n## What changed in UPI recently\n\n- **Biometric approval** can be used up to Rs 10,000 a payment from 7 August 2026.\n- **Money requests between people stopped** on 1 October 2025. NPCI told banks and apps to stop processing person-to-person collect requests because of fraud. Merchants can still send them.\n- **Higher limits for insurance and capital market payments** began on 15 September 2025.\n\n## UPI Lite: small payments without a PIN\n\nUPI Lite is a small balance kept for quick payments. You can pay up to Rs 1,000 at a time and hold up to Rs 5,000 in total. You do not enter a PIN, so anyone who can unlock your phone and app could spend that balance. The payments appear in the app and not one by one in your bank statement.\n\n## UPI Autopay limits\n\nAutopay handles subscriptions, bills and SIPs. After you approve the mandate once, later debits up to Rs 15,000 go through without a PIN. The limit is Rs 1 lakh for mutual funds, insurance premiums and credit card bills. You get a notice at least 24 hours before each debit. You can pause or cancel a mandate in the app.\n\n## What to do if a UPI payment fails but money is debited\n\n1. Do not pay again until you check the status in the app.\n2. Wait one day. A failed transfer to a person should be reversed by the next day. For a payment to a merchant, the limit is five days.\n3. Raise a complaint in the app and save the reference number.\n4. Ask your bank for compensation if it is late. RBI rules set it at Rs 100 for each day of delay.\n5. If the bank rejects the complaint or does not reply within 30 days, complain to the RBI Ombudsman at cms.rbi.org.in. It is free.\n\n## If you send money to the wrong UPI ID\n\nA successful transfer to the wrong person is not a failed payment, so it is not reversed on its own. Contact the person first, then raise a complaint in the app and with your bank. The bank usually needs the receiver to agree. Check the name on the screen before you enter the PIN.\n\n## How to avoid UPI fraud\n\nYou never need a UPI PIN to receive money. Anyone who asks for it to send a refund, prize or salary is trying to take money from you. Do not install screen-sharing apps for a caller. If you lose money, call the cybercrime helpline 1930 and your bank at once.\n\nA separate bank account with a small balance for UPI limits what you can lose. See how UPI compares with cards in [UPI vs credit card vs debit card](/blog/upi-vs-credit-card-vs-debit-card), or compare [UPI apps in India](/blog/best-upi-apps-india-2026).\n\n## Disclaimer\n\nThis article is for general education. NPCI, the RBI and banks change limits from time to time. Check the current figure in your bank app or on the NPCI website.",
    faq: [
      {
        q: "Is there tax on UPI payments?",
        a: "No. UPI is only a way to pay. If the money you receive is income, it is taxed like any other income.",
      },
      {
        q: "Why does my UPI limit differ from a friend's?",
        a: "Banks can set a lower limit than NPCI. New accounts, new phones and some account types also get a smaller limit.",
      },
      {
        q: "Can I use UPI without internet?",
        a: "Yes. You can dial *99# from the registered number or use UPI 123PAY on a basic phone. Limits for these services are lower.",
      },
    ],
  },
  {
    slug: "new-income-tax-act-2025-rollout",
    title: "What is a tax year? The new Income Tax Act explained",
    summary:
      "Tax year 2026-27 covers income from 1 April 2026 to 31 March 2027 and falls under the Income-tax Act, 2025. Earlier income stays under the 1961 Act.",
    category: "Finance",
    source: "Tax desk",
    tag: "Tax",
    date: "Aug 20, 2026",
    readMinutes: 3,
    keywords: [
      "tax year meaning",
      "tax year 2026-27",
      "income tax act 2025",
      "assessment year vs tax year",
      "new income tax act section numbers",
    ],
    bodyMarkdown:
      "**Updated 24 December 2026.**\n\nA tax year is the 12 months from 1 April to 31 March in which you earn income. The Income-tax Act, 2025 uses this one term in place of previous year and assessment year. The Act applies from 1 April 2026, so the first tax year is 2026-27. Your tax rates did not change because of it.\n\n## Which Act applies to your income\n\nThe date you earned the income decides the Act, not the date you file.\n\n| Income earned | What it is called | Law that applies |\n|---|---|---|\n| April 2025 to March 2026 | FY 2025-26, assessment year 2026-27 | Income-tax Act, 1961 |\n| April 2026 to March 2027 | Tax year 2026-27 | Income-tax Act, 2025 |\n\nNote that \"2026-27\" now appears in both rows with two meanings. Assessment year 2026-27 is for income earned up to March 2026. Tax year 2026-27 is for income earned after that. Check which one a form or challan asks for before you pay.\n\n## New section numbers for common claims\n\n| What it covers | 1961 Act | 2025 Act |\n|---|---|---|\n| Investments up to Rs 1.5 lakh | 80C | 123 |\n| NPS | 80CCD | 124 |\n| Health insurance | 80D | 126 |\n| Home loan interest | 24(b) | 22 |\n| Rebate for lower incomes | 87A | 156 |\n| New tax regime | 115BAC | 202 |\n\nFor the longer list, see [old and new section numbers side by side](/blog/income-tax-act-2025-vs-1961).\n\n## What stayed the same\n\n- **Two regimes.** The new regime is still the default. You can still choose the old regime if you qualify.\n- **New regime relief.** Income up to Rs 12 lakh is tax free after the rebate. For salaried people that is Rs 12.75 lakh with the Rs 75,000 standard deduction.\n- **Old regime deductions.** The Rs 1.5 lakh limit for PPF, ELSS, EPF and similar items continues under section 123.\n\nThe new Act mainly rewrites and renumbers the law in simpler language. Rates and limits still come from the yearly Finance Act.\n\n## What changed for salaried people and savers\n\n- **Form 121 replaced Forms 15G and 15H.** You give it to a bank to ask for no TDS on interest when your tax for the year is nil.\n- **Section numbers on payslips and proofs are different.** A declaration that says 123 instead of 80C is not an error.\n- **Challans for this year's advance tax use the tax year.** A payment under the wrong year may not show up in your return until it is corrected.\n\n## What to do before March 2027\n\n1. Pick your regime by comparing both on your real numbers in the [income tax calculator](/calculators/income-tax).\n2. Check the year on every challan and form.\n3. Match your Annual Information Statement with your bank interest, dividends and share sales.\n4. Do not trust an old article or an AI answer for section numbers. Many still quote the 1961 Act.\n\nIf you are unsure which regime costs less, start with [the deduction level at which the old regime wins](/tax-regime-break-even).\n\n## Disclaimer\n\nThis article is for general education and is not tax advice. Check the current law on the Income Tax Department website or ask a chartered accountant before you act.",
    faq: [
      {
        q: "Do I file a return for tax year 2026-27 now?",
        a: "No. You file it after the tax year ends on 31 March 2027. Returns filed in 2026 are for income earned in FY 2025-26, which is assessment year 2026-27 under the 1961 Act.",
      },
      {
        q: "Are old tax notices still valid under the new Act?",
        a: "Yes. Cases and notices for years before April 2026 continue under the 1961 Act.",
      },
      {
        q: "Did the new Act remove HRA or home loan benefits?",
        a: "No. They continue in the old regime under new section numbers. The new regime does not allow HRA exemption or the interest deduction on a home you live in.",
      },
    ],
  },
  {
    slug: "gold-price-surge-drivers-explained",
    title: "Why gold prices rise: five forces behind a gold rally",
    summary:
      "Gold rises when real interest rates fall, central banks buy, the dollar weakens or markets worry. In India the rupee and 15 percent import duty also count.",
    category: "Finance",
    source: "Commodities",
    tag: "Commodities",
    date: "Aug 18, 2026",
    readMinutes: 4,
    keywords: [
      "why gold price is increasing",
      "gold price rise reason",
      "gold import duty india",
      "rupee effect on gold price",
      "real interest rates gold",
    ],
    bodyMarkdown:
      "**Updated 24 December 2026.**\n\nGold prices rise mainly for five reasons: lower real interest rates, buying by central banks, a weaker dollar, fear in markets, and strong demand for jewellery and coins. In India, a weaker rupee and higher import duty push the price up further. Import duty on gold has been 15 percent since 13 May 2026.\n\n## The five forces that set the gold price\n\n**1. Real interest rates.** Gold pays no interest, so holding it costs you whatever you could have earned risk-free after inflation. When real yields on safe government bonds are high, that cost is high and gold often falls. When real yields fall toward zero or below, the cost disappears and gold typically strengthens.\n\nThis is why gold often rallies on expectations of rate cuts rather than on the cuts themselves. Markets price the direction before the decision.\n\n**2. Central bank demand.** Many central banks hold gold as part of their reserves, and some have added to it in recent years to depend less on one currency. This buying tends to be slow and less sensitive to price than investor demand.\n\n**3. The dollar.** Gold is priced internationally in dollars, so a weaker dollar mechanically supports the dollar gold price and a stronger dollar weighs on it. The size of the effect varies.\n\n**4. Risk and uncertainty.** Gold is one of very few assets with no counterparty: no issuer that can default, no company that can fail. When investors worry about financial system stress, sovereign credit, or geopolitical disruption, that property becomes valuable and money flows in.\n\n**5. Physical demand.** Jewellery and coin demand, concentrated heavily in India and China, supports the price but rarely drives it. Festival and wedding demand affects local premiums more than the world price.\n\n## What the rupee does to your returns\n\nFor an Indian investor, the return on gold has two components: the international price in dollars, and the rupee-dollar exchange rate.\n\n| Scenario | International gold price | Rupee | Your rupee return |\n|---|---|---|---|\n| A | Up 10 percent | Flat | About 10 percent |\n| B | Flat | Depreciates 5 percent | About 5 percent |\n| C | Up 10 percent | Depreciates 5 percent | About 15.5 percent |\n| D | Down 5 percent | Depreciates 5 percent | Roughly flat |\n\nIn scenario D, a weaker rupee hides a fall in the world price. Part of what feels like steady gold prices in India is a currency effect.\n\nThe opposite is also true. If the rupee strengthens, Indian gold returns will be lower than returns in dollars.\n\n## How import duty changes the Indian gold price\n\nIndia imports most of its gold, so import duty is part of the local price. The duty has been 15 percent since 13 May 2026. If the duty rises, the Indian price rises even when the world price is flat. If it is cut, the Indian price falls and people who already own gold lose that part of its value. See the latest price for your city on the [gold rate page](/gold-rate).\n\n## Will a gold rally last?\n\nNo one can say for certain. The cause of a rise gives you some clues:\n\n- **Lower real interest rates:** the support can fade when rates rise again.\n- **Central bank buying:** it changes slowly, but it can also stop. Purchases are published after a delay.\n- **A war or crisis:** the extra price can disappear once fear eases.\n- **Heavy buying by the public:** a price that rises mainly because it was already rising can turn quickly.\n\nIf you buy only after gold has been in the news for weeks, you may be paying a price that already includes the rise.\n\n## What to do if you already own gold\n\nAfter a rise, gold may be a bigger share of your savings than you planned. Rebalancing means selling some to return to your target share.\n\nSuppose you targeted 10 percent gold in a Rs 20 lakh portfolio, so Rs 2 lakh. Gold rises 40 percent while equities are flat. You now hold Rs 2.8 lakh of gold in a Rs 20.8 lakh portfolio, or 13.5 percent. Selling roughly Rs 72,000 of gold and moving it into your under-weighted assets restores the target.\n\nTax applies when you sell. Listed gold ETFs held for more than 12 months, and physical gold held for more than 24 months, are taxed at 12.5 percent plus cess. Earlier sales are taxed at your slab rate.\n\n## What to do if you do not own any\n\nA price rise alone does not tell you whether gold will go up or down next. If gold is part of your plan, these steps lower the risk of buying at one high price:\n\n- Fix your target share first. See [how much gold to hold in a portfolio](/news/should-gold-be-part-of-your-portfolio).\n- Count existing household jewellery as part of that exposure.\n- Build the financial allocation over six to twelve months rather than in one purchase.\n- Compare costs. Jewellery has a making charge that you usually do not get back, while a gold ETF has a yearly expense ratio.\n- Rebalance annually and never in response to a headline.\n\n## Disclaimer\n\nThis article is for educational purposes only and is not investment advice. Gold prices are volatile and past price behaviour does not indicate future results. All figures used are illustrative. Consult a SEBI-registered investment adviser before making investment decisions.",
    faq: [
      {
        q: "Can I use gold as my emergency fund?",
        a: "No. Gold can fall sharply in the same quarter you need cash, and selling jewellery quickly means accepting a poor price. Emergency money belongs in a savings account or a liquid instrument where the value is predictable.",
      },
      {
        q: "Do gold prices rise during Diwali and weddings?",
        a: "Demand rises, and local sellers may charge a higher premium. The world price depends more on interest rates, central banks and the dollar.",
      },
    ],
  },
  {
    slug: "sebi-mutual-fund-rule-changes-explained",
    title: "SEBI mutual fund rules 2026: what changed for investors",
    summary:
      "SEBI changed mutual fund rules in 2026: lower base expense limits, new fund categories, no new money in solution funds, and up to 3 nominees per folio.",
    category: "Finance",
    source: "Regulation desk",
    tag: "Regulation",
    date: "Aug 16, 2026",
    readMinutes: 4,
    keywords: [
      "sebi mutual fund rules 2026",
      "base expense ratio",
      "mutual fund categorisation 2026",
      "mutual fund nominee rules",
      "life cycle funds",
    ],
    bodyMarkdown:
      "**Updated 24 December 2026.**\n\nSEBI changed three sets of mutual fund rules in 2026. New cost limits apply from 1 April 2026. A circular of 26 February 2026 redefined fund categories and closed solution-oriented funds to new money. From 1 September 2026, a folio can have up to three nominees. Existing investors do not need to sell anything because of these changes.\n\n## Lower limits on the expense ratio\n\nSEBI now caps the base expense ratio, which pays for running and selling the fund. Taxes and levies are charged on top at actual cost. Before, one cap covered both.\n\n| Fund type | Old cap (with levies) | New cap (without levies) |\n|---|---|---|\n| Index funds and ETFs | 1.00 percent | 0.90 percent |\n| Equity funds up to Rs 500 crore | 2.25 percent | 2.10 percent |\n| Equity funds above Rs 50,000 crore | 1.05 percent | 0.95 percent |\n| Debt funds up to Rs 500 crore | 2.00 percent | 1.85 percent |\n| Debt funds above Rs 50,000 crore | 0.80 percent | 0.70 percent |\n\nThe cap on brokerage a fund can charge its investors was also cut to 0.06 percent for shares and 0.02 percent for derivatives, before levies. These are upper limits. Many funds, and direct plans in particular, charge less.\n\n## What a higher expense ratio costs you\n\nTake a SIP of Rs 10,000 a month for 20 years, with a return of 12 percent a year before costs.\n\n| Expense ratio | Return after cost | Value after 20 years |\n|---|---|---|\n| 0.5 percent | 11.5 percent | Rs 93.4 lakh |\n| 2 percent | 10 percent | Rs 76.6 lakh |\n\nThe gap is about Rs 16.8 lakh. The 12 percent is only an example, not a forecast. Try other rates in the [SIP calculator](/calculators/sip).\n\n## New rules for fund categories\n\n| Category | Minimum holding |\n|---|---|\n| Large cap | 80 percent in large companies |\n| Large and mid cap | 35 percent in each |\n| Mid cap | 65 percent in mid-size companies |\n| Small cap | 65 percent in small companies |\n| Multi cap | 75 percent in equity, with 25 percent in each size |\n| Flexi cap | 65 percent in equity of any size |\n| Value, contra, focused and ELSS | 80 percent in equity |\n\nA fund house may now run both a value fund and a contra fund if no more than half of the two portfolios overlap. Sector and theme funds must also keep their overlap with most other equity funds to 50 percent, and existing ones have three years to comply. Other schemes had six months from 26 February 2026 to match the new categories.\n\n## Solution-oriented funds are closed to new money\n\nSEBI ended the solution-oriented category, which held retirement and children's funds. Existing schemes had to stop taking new investments at once. They will be merged into similar schemes after SEBI approval. If you hold one, look for a letter from the fund house about the merger. Any SIP into that scheme has stopped, so your monthly investment is now lower than you planned.\n\n## What are life cycle funds?\n\nLife cycle funds are a new category. Each fund has an end date in its name and moves from shares towards debt as that date comes closer. The term is 5 to 30 years. Leaving early costs an exit load of 3 percent in the first year, 2 percent in the second and 1 percent in the third.\n\n## Nominee rules from 1 September 2026\n\n- You can name up to three nominees for a folio or demat account.\n- A new account held by one person must have a nominee or a signed opt-out.\n- For joint accounts, a nominee is optional.\n- You can change nominees any number of times, online or on paper.\n- If you do not state shares, nominees get equal parts.\n\nA nominee receives the units but may hold them for the legal heirs. A will decides who finally inherits.\n\n## What to check in your own funds\n\n1. Confirm the nominee on every folio.\n2. Compare your fund's expense ratio with others in its category.\n3. See whether you hold a regular plan or a [direct plan](/glossary/direct-plan). A direct plan has no distributor commission.\n4. Read any notice about a changed name, category or merger.\n5. Check the exit load and [capital gains tax on mutual funds](/blog/capital-gains-tax-mutual-funds-shares) before you switch.\n\nOur guide to [reading a mutual fund factsheet](/blog/how-to-read-mutual-fund-factsheet) shows where to find these details.\n\n## Disclaimer\n\nThis article is for general education and is not investment advice. Mutual funds are subject to market risk. Read the scheme documents and the SEBI circulars, or speak to a SEBI-registered adviser.",
    faq: [
      {
        q: "Will my fund be frozen if I have no nominee?",
        a: "The SEBI circular of 29 May 2026 does not order a freeze. It asks fund houses and depositories to send reminders twice a year and show a message when you log in.",
      },
      {
        q: "What does the riskometer show?",
        a: "It shows the risk level of a scheme, from low to very high, based on what the fund holds. Fund houses update it every month. A change means the portfolio has changed.",
      },
      {
        q: "Is switching from a regular plan to a direct plan taxed?",
        a: "Yes. A switch counts as a sale and a new purchase. Capital gains tax and any exit load apply.",
      },
      {
        q: "What is a small-cap stress test?",
        a: "It is a monthly disclosure of how many days a mid-cap or small-cap fund would need to sell part of its portfolio in a falling market. A higher number means the holdings are harder to sell quickly.",
      },
    ],
  },
];
