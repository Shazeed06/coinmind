import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { publisherRef } from "@/lib/ld";

export const metadata: Metadata = {
  title: { absolute: `Corrections: Errors We Found and Fixed · ${site.name}` },
  description: "A dated log of errors found on CoinMind calculators, price pages and guides: what was wrong, which pages it affected and what the correct figure is now.",
  alternates: { canonical: "/corrections" },
  openGraph: {
    locale: "en_IN",
    title: "Corrections: Errors We Found and Fixed",
    description: "A dated log of errors found on CoinMind calculators, price pages and guides: what was wrong, which pages it affected and what the correct figure is now.",
    url: `${site.url}/corrections`,
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Corrections: Errors We Found and Fixed",
    description: "A dated log of errors found on CoinMind calculators, price pages and guides: what was wrong, which pages it affected and what the correct figure is now.",
    images: ["/opengraph-image.png"],
  },
};

const CORRECTIONS = [
  {
    date: "2026-12-24",
    title: "Take-home salary: marginal relief above ₹12 lakh taxable income was missing",
    detail:
      "The salary and zero-tax calculators, the in-hand salary pages and the tax regime break-even study left out the Section 87A marginal relief that applies just above ₹12 lakh of taxable income in the new regime. Take-home pay around a ₹14 lakh CTC was shown about ₹4,000 to ₹5,000 a month too low. Surcharge on taxable income above ₹50 lakh was also missing, so tax on very high salaries was too low. Both are now included.",
  },
  {
    date: "2026-12-24",
    title: "Zero-tax salary page used last year's slabs",
    detail:
      "The page used the FY 2024-25 slabs. It now uses the FY 2026-27 new regime, where a salary up to ₹12.75 lakh pays no income tax after the ₹75,000 standard deduction.",
  },
  {
    date: "2026-12-24",
    title: "Income tax pages: wrong statement about the rebate",
    detail:
      "Some salary pages said the Section 87A rebate is all or nothing. That is wrong. In the new regime, marginal relief limits the tax just above ₹12 lakh of taxable income to the amount by which income goes over ₹12 lakh.",
  },
  {
    date: "2026-12-24",
    title: "Gold and silver prices were about 9% too low",
    detail:
      "The price calculation used the old 6% import duty on bullion instead of the 15% in force since 13 May 2026. Prices could also stay frozen after a site update while the page called them live. The duty and the refresh are fixed, and the pages now say that every figure is an estimate.",
  },
  {
    date: "2026-12-24",
    title: "Jewellery bill calculator: GST on making charges",
    detail:
      "The calculator charged 5% GST on making charges. When a jeweller sells you a finished piece, GST is 3% on the full value, metal and making together. The 5% rate is for job work on gold you supply. A bug that ignored making charges on silver was fixed as well.",
  },
  {
    date: "2026-12-24",
    title: "Petrol and diesel prices were out of date",
    detail:
      "City prices dated from early November and were about ₹7 a litre too low in Delhi. All 20 cities now show the price we checked on 24 December 2026, with its source. We also removed an invented split of the pump price and corrected the excise duty and VAT figures.",
  },
  {
    date: "2026-12-24",
    title: "Are You Rich? tool: wrong income ranks",
    detail:
      "The India figures had no source and put the top 10% at ₹13 lakh a year. The tool now uses World Inequality Lab estimates for 2022-23, where the top 10% starts at about ₹2.9 lakh and the top 1% at about ₹20.7 lakh for each adult. The UK figures now come from HMRC. We removed the United States option because we could not check its figures.",
  },
  {
    date: "2026-12-24",
    title: "AI tool pages: star ratings and old prices removed",
    detail:
      "These pages showed star ratings that were not based on any test, and many prices were out of date. We removed the ratings and replaced the prices with those on each company's own page on 24 December 2026. Where we could not confirm a price, the page says so or gives none.",
  },
  {
    date: "2026-12-24",
    title: "This log: four entries removed",
    detail:
      "Entries dated 12 August, 18 September, 24 October and 5 November 2026 described corrections to capital gains tax, the standard deduction, the SIP table and HRA. The site's change history does not show those corrections being made on those dates, so we removed them.",
  },
  {
    date: "2026-12-24",
    title: "Statements about the site itself",
    detail:
      "Our About, Contact and policy pages described automated tests, an editorial team, academic partners and response times that we could not support. We removed those statements. The privacy policy now explains what the cookie banner does and does not do.",
  },
  {
    date: "2026-12-20",
    title: "YouTube earnings estimates were too high",
    detail:
      "The earnings per 1,000 views used on the YouTube pages were too high. One million views on an Indian finance channel was shown as ₹2.5 lakh to ₹4.5 lakh. It is now ₹90,000 to ₹2.5 lakh. The calculator and guides were corrected on 20 and 24 December.",
  },
  {
    date: "2026-07-28",
    title: "Homepage: '99.9% accuracy' claim removed",
    detail: "We had no measurement behind the claim, so we removed it.",
  },
  {
    date: "2026-07-28",
    title: "Homepage: 'expert guides' wording changed",
    detail: "The word 'expert' suggested a level of outside review that the guides did not have.",
  },
  {
    date: "2026-07-28",
    title: "Medical calculators removed from the calculator list",
    detail: "BMI, calorie, ideal weight and due date calculators are not finance tools, so we took them out of the list.",
  },
];

export default function CorrectionsPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "Corrections log",
    description:
      "A dated log of errors found on CoinMind calculators, price pages and guides: what was wrong, which pages it affected and what the correct figure is now.",
    url: `${site.url}/corrections`,
    publisher: publisherRef(),
    dateModified: "2026-12-24",
  };

  return (
    <div className="container-main py-20">
      <div className="max-w-[780px] mx-auto">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        <h1 className="h1 text-text">Corrections log</h1>
        <p className="body text-text-muted mt-4 text-base leading-relaxed">
          This page lists errors we have found on {site.name} and fixed: the date, what was wrong and what changed. The latest entries are from 24 December 2026, when we corrected take-home salary, gold, silver and fuel figures. If you used one of those pages before then, please check your numbers again.
        </p>

        <div className="mt-10 p-6 rounded-[24px] bg-white border border-line space-y-3 text-sm text-text-muted leading-relaxed">
          <h2 className="text-xl font-bold text-text">What gets logged</h2>
          <p>
            We log an error when it changed a number, a rule or a factual statement. Spelling and layout fixes are not logged. Yearly updates, such as new tax slabs after a Budget, are not corrections unless we were late.
          </p>
          <h2 className="text-xl font-bold text-text pt-2">How to report an error</h2>
          <p>
            Email{" "}
            <a href={`mailto:${site.email}`} className="font-semibold text-brand underline">{site.email}</a>{" "}
            or use the <Link href="/contact" className="font-semibold text-brand underline">contact form</Link>. Send the page address, the numbers you entered and the result you expected. A link to the official rule helps us check it faster.
          </p>
        </div>

        {/* Public Log */}
        <h2 className="text-2xl font-bold text-text mt-12 mb-6">Corrections by date</h2>
        <div className="space-y-4">
          {CORRECTIONS.map((c, i) => (
            <div key={i} className="card p-6 bg-white border border-line rounded-2xl">
              <div className="flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-4">
                <span className="text-xs font-mono font-semibold text-brand bg-brand/10 px-2.5 py-1 rounded-md shrink-0 w-fit">
                  {c.date}
                </span>
                <div className="flex-1">
                  <h3 className="text-base font-semibold text-text">{c.title}</h3>
                  <p className="text-sm text-text-muted mt-2 leading-relaxed">{c.detail}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-10 text-sm text-text-muted">
          The log starts in July 2026. See also{" "}
          <Link href="/methodology" className="text-brand underline underline-offset-2">how the calculators work</Link>{" "}
          and <Link href="/financial-review-process" className="text-brand underline underline-offset-2">how we check figures</Link>.
        </p>
      </div>
    </div>
  );
}
