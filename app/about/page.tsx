import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { ABOUT } from "@/lib/seo";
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
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    mainEntity: {
      "@type": "Person",
      name: site.author.fullName,
      jobTitle: site.author.role,
      description: site.author.bio,
      url: `${site.url}/about`,
      worksFor: { "@type": "Organization", name: site.name, url: site.url },
    },
  };
  const initials = `${site.author.firstName[0]}${site.author.lastName[0]}`;

  return (
    <div className={s.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* The statement */}
      <div className={s.wrap}>
        <section className={s.hero}>
          <span className={s.ring} aria-hidden="true" />
          <span className={s.pill}>About CoinMind · Independent Indian Personal Finance</span>
          <h1 className={s.h1}>
            We build tools that help you understand your money - without the jargon, sales pitch, or paywall.
          </h1>
          <p className={s.lede}>
            Free calculators, guides and tools for every Indian financial decision. Every formula is documented, every source is cited, no login required.
          </p>
          <div className={s.actions}>
            <Link href="/authors/sahil" className={s.ghost}>
              <Users size={16} aria-hidden="true" /> Meet the author
            </Link>
            <Link href="/calculators" className={s.solid}>
              <Calculator size={16} aria-hidden="true" /> Free Calculators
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
                , who is pursuing the Chartered Accountancy (CA) Final. Every calculator, guide and comparison is researched, written and fact-checked by a human - AI is a research and drafting aid only and never publishes content unedited.
              </p>
            <p>
              Based in {site.author.location}. Self-funded, independent. We take no investment, sponsorship or paid placement from any financial product or company.
              </p>
            <Link href="/authors/sahil" className={s.more}>
              Full author profile <ExternalLink size={15} aria-hidden="true" />
              </Link>
            </div>
        </section>

        {/* Story */}
        <section className={s.story}>
          <h2 className={s.h2Big}>Why We Built CoinMind: The Problem with Indian Finance Portals</h2>
          <div className={s.cols}>
            <p>
                Personal finance in India has historically been surrounded by two extremes: aggressive sales pitches disguised as educational articles, and dense statutory jargon that leaves everyday taxpayers confused. Most commercial portals require phone numbers, email addresses, and OTPs before revealing an EMI projection or tax breakdown, subsequently passing user leads to loan distributors or insurance brokers.
              </p>
            <p>
                CoinMind was built to provide a clean, unbiased alternative. We believe every salaried individual, small business owner, and investor in India deserves access to accurate, transparent financial mathematics without paying with their privacy or dealing with sales spam.
              </p>
            </div>
        </section>

        {/* Timeline: how calculators are verified */}
        <section className={s.verify}>
          <h2 className={s.h2}>How Our Calculators Are Built and Verified</h2>
          <p className={s.verifyLede}>
            Accuracy in financial computation is non-negotiable. An incorrect tax slab or an improperly compounded annuity formula can lead to real-world planning mistakes. To guarantee absolute precision, our engineering and editorial team follows a rigorous 3-step validation framework:
              </p>
          <InView className={s.timeline}>
            <span className={s.line} aria-hidden="true" />
            <div className={s.step} style={{ ["--i" as string]: 0 }}>
              <span className={s.dot} aria-hidden="true" />
              <h3>1. Statutory Sourcing</h3>
              <p>Formulas are taken directly from legislative acts (Income Tax Act 1961, RBI Master Directions, AMFI Guidelines, and Central Board of Direct Taxes notifications).</p>
            </div>
            <div className={s.step} style={{ ["--i" as string]: 1 }}>
              <span className={s.dot} aria-hidden="true" />
              <h3>2. Dual Implementation</h3>
              <p>Calculations are independently verified using automated unit test suites in TypeScript and cross-checked against official government calculators.</p>
            </div>
            <div className={s.step} style={{ ["--i" as string]: 2 }}>
              <span className={s.dot} aria-hidden="true" />
              <h3>3. Annual Budget Audits</h3>
              <p>Following every Union Budget and RBI Monetary Policy announcement, our team reviews tax slabs, surcharge rates, standard deduction caps, and repo rate linkages.</p>
            </div>
          </InView>
        </section>

        {/* Values */}
        <div className={s.values}>
          <section className={`${s.value} ${s.ink}`}>
            <h2 className={s.h2}>Privacy by Design: Zero Gated Tools &amp; Client-Side Execution</h2>
            <p>
                Our calculators—including our SIP, EMI, Income Tax, HRA, and PPF calculators—run directly inside your web browser using modern client-side JavaScript. When you enter your salary, rent, loan balance, or monthly SIP amount, that information stays strictly inside your browser. We do not store, log, or transmit your confidential financial inputs to any remote server or marketing database.
              </p>
            <p>
                There are no mandatory accounts, no credit card requirements, no paywalls, and no locked PDF downloads on CoinMind. Every feature is accessible to all visitors free of charge.
              </p>
          </section>

          <section className={`${s.value} ${s.gold}`}>
            <h2 className={s.h2}>How We Fund CoinMind</h2>
            <p>
                {site.name} is free to use and will always remain free. We fund server hosting, continuous development, and research through Google AdSense and occasional affiliate links. If you click an affiliate link and make a purchase, we may earn a small referral commission at no additional cost to you.
              </p>
            <p>
              Crucially, commercial relationships never influence our editorial stance, calculator outcomes, or ratings. We do not accept sponsored reviews, pay-to-play rankings, or promotional articles from financial institutions.
              </p>
            <Link href="/affiliate-disclosure" className={s.more}>
              Full affiliate disclosure <ExternalLink size={15} aria-hidden="true" />
              </Link>
          </section>

          <section className={`${s.value} ${s.paper}`}>
            <h2 className={s.h2}>Open Transparency &amp; Corrections</h2>
            <p>
                We believe in full transparency. When statutory regulations change or if a minor calculation bug is identified, we document the update openly on our public corrections log.
              </p>
            <div className={s.chips}>
                {[
                  { label: "Formulas documented", href: "/methodology" },
                  { label: "Sources cited", href: "/sources" },
                  { label: "Errors logged publicly", href: "/corrections" },
                ].map((item) => (
                <Link key={item.href} href={item.href} className={s.chip}>
                    ✓ {item.label}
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
                    Everything on {site.name} is educational information to help you understand your options. For decisions that materially affect your money, consider speaking to a qualified professional.{" "}
              <Link href="/disclaimer" className={s.link}>Full disclaimer →</Link>
                  </p>
                </div>
        </aside>
      </div>
    </div>
  );
}
