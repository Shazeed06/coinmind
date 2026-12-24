import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { ABOUT } from "@/lib/seo";
import { ORG_ID, WEBSITE_ID, breadcrumb, graph } from "@/lib/ld";
import { calculators, indexablePosts } from "@/lib/data";
import { GLOSSARY } from "@/lib/glossary";
import { Shield, Calculator, Users, ExternalLink } from "lucide-react";
import { CountUp } from "@/components/trust/CountUp";
import { InView } from "@/components/trust/InView";
import s from "./about.module.css";

export const metadata: Metadata = ABOUT;

const NUMBERS = [
  { to: calculators.length, label: "free calculators" },
  { to: indexablePosts.length, label: "guides and articles" },
  { to: GLOSSARY.length, label: "glossary terms" },
  { to: 0, label: "logins or paywalls" },
];

export default function Page() {
  const jsonLd = graph([
    {
      "@type": "AboutPage",
      name: `About ${site.name}`,
      url: `${site.url}/about`,
      isPartOf: { "@id": WEBSITE_ID },
      mainEntity: { "@id": ORG_ID },
    },
    breadcrumb([{ name: "Home", path: "/" }, { name: "About" }]),
  ]);
  const initials = `${site.author.firstName[0]}${site.author.lastName[0]}`;

  return (
    <div className={s.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* The statement */}
      <div className={s.wrap}>
        <section className={s.hero}>
          <span className={s.ring} aria-hidden="true" />
          <span className={s.pill}>About CoinMind · Independent finance site, India</span>
          <h1 className={s.h1}>
            Free money calculators and guides for India
          </h1>
          <p className={s.lede}>
            CoinMind is an independent site run by {site.author.fullName}. It has free calculators and plain guides on tax, loans, savings and investing. There is no login and no paywall, and ads pay for it.
          </p>
          <div className={s.actions}>
            <Link href="/authors/sahil" className={s.ghost}>
              <Users size={16} aria-hidden="true" /> Meet the author
            </Link>
            <Link href="/calculators" className={s.solid}>
              <Calculator size={16} aria-hidden="true" /> See the calculators
            </Link>
        </div>
      </section>

        {/* Numbers */}
        <ul className={s.numbers}>
          {NUMBERS.map((n) => (
            <li key={n.label}>
              <strong>
                <CountUp to={n.to} />
              </strong>
              <span>{n.label}</span>
            </li>
          ))}
        </ul>

        {/* Author */}
        <section className={s.author}>
          <div className={s.who}>
            <span className={s.avatar} aria-hidden="true">{initials}</span>
            <span className={s.role}>{site.author.role}</span>
            <span className={s.role}>{site.author.credential}</span>
                </div>
          <div>
            <h2 className={s.h2}>Who runs CoinMind</h2>
            <p>
                {site.name} is founded and edited by{" "}
              <Link href={`/authors/sahil`} className={s.link}>
                  {site.author.fullName}
                </Link>
                , a {site.author.credential}. He is responsible for every page. AI tools help with research, drafting and code.
              </p>
            <p>
              He is based in {site.author.location}. No bank, broker, fund house or lender pays for a review or a ranking on the site.
              </p>
            <Link href="/authors/sahil" className={s.more}>
              Full author profile <ExternalLink size={15} aria-hidden="true" />
              </Link>
            </div>
        </section>

        {/* Story */}
        <section className={s.story}>
          <h2 className={s.h2Big}>Why the site exists</h2>
          <div className={s.cols}>
            <p>
                Some finance sites ask for a phone number before they show you an EMI or a tax figure. CoinMind does not. You enter your numbers, get the answer and leave.
              </p>
            <p>
                The guides explain the rule behind the number, such as why a ₹12.75 lakh salary pays no income tax in the new regime, so that you can check it yourself or ask a professional a better question.
              </p>
            </div>
        </section>

        {/* Timeline: how calculators are verified */}
        <section className={s.verify}>
          <h2 className={s.h2}>How the calculators are made</h2>
          <p className={s.verifyLede}>
            Each calculator uses a standard formula and the current official rate. We still make mistakes. In December 2026 we fixed errors in take-home salary, gold, silver and fuel figures and listed them on the corrections page.
              </p>
          <InView className={s.timeline}>
            <span className={s.line} aria-hidden="true" />
            <div className={s.step} style={{ ["--i" as string]: 0 }}>
              <span className={s.dot} aria-hidden="true" />
              <h3>1. Start from the official rule</h3>
              <p>Tax slabs come from the Income Tax Department, PF rules from EPFO and lending rules from the RBI.</p>
            </div>
            <div className={s.step} style={{ ["--i" as string]: 1 }}>
              <span className={s.dot} aria-hidden="true" />
              <h3>2. State the assumptions</h3>
              <p>The methodology page gives the formula for the main calculators and what each one leaves out.</p>
            </div>
            <div className={s.step} style={{ ["--i" as string]: 2 }}>
              <span className={s.dot} aria-hidden="true" />
              <h3>3. Check again after changes</h3>
              <p>The Union Budget, RBI policy meetings and quarterly savings rate notices are the main times to recheck figures.</p>
            </div>
          </InView>
        </section>

        {/* Values */}
        <div className={s.values}>
          <section className={`${s.value} ${s.ink}`}>
            <h2 className={s.h2}>Your figures</h2>
            <p>
                Calculators run in your browser and we do not save what you enter. Some, such as SIP and income tax, add your figures to the page address so you can share the result.
              </p>
            <p>
                The AI tools are different: they send your text to an outside AI service. The{" "}
              <Link href="/privacy" className={s.link}>privacy policy</Link>{" "}
              explains both, along with analytics and ads.
              </p>
          </section>

          <section className={`${s.value} ${s.gold}`}>
            <h2 className={s.h2}>How the site is paid for</h2>
            <p>
                {site.name} is free to use. Google AdSense ads pay for it. The calculators carry no affiliate offers today.
              </p>
            <p>
              We do not accept payment for reviews, rankings or articles, and an ad on a page is not our recommendation.
              </p>
            <Link href="/affiliate-disclosure" className={s.more}>
              Affiliate disclosure <ExternalLink size={15} aria-hidden="true" />
              </Link>
          </section>

          <section className={`${s.value} ${s.paper}`}>
            <h2 className={s.h2}>Mistakes and corrections</h2>
            <p>
                If an error changed a number or a rule, we fix it and list it with the date. Tell us about one at{" "}
              <a href={`mailto:${site.email}`} className={s.link}>{site.email}</a>.
              </p>
            <div className={s.chips}>
                {[
                  { label: "Formulas", href: "/methodology" },
                  { label: "Official sources", href: "/sources" },
                  { label: "Corrections", href: "/corrections" },
                ].map((item) => (
                <Link key={item.href} href={item.href} className={s.chip}>
                    {item.label}
                  </Link>
                ))}
              </div>
          </section>
            </div>

            {/* Disclaimer */}
        <aside className={s.note}>
          <Shield size={22} aria-hidden="true" />
                <div>
            <p className={s.noteHead}>{site.author.sebiDisclaimer}</p>
            <p>
                    {site.name} gives general information. For a large money decision, speak to a qualified professional.{" "}
              <Link href="/disclaimer" className={s.link}>Full disclaimer →</Link>
                  </p>
                </div>
        </aside>
      </div>
    </div>
  );
}
