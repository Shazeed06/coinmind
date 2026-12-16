import type { ReactNode } from "react";
import { Breadcrumb } from "@/components/ui";
import { ContentsRail, DocMeta } from "@/components/trust/ContentsRail";
import s from "./LegalPage.module.css";

type LegalPageProps = {
  pill: string;
  title: string;
  subtitle?: string;
  lastUpdated?: string;
  icon?: ReactNode;
  /** Number the clauses 01, 02 ... Turn off when the headings carry their own numbers. */
  numbered?: boolean;
  children: ReactNode;
};

// A calm, readable document: summary strip on top, contents that follow the
// reader on the side, clauses numbered, and a print layout that drops the chrome.
export function LegalPage({ pill, title, subtitle, lastUpdated, icon, numbered = true, children }: LegalPageProps) {
  return (
    <div className={s.page}>
      <div className={s.wrap}>
        <div className={s.hero}>
          <Breadcrumb items={[{ label: title }]} />
          <div className={s.kickRow}>
            {icon && <span className={s.icon}>{icon}</span>}
            <span className={s.pill}>{pill}</span>
          </div>
          <h1 className={s.title}>{title}</h1>
          {subtitle && <p className={s.lede}>{subtitle}</p>}
          <div className={s.strip}>
            {lastUpdated && (
              <span className={s.updated}>
                <i aria-hidden="true" /> Last updated: {lastUpdated}
              </span>
            )}
            <DocMeta scope="#legal-doc" />
          </div>
        </div>

        <div className={s.body}>
          <aside className={s.side}>
            <ContentsRail scope="#legal-doc" numbered={numbered} />
          </aside>
          <article id="legal-doc" className={`${s.doc} ${numbered ? "" : s.plain}`}>
            {children}
          </article>
            </div>
          </div>
        </div>
  );
}
