import type { Post } from "./data";

// "Best AI for X" listicles added 2026-07-19. Kept in a separate module so the
// large markdown bodies don't bloat data.ts; spread into `posts` there.
export const aiGuides: Post[] = [
  {
    slug: "best-ai-for-writing",
    title: "Best AI for Writing: Which Tool for Which Job",
    metaTitle: "Best AI for Writing: Which Tool Suits Which Job",
    excerpt:
      "Use a chat assistant for drafts, Grammarly for your own text and Perplexity for sources. Compare tools by job, see an editing method and avoid flat text.",
    category: "AI",
    readMinutes: 3,
    keyTakeaways: [
      "Use a chat assistant for drafts and Grammarly for your own text.",
      "Give the facts yourself and tell the tool not to add any.",
      "Open every source, because AI can invent quotes and links.",
    ],
    faq: [
      { q: "Does Google punish AI-written content?", a: "Not for being written with AI. Google acts against pages made mainly to rank, with little value for readers, however they are made." },
      { q: "Which AI writes best in Hindi?", a: "It changes with each update. Give two tools the same Hindi paragraph and check gender, tone and any English words forced into it." },
    ],
    date: "Jul 19, 2026",
    updated: "Dec 24, 2026",
    keywords: ["best ai for writing", "ai writing tools", "best ai writer"],
    art: { variant: "spark", palette: "berry" },
    bodyMarkdown:
      `There is no single best AI for writing. A chat assistant such as Claude, ChatGPT or Gemini suits drafts and rewrites. Grammarly suits correcting text you wrote yourself. Perplexity suits finding sources. All have free plans, so give two of them the same paragraph and keep the one that needs fewer edits.

## AI writing tools by job

| Job | Tool to try | Why |
| --- | --- | --- |
| Long drafts and rewrites | Claude, ChatGPT or Gemini | They take long instructions and follow-ups |
| Fixing grammar as you type | Grammarly | It works inside the browser and many apps |
| Finding facts with links | Perplexity | It shows its sources |
| Writing in Google Docs | Gemini | It is built in on eligible plans |
| Writing in Word | Microsoft Copilot | It is built in on eligible plans |
| Many ad versions for a team | Jasper, Copy.ai | They have brand and team features |
| Short edits without an account | [Paraphraser](/tools/ai-paraphraser), [grammar checker](/tools/ai-grammar-checker) | Free tools on this site |

We have not run a scored test. Tools change every few months, so your own trial is a better guide than any ranking.

## A method that keeps your own voice

1. **Write the main point yourself** in two or three rough lines.
2. **Give the facts.** Paste names, numbers and dates. Tell the tool not to add any.
3. **Ask for a plan first**, then one section at a time.
4. **Cut.** Remove the first sentence if it says nothing. Delete repeated ideas.
5. **Add what only you know:** an example, a price, a problem you saw.
6. **Read it aloud** and change what you would not say.

## A prompt for a useful draft

"Write 200 words for [reader] who wants to know [question]. Answer in the first sentence. Use only these facts: [paste]. Short sentences, simple words, no slogans. Mark anything that needs a source with [check]."

More examples are in the [AI prompt guide](/blog/ai-prompt-engineering-guide).

## Signs of poor AI writing

- An opening that repeats the title
- Three adjectives where one would do
- General claims with no number, name or example
- Every paragraph the same length
- A closing that repeats the opening

## Accuracy, copying and disclosure

AI can invent quotes, studies and links, so open every source. Do not ask it to copy a living writer's style for work you publish. If a client, teacher or editor has a rule on AI, follow it. AI detectors give wrong results in both directions, so keep your notes and drafts.

## Free plan or paid plan

Stay on a free plan until you hit the limit more than once a week. Then compare what the paid plan changes: more messages, longer files or a better model. In India, some tools charge in rupees and others in dollars plus GST, so check the final amount.

If you write for work, see [AI for small business](/blog/ai-for-small-business-india) or [how to make money with AI](/blog/how-to-make-money-with-ai). For applications, read [AI for resumes](/blog/best-ai-for-resume).`,
  },
  {
    slug: "best-ai-for-coding",
    title: "Best AI for Coding: Chat, Editor and Agent Tools",
    metaTitle: "Best AI for Coding: Chat, Editor or Agent Tools",
    excerpt:
      "Learners can start with a free chat tool. Daily coders gain more from Copilot or Cursor in the editor. Compare the types, costs to check and safe habits.",
    category: "AI",
    readMinutes: 3,
    keyTakeaways: [
      "Learners can start with a free chat tool.",
      "Daily coders gain more from an assistant inside the editor.",
      "Run, read and test AI code before you use it.",
    ],
    faq: [
      { q: "Who owns code written with AI?", a: "It depends on the tool's terms and your contract. Most tools give you rights to the output, but code made only by AI may not have copyright protection. Ask your employer or client." },
      { q: "Can AI build a full app for a beginner?", a: "It can make a working demo. You will still need help with security, payments, hosting and fixes before real users rely on it." },
    ],
    date: "Jul 19, 2026",
    updated: "Dec 24, 2026",
    keywords: ["best ai for coding", "ai coding assistant", "best ai for programming"],
    art: { variant: "nodes", palette: "deep" },
    bodyMarkdown:
      `The best AI for coding depends on how you work. If you are learning, a free chat tool such as ChatGPT, Claude or Gemini can explain errors and small programs. If you code every day, an assistant inside the editor, such as GitHub Copilot or Cursor, saves more time. For larger changes across many files, an agent such as Claude Code can plan, edit and run tests.

## Three types of AI coding tools

| Type | Examples | Best for | Limit |
| --- | --- | --- | --- |
| Chat | ChatGPT, Claude, Gemini, DeepSeek | Learning, small functions, errors | You paste code back and forth |
| Editor assistant | GitHub Copilot, Cursor | Suggestions as you type | Needs a set-up project |
| Agent | Claude Code, agent modes in editors | Changes across files, running tests | Needs review; can use credits fast |

## Which one to start with

- **School or college student:** a free chat tool. Ask for hints, not full answers.
- **Learning to build a website:** an editor with a free assistant plan.
- **Working developer:** the tool your company has approved, tested on a real task for a week.
- **Large old codebase:** an agent, on a separate branch, with tests.

GitHub gives Copilot free to verified students, so check its education page before paying.

## How to get better code from AI

1. State the language, version and framework.
2. Paste the smallest piece of code that shows the problem, with the full error.
3. Say what you expected and what happened.
4. Ask for the cause first, then the fix.
5. Ask for a test that fails before the fix and passes after it.

Prompt to copy: "Explain why this fails in two sentences. Then show the smallest change that fixes it. Do not change anything else."

## Check AI code before you use it

- **Run it.** Code that looks right can fail on empty or large input.
- **Read it.** If you cannot explain a line, ask about it or do not use it.
- **Check packages.** AI can suggest a library that does not exist or is unsafe. Look it up first.
- **Keep secrets out.** Never paste API keys, passwords or customer data.
- **Look for common security holes**, such as unchecked user input and missing login checks.

## How to compare the cost

Many tools now charge by use as well as by month. Look at the monthly fee, what is included, the price after the limit and whether you can set a spending cap. An agent working on a large task can use a month's allowance quickly.

## Will AI make learning to code pointless?

No. You need to know enough to say what is wrong and to spot bad code. Write the first version yourself, then ask AI to review it. That builds more skill than copying an answer.

If you want to connect AI to your own data, read [what MCP is](/ai-tools/what-is-mcp). For how agents work, see [AI agents explained](/blog/ai-agents-explained). Compare general assistants in [ChatGPT vs DeepSeek](/blog/chatgpt-vs-deepseek-india) or browse the [AI tools directory](/ai-tools).`,
  },
  {
    slug: "best-ai-for-resume",
    title: "Best AI for Resumes: How to Use It Without Sounding Generic",
    metaTitle: "Best AI for Resume Writing: Prompts and What to Avoid",
    excerpt:
      "Use a free chat tool to match your resume to a job post, then edit it yourself. Copy four prompts, see a before-and-after line and what ATS software reads.",
    category: "AI",
    readMinutes: 3,
    keyTakeaways: [
      "A free chat assistant is enough to match a resume to a job post.",
      "Use only facts you can explain in an interview.",
      "There is no common ATS score that employers share.",
    ],
    faq: [
      { q: "Will a recruiter reject a resume made with AI?", a: "Usually the problem is not AI but vague text that fits anyone. Specific, true details matter more than the tool you used." },
      { q: "Should I make a new resume for every job?", a: "Change the summary, skills and top three points for each role. The rest can stay the same." },
    ],
    date: "Jul 19, 2026",
    updated: "Dec 24, 2026",
    keywords: ["best ai for resume", "ai resume builder", "ai cover letter"],
    art: { variant: "card", palette: "brass" },
    bodyMarkdown:
      `A free chat assistant such as ChatGPT, Claude or Gemini is enough to improve a resume. Give it the job post and your real experience, and ask it to match the two without adding anything. Then edit the text yourself. A paid resume tool mainly gives you templates and checks. It cannot give you experience you do not have.

## Which AI tool for each part

| Task | Use | Check |
| --- | --- | --- |
| Rewrite bullet points | A chat assistant | Every number is true |
| Match a job post | A chat assistant | You have each skill it adds |
| Layout and PDF | The free [resume builder](/resume-builder) | One or two pages, easy to read |
| Grammar | [Grammar checker](/tools/ai-grammar-checker) or Grammarly | Names and job titles unchanged |
| Interview practice | A chat assistant with voice | Answers are your own stories |

## Four prompts to copy

1. "Here is a job post and my resume. List the skills the post asks for, and mark which ones my resume shows, hints at or lacks."
2. "Rewrite these bullet points to show the result. Use only facts I gave. Ask me for a number if one is missing."
3. "Write a 150-word cover letter for this post. Use two examples from my resume. No praise of the company."
4. "Ask me six interview questions for this role, one at a time. After each answer, tell me what was unclear."

## A bullet point before and after

- **Before:** "Responsible for handling customer calls."
- **After:** "Answered about 60 customer calls a day and closed most complaints in one call."

The second line works only if it is true and you can explain it in an interview. If you do not know the figure, describe the work clearly without one.

## What an ATS does

An applicant tracking system (ATS) stores applications and helps recruiters search them. It reads text, so:

- use normal headings such as Experience, Education and Skills
- avoid text inside images, and complex tables
- use the job post's words for skills you really have
- send the file type the post asks for

A percentage score shown by an online "ATS checker" is that website's own measure. Employers do not use one common score. Do not hide keywords in white text, because a recruiter can see them.

## For freshers in India

Put projects, internships, certificates and languages before hobbies. Leave out Aadhaar number, religion, parents' names and full address unless the employer asks for them. Keep a government-job format separate, as it may have its own form.

## Before you send it

1. Read every line and ask, "Can I talk about this for a minute?"
2. Check dates and the spelling of company names.
3. Remove words you would never use.
4. Do not paste ID numbers or a past employer's private data into AI tools.
5. Save it with your name and the role.

When an offer comes, work out your real monthly pay on the [take-home salary calculator](/calculators/take-home-salary), and read [CTC vs in-hand salary](/blog/ctc-vs-in-hand-salary) before you agree.`,
  },
  {
    slug: "best-ai-for-excel",
    title: "Best AI for Excel: Copilot, Gemini and Chat Tools Compared",
    metaTitle: "Best AI for Excel and Google Sheets: Which to Use",
    excerpt:
      "Use Copilot to work inside Excel, Gemini in Google Sheets and a free chat tool for formulas. Compare what each can do, what it needs and how to check it.",
    category: "AI",
    readMinutes: 3,
    keyTakeaways: [
      "Copilot works inside Excel and Gemini inside Google Sheets.",
      "A free chat tool is enough for writing or fixing formulas.",
      "Keep an untouched copy, because AI can change the workbook directly.",
    ],
    faq: [
      { q: "Is there a free AI for Excel?", a: "Yes, if you are happy to copy and paste. Free chat tools can write and explain formulas. AI built into Excel needs an eligible paid plan." },
      { q: "Can AI build a full financial model?", a: "It can set up a structure and formulas. You still have to supply the assumptions and test each link, because one wrong reference changes every result." },
    ],
    date: "Jul 19, 2026",
    updated: "Dec 24, 2026",
    keywords: ["best ai for excel", "ai for spreadsheets", "excel ai tools"],
    art: { variant: "chart", palette: "forest" },
    bodyMarkdown:
      `The best AI for Excel depends on where you want it to work. Microsoft Copilot works inside the workbook and can add formulas, charts and tables. Gemini does the same in Google Sheets. A free chat tool such as ChatGPT, Claude or Gemini is enough if you only need a formula explained or written. Check every result, because all of them make mistakes.

## AI tools for spreadsheets compared

| Tool | Works in | What you need | Best for |
| --- | --- | --- | --- |
| Microsoft Copilot | Excel | An eligible Microsoft 365 plan | Editing and analysing the open workbook |
| Gemini in Sheets | Google Sheets | An eligible Google plan | Tables, formulas and summaries in Sheets |
| ChatGPT, Claude or Gemini chat | A browser; some accept file uploads | Free plan to start | Formulas, macros and explanations |

## What Copilot in Excel needs

Microsoft lists these plans: Microsoft 365 Personal or Family with AI credits, Microsoft 365 Premium, a business Copilot licence, or an eligible Microsoft 365 business plan. Your company can also turn it off.

Two points from Microsoft's own [Copilot in Excel FAQ](https://support.microsoft.com/excel/copilot/frequently-asked-questions-about-copilot-in-excel):

- Copilot can change the workbook directly, so check the edits and use Undo if needed.
- Microsoft says to avoid using it for decisions in sensitive areas such as finance, legal or medical topics.

The separate =COPILOT() function was removed from Excel in September 2026.

## Which one to use for each job

| Job | Start with |
| --- | --- |
| "Write a formula for this" | Any free chat tool |
| "Why does this formula fail?" | Any chat tool; paste the formula and error |
| "Make a pivot table and chart from this sheet" | Copilot or Gemini in Sheets |
| "Clean 5,000 messy names" | A formula or Power Query, with AI to explain the steps |
| "Find trends in this file" | Copilot, Gemini or a chat tool that takes uploads |
| "Automate this weekly report" | A macro or script written with AI and tested on a copy |

For ready-made examples, see [12 AI prompts for Excel formulas](/blog/best-ai-for-excel-spreadsheets).

## How to check AI work in a sheet

1. Keep an untouched copy of the file.
2. Ask for formulas, not typed-in results, so you can see how each number is made.
3. Compare totals before and after the change.
4. Spot-check three rows by hand, including one odd case.
5. Look for hidden or deleted rows.

## Protect the data

Payroll, customer lists and bank data should stay in tools your company has approved. For help from an outside chat tool, share only column names and made-up rows.

## When a calculator is quicker

For common money sums you may not need a sheet at all. Try the [EMI calculator](/calculators/emi), [SIP calculator](/calculators/sip) or [take-home salary calculator](/calculators/take-home-salary). If your work is mostly finance, see [Claude for finance](/ai-tools/claude-for-finance).`,
  },
];
