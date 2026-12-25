import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import AiGuidePage, { GuideH2 } from "@/components/AiGuidePage";

const slug = "what-is-mcp";
const title = "What Is MCP (Model Context Protocol)? A Simple Guide";
const description =
  "MCP is an open standard that lets an AI app read your files or use other tools. See how it works, who supports it and the risks of connecting money data.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  keywords: [
    "what is mcp", "model context protocol", "mcp explained", "mcp ai", "mcp protocol",
    "how does mcp work", "mcp vs api", "mcp servers", "anthropic mcp", "mcp model context protocol",
  ],
  alternates: { canonical: `/ai-tools/${slug}` },
  openGraph: {
    type: "article", url: `${site.url}/ai-tools/${slug}`, siteName: site.name, locale: "en_IN",
    title, description,
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: title }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/opengraph-image.png"] },
};

const faqs = [
  { q: "Is MCP the same as an API?", a: "No. An API is how one service lets software talk to it. MCP is a common way for AI apps to find and use many services. An MCP server often calls an API in the background." },
  { q: "Is MCP free?", a: "The standard and many servers are free and open source. You may still pay for the AI app and for any service that you connect." },
];

const sources = [
  { label: "Anthropic: Introducing the Model Context Protocol", href: "https://www.anthropic.com/news/model-context-protocol" },
  { label: "modelcontextprotocol.io: official docs", href: "https://modelcontextprotocol.io" },
];

export default function Page() {
  return (
    <AiGuidePage
      slug={slug}
      eyebrow="AI explained"
      title={title}
      intro="MCP, the Model Context Protocol, is an open standard that lets an AI app such as Claude or ChatGPT read data and use tools outside the chat, such as your files or a database. Anthropic released it in November 2024. It saves developers from building a separate link for every app and tool."
      date="2026-12-24"
      faqs={faqs}
      sources={sources}
    >
      <section>
        <GuideH2>What does MCP do?</GuideH2>
        <p className="mt-4 leading-relaxed text-ink-soft">
          Without a connection, an AI assistant cannot see your files or accounts. It knows only its training data, what you type and, in some apps, web search results. With MCP, it can ask a connected service for something, such as a file from a folder or a row from a database, and use the reply in its answer. You choose which services to connect.
        </p>
      </section>

      <section>
        <GuideH2>How MCP works</GuideH2>
        <ul className="mt-4 space-y-3 text-ink-soft">
          <li className="flex gap-2.5"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" /><span><strong className="text-ink">Host:</strong> the AI app you use, such as Claude Desktop, ChatGPT or VS Code.</span></li>
          <li className="flex gap-2.5"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" /><span><strong className="text-ink">Client:</strong> the part of the app that manages one connection.</span></li>
          <li className="flex gap-2.5"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" /><span><strong className="text-ink">Server:</strong> a small program that offers one service, such as your files or GitHub, to the AI.</span></li>
        </ul>
        <p className="mt-5 leading-relaxed text-ink-soft">
          A server can offer tools (actions), resources (data to read) and prompts (saved templates). It can run on your own computer or on the internet. If 5 apps each need 10 tools, separate links could mean 50 pieces of work. With a shared standard, it is closer to 15.
        </p>
      </section>

      <section>
        <GuideH2>Who supports MCP?</GuideH2>
        <p className="mt-4 leading-relaxed text-ink-soft">
          Claude, ChatGPT, Visual Studio Code and Cursor support MCP, as do Google&rsquo;s developer tools. In December 2025, Anthropic gave the project to the Agentic AI Foundation, part of the Linux Foundation, so one company no longer owns it.
        </p>
      </section>

      <section>
        <GuideH2>Is MCP safe for bank or investment data?</GuideH2>
        <p className="mt-4 leading-relaxed text-ink-soft">
          Only connect a server that you trust, because it can see what the AI sends to it. A harmful server can also hide instructions in its tool descriptions, which is called tool poisoning. A server on your computer can run code there.
        </p>
        <ul className="mt-4 space-y-2.5 text-ink-soft">
          <li className="flex gap-2.5"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" /><span><strong className="text-ink">Do not share logins:</strong> never give a net banking password, UPI PIN or OTP to an AI app or a server.</span></li>
          <li className="flex gap-2.5"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" /><span><strong className="text-ink">Read-only first:</strong> if a service offers it, choose access that cannot make changes or payments.</span></li>
          <li className="flex gap-2.5"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" /><span><strong className="text-ink">Narrow access:</strong> connect one folder and not the whole drive.</span></li>
        </ul>
        <p className="mt-5 leading-relaxed text-ink-soft">
          Next, see <Link href="/ai-tools/mcp-use-cases" className="font-semibold text-brand hover:underline">what you can do with MCP and how to connect a server</Link>, or{" "}
          <Link href="/ai-tools/claude-for-finance" className="font-semibold text-brand hover:underline">how to use Claude for personal finance</Link> without connecting any account.
        </p>
      </section>
    </AiGuidePage>
  );
}
