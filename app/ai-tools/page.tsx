import type { Metadata } from "next";
import Link from "next/link";
import { aiTools, type Region } from "@/lib/data";
import { AI_TOOLS_CHECKED, detailByName } from "@/lib/aiToolDetails";
import { IconSparkle, IconCheck, IconArrow } from "@/components/icons";
import { AI_TOOLS } from "@/lib/seo";
import { breadcrumb, collectionPage, graph } from "@/lib/ld";
import st from "./aitools.module.css";

export const metadata: Metadata = AI_TOOLS;

const regions: { key: Region; label: string; flag: string; note: string }[] = [
  {
    key: "USA",
    label: "United States",
    flag: "🇺🇸",
    note: "General assistants, coding tools and image, voice and video tools. ChatGPT, Gemini and Microsoft Copilot list prices in rupees.",
  },
  {
    key: "China",
    label: "China",
    flag: "🇨🇳",
    note: "Hosted versions handle your data under Chinese law. Several also offer models you can download and run yourself.",
  },
  {
    key: "India",
    label: "India",
    flag: "🇮🇳",
    note: "Sarvam AI and BharatGPT serve businesses. Krutrim's chatbot is offline and we could not confirm that Hanooman still works.",
  },
];

const jsonLd = graph([
  collectionPage(
    "AI tools and what they cost in India",
    "Prices, free plans and main uses of AI tools available in India.",
    aiTools.flatMap((t) => {
      const detail = detailByName(t.name);
      return detail ? [{ name: t.name, url: `/ai-tools/${detail.slug}` }] : [];
    }),
    "/ai-tools",
  ),
  breadcrumb([{ name: "Home", path: "/" }, { name: "AI tools" }]),
]);

export default function Page() {
  return (
    <div className={`container-main ${st.wrap}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <header className={st.hero}>
        <span className={st.tag}>
          <IconSparkle className="h-3.5 w-3.5" /> AI Tools Directory
        </span>
        <h1>AI tools and what they cost in India</h1>
        <p>
          ChatGPT and Gemini both have a free plan and a paid plan at ₹399 a
          month in India. Claude&apos;s paid plan starts at $20, about ₹1,860. This
          list covers {aiTools.length} tools, with prices read from each
          company&apos;s own site on {AI_TOOLS_CHECKED} where they were shown.
        </p>
      </header>

      <nav className={st.jump} aria-label="Regions">
        {regions.map((r) => (
          <a key={r.key} href={`#${r.key.toLowerCase()}`}>
            {r.label}
            <small>({aiTools.filter((t) => t.region === r.key).length})</small>
          </a>
        ))}
      </nav>

      {regions.map((r) => {
        const tools = aiTools.filter((t) => t.region === r.key);
        return (
          <section key={r.key} id={r.key.toLowerCase()} className={st.region}>
            <div className={st.regionHead}>
              <h2 className="font-display">{r.flag} {r.label}</h2>
              <p>{r.note}</p>
            </div>

            <div className={st.grid}>
              {tools.map((t) => {
                const d = detailByName(t.name);
                if (!d) return null;
                return (
                  <article key={t.name} className={st.card}>
                    <div className={st.cardTop}>
                      <div>
                        <h3 className="font-display">{t.name}</h3>
                        <p className={st.maker}>{d.maker} · {t.category}</p>
                      </div>
                    </div>

                    <p className={st.tagline}>{d.bestFor}</p>

                    <ul className={st.benefits}>
                      {d.useCases.map((u) => (
                        <li key={u}>
                          <IconCheck className="h-4 w-4" />
                          {u}
                        </li>
                      ))}
                    </ul>

                    <div className={st.price}>
                      <div>
                        <span>
                          <small>Price</small>
                          <b>{d.price}</b>
                        </span>
                      </div>
                    </div>

                    <Link href={`/ai-tools/${d.slug}`} className={st.review}>
                      {t.name}: plans and limits
                      <IconArrow className="h-4 w-4" />
                    </Link>
                  </article>
                );
              })}
            </div>
          </section>
        );
      })}

      <section className={st.rate}>
        <h2 className="font-display">How this list is made</h2>
        <p>
          We read each company&apos;s own pages and recent news reports. We do not
          test the tools or give them scores, and no company pays to be listed.
          If a price could not be confirmed, the page says so. Dollar prices are
          converted at about ₹93 to the dollar, before GST and card charges. For
          money tasks, see{" "}
          <Link href="/ai-tools/claude-for-finance">using Claude for finance</Link>{" "}
          and our <Link href="/finance-prompts">finance prompts</Link>.
        </p>
      </section>
    </div>
  );
}
