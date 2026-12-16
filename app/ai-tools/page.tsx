import type { Metadata } from "next";
import Link from "next/link";
import { aiTools, type Region } from "@/lib/data";
import { detailByName } from "@/lib/aiToolDetails";
import { IconSparkle, IconCheck, IconArrow } from "@/components/icons";
import { AI_TOOLS } from "@/lib/seo";
import st from "./aitools.module.css";

export const metadata: Metadata = AI_TOOLS;

const regions: { key: Region; label: string; flag: string; note: string }[] = [
  {
    key: "USA",
    label: "United States",
    flag: "🇺🇸",
    note: "The biggest, most capable general-purpose tools, and most of the household names.",
  },
  {
    key: "China",
    label: "China",
    flag: "🇨🇳",
    note: "Fast-rising models that are often open-source and dramatically cheaper to run.",
  },
  {
    key: "India",
    label: "India",
    flag: "🇮🇳",
    note: "Home-grown AI built around Indian languages, context and sovereign deployment.",
  },
];

const tierStyle: Record<string, string> = {
  Free: st.tierFree,
  Freemium: st.tierFreemium,
  Paid: st.tierPaid,
};

export default function Page() {
  return (
    <div className={`container-main ${st.wrap}`}>
      <header className={st.hero}>
        <span className={st.tag}>
          <IconSparkle className="h-3.5 w-3.5" /> AI Tools Directory
        </span>
        <h1>The most important AI tools, from the US, China &amp; India</h1>
        <p>
          The AI world moves fast. This is our running directory of the tools
          that matter right now: what each one is best at, its key benefits, and
          what it costs. Prices are indicative and can change; always confirm on
          the official site.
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
              {tools.map((t) => (
                <article key={t.name} className={st.card}>
                  <div className={st.cardTop}>
                    <div>
                      <h3 className="font-display">{t.name}</h3>
                      <p className={st.maker}>{t.maker} · {t.category}</p>
                    </div>
                    <span className={st.score} aria-label={`Rating ${t.rating.toFixed(1)} out of 5`}>
                      {t.rating.toFixed(1)}
                    </span>
                  </div>

                  <p className={st.tagline}>{t.tagline}</p>

                  <ul className={st.benefits}>
                    {t.benefits.map((b) => (
                      <li key={b}>
                        <IconCheck className="h-4 w-4" />
                        {b}
                      </li>
                    ))}
                  </ul>

                  <div className={st.price}>
                    <div>
                      <span>
                        <small>Pricing</small>
                        <b>{t.pricing}</b>
                      </span>
                      <span className={`${st.tier} ${tierStyle[t.tier]}`}>{t.tier}</span>
                    </div>
                  </div>

                  {detailByName(t.name) && (
                    <Link href={`/ai-tools/${detailByName(t.name)!.slug}`} className={st.review}>
                      Read full review, use cases &amp; hacks
                      <IconArrow className="h-4 w-4" />
                    </Link>
                  )}
                </article>
              ))}
            </div>
          </section>
        );
      })}

      <section className={st.rate}>
        <h2 className="font-display">How we rate AI tools</h2>
        <p>
          Each tool is assessed against a documented editorial rubric:
          usefulness, output quality, ease of use and value for money, using
          hands-on research and publicly available information. We update this
          directory as tools launch and prices change. If we ever add affiliate
          links, they won&apos;t affect our ratings. Pricing shown is indicative.
          check the official website for the latest plans in your country.
        </p>
      </section>
    </div>
  );
}
