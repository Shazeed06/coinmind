import type { Metadata } from "next";
import Link from "next/link";
import AiMoneyChat from "@/components/AiMoneyChat";
import FaqAccordion from "@/components/FaqAccordion";
import { IconSparkle } from "@/components/icons";
import { site } from "@/lib/site";
import { publisherRef } from "@/lib/ld";
import s from "./assistant.module.css";

const OG_TITLE = "Free AI Money Assistant for India: Ask a Question";
const OG_DESC =
  "Ask a question about SIP, tax, loans or budgeting and get a general answer from an AI model. Free, no sign-up. See what it cannot do and where your text goes.";

export const metadata: Metadata = {
  title: { absolute: OG_TITLE },
  description: OG_DESC,
  alternates: { canonical: "/ai-assistant" },
  openGraph: {
    title: OG_TITLE,
    description: OG_DESC,
    url: "/ai-assistant",
    type: "website",
    siteName: site.name,
    locale: "en_IN",
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: OG_TITLE }],
  },
  twitter: {
    card: "summary_large_image",
    title: OG_TITLE,
    description: OG_DESC,
    images: ["/opengraph-image.png"],
  },
};

const CAN_DO = [
  "Explain SIP, mutual funds, FD, PPF and other investments in simple terms",
  "Explain how the new and old income tax regimes differ",
  "Help you plan a budget or an emergency fund",
  "Say which kind of AI tool suits a task",
  "Explain a term from a statement or policy",
  "Point you to a CoinMind calculator",
];

const FAQS: { q: string; a: string }[] = [
  {
    q: "Can it tell me today's interest rates or tax slabs?",
    a: "Not reliably. The model answers from what it learned in training and has no live feed from the RBI, a bank or the Income Tax Department. Use it to understand how something works, then check the figure at the official source.",
  },
  {
    q: "Are my conversations stored?",
    a: "CoinMind does not save your chat. It stays in your browser tab and is gone when you refresh or close the page. Your question and the recent messages are sent to the AI provider that writes the reply, and that provider's own privacy policy applies. Do not type your PAN, Aadhaar, account numbers or passwords.",
  },
  {
    q: "Which AI model answers?",
    a: "The server uses one of three providers: DeepSeek, Groq or Google Gemini. Which one replies depends on the site's settings and on which is available.",
  },
  {
    q: "Is there a limit on questions?",
    a: "Yes. To prevent misuse, the server accepts up to about 10 messages a minute from one connection. If you reach the limit, wait a minute and try again.",
  },
  {
    q: "Is this financial advice?",
    a: "No. The answers are general information. The assistant cannot see your accounts or your full situation, and CoinMind is not a SEBI-registered adviser. For a tax filing or an investment decision, speak to a qualified professional.",
  },
];

export default function Page() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        name: "CoinMind AI Money Assistant",
        url: `${site.url}/ai-assistant`,
        description:
          "A free AI assistant answering questions about personal finance, taxes, budgeting and SIPs in plain English. Educational only.",
        isAccessibleForFree: true,
        publisher: publisherRef(),
      },
      {
        "@type": "FAQPage",
        mainEntity: FAQS.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  return (
    <div className={s.wrap}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <header className={s.head}>
        <span className={s.badge}>
          <IconSparkle className="h-3.5 w-3.5" /> Free AI Assistant
        </span>
        <h1>Your free AI money assistant</h1>
        <p className={s.lead}>
          Ask a question about tax, saving, loans, SIPs or budgeting and an AI
          model writes a general answer. It is free and needs no sign-up. It can
          get rates and rules wrong, so check any figure before you use it. Your
          text goes to an outside AI service, so leave out personal details.
        </p>
        <p className={s.fine}>
          This assistant gives general educational information. It is not
          personalised financial advice, and {site.name} is not a
          SEBI-registered investment adviser.
        </p>
      </header>

      <AiMoneyChat />

      <section className={`${s.sec} ${s.narrow}`}>
        <h2>What the assistant can help with</h2>
        <div className={s.can}>
          {CAN_DO.map((t) => (
            <div key={t}>{t}</div>
          ))}
        </div>
        <p className={s.note}>
          This assistant gives general, educational information, not personalised
          financial advice. Always verify figures and, for major decisions,
          consider a qualified professional. Read our full{" "}
          <Link href="/disclaimer">disclaimer</Link>.
        </p>
      </section>

      <section className={`${s.sec} ${s.narrow}`}>
        <h2>Limits, privacy and the AI model</h2>
        <FaqAccordion items={FAQS} />
      </section>

      <section className={`${s.calc} ${s.narrow}`}>
        <h2>Prefer to run the numbers yourself?</h2>
        <p>
          The assistant explains concepts; our{" "}
          <Link href="/calculators">free calculators</Link>{" "}
          use fixed formulas, so they are the better choice for a number. Start
          with <Link href="/calculators/income-tax">income tax</Link>,{" "}
          <Link href="/calculators/sip">SIP</Link> or{" "}
          <Link href="/calculators/emi">EMI</Link>. The{" "}
          <Link href="/methodology">methodology</Link> page lists the formulas.
        </p>
      </section>
    </div>
  );
}
