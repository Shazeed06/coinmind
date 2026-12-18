// Central site configuration: change brand/domain here once, reflects everywhere.

export const site = {
  name: "CoinMind",
  tagline: "Smarter money decisions, powered by AI",
  // Canonical host. Served on Cloudflare Workers with the apex (coinmind.in) as
  // the primary custom domain; www.coinmind.in 301-redirects to the apex. Apex
  // is the canonical so sitemap, canonicals and OG stay consistent with what
  // actually serves.
  url: "https://coinmind.in",
  // Official domain mailbox powered by Cloudflare Email Routing (forwards to Gmail).
  email: "contact@coinmind.in",
  description:
    "Free personal finance calculators for India: SIP, EMI, income tax, FD, PPF and more. Educational guides, explained clearly. No sign-up.",
  locale: "en",
  authorName: "MD Sahil",
  // Named author/editor behind the content: E-E-A-T "Who" for a YMYL finance
  // site. CA (Final) is a genuine, relevant finance credential.
  author: {
    firstName: "MD",
    lastName: "Sahil",
    fullName: "MD Sahil",
    slug: "sahil",
    role: "Founder & Lead Analyst",
    credential: "CA (Final) candidate",
    bio: "MD Sahil is the founder of CoinMind and a CA (Final) candidate based in New Delhi. He builds free, verified personal finance calculators and explainers for Indian taxpayers and retail investors.",
    education: "CA (Final) candidate",
    location: "New Delhi, India",
    sebiDisclaimer: "Not a SEBI-registered investment adviser. This site is educational.",
  },
  // Analytics, Tag Manager & Search Console (CoinMind live accounts):
  gaId: "G-1ZQB0YPJCS", // GA4 Measurement ID
  gtmId: "GTM-5MMG4KLC",
  // Microsoft Clarity project id (heatmaps + session replay).
  clarityId: "z5x5yha3vs",
  googleVerification: "-S3tJnGDGCsP1TZH2m4Pf22meQCkexKzN-u0LfpyBDY", // GSC HTML-tag token
  // IndexNow key (Bing/Yandex/Naver instant indexing: also feeds ChatGPT Search
  // via Bing's index). The key file lives at /<key>.txt in public/.
  indexNowKey: "50d24150aec21af2e12f5995d1758905",
  // Google AdSense publisher ID: the FULL client value "ca-pub-XXXXXXXXXXXXXXXX".
  // This switches on the AdSense loader script (for site review + serving ads);
  // the matching line is in public/ads.txt.
  adsenseClientId: "ca-pub-5677983073792236",
} as const;

export type NavItem = {
  label: string;
  href: string;
  desc?: string;
  group?: string;
  /** Optional lucide icon key (see ICONS in components/Header.tsx). */
  icon?: string;
};

export const primaryNav: NavItem[] = [
  { label: "Calculators", href: "/calculators", desc: "SIP, EMI, tax, FD & more", group: "Finance" },
  { label: "Guides", href: "/blog", desc: "How-to & money tips", group: "Finance" },
  { label: "Glossary", href: "/glossary", desc: "Finance & AI terms", group: "Finance" },
  { label: "Finance Tools", href: "/tools/budget-planner", desc: "Budgeting, tax & career tools", group: "Tools" },
  { label: "AI Tools", href: "/ai-tools", desc: "Reviews & comparisons", group: "AI" },
  { label: "Ask AI", href: "/ai-assistant", desc: "Free AI money assistant", group: "AI" },
];

/**
 * Header navigation. Five clear top-level menus, each with a simple dropdown:
 * a 2-column list of its key links (icon + label + one-line description) and a
 * "View all" link to the section. `icon` keys resolve against ICONS in
 * components/Header.tsx; items without one fall back to a keyword match.
 */
export type NavMenu = {
  label: string;
  href: string;
  tagline?: string;
  items: NavItem[];
};

export const navMenus: NavMenu[] = [
  {
    label: "Calculators",
    href: "/calculators",
    tagline: "57+ free India money, tax & loan calculators",
    items: [
      { label: "SIP Calculator", href: "/calculators/sip", desc: "Mutual fund returns & compounding", icon: "invest", group: "Wealth & SIP" },
      { label: "Step-Up SIP", href: "/calculators/step-up-sip", desc: "Annual top-up wealth projection", icon: "invest", group: "Wealth & SIP" },
      { label: "Crorepati Goal", href: "/calculators/crorepati-calculator", desc: "Target ₹1 Crore SIP roadmap", icon: "sparkles", group: "Wealth & SIP" },
      { label: "Lumpsum & MF", href: "/calculators/lumpsum", desc: "One-time investment returns", icon: "chart", group: "Wealth & SIP" },
      { label: "Income Tax (FY 26-27)", href: "/calculators/income-tax", desc: "New vs Old tax regime", icon: "tax", group: "Tax, Salary & Loans" },
      { label: "Zero-Tax Salary", href: "/calculators/zero-tax-salary", desc: "Pay ₹0 tax up to ₹12.75L", icon: "tax", group: "Tax, Salary & Loans" },
      { label: "In-Hand Salary", href: "/calculators/take-home-salary", desc: "CTC to monthly take-home pay", icon: "budget", group: "Tax, Salary & Loans" },
      { label: "EMI Calculator", href: "/calculators/emi", desc: "Home, car & personal loan EMI", icon: "loan", group: "Tax, Salary & Loans" },
      { label: "FD Calculator", href: "/calculators/fd", desc: "Fixed deposit maturity & payout", icon: "savings", group: "Savings & Creator" },
      { label: "PPF Calculator", href: "/calculators/ppf", desc: "Tax-free 15-year PPF corpus", icon: "ppf", group: "Savings & Creator" },
      { label: "NPS Calculator", href: "/calculators/nps", desc: "Retirement corpus & pension", icon: "retire", group: "Savings & Creator" },
      { label: "YouTube Earnings", href: "/calculators/youtube-earnings", desc: "Views to INR & niche RPM", icon: "live", group: "Savings & Creator" },
    ],
  },
  {
    label: "Markets & IPO",
    href: "/ipos",
    tagline: "Indian IPO pipeline, live gold & policy rates",
    items: [
      { label: "Live IPO Calendar", href: "/ipos", desc: "Open & Dec 2026 mainboard IPOs", icon: "rocket", group: "IPO Desk" },
      { label: "Carlsberg India IPO", href: "/ipos/carlsberg-india-ipo", desc: "Open 17–21 Dec · ₹404–₹425 band", icon: "flame", group: "IPO Desk" },
      { label: "Anjali Labtech IPO", href: "/ipos/anjali-labtech-ipo", desc: "Open 18–22 Dec · ₹512–₹539 band", icon: "flame", group: "IPO Desk" },
      { label: "Upcoming IPOs 2026–27", href: "/ipos/upcoming-ipo", desc: "Dec 22–24 batch & 2027 UDRHPs", icon: "chart", group: "IPO Desk" },
      { label: "Allotment Status", href: "/ipos/ipo-allotment-status", desc: "BSE, NSE & MUFG/KFintech check", icon: "tax", group: "IPO Desk" },
      { label: "Finance Today", href: "/finance-today", desc: "Live RBI, FD, PPF & tax rates", icon: "live", group: "Live Rates & Data" },
      { label: "Gold Rate Live", href: "/gold-rate", desc: "22K & 24K price in 25+ cities", icon: "sparkles", group: "Live Rates & Data" },
      { label: "Silver Rate Live", href: "/silver-rate", desc: "1 Kg & 10g Chandi + GST", icon: "sparkles", group: "Live Rates & Data" },
      { label: "Rate History Research", href: "/research", desc: "RBI repo, EPF & PPF charts", icon: "chart", group: "Live Rates & Data" },
    ],
  },
  {
    label: "Learn",
    href: "/blog",
    tagline: "Plain-English guides, hubs & comparisons",
    items: [
      { label: "Investing & SIP Hub", href: "/investing", desc: "Mutual funds, stocks & gold", icon: "invest", group: "Topic Hubs" },
      { label: "Income Tax Hub", href: "/income-tax", desc: "Slabs, 80C/80D & ITR filing", icon: "tax", group: "Topic Hubs" },
      { label: "Loans & Credit Hub", href: "/loans", desc: "Home loan math & EMIs", icon: "loan", group: "Topic Hubs" },
      { label: "Savings & Retirement", href: "/retirement", desc: "FD, PPF, NPS, EPF & FIRE", icon: "retire", group: "Topic Hubs" },
      { label: "All Guides & Articles", href: "/blog", desc: "175+ India money explainers", icon: "book", group: "Read & Compare" },
      { label: "Side-by-Side Comparisons", href: "/comparisons", desc: "Old vs New tax, SIP vs FD", icon: "compare", group: "Read & Compare" },
      { label: "Finance Glossary", href: "/glossary", desc: "100+ terms with examples", icon: "book", group: "Read & Compare" },
      { label: "Finance & AI News", href: "/news", desc: "Policy & market explainers", icon: "live", group: "Read & Compare" },
    ],
  },
  {
    label: "Tools",
    href: "/tools",
    tagline: "Free browser utilities with zero sign-up",
    items: [
      { label: "Budget Planner", href: "/tools/budget-planner", desc: "50/30/20 income & expenses", icon: "budget", group: "Finance & Career" },
      { label: "Tax Break-Even Tool", href: "/tax-regime-break-even", desc: "Old vs New deduction threshold", icon: "compare", group: "Finance & Career" },
      { label: "Credit Score Simulator", href: "/credit-score", desc: "90-day CIBIL boost planner", icon: "credit", group: "Finance & Career" },
      { label: "Invoice Generator", href: "/tools/invoice-generator", desc: "Clean GST PDF invoices", icon: "tax", group: "Finance & Career" },
      { label: "Resume Builder", href: "/resume-builder", desc: "ATS-friendly CV PDF maker", icon: "resume", group: "Finance & Career" },
      { label: "Are You Rich?", href: "/tools/are-you-rich", desc: "India income percentile check", icon: "target", group: "Finance & Career" },
      { label: "Merge & Split PDF", href: "/tools/merge-pdf", desc: "Edit PDFs offline in browser", icon: "fileText", group: "PDF & Everyday" },
      { label: "Image Compressor", href: "/tools/compress-image", desc: "Shrink JPG, PNG & WebP free", icon: "image", group: "PDF & Everyday" },
    ],
  },
  {
    label: "AI & Prompts",
    href: "/ai-tools",
    tagline: "AI finance assistants, prompts & tool reviews",
    items: [
      { label: "Ask CoinMind AI", href: "/ai-assistant", desc: "Free AI money assistant", icon: "bot", group: "Interactive AI" },
      { label: "20 Finance Prompts", href: "/finance-prompts", desc: "Ready prompts for ChatGPT & Claude", icon: "sparkles", group: "Interactive AI" },
      { label: "AI Tools Directory", href: "/ai-tools", desc: "20+ models rated & priced", icon: "star", group: "Reviews & Guides" },
      { label: "Claude for Finance", href: "/ai-tools/claude-for-finance", desc: "Portfolios & Excel workflows", icon: "sparkles", group: "Reviews & Guides" },
      { label: "What is MCP?", href: "/ai-tools/what-is-mcp", desc: "Model Context Protocol guide", icon: "book", group: "Reviews & Guides" },
      { label: "What MCP Can Do", href: "/ai-tools/mcp-use-cases", desc: "Use cases, servers & safety", icon: "book", group: "Reviews & Guides" },
    ],
  },
];

export const footerNav: { title: string; items: NavItem[] }[] = [
  {
    title: "Finance Hubs",
    items: [
      { label: "SIP Hub", href: "/sip" },
      { label: "Investing Hub", href: "/investing" },
      { label: "Income Tax Hub", href: "/income-tax" },
      { label: "Loans Hub", href: "/loans" },
      { label: "Savings Hub", href: "/savings" },
      { label: "Retirement Hub", href: "/retirement" },
      { label: "Gold Hub", href: "/gold" },
      { label: "Live Gold Rate", href: "/gold-rate" },
      { label: "Live Silver Rate", href: "/silver-rate" },
      { label: "Budgeting Hub", href: "/budgeting" },
      { label: "Credit Score Hub", href: "/credit-score" },
    ],
  },
  {
    title: "Calculators",
    items: [
      { label: "SIP Calculator", href: "/calculators/sip" },
      { label: "Crorepati SIP", href: "/calculators/crorepati-calculator" },
      { label: "Zero Tax Salary", href: "/calculators/zero-tax-salary" },
      { label: "YouTube Earnings", href: "/calculators/youtube-earnings" },
      { label: "Income Tax Calculator", href: "/calculators/income-tax" },
      { label: "EMI Calculator", href: "/calculators/emi" },
      { label: "FD Calculator", href: "/calculators/fd" },
      { label: "All calculators", href: "/calculators" },
    ],
  },
  {
    title: "Finance Tools",
    items: [
      { label: "Budget Planner", href: "/tools/budget-planner" },
      { label: "Invoice Generator", href: "/tools/invoice-generator" },
      { label: "Tax Break-Even", href: "/tax-regime-break-even" },
      { label: "Credit Score Simulator", href: "/credit-score" },
      { label: "Resume Builder", href: "/resume-builder" },
      { label: "All tools", href: "/tools" },
    ],
  },
  {
    title: "Explore",
    items: [
      { label: "AI Tools Directory", href: "/ai-tools" },
      { label: "Finance Today", href: "/finance-today" },
      { label: "Finance & AI Glossary", href: "/glossary" },
      { label: "Finance & AI News", href: "/news" },
      { label: "Guides & How-tos", href: "/blog" },
    ],
  },
  {
    title: "Trust & Transparency",
    items: [
      { label: "About the Author", href: "/authors/sahil" },
      { label: "Editorial Policy", href: "/editorial-policy" },
      { label: "Financial Review Process", href: "/financial-review-process" },
      { label: "Official Sources", href: "/sources" },
      { label: "Affiliate Disclosure", href: "/affiliate-disclosure" },
    ],
  },
  {
    title: "Company",
    items: [
      { label: "About", href: "/about" },
      { label: "Methodology", href: "/methodology" },
      { label: "Corrections", href: "/corrections" },
      { label: "Contact", href: "/contact" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Disclaimer", href: "/disclaimer" },
      { label: "Terms of Service", href: "/terms" },
    ],
  },
];
