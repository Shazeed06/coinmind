import { PenLine, Building2, Newspaper } from "lucide-react";
import type { Metadata } from "next";
import { site } from "@/lib/site";
import { breadcrumb, graph, toolPage } from "@/lib/ld";

export const metadata: Metadata = {
  title: { absolute: "Free Calculator Widgets: Embed SIP, EMI and Tax Tools" },
  description: "Copy one iframe code to add a free SIP, EMI, FD, income tax, PPF, NPS, lumpsum or retirement calculator to your website. No sign-up or API key.",
  alternates: { canonical: `${site.url}/widgets` },
  openGraph: {
    locale: "en_IN",
    title: "Free Calculator Widgets for Your Website",
    description: "Copy one iframe code to add a free Indian finance calculator to your website. No sign-up or API key.",
    url: `${site.url}/widgets`,
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: site.name }],
  },
};

type WidgetDef = { slug: string; title: string; desc: string; href: string; height: number };

const WIDGETS: WidgetDef[] = [
  { slug: "sip", title: "SIP Calculator Widget", desc: "Shows what a monthly SIP grows to for any amount, return and period.", href: "/calculators/sip", height: 500 },
  { slug: "emi", title: "EMI Calculator Widget", desc: "Monthly payment and total interest on a home, car or personal loan.", href: "/calculators/emi", height: 500 },
  { slug: "fd", title: "FD Calculator Widget", desc: "Maturity value and interest on a fixed deposit.", href: "/calculators/fd", height: 460 },
  { slug: "income-tax", title: "Income Tax Calculator Widget", desc: "Tax under the new and old regimes for FY 2026-27, side by side.", href: "/calculators/income-tax", height: 560 },
  { slug: "ppf", title: "PPF Calculator Widget", desc: "PPF balance and tax-free interest after 15 years or more.", href: "/calculators/ppf", height: 500 },
  { slug: "nps", title: "NPS Calculator Widget", desc: "NPS balance at retirement and the monthly pension it could buy.", href: "/calculators/nps", height: 520 },
  { slug: "lumpsum", title: "Lumpsum Calculator Widget", desc: "What a one-time investment grows to at a yearly return.", href: "/calculators/lumpsum", height: 480 },
  { slug: "retirement", title: "Retirement Calculator Widget", desc: "How much to save each month for a retirement target.", href: "/calculators/retirement", height: 540 },
];

// The embed code is an iframe plus an optional credit line. Only the word
// "CoinMind" is linked, to the homepage, with rel="nofollow": Google's spam
// policies name keyword-rich links distributed through widgets as link spam, so
// the credit must not pass ranking signals or carry a keyword as its anchor.
function buildEmbed(w: WidgetDef) {
  return `<iframe src="${site.url}/widgets/${w.slug}" title="${w.title.replace(/ Widget$/, "")}" width="100%" height="${w.height}" frameborder="0" loading="lazy" style="border:0;border-radius:12px;max-width:680px;"></iframe>
<p style="font:13px/1.5 system-ui,sans-serif;text-align:center;margin:6px 0;">Calculator by <a href="${site.url}" target="_blank" rel="nofollow noopener">CoinMind</a></p>`;
}

const jsonLd = graph([
  toolPage(
    "Free calculator widgets for your website",
    "widgets",
    "Embed code for eight free Indian finance calculators: SIP, EMI, FD, income tax, PPF, NPS, lumpsum and retirement.",
  ),
  breadcrumb([{ name: "Home", path: "/" }, { name: "Widgets" }]),
]);

export default function WidgetsPage() {
  return (
    <main className="container-main py-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {/* Header */}
      <div className="mb-10">
        <p className="text-xs font-semibold uppercase tracking-wider text-brass mb-2">Widgets</p>
        <h1 className="font-display text-3xl sm:text-4xl text-ink">Free calculator widgets for your website</h1>
        <p className="mt-3 text-ink-soft max-w-2xl">
          Add a CoinMind calculator to your site by copying one block of code. There are eight: SIP, EMI, FD, income tax, PPF, NPS, lumpsum and retirement. They are free on personal and commercial sites, and need no sign-up or API key.
        </p>
      </div>

      {/* Use cases */}
      <div className="grid sm:grid-cols-3 gap-4 mb-10">
        {[
          { icon: PenLine, title: "Finance bloggers", desc: "Let readers try their own numbers beside your article." },
          { icon: Building2, title: "Financial advisors", desc: "Offer a calculator without building one." },
          { icon: Newspaper, title: "Publishers", desc: "Add a working example to a tax or loan story." },
        ].map((uc) => (
          <div key={uc.title} className="rounded-xl border border-line bg-card p-4">
            <uc.icon className="mb-2 h-8 w-8 text-ink" aria-hidden="true" />
            <h3 className="font-semibold text-ink text-sm">{uc.title}</h3>
            <p className="text-xs text-ink-faint mt-1">{uc.desc}</p>
          </div>
        ))}
      </div>

      {/* Widget listings */}
      <div className="space-y-8">
        {WIDGETS.map((w) => (
          <section key={w.slug} className="rounded-2xl border border-line bg-card p-6">
            <h2 className="font-display text-xl text-ink">{w.title}</h2>
            <p className="text-sm text-ink-faint mt-1 mb-4">{w.desc}</p>
            <div className="rounded-xl bg-paper-2 border border-line p-4">
              <p className="text-xs font-semibold text-ink-faint uppercase tracking-wider mb-2">Embed code</p>
              <code className="block text-xs text-ink font-mono break-all whitespace-pre-wrap bg-bg rounded-lg p-3">
                {buildEmbed(w)}
              </code>
            </div>
            <p className="mt-3 text-xs text-ink-faint">
              The credit line under the calculator is optional, and you can delete it. When we update a rate or a formula, the widget on your page updates too.
            </p>
          </section>
        ))}
      </div>

      {/* Terms */}
      <div className="mt-10 rounded-2xl border border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/20 p-6 text-sm text-amber-900 dark:text-amber-200">
        <h2 className="font-semibold mb-2">Widget terms of use</h2>
        <ul className="space-y-1 list-disc list-inside">
          <li>Free to use on any website - personal, commercial, or nonprofit.</li>
          <li>The credit line below the calculator is optional.</li>
          <li>Do not embed on pages that mislead users about the widget&apos;s origin.</li>
          <li>Widgets are provided as-is; CoinMind is not liable for downstream use.</li>
        </ul>
        <p className="mt-3">
          For custom widgets or white-label licensing, contact us at{" "}
          <a href="mailto:contact@coinmind.in" className="underline">
            contact@coinmind.in
          </a>
          .
        </p>
      </div>
    </main>
  );
}
