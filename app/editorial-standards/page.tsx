import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { publisherRef } from "@/lib/ld";

const OG_TITLE = "Editorial Standards: Sources, Checks and AI Use";
const OG_DESC =
  "Which official sources CoinMind uses for tax, savings and loan figures, how AI tools are used, when pages are updated and how to report an error.";

export const metadata: Metadata = {
  title: "Editorial Standards",
  description: OG_DESC,
  alternates: { canonical: "/editorial-standards" },
  // openGraph is REPLACED, not merged, so a partial object here would delete the
  // root layout's og:title, og:description, og:image, og:type and og:site_name.
  openGraph: {
    title: OG_TITLE,
    description: OG_DESC,
    url: "/editorial-standards",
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

const SOURCES: { label: string; href: string; what: string }[] = [
  { label: "Reserve Bank of India (RBI)", href: "https://www.rbi.org.in", what: "repo rate and banking rules" },
  { label: "Income Tax Department, Govt. of India", href: "https://www.incometax.gov.in", what: "tax slabs, deductions and rebates" },
  { label: "AMFI", href: "https://www.amfiindia.com", what: "mutual fund definitions and data" },
  { label: "EPFO", href: "https://www.epfindia.gov.in", what: "EPF interest and contribution rules" },
  { label: "SEBI", href: "https://www.sebi.gov.in", what: "investor-protection and market rules" },
  { label: "National Savings Institute / India Post", href: "https://www.nsiindia.gov.in", what: "PPF, NSC and post-office scheme rates" },
];

export default function EditorialStandardsPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "Editorial Standards",
    url: `${site.url}/editorial-standards`,
    publisher: publisherRef(),
    dateModified: "2026-12-24",
  };

  return (
    <div className="container-main">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <nav className="pt-8 text-sm text-ink-faint flex items-center gap-2">
        <Link href="/" className="hover:text-forest">Home</Link>
        <span>/</span>
        <span className="text-ink">Editorial standards</span>
      </nav>

      <header className="mt-6">
        <h1 className="font-display text-4xl sm:text-5xl text-ink leading-[1.05]">
          Editorial standards
        </h1>
        <p className="mt-4 text-lg text-ink-soft leading-relaxed">
          {site.name} takes tax slabs, interest rates and scheme rules from the
          government body that sets them. The calculators use standard formulas,
          which are listed on the methodology page. AI tools help with research
          and drafting. Errors that changed a figure are logged in public.
        </p>
      </header>

      <article className="article mt-10">
        <h2>How the calculators work</h2>
        <p>
          Each calculator uses the standard formula for that calculation: future
          value for a SIP, reducing balance for an EMI, and the official slabs for
          income tax. The maths runs in your browser. The{" "}
          <Link href="/methodology" className="text-forest underline underline-offset-2">methodology page</Link>{" "}
          gives the formula, the source and what each one leaves out.
        </p>

        <h2>Official sources we use</h2>
        <p>
          These bodies set the rules and rates used on the site. Check with them
          before you act on a figure:
        </p>
        <ul>
          {SOURCES.map((s) => (
            <li key={s.href}>
              <a href={s.href} target="_blank" rel="noopener noreferrer nofollow" className="text-forest underline underline-offset-2">
                {s.label}
              </a>
              : {s.what}.
            </li>
          ))}
        </ul>

        <h2>How guides are written</h2>
        <p>
          <Link href={`/authors/${site.author.slug}`} className="text-forest underline underline-offset-2">{site.author.fullName}</Link>{" "}
          runs the site and is responsible for what it publishes. AI tools are used
          for research, drafts and code. They can get numbers wrong, so figures
          should be checked at the official source. Pages about AI products are
          based on published information unless a page says otherwise.
        </p>

        <h2>When pages are updated</h2>
        <p>
          Tax pages are checked after the Union Budget, loan pages after RBI policy
          meetings and small savings pages after each quarterly rate notice. The
          date on a page shows when its content last changed. We do not promise a
          fixed number of days.
        </p>

        <h2>General information, not advice</h2>
        <p>
          {site.name} explains rules and does sums. It does not know your full
          situation and is not a SEBI-registered adviser. For a large decision,
          confirm the figures and speak to a qualified professional. Read the{" "}
          <Link href="/disclaimer" className="text-forest underline underline-offset-2">disclaimer</Link>.
        </p>

        <h2>Corrections</h2>
        <p>
          If a figure looks wrong, email{" "}
          <a href={`mailto:${site.email}`} className="text-forest underline underline-offset-2">{site.email}</a>
          . Errors that changed a number or a rule are listed on the{" "}
          <Link href="/corrections" className="text-forest underline underline-offset-2">corrections page</Link>.
        </p>
      </article>

      <div className="mt-12 mb-8 rounded-2xl border border-line bg-paper-2 p-6 text-sm text-ink-soft">
        <strong className="text-ink">Independence:</strong> the tools are free and
        ads pay for the site. No company pays for a review or a ranking. The
        calculators carry no affiliate offers today. See the{" "}
        <Link href="/affiliate-disclosure" className="text-forest underline underline-offset-2">affiliate disclosure</Link>.
      </div>
    </div>
  );
}
