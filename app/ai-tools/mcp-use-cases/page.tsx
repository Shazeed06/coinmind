import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import AiGuidePage, { GuideH2, PromptBox } from "@/components/AiGuidePage";

const slug = "mcp-use-cases";
const title = "MCP Use Cases: Common Servers and How to Connect One";
const description =
  "What you can do with MCP: read files, query a database or search the web from an AI app. See common servers and the steps to connect one to Claude Desktop.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  keywords: [
    "mcp use cases", "what can mcp do", "mcp servers", "best mcp servers", "how to connect mcp",
    "mcp claude desktop setup", "mcp examples", "connect mcp to claude", "mcp server list", "mcp prompts",
  ],
  alternates: { canonical: `/ai-tools/${slug}` },
  openGraph: {
    type: "article", url: `${site.url}/ai-tools/${slug}`, siteName: site.name, locale: "en_IN",
    title, description,
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: title }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/opengraph-image.png"] },
};

const SERVERS = [
  { name: "Filesystem", does: "Read, write and search files and folders on your computer." },
  { name: "GitHub / Git", does: "Browse repos, read code, open issues and pull requests." },
  { name: "Google Drive", does: "Find and read your Docs, Sheets and files." },
  { name: "Slack", does: "Read channels and messages, post updates." },
  { name: "PostgreSQL / SQLite", does: "Query a database in plain English." },
  { name: "Brave Search / Fetch", does: "Search the live web and read pages." },
  { name: "Puppeteer / Playwright", does: "Control a browser to click, fill forms and scrape." },
  { name: "Memory", does: "Remember facts and preferences across conversations." },
];

const faqs = [
  { q: "Do I need to code to use MCP?", a: "Not for a ready-made server. You may need to install it and paste a few lines into a settings file. You need to code only if you want to build your own server." },
  { q: "Can I connect MCP to my bank account?", a: "Do not give a bank login, UPI PIN or OTP to any server. If you want help with spending, download your statement, remove the account details and share only the amounts and categories." },
];

const sources = [
  { label: "modelcontextprotocol.io: reference servers", href: "https://github.com/modelcontextprotocol/servers" },
  { label: "Anthropic: Model Context Protocol", href: "https://www.anthropic.com/news/model-context-protocol" },
];

export default function Page() {
  return (
    <AiGuidePage
      slug={slug}
      eyebrow="AI explained"
      title={title}
      intro="With MCP, an AI app can read files, query a database, search the web or work with GitHub and Slack. You add a small program called a server for each service. This page lists common servers and shows how to connect one to Claude Desktop."
      date="2026-12-24"
      faqs={faqs}
      sources={sources}
    >
      <section>
        <GuideH2>What can you do with MCP?</GuideH2>
        <ul className="mt-4 space-y-2.5 text-ink-soft">
          <li className="flex gap-2.5"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" /><span><strong className="text-ink">Files:</strong> find an invoice in a folder or summarise several PDFs.</span></li>
          <li className="flex gap-2.5"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" /><span><strong className="text-ink">Databases:</strong> ask a question in plain words and have the AI write the query.</span></li>
          <li className="flex gap-2.5"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" /><span><strong className="text-ink">Web pages:</strong> fetch a page and quote it with a link.</span></li>
          <li className="flex gap-2.5"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" /><span><strong className="text-ink">Work tools:</strong> read a GitHub issue or a Slack channel.</span></li>
        </ul>
      </section>

      <section>
        <GuideH2>Common MCP servers</GuideH2>
        <p className="mt-4 leading-relaxed text-ink-soft">
          Each server connects one service. Check who publishes a server, and when it was last updated, before you install it.
        </p>
        <div className="mt-5 overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="border-y border-line bg-paper-2 text-left text-ink">
                <th className="px-3 py-2.5 font-semibold">Server</th>
                <th className="px-3 py-2.5 font-semibold">What it lets the AI do</th>
              </tr>
            </thead>
            <tbody className="text-ink-soft">
              {SERVERS.map((s) => (
                <tr key={s.name} className="border-b border-line">
                  <td className="px-3 py-2.5 font-medium text-ink">{s.name}</td>
                  <td className="px-3 py-2.5">{s.does}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <GuideH2>How to connect MCP to Claude Desktop</GuideH2>
        <ol className="mt-4 space-y-2.5 text-ink-soft">
          <li className="flex gap-3"><span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand/10 text-xs font-bold text-brand">1</span><span>Open <strong className="text-ink">Claude Desktop → Settings → Developer → Edit Config</strong>. This opens <code className="rounded bg-paper-2 px-1.5 py-0.5 text-[13px]">claude_desktop_config.json</code>.</span></li>
          <li className="flex gap-3"><span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand/10 text-xs font-bold text-brand">2</span><span>Add the server under <code className="rounded bg-paper-2 px-1.5 py-0.5 text-[13px]">mcpServers</code> with its command and arguments.</span></li>
          <li className="flex gap-3"><span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand/10 text-xs font-bold text-brand">3</span><span>Save and <strong className="text-ink">restart Claude Desktop</strong>. The server&rsquo;s tools now appear in the chat.</span></li>
          <li className="flex gap-3"><span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand/10 text-xs font-bold text-brand">4</span><span>Approve the consent prompt the first time the AI uses it.</span></li>
        </ol>
        <figure className="mt-5 overflow-hidden rounded-2xl border border-line bg-paper-2">
          <figcaption className="border-b border-line px-4 py-2.5 text-xs font-semibold uppercase tracking-wide text-brand">claude_desktop_config.json: example (Filesystem server)</figcaption>
          <pre className="overflow-x-auto px-4 py-4 text-[13px] leading-relaxed text-ink">{`{
  "mcpServers": {
    "filesystem": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-filesystem", "/path/to/your/folder"]
    }
  }
}`}</pre>
        </figure>
        <p className="mt-4 leading-relaxed text-ink-soft">
          In <strong className="text-ink">Cursor</strong> or <strong className="text-ink">VS Code</strong> the idea is the same, add the server in the MCP settings and it becomes available to the AI. Claude also has a directory of connectors that you can add without editing this file.
        </p>
      </section>

      <section>
        <GuideH2>Prompts to try first</GuideH2>
        <PromptBox label="With the Filesystem server" prompt={`Look through the files in my connected folder. List the 5 largest documents, give a one-line summary of each, and flag anything that looks like a duplicate.`} />
        <PromptBox label="With a web search or fetch server" prompt={`Find the current RBI repo rate and the current PPF interest rate on official websites only. Give me each number with its date and a link.`} />
      </section>

      <section>
        <GuideH2>Stay safe</GuideH2>
        <p className="mt-4 leading-relaxed text-ink-soft">
          Connect only servers from a publisher you trust, give each one the least access it needs and read the approval message before you accept. Keep PAN, Aadhaar and bank papers out of any connected folder. For how the standard works, read{" "}
          <Link href="/ai-tools/what-is-mcp" className="font-semibold text-brand hover:underline">what MCP is</Link>. For money tasks, see{" "}
          <Link href="/ai-tools/claude-for-finance" className="font-semibold text-brand hover:underline">Claude for personal finance</Link>.
        </p>
      </section>
    </AiGuidePage>
  );
}
