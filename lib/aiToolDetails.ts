// Content for the AI tool pages at /ai-tools/[slug].
// Keyed by `name`, which must match the entry in `aiTools` (lib/data.ts).
//
// Prices were read from each vendor's own page on 24 December 2026. Dollar
// plans are converted at about ₹93 to the dollar. Where a price could not be
// read, the text says so instead of quoting one. Nothing here is based on
// hands-on testing, so do not add scores or first-hand claims.

export type AiToolFaq = { q: string; a: string };

export type AiToolDetail = {
  slug: string;
  name: string;
  /** Overrides the maker in lib/data.ts, which can lag behind company changes. */
  maker: string;
  /** Official site. Empty when we could not find a working one. */
  website: string;
  /** Page title and meta description. */
  title: string;
  description: string;
  /** One line, shown on the directory card and in the "At a glance" box. */
  price: string;
  /** 40 to 60 words that answer what it is and what it costs. */
  overview: string;
  useCases: string[];
  /**
   * Markdown subset understood by <ArticleMarkdown/>: `##`/`###` headings,
   * blank-line paragraphs, lists, pipe tables, `**bold**`, `[text](/link)`.
   */
  bodyMarkdown: string;
  pros: string[];
  cons: string[];
  bestFor: string;
  notFor: string;
  verdict: string;
  /** Plain text: the answers are also used in FAQPage markup. */
  faq: AiToolFaq[];
};

/** Month the prices above were last read from the vendors' pages. */
export const AI_TOOLS_CHECKED = "24 December 2026";

export const aiToolDetails: AiToolDetail[] = [
  {
    slug: "chatgpt",
    name: "ChatGPT",
    maker: "OpenAI",
    website: "https://chatgpt.com",
    title: "ChatGPT Price in India: Free, Go, Plus and Pro Plans",
    description: "ChatGPT price in India: Go is ₹399, Plus ₹1,999 and Pro from ₹10,699 a month. See what each plan adds and what the free plan includes.",
    price: "Free · Go ₹399 · Plus ₹1,999 · Pro from ₹10,699 a month",
    overview: "ChatGPT is OpenAI's general AI assistant for writing, questions, files, images, voice and code. In India it has a free plan, then Go at ₹399 a month, Plus at ₹1,999 and Pro from ₹10,699. These are the rupee prices on OpenAI's own pricing page on 24 December 2026.",
    useCases: [
      "Draft or shorten an email, letter or report",
      "Ask questions about a PDF or screenshot you upload",
      "Explain or debug a piece of code",
    ],
    bodyMarkdown: `## ChatGPT price in India

| Plan | Price a month | What it adds |
|---|---|---|
| Free | ₹0 | Text chats, with limited uploads, images, voice and deep research |
| Go | ₹399 | More uploads, images and voice, and longer memory; may show ads |
| Plus | ₹1,999 | Advanced reasoning models, scheduled tasks and wider Codex access |
| Pro | From ₹10,699 | Three usage tiers for heavy use, with the highest limits |

OpenAI lists these prices in rupees, so an Indian subscriber does not need to convert from dollars. Check the checkout page for the final amount.

## Limits to know about

ChatGPT can give a wrong answer in a confident tone. That matters most for tax sections, scheme rules and anything that changed in a recent Budget, so check those against the official source. Chats on personal plans may be used to train models unless you turn that off in settings. Do not paste PAN, Aadhaar, bank or client details into it.`,
    pros: [
      "Priced in rupees, with a paid plan at ₹399",
      "Text, files, images, voice and code in one app",
      "Text chats on the free plan",
    ],
    cons: [
      "The Go plan may show ads",
      "Uploads, images and voice are limited on the free plan",
      "Answers on Indian tax and law need checking",
    ],
    bestFor: "People who want one assistant for several kinds of work.",
    notFor: "Anyone who needs an answer they can rely on without checking the source.",
    verdict: "The free plan covers text chats, so you can see how it handles your own work before paying. Go costs ₹1,600 a month less than Plus, but it may show ads and does not list the advanced reasoning models.",
    faq: [
      { q: "Can ChatGPT file my income tax return?", a: "No. It can explain a term or help you draft a question, but it does not file returns and can quote rules wrongly. Use the income tax e-filing portal and check figures with a calculator or a tax professional." },
      { q: "What is the difference between ChatGPT Go and Plus?", a: "Go, at ₹399 a month, gives more uploads, images and voice than the free plan. Plus, at ₹1,999, adds advanced reasoning models, scheduled tasks and wider Codex access. OpenAI says Go may include ads." },
    ],
  },
  {
    slug: "claude",
    name: "Claude",
    maker: "Anthropic",
    website: "https://claude.ai",
    title: "Claude Price in India: Free, Pro, Max and Ultra Plans",
    description: "Claude price in India: Pro is $20 a month (about ₹1,860), Max $100 and Ultra $200. See what the free plan includes and how the limits work.",
    price: "Free · Pro $20 · Max $100 · Ultra $200 a month",
    overview: "Claude is Anthropic's AI assistant for writing, long documents, analysis and code. It has a free plan. Pro costs $20 a month (about ₹1,860), or $17 a month if you pay for a year. Max is $100 and Ultra is $200. Anthropic's pricing page lists these in US dollars.",
    useCases: [
      "Summarise a long report or contract and ask questions about it",
      "Edit a draft while keeping your own tone",
      "Write and review code",
    ],
    bodyMarkdown: `## Claude price in India

| Plan | Price a month | What it adds |
|---|---|---|
| Free | $0 | Limited use, counted every 5 hours and every week |
| Pro | $20 (about ₹1,860) | More use, or $17 a month when billed yearly at $200 |
| Max | $100 (about ₹9,300) | 5 times the Pro limit every 5 hours, plus priority at busy times |
| Ultra | $200 (about ₹18,600) | 10 times the Pro weekly limit, with no 5-hour limit |

Rupee amounts for dollar plans use about ₹93 to the dollar (24 December 2026) and leave out GST and card charges.

## Limits to know about

Usage is capped every few hours and every week, and long documents use up the allowance faster. Like other assistants, Claude can state a wrong rule or number, so check tax and legal answers at the source. A dollar plan needs a card that allows international payments, and the rupee amount moves with the exchange rate.`,
    pros: [
      "Free plan available",
      "Pro is cheaper if billed yearly",
      "Handles long documents and code",
    ],
    cons: [
      "The pricing page lists dollars, not rupees",
      "Both 5-hour and weekly limits apply on most plans",
      "Answers on Indian rules need checking",
    ],
    bestFor: "People who write, edit or read long documents for work.",
    notFor: "Buyers who want a listed price in rupees.",
    verdict: "Claude's free plan is enough to see how it handles your documents. The jump from Pro to Max is five times the price, so it only makes sense if you keep reaching the Pro limit.",
    faq: [
      { q: "Is Claude free in India?", a: "Yes, there is a free plan with limited use. The limit resets every 5 hours and there is also a weekly limit." },
      { q: "How can I use Claude for money questions?", a: "It is useful for explaining documents and organising numbers you give it. See our guide to Claude for finance for examples and for what not to share." },
    ],
  },
  {
    slug: "gemini",
    name: "Gemini",
    maker: "Google",
    website: "https://gemini.google.com",
    title: "Gemini Price in India: Free, AI Plus, Pro and Ultra",
    description: "Gemini price in India: AI Plus is ₹399, AI Pro ₹1,950 and Ultra from ₹6,500 a month. Compare the limits and storage with the free plan.",
    price: "Free · AI Plus ₹399 · AI Pro ₹1,950 · Ultra from ₹6,500 a month",
    overview: "Gemini is Google's AI assistant, and it also works inside Gmail, Search and Chrome. In India it is free with a Google account. Google AI Plus costs ₹399 a month, AI Pro ₹1,950 and AI Ultra starts at ₹6,500. Google lists these prices in rupees.",
    useCases: [
      "Ask about an email thread in Gmail",
      "Research a topic with Deep Research",
      "Create or edit an image",
    ],
    bodyMarkdown: `## Gemini price in India

| Plan | Price a month | What it adds |
|---|---|---|
| Free | ₹0 | Gemini app, Deep Research, image tools and 15 GB of storage |
| Google AI Plus | ₹399 | Twice the free usage limit, Gemini in Gmail and 400 GB of storage |
| Google AI Pro | ₹1,950 | Four times the free usage limit and access to more models |
| Google AI Ultra | From ₹6,500 | Five times the AI Pro limit; a higher tier costs ₹19,500 |

The paid plans include Google storage. If you already pay for Google storage, compare the total and not only the AI price.

## Limits to know about

Gemini can search the web, but a linked source does not always support the sentence next to it, so open the link. Connecting it to Gmail and Drive lets it read those files. If you handle client money or records, check your firm's rules first.`,
    pros: [
      "Listed in rupees, from ₹399 a month",
      "Works inside Gmail, Search and Chrome",
      "Paid plans include cloud storage",
    ],
    cons: [
      "Several plan names and models to compare",
      "Reading your mail and files is a privacy choice",
      "Answers still need checking at the source",
    ],
    bestFor: "People who already use Gmail, Drive and Android every day.",
    notFor: "Anyone who does not want an assistant connected to their mail and files.",
    verdict: "Gemini and ChatGPT both have a ₹399 plan in India. Gemini's includes 400 GB of Google storage, which matters more if you are short of space than if you only want a chatbot.",
    faq: [
      { q: "What is the difference between Google AI Plus and AI Pro?", a: "AI Plus costs ₹399 a month and gives twice the free usage limit. AI Pro costs ₹1,950, gives four times the free limit and adds more models." },
      { q: "Does Gemini use my Gmail automatically?", a: "It can work with Gmail if you connect it. You can review connected apps and activity in your Google account settings." },
    ],
  },
  {
    slug: "perplexity",
    name: "Perplexity",
    maker: "Perplexity AI",
    website: "https://perplexity.ai",
    title: "Perplexity in India: Free Plan and the Airtel Offer",
    description: "Perplexity Pro is no longer free for new Airtel users. The offer closed on 16 January 2026. See what the free plan does and what to check.",
    price: "Free plan · paid plans, see the official site",
    overview: "Perplexity is an AI search tool that answers a question and lists the web pages it used. It has a free plan and paid plans. The free year of Perplexity Pro for Airtel customers closed to new users on 16 January 2026, so old articles that call it free with Airtel are out of date.",
    useCases: [
      "Get a short answer with links to read",
      "Compare what several sources say",
      "Find the official page for a rule or form",
    ],
    bodyMarkdown: `## Perplexity price in India

There is a free plan. Perplexity's site blocks automated checks, so we could not confirm today's paid price and do not quote one here. See the price on the upgrade screen inside your account.

## Is Perplexity Pro still free with Airtel?

No, not for new users. The Airtel offer gave 12 months of Pro and ended on 16 January 2026. People who claimed it earlier keep it for the 12 months from their own start date. Business Today reported that some of them were asked for card details during the free year. If you added a card, check your renewal date so that you are not charged by surprise.

## Limits to know about

A citation shows where the tool looked, not that the claim is right. Sometimes the linked page says something different. For tax, loan or investment rules, open the source and prefer an official site such as RBI, SEBI or the Income Tax Department.`,
    pros: [
      "Shows links next to its answers",
      "Free plan available",
      "Quick way to find source pages",
    ],
    cons: [
      "The Airtel offer is closed to new users",
      "A link does not prove the claim",
      "Weaker fit for writing and editing",
    ],
    bestFor: "People who want links to check, not only an answer.",
    notFor: "People who mainly need a writing or coding assistant.",
    verdict: "Perplexity is most useful as a way to find sources. Treat each answer as a list of pages to read.",
    faq: [
      { q: "Will I be charged when my Airtel Perplexity year ends?", a: "You could be if a card is saved and renewal is on. Open the subscription page in your Perplexity account, note the end date and turn off renewal if you do not want to pay." },
    ],
  },
  {
    slug: "microsoft-copilot",
    name: "Microsoft Copilot",
    maker: "Microsoft",
    website: "https://copilot.microsoft.com",
    title: "Microsoft Copilot Price in India: Free and Paid Plans",
    description: "Copilot chat is free. Copilot in Word and Excel comes with Microsoft 365 from ₹689 a month in India. Compare Personal, Family and Premium.",
    price: "Free · in Microsoft 365 from ₹689 a month",
    overview: "Microsoft Copilot is an AI assistant in the browser, Windows and Office apps. The chat is free. In India, Copilot inside Word, Excel and PowerPoint comes with Microsoft 365 Personal at ₹689 a month or ₹6,899 a year. Microsoft 365 Premium, with higher limits, costs ₹1,999 a month.",
    useCases: [
      "Draft a document in Word",
      "Ask questions about a table in Excel",
      "Summarise an email thread in Outlook",
    ],
    bodyMarkdown: `## Microsoft Copilot price in India

| Plan | Monthly | Yearly | What you get |
|---|---|---|---|
| Copilot chat | ₹0 | ₹0 | Chat on the web and in Windows |
| Microsoft 365 Personal | ₹689 | ₹6,899 | Office apps with Copilot for one person, 1 TB of storage |
| Microsoft 365 Family | ₹819 | ₹8,199 | Up to 6 people; Copilot is for the subscription owner only |
| Microsoft 365 Premium | ₹1,999 | ₹19,999 | Everything in Family, with much higher Copilot limits |

Paying yearly for Personal costs ₹6,899 against ₹8,268 for 12 monthly payments, a saving of ₹1,369. Business plans are priced separately.

## Limits to know about

The name covers several products. GitHub Copilot, for developers, is a separate subscription. On a Family plan, only the owner gets the AI features. Check any formula or total that Copilot writes in Excel before you use it.`,
    pros: [
      "Listed in rupees",
      "Works inside Word, Excel, PowerPoint and Outlook",
      "Yearly billing is cheaper",
    ],
    cons: [
      "Family members other than the owner do not get Copilot",
      "Several products share the Copilot name",
      "Formulas and totals need checking",
    ],
    bestFor: "People who already pay for Microsoft 365.",
    notFor: "People who do not use Office apps.",
    verdict: "If you already have Microsoft 365 Personal or Family, check what your plan includes before paying for another assistant.",
    faq: [
      { q: "Is Microsoft Copilot the same as GitHub Copilot?", a: "No. Microsoft Copilot is for general use and Office apps. GitHub Copilot is a coding tool with its own plans." },
    ],
  },
  {
    slug: "github-copilot",
    name: "GitHub Copilot",
    maker: "GitHub (Microsoft)",
    website: "https://github.com/features/copilot",
    title: "GitHub Copilot Price in India: Free, Pro, Pro+ and Max",
    description: "GitHub Copilot costs $10 (about ₹930) for Pro, $39 for Pro+ and $100 for Max each month. See how AI credits work and what the free plan has.",
    price: "Free · Pro $10 · Pro+ $39 · Max $100 a month",
    overview: "GitHub Copilot is an AI coding assistant for editors such as VS Code and for github.com. It has a free plan. Pro costs $10 a month (about ₹930), Pro+ $39 (about ₹3,630) and Max $100 (about ₹9,300). Paid plans come with a monthly pool of AI credits.",
    useCases: [
      "Complete code as you type",
      "Explain an unfamiliar function",
      "Review a pull request",
    ],
    bodyMarkdown: `## GitHub Copilot price in India

| Plan | Price a month | AI credits a month | Meant for |
|---|---|---|---|
| Free | $0 | Limited | Trying it out |
| Pro | $10 (about ₹930) | $15 | Regular coding |
| Pro+ | $39 (about ₹3,630) | $70 | Heavier use of agents and larger models |
| Max | $100 (about ₹9,300) | $200 | The largest allowance |

Rupee amounts for dollar plans use about ₹93 to the dollar (24 December 2026) and leave out GST and card charges. The credit totals include a flexible part that GitHub says may change.

## How the credits work

One AI credit is worth $0.01. Agent mode, code review and the command line tool all use credits. When the pool is empty you can buy more, so set a budget in your GitHub settings if you do not want extra charges.

## Limits to know about

Copilot can suggest code that runs but does the wrong thing. Read and test it, above all for payments, GST or tax logic. Check your employer's policy before using it on private code.`,
    pros: [
      "Free plan available",
      "Works in common code editors",
      "Paid plans start at $10 a month",
    ],
    cons: [
      "Agent use draws down a credit pool",
      "Priced in US dollars",
      "Suggested code still needs review and tests",
    ],
    bestFor: "Developers who already keep their code on GitHub.",
    notFor: "People who do not write code.",
    verdict: "The price to watch is the credit pool and not only the plan fee. Track a month of use before moving up a plan.",
    faq: [
      { q: "Is GitHub Copilot free for students?", a: "GitHub says Pro is free for some users. Verified students can check what they get on the GitHub Education page." },
    ],
  },
  {
    slug: "cursor",
    name: "Cursor",
    maker: "SpaceX (Anysphere)",
    website: "https://cursor.com",
    title: "Cursor Price in India: New Plans and the ₹649 Plan",
    description: "Cursor is now sold with Grok: Plus is $8 and Premium $30 a month. See what happened to Cursor Pro and the ₹649 India plan for new users.",
    price: "Free · Plus $8 · Premium $30 a month (shared with Grok)",
    overview: "Cursor is an AI code editor. SpaceX completed its purchase of Cursor's maker, Anysphere, in August 2026, and Cursor is now sold under the same subscription as Grok. New customers pay $8 a month for Plus (about ₹745) or $30 for Premium (about ₹2,790). A free plan exists.",
    useCases: [
      "Change several files with one instruction",
      "Ask how a codebase works",
      "Generate tests for existing code",
    ],
    bodyMarkdown: `## Cursor price in India

| Plan | Price a month | What it adds |
|---|---|---|
| Free | $0 | Limited use |
| Plus | $8 (about ₹745) | Weekly usage pool for the company's own models, at fixed settings |
| Premium | $30 (about ₹2,790) | 4 times the Plus usage, cloud agents and other companies' models |
| Super | $100 (about ₹9,300) | 15 times the Plus usage |
| Ultra | $200 (about ₹18,600) | 50 times the Plus usage |

Rupee amounts for dollar plans use about ₹93 to the dollar (24 December 2026) and leave out GST and card charges.

## What happened to Cursor Pro and the ₹649 plan?

Cursor's help page lists Hobby, Start (₹649 a month, India only), Pro ($20), Pro+ ($60) and Ultra ($200) as legacy plans. New customers cannot buy them. Existing subscribers keep their plan until they switch or cancel, and a switch cannot be undone.

## Limits to know about

On Premium and above, models from other companies are billed from prepaid credit on top of the plan. An agent can also change many files at once, so review each change and keep your work in version control.`,
    pros: [
      "Free plan available",
      "Same subscription covers Grok",
      "Existing subscribers can keep old plans",
    ],
    cons: [
      "The ₹649 India plan is closed to new customers",
      "Other companies' models cost extra",
      "Plan names changed in 2026, so many reviews are out of date",
    ],
    bestFor: "Developers who want an editor built around AI agents.",
    notFor: "Developers who want to stay in their current editor.",
    verdict: "If you hold a legacy plan, compare it with the new ones before switching, because the change is permanent.",
    faq: [
      { q: "Is Cursor now part of Grok?", a: "The company sells both under one plan, and cursor.com/pricing now sends visitors to Grok's pricing page. See our Grok page for the chat side." },
    ],
  },
  {
    slug: "midjourney",
    name: "Midjourney",
    maker: "Midjourney, Inc.",
    website: "https://midjourney.com",
    title: "Midjourney Price in India: All Four Plans Compared",
    description: "Midjourney costs from $10 (about ₹930) to $120 a month and lists no free plan. See fast hours, private images and business use for each plan.",
    price: "Basic $10 · Standard $30 · Pro $60 · Mega $120 a month",
    overview: "Midjourney makes images and short videos from a text prompt. Its plan page lists four paid plans and no free one: Basic at $10 a month (about ₹930), Standard at $30 (about ₹2,790), Pro at $60 and Mega at $120. Paying yearly cuts each price by 20%.",
    useCases: [
      "Make concept art for a project",
      "Try several looks for a poster",
      "Turn a still image into a short clip",
    ],
    bodyMarkdown: `## Midjourney price in India

| Plan | Price a month | Monthly price if paid yearly | Fast GPU time a month |
|---|---|---|---|
| Basic | $10 (about ₹930) | $8 | 3.3 hours |
| Standard | $30 (about ₹2,790) | $24 | 15 hours, plus unlimited slower images |
| Pro | $60 (about ₹5,580) | $48 | 30 hours, plus stealth mode |
| Mega | $120 (about ₹11,160) | $96 | 60 hours, plus stealth mode |

Rupee amounts for dollar plans use about ₹93 to the dollar (24 December 2026) and leave out GST and card charges.

## Can I use the images for business?

Midjourney says subscribers can use their images in almost any way they want. A company with more than $1,000,000 in yearly revenue must be on Pro or Mega. Stealth mode, which keeps images out of public view, is also limited to those two plans, so do not use Basic or Standard for a confidential client job.

## Limits to know about

When Basic runs out of fast time, you wait for the next month or buy more at $4 an hour. Check any text inside an image letter by letter, above all in Hindi or another Indian script.`,
    pros: [
      "Slower unlimited images from Standard upwards",
      "20% off when paid yearly",
      "Clear rules on business use",
    ],
    cons: [
      "No free plan on its plan page",
      "Private images need Pro or Mega",
      "Priced in US dollars",
    ],
    bestFor: "Designers and creators who make images often.",
    notFor: "People who need one or two images a month.",
    verdict: "Basic gives a fixed amount of fast time. Standard adds unlimited slower images, which is the main reason to pay three times more.",
    faq: [
      { q: "Does Midjourney have a free trial?", a: "Its plan comparison page lists only paid plans. ChatGPT and Gemini both include limited image creation on their free plans." },
    ],
  },
  {
    slug: "elevenlabs",
    name: "ElevenLabs",
    maker: "ElevenLabs",
    website: "https://elevenlabs.io",
    title: "ElevenLabs Price in India: Free, Starter and Creator",
    description: "ElevenLabs is free for 10,000 credits a month. Starter is $6 (about ₹560) and adds commercial use. Compare credits and cost for each plan.",
    price: "Free · Starter $6 · Creator $22 · Pro $99 a month",
    overview: "ElevenLabs turns text into speech, clones voices and dubs audio. The free plan gives 10,000 credits a month. Starter costs $6 a month (about ₹560) and adds a commercial licence. Creator is $22 (about ₹2,050) and Pro is $99 (about ₹9,200). Prices are in US dollars.",
    useCases: [
      "Record a voiceover from a script",
      "Dub a video into another language",
      "Turn an article into audio",
    ],
    bodyMarkdown: `## ElevenLabs price in India

| Plan | Price a month | Credits a month | Notes |
|---|---|---|---|
| Free | $0 | 10,000 | No commercial licence |
| Starter | $6 (about ₹560) | 30,000 | Commercial licence and instant voice cloning |
| Creator | $22 (about ₹2,050) | 121,000 | Professional voice cloning |
| Pro | $99 (about ₹9,200) | 600,000 | Higher audio quality through the API |

Rupee amounts for dollar plans use about ₹93 to the dollar (24 December 2026) and leave out GST and card charges. The first month of Starter and Creator is discounted, so look at the renewal price.

## Can I use the free plan on YouTube?

Not for a channel that earns money. The commercial licence starts with the Starter plan.

## Limits to know about

Listen to the whole file before publishing. Names, places and rupee amounts are common places for a synthetic voice to slip. Only clone a voice if the person has agreed in writing.`,
    pros: [
      "Free plan for testing",
      "Commercial licence from $6 a month",
      "Speech, dubbing and cloning in one place",
    ],
    cons: [
      "No commercial use on the free plan",
      "Long scripts use up credits quickly",
      "Priced in US dollars",
    ],
    bestFor: "Creators who publish voiceovers or dubbed video.",
    notFor: "Anyone who wants to clone a voice without consent.",
    verdict: "Count the characters in a normal month of scripts first. That tells you which plan fits better than the feature list does.",
    faq: [
      { q: "Is a cloned voice legal in India?", a: "Using your own voice is fine. Copying someone else's voice without permission breaks the service's terms and can lead to a legal claim, so get written consent." },
    ],
  },
  {
    slug: "runway",
    name: "Runway",
    maker: "Runway",
    website: "https://runwayml.com",
    title: "Runway Price in India: Plans and Cost per Second",
    description: "Runway costs $15 a month (about ₹1,395) for 625 credits, or about 52 seconds of video. Compare the plans and the real cost of each second.",
    price: "Free · Standard $15 · Pro $35 · Max $95 a month",
    overview: "Runway makes and edits short video clips with AI. The free plan gives 125 credits once. Standard costs $15 a month (about ₹1,395), or $12 a month if paid yearly, and gives 625 credits. That is about 52 seconds of video on the Gen-4.5 model.",
    useCases: [
      "Make a short clip from a photo",
      "Create background shots for an edit",
      "Test an ad idea before filming",
    ],
    bodyMarkdown: `## Runway price in India

| Plan | Price a month | Monthly price if paid yearly | Credits a month |
|---|---|---|---|
| Free | $0 | $0 | 125, one time only |
| Standard | $15 (about ₹1,395) | $12 | 625 |
| Pro | $35 (about ₹3,255) | $28 | 2,250 |
| Max | $95 (about ₹8,835) | $76 | 9,500 |

Rupee amounts for dollar plans use about ₹93 to the dollar (24 December 2026) and leave out GST and card charges.

## How much video do the credits buy?

Runway's page puts Gen-4.5 at 60 credits for 5 seconds. On Standard, 625 credits is therefore about 52 seconds a month. At $15, that works out to about $0.29, or ₹27, for each second you generate, including the clips you throw away.

## Limits to know about

Clips are short, and a face or object can change from one clip to the next. Text on signs often comes out wrong. Standard and above remove the watermark.`,
    pros: [
      "No watermark from Standard upwards",
      "Yearly billing cuts 20%",
      "Free credits to try it once",
    ],
    cons: [
      "Free credits do not renew",
      "Failed clips use credits too",
      "Priced in US dollars",
    ],
    bestFor: "Editors who need short generated shots.",
    notFor: "Anyone expecting a full video from one prompt.",
    verdict: "Work out the cost per second you keep, not the plan price. If one clip in three is usable, the real cost is three times higher.",
    faq: [
      { q: "Is Runway free?", a: "Only as a trial. You get 125 credits once, which is about 10 seconds of Gen-4.5 video." },
    ],
  },
  {
    slug: "grok",
    name: "Grok",
    maker: "SpaceX (formerly xAI)",
    website: "https://grok.com",
    title: "Grok Price in India: Free, Plus and Premium Plans",
    description: "Grok has a free plan. Plus is $8 (about ₹745) and Premium $30 a month, and one plan now covers X and Cursor too. See what each level adds.",
    price: "Free · Plus $8 · Premium $30 · Super $100 · Ultra $200 a month",
    overview: "Grok is the AI assistant linked to X, formerly Twitter. xAI, its maker, became part of SpaceX in 2026. There is a limited free plan. Plus costs $8 a month (about ₹745) and Premium $30 (about ₹2,790). One subscription now covers Grok chat, X features and the Cursor code editor.",
    useCases: [
      "Follow what people on X are saying about a topic",
      "Summarise a long thread",
      "Get coding help with the same plan",
    ],
    bodyMarkdown: `## Grok price in India

| Plan | Price a month | What it adds |
|---|---|---|
| Free | $0 | Limited chat |
| Plus | $8 (about ₹745) | Shared AI usage, the X checkmark and fewer timeline ads |
| Premium | $30 (about ₹2,790) | 4 times the Plus usage, newer models, images and video |
| Super | $100 (about ₹9,300) | 15 times the Plus usage and early features |
| Ultra | $200 (about ₹18,600) | 50 times the Plus usage |

Rupee amounts for dollar plans use about ₹93 to the dollar (24 December 2026) and leave out GST and card charges. X may show a different rupee price when you subscribe in its app, so check there before you pay.

## Limits to know about

Posts on X are opinions and rumours as well as news. A summary of them is not evidence, and it is a poor basis for a decision about a share or a coin. Check a company claim on the NSE or BSE filings page.`,
    pros: [
      "Limited free plan",
      "One plan covers chat, X features and coding",
      "Can draw on public posts on X",
    ],
    cons: [
      "Posts on X can be wrong or paid promotion",
      "Higher plans cost $100 and $200",
      "Plan names changed in 2026",
    ],
    bestFor: "People who use X every day.",
    notFor: "Anyone looking for share or crypto tips.",
    verdict: "The free plan shows whether the link to X is useful to you. If you never use X, the paid plans include features you will not need.",
    faq: [
      { q: "Is SuperGrok still sold?", a: "The pricing page we checked on 24 December 2026 lists Free, Plus, Premium, Super and Ultra. Older articles that quote SuperGrok at $30 describe an earlier plan." },
    ],
  },
  {
    slug: "deepseek",
    name: "DeepSeek",
    maker: "DeepSeek",
    website: "https://deepseek.com",
    title: "DeepSeek in India: Price, Safety and Data Storage",
    description: "DeepSeek is free to use, but its hosted app stores data in China. See what is safe to share, how the API is billed and the open-model option.",
    price: "Free app · API billed by use",
    overview: "DeepSeek is a Chinese AI assistant with a free website and app, and models that anyone can download. Developers pay by use for the API. Its privacy policy says data is stored in China, so do not enter client, bank or identity details in the hosted app.",
    useCases: [
      "Work through a maths or logic problem",
      "Get help with code that is not confidential",
      "Run an open model on your own server",
    ],
    bodyMarkdown: `## DeepSeek price in India

The website and app are free. The API is charged in US dollars for each million tokens, and the price depends on the model and time of day. DeepSeek charges twice as much at peak hours, and much less for repeated input. Check its pricing page before you estimate a bill, because these rates change often.

## Is DeepSeek safe to use?

Use it for study and public information, not for private data. Your chats are handled by a company based in China and fall under Chinese law. In 2025, Italy blocked the app, and Australia, South Korea and Taiwan restricted it on government devices. India's finance ministry also told staff not to use ChatGPT or DeepSeek on office devices, according to Reuters.

## Can I use DeepSeek without sending data to China?

Yes, if you run the open model yourself or use a host in another country. In that case, the host's privacy terms apply. This needs technical skill and a paid server, so it suits a company more than one person.

## Limits to know about

The hosted app avoids some political topics. As with any assistant, check numbers and rules at the source.`,
    pros: [
      "Free website and app",
      "Open models can be downloaded",
      "API is cheaper outside peak hours",
    ],
    cons: [
      "Hosted data is stored in China",
      "Restricted on government devices in several countries",
      "Some topics are blocked in the hosted app",
    ],
    bestFor: "Students and developers working with public information.",
    notFor: "Anyone handling client or personal records.",
    verdict: "The hosted app and the open model carry different risks. Decide which one you mean before you compare it with other tools.",
    faq: [
      { q: "Is DeepSeek banned in India?", a: "We found no general ban. The finance ministry's 2025 advice covered office devices, and your employer may have its own rule." },
    ],
  },
  {
    slug: "qwen",
    name: "Qwen (Tongyi)",
    maker: "Alibaba",
    website: "https://chat.qwen.ai",
    title: "Qwen AI: Price, Open Models and Data Privacy",
    description: "Qwen chat is free and many of Alibaba's models can be downloaded. See the API price, what hosting costs and how private your data is.",
    price: "Free chat · open models · API billed by use",
    overview: "Qwen is Alibaba's family of AI models. You can use the chat website free of charge, download many of the models, or pay by use through Alibaba Cloud. It matters most to developers who want to run a model on their own servers.",
    useCases: [
      "Test an open model before building with it",
      "Run a model on a server you control",
      "Get coding help in the chat",
    ],
    bodyMarkdown: `## Qwen price in India

The chat site is free to use. Many Qwen models can be downloaded at no charge, but you pay for the server that runs them. The hosted API is billed in US dollars per million tokens and differs by model and region. For example, Alibaba Cloud listed its qwen3.8-max model at $2 for input and $6 for output outside China on 24 December 2026.

## Hosted Qwen or your own copy?

With the hosted chat or API, your data goes to Alibaba. With a downloaded model on your own server, it does not leave your setup. That difference matters more for private data than any feature.

## Limits to know about

There are many Qwen models with similar names, and licences differ between them, so read the licence on the model page before commercial use. Test it in the Indian language you need before you build on it.`,
    pros: [
      "Free chat site",
      "Many models can be downloaded",
      "You can keep data on your own server",
    ],
    cons: [
      "Hosted use sends data to Alibaba",
      "Licences differ between models",
      "Running a model needs technical skill",
    ],
    bestFor: "Developers comparing open models.",
    notFor: "People who want a simple everyday assistant with support in India.",
    verdict: "Qwen is a developer's choice first. For everyday chat, a tool with rupee pricing and local support is simpler.",
    faq: [
      { q: "Is Qwen free for commercial use?", a: "Many of its models allow it, but not every model has the same licence. Check the licence file for the exact model you download." },
    ],
  },
  {
    slug: "doubao",
    name: "Doubao",
    maker: "ByteDance",
    website: "https://doubao.com",
    title: "Can You Use Doubao in India? Price and Language",
    description: "Doubao is ByteDance's AI assistant for China. It has no India price that we could find, and its site is in Chinese. See what to use instead.",
    price: "No India price",
    overview: "Doubao is an AI assistant from ByteDance, the company behind TikTok. It is made for users in China, in Chinese. We found no India price, Hindi version or Indian support, so it is not a practical everyday choice for most readers here.",
    useCases: [
      "Practise Mandarin",
      "Follow how AI products develop in China",
    ],
    bodyMarkdown: `## Can you use Doubao in India?

It is built for people in China. The site and help pages are in Chinese, and there is no India price. Developers reach the models through Volcano Engine, ByteDance's cloud service, whose pages are also in Chinese and priced in yuan.

## What to know about ByteDance and India

India blocked TikTok and other Chinese apps in June 2020. That order named specific apps, and Doubao did not exist then. Still, a business should not depend on a service that has no Indian support and an uncertain position here.

## Limits to know about

Your chats are handled by a company based in China and fall under Chinese law. Do not enter personal, client or bank details.`,
    pros: [
      "Useful for learning about AI in China",
      "Chinese-language practice",
    ],
    cons: [
      "Site and support are in Chinese",
      "No India price or support",
      "Data is handled under Chinese law",
    ],
    bestFor: "Mandarin learners and people who follow the Chinese market.",
    notFor: "Everyday use in India.",
    verdict: "Most readers in India will find another assistant easier to use and pay for.",
    faq: [
      { q: "What can I use in India instead of Doubao?", a: "ChatGPT and Gemini both have free plans and list paid plans in rupees." },
    ],
  },
  {
    slug: "kimi",
    name: "Kimi",
    maker: "Moonshot AI",
    website: "https://kimi.com",
    title: "Kimi AI: Free Plan, API Price and Data Privacy",
    description: "Kimi AI is free to chat with and is built for long documents. See its API prices from $0.30 per million tokens and what not to upload to it.",
    price: "Free chat · API billed by use",
    overview: "Kimi is an AI assistant from Moonshot AI, a Beijing company started in 2023. It is known for reading long documents. You can chat for free, and developers pay for the API by use, from $0.30 per million input tokens on the Kimi K3.2 Flash model.",
    useCases: [
      "Summarise a long public document",
      "Ask questions across several files",
      "Get help with code",
    ],
    bodyMarkdown: `## Kimi price in India

| Model | Input, per million tokens | Output, per million tokens |
|---|---|---|
| K3.2 Flash | $0.30 | $1.20 |
| K3.1 Pro | $2 | $10 |
| K3 | $3 | $15 |

These are the API prices on Moonshot's developer site on 24 December 2026. Chatting on the website is free. The site also has a paid membership page, but we could not read its prices, so check them after you sign in.

## Limits to know about

Your chats are handled by a company based in China and fall under Chinese law. Use it for public documents, not for bank statements, contracts or client files. A long document also gives more room for a missed line, so check any figure against the page it came from.`,
    pros: [
      "Free chat",
      "Built for long documents",
      "API prices are published",
    ],
    cons: [
      "Data is handled under Chinese law",
      "Membership prices were not readable without signing in",
      "No India price",
    ],
    bestFor: "Reading long public documents.",
    notFor: "Private financial or legal papers.",
    verdict: "Kimi is a fair option for public reports. For private papers, use a service your firm has approved.",
    faq: [
      { q: "Can Kimi read a mutual fund factsheet?", a: "Yes, a factsheet is a public document. Ask it to quote the page number, then check the expense ratio and returns in the original." },
    ],
  },
  {
    slug: "ernie-bot",
    name: "Ernie Bot",
    maker: "Baidu",
    website: "https://yiyan.baidu.com",
    title: "Can You Use Ernie Bot in India? Language and Access",
    description: "Ernie Bot is Baidu's AI assistant, also called Wenxin. Its site is in Chinese and has no India price. See who it suits and the open models.",
    price: "No India price",
    overview: "Ernie Bot, also called Wenxin, is an AI assistant from Baidu, China's largest search company. It opened to the public in China in 2023. The site is in Chinese and we found no India price, so it is of interest mainly for research on China.",
    useCases: [
      "Search Chinese-language sources",
      "Compare answers with a tool trained outside China",
    ],
    bodyMarkdown: `## Can you use Ernie Bot in India?

The site opens from India, but it now runs inside Baidu's Chinese search page. Menus and help are in Chinese. There is no rupee price or Indian support.

## Is there an easier way to try Ernie models?

Baidu released its ERNIE 4.5 models as open models in 2025. A developer can download one and run it without a Baidu account.

## Limits to know about

Your chats are handled by a company based in China and fall under Chinese law. It avoids some political topics. Do not rely on it for Indian tax, banking or scheme rules.`,
    pros: [
      "Useful for Chinese-language search",
      "Some models are open",
    ],
    cons: [
      "Site and support are in Chinese",
      "No India price",
      "Not a source for Indian rules",
    ],
    bestFor: "Researchers who read Chinese.",
    notFor: "Everyday use in India.",
    verdict: "Unless you need Chinese sources, another assistant will be easier to use.",
    faq: [
      { q: "Is Ernie Bot the same as Wenxin Yiyan?", a: "Yes. Wenxin Yiyan is the Chinese name, and Ernie Bot is the English one." },
    ],
  },
  {
    slug: "hunyuan",
    name: "Hunyuan",
    maker: "Tencent",
    website: "https://hunyuan.tencent.com",
    title: "Tencent Hunyuan: Open Models, Cost and Licence",
    description: "Hunyuan is Tencent's set of AI models for text, video and 3D. Many are free to download. See what running one costs and what to check first.",
    price: "Open models · cloud API billed by use",
    overview: "Hunyuan is Tencent's family of AI models for text, images, video and 3D objects. Several can be downloaded, which is how most people outside China use them. The models are free to download, but you pay for the graphics server that runs them.",
    useCases: [
      "Make a rough 3D model for a game",
      "Test an open video model",
      "Build a prototype on your own server",
    ],
    bodyMarkdown: `## Hunyuan price in India

There is no consumer plan priced for India. The cost is your own hardware or a rented graphics server, charged by the hour. Tencent Cloud also sells access to the models. Get a quote from the provider before you plan a project.

## Check the licence first

Tencent's open models come with its own licence, which has carried limits on where and at what scale you can use them. Read the licence for the exact model before you use it in paid work.

## Limits to know about

Generated 3D objects usually need cleaning up by an artist. Setting up the models takes technical skill. Your chats are handled by a company based in China and fall under Chinese law. That applies to Tencent's hosted service, not to a copy on your own server.`,
    pros: [
      "Several models can be downloaded",
      "Covers 3D as well as text and images",
      "Own-server use keeps data with you",
    ],
    cons: [
      "Needs a graphics server and technical skill",
      "Licence limits apply",
      "No consumer plan for India",
    ],
    bestFor: "Developers and artists testing open 3D or video models.",
    notFor: "People who want a ready-to-use chatbot.",
    verdict: "Hunyuan is a set of models to build with. If you cannot run a model yourself, it is not the right starting point.",
    faq: [
      { q: "Can Hunyuan 3D models be used in a game I sell?", a: "It depends on the licence of the model version you used. Read it before release and keep a copy." },
    ],
  },
  {
    slug: "glm",
    name: "GLM (Z.ai)",
    maker: "Zhipu AI (Z.ai)",
    website: "https://z.ai",
    title: "GLM (Z.ai) Coding Plan: Price in India and Limits",
    description: "The GLM Coding Plan starts at $18 a month (about ₹1,675) and the Z.ai chat is free. See what the US entity list means for Indian developers.",
    price: "Free chat · Coding Plan from $18 a month",
    overview: "GLM is a family of AI models from the Chinese company Zhipu, which uses the name Z.ai. Chat is free. Its Coding Plan for developers starts at $18 a month (about ₹1,675) and works with several coding tools. The company has been on the US entity list since January 2025.",
    useCases: [
      "Use a GLM model inside a coding tool",
      "Download an open model to test",
    ],
    bodyMarkdown: `## GLM price in India

The chat site is free. Z.ai's documentation says the Coding Plan starts at $18 a month, about ₹1,675 before GST and card charges. Many older articles quote $3 to $6 a month, which no longer matches. Compare it with [GitHub Copilot](/ai-tools/github-copilot), which starts at $10.

## What does the US entity list mean for you?

The list restricts what US companies can export to Zhipu. It does not ban people in India from using GLM. But a US client may not allow it in their project, so ask before you use it on their work.

## Limits to know about

Your chats are handled by a company based in China and fall under Chinese law. Do not paste private code into the hosted service unless your employer allows it. Some GLM models can be downloaded and run on your own server instead.`,
    pros: [
      "Free chat",
      "Works with several coding tools",
      "Some models can be downloaded",
    ],
    cons: [
      "The Coding Plan costs more than older articles say",
      "Entity-list status can be a problem for US clients",
      "Hosted data is handled under Chinese law",
    ],
    bestFor: "Developers testing alternatives for public or personal code.",
    notFor: "Teams whose US clients restrict suppliers.",
    verdict: "At $18 a month, GLM's Coding Plan is no longer a very low-cost option, so compare it with other coding plans on price.",
    faq: [
      { q: "Is Zhipu the same company as Z.ai?", a: "Yes. Z.ai is the name Zhipu uses for its products outside China." },
    ],
  },
  {
    slug: "minimax",
    name: "MiniMax (Hailuo)",
    maker: "MiniMax",
    website: "https://hailuoai.video",
    title: "MiniMax Hailuo: Plans, Cost per Clip and Limits",
    description: "Hailuo is MiniMax's tool for making short videos from text or photos. See how to compare its cost with Runway and what to check before paying.",
    price: "Paid plans, see the official site",
    overview: "MiniMax is a Chinese AI company best known for Hailuo, a tool that turns text or a photo into a short video. It also makes speech and language models. The plan prices load only inside the site, so this page does not quote one.",
    useCases: [
      "Turn a product photo into a short clip",
      "Test an idea for a reel",
      "Generate speech for a draft video",
    ],
    bodyMarkdown: `## MiniMax Hailuo price in India

The subscription page did not show its prices to our check on 24 December 2026, and we found no rupee price list. Look at three things before you pay: the credits in the plan, the credits used by one clip and whether the watermark is removed.

## How to compare it with Runway

Use the cost per second. [Runway](/ai-tools/runway) works out to about ₹27 for each second generated on its $15 plan. Divide Hailuo's monthly price by the seconds its credits buy, then compare the two.

## Limits to know about

Clips are short, and hands, faces and text can come out wrong. Your chats are handled by a company based in China and fall under Chinese law. Do not upload photos of other people without their consent, or a client's unreleased product.`,
    pros: [
      "Makes video from text or a photo",
      "Also offers speech tools",
    ],
    cons: [
      "Prices are not shown clearly before sign-in",
      "Clips are short",
      "Uploads are handled under Chinese law",
    ],
    bestFor: "Creators testing short clips with their own images.",
    notFor: "Client work with confidential images.",
    verdict: "Try a few clips of the kind you need, and count how many were usable, before you choose a plan.",
    faq: [
      { q: "Are MiniMax and Hailuo the same?", a: "MiniMax is the company. Hailuo is its video product." },
    ],
  },
  {
    slug: "krutrim",
    name: "Krutrim",
    maker: "Krutrim (founded by Bhavish Aggarwal)",
    website: "https://www.olakrutrim.com",
    title: "Is Krutrim AI Still Available? What Happened to Kruti",
    description: "Krutrim's free chatbot, Kruti, has been offline since April 2026. See what the company sells now and which assistants work in Indian languages.",
    price: "Assistant offline · cloud billed by use",
    overview: "Krutrim is an Indian AI company started by Ola founder Bhavish Aggarwal. Its free assistant, Kruti, went offline in April 2026, and we could not open krutrim.ai on 24 December 2026. The company now sells cloud computing to businesses, so there is no Krutrim chatbot to sign up for.",
    useCases: [
      "Rent computing power for an AI project",
      "Run code in a cloud sandbox",
    ],
    bodyMarkdown: `## Is Krutrim AI still available?

The chatbot is not. Inc42, YourStory and Outlook Business reported in April 2026 that Kruti had disappeared from the web, Google Play and the App Store. TechCrunch reported in May 2026 that the company had moved to cloud services. We found no statement from Krutrim that the assistant will return.

## What does Krutrim sell now?

Krutrim Cloud sells computing and AI tools to developers and companies. Its site showed a sandbox from ₹5.61 an hour on 24 December 2026. This is a business service and not an assistant for everyday questions.

## If you still have the app

Be careful with any app or site that claims to be Krutrim's chatbot today. Do not enter a phone number, OTP or payment details. Follow links only from the company's own website.`,
    pros: [
      "Cloud prices are listed in rupees",
      "Indian company",
    ],
    cons: [
      "The assistant has been offline since April 2026",
      "Cloud service is for developers and companies",
    ],
    bestFor: "Developers comparing Indian cloud providers.",
    notFor: "Anyone looking for a chatbot.",
    verdict: "Older pages that call Krutrim a free chatbot are out of date.",
    faq: [
      { q: "What can I use for Indian languages instead?", a: "Gemini and ChatGPT both have free plans. Test your own language in each. Developers can look at Sarvam AI." },
    ],
  },
  {
    slug: "sarvam-ai",
    name: "Sarvam AI",
    maker: "Sarvam AI",
    website: "https://sarvam.ai",
    title: "Sarvam AI Price: Speech and Voice API Rates in ₹",
    description: "Sarvam AI charges ₹0.49 a minute for speech to text and ₹2 per 1,000 characters for text to speech. See the rates and who the service suits.",
    price: "Pay as you go · speech from ₹0.41 a minute on the Growth plan",
    overview: "Sarvam AI is an Indian company that builds language and speech models for Indian languages. Businesses use its API to turn speech into text, and text into speech. On the pay-as-you-go plan, speech to text costs ₹0.49 a minute and text to speech ₹2 per 1,000 characters.",
    useCases: [
      "Write out a customer call as text",
      "Add an Indian-language voice to an app",
      "Build a phone assistant",
    ],
    bodyMarkdown: `## Sarvam AI price

| Service | Pay as you go | Growth, ₹49,999 a month |
|---|---|---|
| Speech to text | ₹0.49 a minute | ₹0.41 a minute |
| Text to speech (Bulbul V4 Flash) | ₹2 per 1,000 characters | ₹1.70 per 1,000 characters |
| Text to speech (Bulbul V3) | ₹3 per 1,000 characters | ₹2.70 per 1,000 characters |

These are the rupee prices on Sarvam's site on 24 December 2026. At ₹0.49 a minute, 1,000 minutes of calls cost ₹490 to write out. Voice agents are priced separately, from ₹3 a minute.

## Is there a Sarvam app for everyday use?

Sarvam's main customers are developers and businesses. Its site also offers Indus Cowork, an assistant for research and documents. See the site for current access.

## Limits to know about

Test with real recordings, including background noise and mixed Hindi and English, before you decide. A phone call holds personal data, so tell callers that it is recorded and check where the audio is stored.`,
    pros: [
      "Prices listed in rupees",
      "Built for Indian languages",
      "No monthly commitment on pay as you go",
    ],
    cons: [
      "Mostly aimed at developers",
      "Accuracy needs testing on your own audio",
    ],
    bestFor: "Businesses that handle calls or text in Indian languages.",
    notFor: "People who want a general assistant without any setup.",
    verdict: "The pay-as-you-go plan lets a small business test on real calls before it commits to a monthly plan.",
    faq: [
      { q: "Is Sarvam AI free?", a: "There is no monthly fee on the pay-as-you-go plan, but you buy credits and pay for what you use." },
    ],
  },
  {
    slug: "bharatgpt",
    name: "BharatGPT",
    maker: "CoRover",
    website: "https://corover.ai",
    title: "BharatGPT: Price, Uses and What to Ask CoRover",
    description: "BharatGPT is CoRover's AI platform for businesses, priced on request. See what to ask for in a quote and how it differs from Hanooman.",
    price: "Price on request",
    overview: "BharatGPT is CoRover's AI platform for companies and government bodies that want a chat, voice or video assistant in Indian languages. It is not a public chatbot like ChatGPT. There is no published price, so a business has to ask CoRover for a quote.",
    useCases: [
      "Answer customer questions by voice or chat",
      "Run a helpline in several languages",
    ],
    bodyMarkdown: `## BharatGPT price

CoRover does not publish a price. Ask for a written quote that covers these points:

- the number of conversations a month and the cost if you go over it
- the languages, and whether voice and video are included
- where the data is stored and who can read it
- set-up cost, support hours and how to leave the contract

## Is BharatGPT the same as Hanooman?

No. BharatGPT is CoRover's product. [Hanooman](/ai-tools/hanooman) came from SML India. The names were often mixed up in 2024 news reports.

## Limits to know about

CoRover's language and customer numbers are its own claims. Ask for a trial with your real customer questions, and include a clear way to reach a person.`,
    pros: [
      "Voice, chat and video for businesses",
      "Made for Indian languages",
    ],
    cons: [
      "No published price",
      "Not open to individual users as an everyday chatbot",
    ],
    bestFor: "Organisations with a large volume of customer questions.",
    notFor: "Individuals and very small shops.",
    verdict: "Judge it on a trial with your own questions and a written price, not on a demo.",
    faq: [
      { q: "Can I use BharatGPT for free?", a: "CoRover's site offers a way to try it and a demo for businesses. For free everyday chat, Gemini or ChatGPT is closer to what you need." },
    ],
  },
  {
    slug: "hanooman",
    name: "Hanooman",
    maker: "SML India",
    website: "",
    title: "Is Hanooman AI Still Working? Status and Options",
    description: "The Hanooman AI website no longer opened the product when we checked in December 2026. See what we found and which assistants you can use.",
    price: "Website not working",
    overview: "Hanooman is an Indian-language AI chatbot that SML India launched with 3AI Holding in May 2024. When we checked on 24 December 2026, hanooman.ai no longer opened the product and showed a domain registrar's page. We could not confirm that the service is still running.",
    useCases: [
      "Look up what Hanooman was",
      "Find a working alternative for Indian languages",
    ],
    bodyMarkdown: `## Is Hanooman AI still working?

We could not confirm it. On 24 December 2026, www.hanooman.ai showed a page saying the domain had recently been registered through Namecheap. We found no closing notice from SML India, and no recent news about the app.

## Is it safe to use a Hanooman app or site?

Treat any site that uses the name with care. When a domain changes hands, a new owner can put anything on it. Do not enter your phone number, an OTP or a password unless you can confirm that SML India runs the service.

## What was Hanooman?

It launched with support for 12 Indian languages, and the company later said it covered 98 languages. It was offered free of charge. Those are launch claims, and we have not checked them.`,
    pros: [
      "Aimed at Indian languages",
    ],
    cons: [
      "The website no longer opens the product",
      "No recent update from the company that we could find",
    ],
    bestFor: "Readers checking whether the service still exists.",
    notFor: "Anyone who needs a working assistant today.",
    verdict: "Use another tool until SML India confirms where the service can be found.",
    faq: [
      { q: "What can I use instead of Hanooman?", a: "Gemini and ChatGPT both have free plans and accept Indian languages. Test the language you need in each." },
    ],
  },
];

export function detailBySlug(slug: string): AiToolDetail | undefined {
  return aiToolDetails.find((d) => d.slug === slug);
}

export function detailByName(name: string): AiToolDetail | undefined {
  return aiToolDetails.find((d) => d.name === name);
}
