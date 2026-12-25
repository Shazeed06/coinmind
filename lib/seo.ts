import type { Metadata } from "next";
import { site } from "./site";

type SeoDef = {
  title: string;
  desc: string;
  keywords?: string[];
  ogTitle?: string;
  ogDesc?: string;
  image?: string;
  locale?: string;
};

const BASE = site.url;
const DEF_IMG = "/opengraph-image.png";

function mk(path: string, d: SeoDef): Metadata {
  const title = d.title;
  const desc = d.desc;
  const canonical = `${BASE}${path}`;
  return {
    title: { absolute: title },
    description: desc,
    keywords: d.keywords,
    alternates: { canonical },
    openGraph: {
      title: d.ogTitle || title,
      description: d.ogDesc || desc,
      url: canonical,
      type: "website",
      siteName: site.name,
      locale: d.locale || "en_IN",
      images: [{ url: d.image || DEF_IMG, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title: d.ogTitle || title,
      description: d.ogDesc || desc,
      images: [d.image || DEF_IMG],
    },
    robots: { index: true, follow: true },
  };
}

// ----------------------- PAGE META -----------------------
//
// Only exports that a page actually imports live here. Calculator and tool
// pages build their metadata inline via calcMeta()/toolMeta() at the top of
// each page file, so per-slug constants for those routes are deliberately not
// kept: two competing title sets for the same URL is how titles drift.

export const HOME = mk("/", {
  title: "Financial Calculators India: In-Hand Salary, SIP, EMI & Tax",
  desc: "Free financial calculators for India. Work out in-hand salary, income tax for FY 2026-27, SIP returns and loan EMI, with the formula shown. No sign-up.",
  keywords: [
    "financial calculator India",
    "in hand salary calculator",
    "SIP calculator India",
    "income tax calculator FY 2026-27",
    "EMI calculator India",
    "gold rate today",
    "IPO GMP today",
    "crorepati calculator",
    "FD calculator",
    "PPF calculator",
    "personal finance India",
    "CoinMind",
  ],
});

export function calcMeta(slug: string, title: string, desc: string, category?: string): Metadata {
  return mk(`/calculators/${slug}`, {
    title,
    desc,
    keywords: [`${title.toLowerCase()}`, "free online calculator", "India", ...(category ? [category.toLowerCase()] : [])],
  });
}

export function toolMeta(slug: string, title: string, desc: string): Metadata {
  return mk(`/tools/${slug}`, {
    title,
    desc,
    keywords: [`${title.toLowerCase()}`, "free online tool", "browser tool", "no signup"],
  });
}

// ----------------------- STATIC PAGES -----------------------

export const ABOUT = mk("/about", {
  title: "About CoinMind: Who Runs It and How It Works",
  desc: "CoinMind is an independent site with free money calculators and guides for India. See who runs it, how it earns money and where the figures come from.",
  keywords: ["about CoinMind", "free finance calculators", "Sahil", "personal finance India", "finance tools"],
});

export const CALCULATORS = mk("/calculators", {
  title: "Financial Calculators India: SIP, EMI, Tax and Salary",
  desc: "Free financial calculators for India: in-hand salary, income tax, EMI, SIP, FD, PPF, EPF, NPS and GST. FY 2026-27 rules, worked examples and no sign-up.",
  keywords: ["financial calculators", "free calculators India", "SIP calculator", "EMI calculator", "income tax calculator", "investment calculator", "retirement calculator"],
});

export const NEWS = mk("/news", {
  title: "Money News Explained: RBI, Tax, SEBI, UPI and AI",
  desc: "What the latest RBI, income tax, SEBI and UPI changes mean for your loan EMI, tax, savings and SIP, explained in plain English with worked examples.",
  keywords: ["finance news", "AI news", "personal finance explainers", "market updates India", "AI developments"],
});

export const BLOG = mk("/blog", {
  title: "Personal Finance Guides for India: Tax, SIP, Credit, Loans",
  desc: "Plain guides for India on income tax, salary, mutual funds, credit scores, loans and AI tools, with worked examples and free calculators for your own numbers.",
  keywords: ["personal finance guides", "investing tips India", "mutual funds guide", "tax saving tips", "AI guides", "money management"],
});

export const GLOSSARY = mk("/glossary", {
  title: "Finance Glossary - Investing, Tax & AI Terms Explained",
  desc: "Finance glossary in plain English. Look up SIP, EMI, CAGR, LTCG, NAV, XIRR, Form 16 and AI terms like LLM, each with a short meaning and an Indian example.",
  keywords: ["finance glossary", "AI glossary", "finance terms", "SIP meaning", "EMI meaning", "CAGR explained", "AI terms"],
});

// "best free ai tools directory" is one of this page's highest-impression
// queries in GSC, so the title says both "free" and "directory" outright.
export const AI_TOOLS = mk("/ai-tools", {
  title: "AI Tools Price in India: ChatGPT, Claude, Gemini and More",
  desc: "What 23 AI tools cost in India, which have a free plan and what each is good at. Covers ChatGPT, Claude, Gemini, DeepSeek and Indian AI tools.",
  keywords: ["best AI tools", "best free AI tools directory", "AI tools 2026", "AI tools", "ChatGPT vs Claude", "DeepSeek", "AI tools India", "AI tool comparison", "free AI tools"],
});

export const TOOLS = mk("/tools", {
  title: "Free Money Tools: Budget, Invoice, Income Rank and Resume",
  desc: "Plan a monthly budget, see where your income ranks in India, compare tax regimes, make an invoice or build a resume. Free, with no sign-up.",
  keywords: ["free online tools", "resume builder", "PDF tools", "image compressor", "free utilities", "browser tools"],
});

// "free cv maker no sign up" is a top query here, so the no-sign-up promise
// moves into the title rather than sitting only in the description.
export const RESUME: Metadata = {
  ...mk("/resume-builder", {
    title: "Free Resume Builder: Make a CV and Save It as a PDF",
    desc: "Fill in a form, see your resume beside it and save it as a PDF. Free, with no sign-up and no watermark.",
    keywords: ["free resume builder", "free CV maker no sign up", "CV maker", "resume template", "ATS resume", "biodata maker", "resume PDF", "online resume creator"],
  }),
  robots: { index: false, follow: true },
};

export const NOT_FOUND: Metadata = {
  title: { absolute: "404 - Page Not Found · CoinMind" },
  description: "The page you are looking for does not exist or has been moved. Browse calculators, tools, or guides to find what you need.",
  robots: { index: false, follow: true },
};

// ----------------------- TOOL PAGES -----------------------
// Every other /tools/* page builds its metadata inline with toolMeta().

export const TOOL_COMPRESS = toolMeta("compress-image", "Compress Image - Shrink JPG, PNG & WebP Free", "Free online image compressor. Reduce JPG, PNG, and WebP file sizes without losing quality. Works in your browser. Nothing is uploaded.");
