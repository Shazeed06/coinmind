import Link from "next/link";
import { site } from "@/lib/site";
import s from "./home.module.css";

const ITEMS = [
  { title: "Official sources", desc: "Tax, PF and savings rules are taken from government and regulator pages, with links so you can check." },
  { title: "Formula shown", desc: "Each calculator explains the maths behind the answer." },
  { title: "Mistakes corrected", desc: "When we get something wrong, we fix it and list the change on our corrections page." },
  { title: "No paid rankings", desc: "Banks, brokers and fund houses cannot pay to change what a page says." },
];

const TRUST_BADGES = [
  "No investment advice",
  "No sign-up",
];

export default function EditorialTrust() {
  return (
    <section className={`${s.wrap} ${s.sec}`}>
      <div className={s.trust}>
        <div>
          <p className={s.kicker}>How we work</p>
          <h2 className={s.h2}>Where our numbers come from</h2>
          <p className={s.sub}>We use official Indian sources and show the working.</p>
          <p className={s.sub}>Read our <Link href="/methodology" className={s.textLink}>methodology</Link>, <Link href="/editorial-standards" className={s.textLink}>editorial standards</Link> and <Link href="/corrections" className={s.textLink}>corrections</Link>.</p>
          <ul className={s.badges}>{TRUST_BADGES.map((b) => <li key={b}>{b}</li>)}</ul>
          <p className={s.fine}>
            Our calculators and guides reference official data from the{" "}
            <a href="https://rbi.org.in" target="_blank" rel="noopener noreferrer">
          Reserve Bank of India (RBI)
        </a>
        ,{" "}
            <a href="https://www.sebi.gov.in" target="_blank" rel="noopener noreferrer">
          Securities and Exchange Board of India (SEBI)
        </a>
        , and the{" "}
            <a href="https://incometaxindia.gov.in" target="_blank" rel="noopener noreferrer">
          Income Tax Department
        </a>
        .
      </p>
          {/* Who wrote it, credentials, when updated */}
          <p className={s.fine}>
          Written by{" "}
            <Link href={`/authors/${site.author.slug}`} rel="author">{site.author.fullName}</Link>
          , {site.author.credential}, {site.author.role} of {site.name}.
        </p>
          <p className={s.fine}>Last updated: December 2026</p>
      </div>
        <ul className={s.items}>
          {ITEMS.map((item) => (
            <li key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
