import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { site } from "@/lib/site";
import { ORG_ID, PERSON_ID, WEBSITE_ID } from "@/lib/ld";
import { indexablePosts as posts } from "@/lib/data";
import { ShieldAlert } from "lucide-react";

export function generateStaticParams() {
  return [{ slug: site.author.slug }];
}

const TOPICS = [
  "Personal finance in India",
  "Indian income tax and the new vs old regime",
  "Mutual funds and SIP investing",
  "Fixed deposits and small savings schemes",
  "PPF, EPF and NPS",
  "Loans, EMI and home loan eligibility",
  "GST and indirect tax basics",
  "Budgeting, saving and financial planning",
  "AI tools",
];

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  if (slug !== site.author.slug) return {};

  const author = site.author;
  const title = `${author.fullName} - ${author.role} at ${site.name}`;
  const description = `${author.fullName} founded ${site.name} and writes its calculators and guides. Read his background, what he covers and what he is not licensed to do.`;
  const canonical = `${site.url}/authors/${slug}`;

  return {
    // `title` already ends in "at CoinMind", so it is used as the absolute title
    // as-is. Appending the brand template here rendered "... at CoinMind · CoinMind".
    title: { absolute: title },
    description,
    alternates: { canonical },
    openGraph: {
      title,
      description,
      url: canonical,
      type: "profile",
      siteName: site.name,
      locale: "en_IN",
      images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/opengraph-image.png"],
    },
  };
}

export default async function AuthorPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (slug !== site.author.slug) notFound();

  const author = site.author;
  const profileUrl = `${site.url}/authors/${slug}`;
  const recentPosts = posts.slice(0, 10);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    name: `${author.fullName} - ${author.role} at ${site.name}`,
    url: profileUrl,
    description: author.bio,
    isPartOf: { "@id": WEBSITE_ID },
    mainEntity: {
      "@type": "Person",
      "@id": PERSON_ID,
      name: author.fullName,
      jobTitle: author.role,
      description: author.bio,
      url: profileUrl,
      knowsAbout: TOPICS,
      worksFor: { "@id": ORG_ID },
      publishingPrinciples: `${site.url}/editorial-standards`,
    },
  };

  return (
    <div className="container-main py-24">
      <div className="max-w-[720px] mx-auto">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

        <div className="flex items-start gap-6">
          <div className="w-20 h-20 rounded-full bg-brand text-white flex items-center justify-center text-2xl font-bold shrink-0">
            {author.fullName.charAt(0)}
          </div>
          <div>
            <h1 className="h1-article text-text">{author.fullName}</h1>
            <p className="text-lg text-text-muted mt-1">{author.role} at {site.name}</p>
            <p className="text-sm text-text-muted mt-0.5">{author.credential}</p>
          </div>
        </div>

        <div className="mt-8 space-y-6">
          <section>
            <h2 className="h3 text-text">About {author.fullName}</h2>
            <p className="body text-text-muted mt-3">{author.bio}</p>
            <p className="body text-text-muted mt-3">
              He builds the calculators and writes the guides on {site.name}, which are free and need no sign-up. Google ads pay for the site. No bank, broker, fund house or lender pays for a review or a ranking. The{" "}
              <Link href="/affiliate-disclosure" className="text-brand underline underline-offset-2">
                affiliate disclosure
              </Link>{" "}
              has the details.
            </p>
          </section>

          <section>
            <h2 className="h3 text-text">Background</h2>
            <p className="body text-text-muted mt-3">
              {author.fullName} is a {author.credential} and lives in {author.location}. The CA (Final) is the last exam stage before qualifying as a Chartered Accountant in India, so he is not yet a Chartered Accountant.
            </p>
            <p className="body text-text-muted mt-3">
              He is not a SEBI-registered investment adviser. He does not manage money for others or tell readers which fund, stock, policy or loan to choose.
            </p>
          </section>

          <section>
            <h2 className="h3 text-text">What he covers</h2>
            <p className="body text-text-muted mt-3">
              The{" "}
              <Link href="/calculators" className="text-brand underline underline-offset-2">calculators</Link>{" "}
              for SIP, EMI, income tax, PPF, EPF and more, the{" "}
              <Link href="/blog" className="text-brand underline underline-offset-2">guides</Link>{" "}
              on tax, investing, loans and side income, the{" "}
              <Link href="/glossary" className="text-brand underline underline-offset-2">glossary</Link>, and pages about{" "}
              <Link href="/ai-tools" className="text-brand underline underline-offset-2">AI tools</Link>.
            </p>
            <ul className="mt-3 grid sm:grid-cols-2 gap-2 text-sm text-text-muted">
              {TOPICS.map((t) => (
                <li key={t} className="rounded-card bg-bg-alt border border-border px-3 py-2">{t}</li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="h3 text-text">How he works</h2>
            <p className="body text-text-muted mt-3">
              He uses AI tools for research, drafting and code, and is responsible for what is published. Tax, savings and loan figures come from the government body that sets them. The{" "}
              <Link href="/methodology" className="text-brand underline underline-offset-2">methodology</Link>{" "}
              page lists the formulas, and the{" "}
              <Link href="/editorial-standards" className="text-brand underline underline-offset-2">editorial standards</Link>{" "}
              explain the rest.
            </p>
          </section>

          <section>
            <h2 className="h3 text-text">Corrections and contact</h2>
            <p className="body text-text-muted mt-3">
              Errors that changed a figure are listed on the{" "}
              <Link href="/corrections" className="text-brand underline underline-offset-2">corrections</Link>{" "}
              page. To report one, email{" "}
              <a href={`mailto:${site.email}`} className="text-brand underline underline-offset-2">{site.email}</a>{" "}
              or use the{" "}
              <Link href="/contact" className="text-brand underline underline-offset-2">contact form</Link>.
            </p>
          </section>

          <section>
            <h2 className="h3 text-text">Recent articles by {author.fullName}</h2>
            <ul className="mt-3 space-y-3">
              {recentPosts.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/blog/${p.slug}`}
                    className="block rounded-card border border-border bg-bg-alt p-4 hover:border-brand transition-colors"
                  >
                    <span className="block text-sm font-semibold text-text">{p.title}</span>
                    <span className="block text-xs text-text-muted mt-1">
                      {p.category} | {p.date} | {p.readMinutes} min read
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <p className="body text-text-muted mt-4">
              Browse everything on the{" "}
              <Link href="/blog" className="text-brand underline underline-offset-2">guides index</Link>.
            </p>
          </section>

          <div className="p-5 rounded-card bg-bg-alt border border-border flex items-start gap-3">
            <ShieldAlert className="h-5 w-5 text-ink shrink-0 mt-0.5" />
            <p className="text-sm text-text-muted">{author.sebiDisclaimer}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
