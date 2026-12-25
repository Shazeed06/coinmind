import type { Metadata } from "next";
import { site } from "@/lib/site";
import { graph, breadcrumb, article } from "@/lib/ld";
import Link from "next/link";

const TITLE = "Current Interest Rates in India: Repo, PPF, EPF, FD";
const DESC =
  "Current rates in India, checked 24 December 2026: repo 6.00%, PPF 7.1%, EPF 8.25%, SBI 1-year FD 6.50%, plus small savings rates and tax slabs.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: `${site.url}/finance-today` },
  openGraph: {
    locale: "en_IN",
    title: TITLE,
    description: DESC,
    url: `${site.url}/finance-today`,
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: site.name }],
  },
};

const CURRENT_RATES = {
  checked: "24 December 2026",
  rbi: {
    repo: "6.00%",
    sdf: "5.75%",
    msf: "6.25%",
    crr: "3.00%",
  },
  savingsSchemes: [
    { name: "Public Provident Fund (PPF)", rate: "7.1%", period: "Q3 FY 2026-27", calc: "/calculators/ppf" },
    { name: "Sukanya Samriddhi Yojana", rate: "8.2%", period: "Q3 FY 2026-27", calc: "/calculators/sukanya-samriddhi" },
    { name: "Senior Citizen Savings Scheme (SCSS)", rate: "8.2%", period: "Q3 FY 2026-27", calc: "/calculators/scss" },
    { name: "National Savings Certificate (NSC)", rate: "7.7%", period: "Q3 FY 2026-27", calc: "/calculators/nsc" },
    { name: "Post Office MIS", rate: "7.4%", period: "Q3 FY 2026-27", calc: "/calculators/post-office-mis" },
    { name: "Kisan Vikas Patra (KVP)", rate: "7.5%", period: "Q3 FY 2026-27", calc: null },
    { name: "Post Office Time Deposit (5-year)", rate: "7.5%", period: "Q3 FY 2026-27", calc: "/calculators/fd" },
    { name: "Post Office RD", rate: "6.7%", period: "Q3 FY 2026-27", calc: "/calculators/rd" },
  ],
  epf: { rate: "8.25%", year: "FY 2025-26" },
  taxNew: [
    { range: "Up to ₹4L", rate: "Nil" },
    { range: "₹4L - ₹8L", rate: "5%" },
    { range: "₹8L - ₹12L", rate: "10%" },
    { range: "₹12L - ₹16L", rate: "15%" },
    { range: "₹16L - ₹20L", rate: "20%" },
    { range: "₹20L - ₹24L", rate: "25%" },
    { range: "Above ₹24L", rate: "30%" },
  ],
  // Read from each bank's own rate page on 24 December 2026.
  bankFD: [
    { bank: "SBI", href: "https://sbi.bank.in/web/interest-rates/deposit-rates/retail-domestic-term-deposits", rate1yr: "6.50%", rate3yr: "6.30%", rate5yr: "6.05%" },
    { bank: "HDFC Bank", href: "https://www.hdfc.bank.in/fixed-deposit/fd-interest-rate", rate1yr: "6.60%", rate3yr: "6.90%", rate5yr: "6.75%" },
    { bank: "ICICI Bank", href: "https://www.icici.bank.in/personal-banking/deposits/fixed-deposit/fd-interest-rates", rate1yr: "6.25%", rate3yr: "6.45%", rate5yr: "6.50%" },
    { bank: "Post office", href: "https://www.nsiindia.gov.in/InternalPage.aspx?Id_Pk=185", rate1yr: "6.90%", rate3yr: "7.10%", rate5yr: "7.50%" },
  ],
};

export default function FinanceTodayPage() {
  const schema = graph([
    { ...article(TITLE, DESC, "2026-11-25"), dateModified: "2026-12-24" },
    breadcrumb([{ name: "Home", path: "/" }, { name: "Current rates in India", path: "/finance-today" }]),
  ]);

  return (
    <main className="container-main py-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      {/* Header */}
      <div className="mb-2">
        <span className="text-xs font-semibold uppercase tracking-wider text-brass">Checked {CURRENT_RATES.checked}</span>
      </div>
      <h1 className="font-display text-3xl sm:text-4xl text-ink">Current interest rates in India</h1>
      <p className="mt-2 max-w-3xl text-ink-soft">The RBI repo rate is 6.00%, PPF pays 7.1%, EPF paid 8.25% for FY 2025-26, and big banks pay about 6.25% to 6.60% on a 1-year FD. RBI raised the repo rate by 0.50% on 4 December 2026, so banks are still changing their loan and deposit rates.</p>
      <p className="mt-1 text-xs text-ink-faint">Sources: the RBI, National Savings Institute and bank websites, and EPFO&apos;s order of 1 July 2026. Checked on {CURRENT_RATES.checked}.</p>

      {/* RBI Policy Rates */}
      <section className="mt-10">
        <h2 className="font-display text-xl text-ink mb-4">RBI policy rates</h2>
        <p className="mb-4 max-w-3xl text-sm text-ink-soft">RBI raised the repo, standing deposit and marginal standing rates by 0.50% on 4 December 2026. The cash reserve ratio stayed at 3% and the statutory liquidity ratio is 18%. The next RBI decision is due on 5 February 2027.</p>
        <div className="grid sm:grid-cols-4 gap-3">
          {[
            { label: "Repo rate", value: CURRENT_RATES.rbi.repo, sub: "Banks borrow from RBI at this rate" },
            { label: "Standing deposit rate", value: CURRENT_RATES.rbi.sdf, sub: "RBI pays banks this on spare cash" },
            { label: "Marginal standing rate", value: CURRENT_RATES.rbi.msf, sub: "Emergency borrowing by banks" },
            { label: "Cash reserve ratio", value: CURRENT_RATES.rbi.crr, sub: "Deposits banks must keep with RBI" },
          ].map((r) => (
            <div key={r.label} className="rounded-xl border border-line bg-card p-4 text-center">
              <p className="font-display text-2xl font-600 text-forest">{r.value}</p>
              <p className="text-sm font-semibold text-ink mt-1">{r.label}</p>
              <p className="text-xs text-ink-faint mt-0.5">{r.sub}</p>
            </div>
          ))}
        </div>
        <Link href="/research/rbi-repo-rate-history" className="mt-2 inline-block text-xs text-forest hover:underline">
          See every RBI repo rate change since 2008 →
        </Link>
      </section>

      {/* Savings Schemes */}
      <section className="mt-10">
        <h2 className="font-display text-xl text-ink mb-4">Government savings scheme rates (October to December 2026)</h2>
        <p className="mb-4 max-w-3xl text-sm text-ink-soft">Small savings rates are set by the Ministry of Finance every quarter. These apply until 31 December 2026.</p>
        <div className="rounded-xl border border-line overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-paper-2">
                <th className="text-left px-4 py-3 font-semibold text-ink-soft">Scheme</th>
                <th className="text-right px-4 py-3 font-semibold text-ink">Rate</th>
                <th className="text-right px-4 py-3 font-semibold text-ink-faint hidden sm:table-cell">Calculator</th>
              </tr>
            </thead>
            <tbody>
              {CURRENT_RATES.savingsSchemes.map((s, i) => (
                <tr key={s.name} className={i % 2 === 0 ? "bg-card" : "bg-paper-2"}>
                  <td className="px-4 py-3 text-ink">{s.name}</td>
                  <td className="px-4 py-3 text-right font-display text-lg font-600 text-forest">{s.rate}</td>
                  <td className="px-4 py-3 text-right hidden sm:table-cell">
                    {s.calc ? (
                      <Link href={s.calc} className="text-xs text-forest hover:underline">Calculate →</Link>
                    ) : (
                      <span className="text-xs text-ink-faint">N/A</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-2 flex gap-3">
          <Link href="/research/ppf-rate-history" className="text-xs text-forest hover:underline">PPF rate history since 1968 →</Link>
        </div>
      </section>

      {/* EPF */}
      <section className="mt-10">
        <h2 className="font-display text-xl text-ink mb-3">EPF interest rate</h2>
        <div className="rounded-xl border border-line bg-card p-5 flex items-center justify-between">
          <div>
            <p className="text-sm text-ink-soft">Employees&apos; Provident Fund</p>
            <p className="mt-1 text-xs text-ink-faint">{CURRENT_RATES.epf.year} · Notified on 1 July 2026. The FY 2026-27 rate is not declared yet.</p>
          </div>
          <div className="text-right">
            <p className="font-display text-3xl font-600 text-forest">{CURRENT_RATES.epf.rate}</p>
            <Link href="/calculators/epf" className="text-xs text-forest hover:underline">Calculate →</Link>
          </div>
        </div>
        <Link href="/research/epf-rate-history" className="mt-2 inline-block text-xs text-forest hover:underline">
          EPF rate history since 1952 →
        </Link>
      </section>

      {/* Income Tax */}
      <section className="mt-10">
        <h2 className="font-display text-xl text-ink mb-3">Income tax slabs for FY 2026-27 (new regime)</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="rounded-xl border border-line overflow-hidden">
            <div className="bg-forest px-4 py-2"><p className="text-white text-sm font-semibold">New regime (default)</p></div>
            <table className="w-full text-sm">
              <tbody>
                {CURRENT_RATES.taxNew.map((s, i) => (
                  <tr key={s.range} className={i % 2 === 0 ? "bg-card" : "bg-paper-2"}>
                    <td className="px-4 py-2 text-ink-soft">{s.range}</td>
                    <td className="px-4 py-2 text-right font-semibold text-ink">{s.rate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="rounded-xl border border-line bg-card p-4 text-sm space-y-2">
            <p className="font-semibold text-ink">Key tax facts FY 2026-27</p>
            <ul className="space-y-1.5 text-ink-soft text-xs">
              <li>Standard deduction: <strong>₹75,000</strong> for salaried people and pensioners</li>
              <li>Rebate: up to <strong>₹60,000</strong>, so tax is nil up to ₹12 lakh of taxable income</li>
              <li>Tax-free salary limit: <strong>₹12.75 lakh</strong></li>
              <li>Surcharge: 10% above ₹50 lakh, 15% above ₹1 crore, 25% above ₹2 crore</li>
              <li>Cess: 4% on tax and surcharge</li>
              <li>Employer NPS contribution: deductible up to 14% of basic pay</li>
            </ul>
            <Link href="/calculators/income-tax" className="mt-2 inline-block text-xs font-semibold text-forest hover:underline">
              Calculate your exact tax →
            </Link>
          </div>
        </div>
        <Link href="/research/income-tax-slabs-history" className="mt-2 inline-block text-xs text-forest hover:underline">
          Full income tax slab history →
        </Link>
      </section>

      {/* Bank FD Rates */}
      <section className="mt-10">
        <h2 className="font-display text-xl text-ink mb-3">FD interest rates: SBI, HDFC, ICICI and post office</h2>
        <p className="mb-4 max-w-3xl text-sm text-ink-soft">Bank FD rates below are for people under 60, on deposits below ₹3 crore that can be closed early. SBI rates apply from 15 December 2026. Post office rates apply until 31 December 2026.</p>
        <div className="overflow-x-auto rounded-xl border border-line">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-paper-2">
                <th className="text-left px-4 py-3 font-semibold text-ink-soft">Bank</th>
                <th className="text-right px-4 py-3 font-semibold text-ink">1 year</th>
                <th className="text-right px-4 py-3 font-semibold text-ink">3 years</th>
                <th className="text-right px-4 py-3 font-semibold text-ink">5 years</th>
              </tr>
            </thead>
            <tbody>
              {CURRENT_RATES.bankFD.map((r, i) => (
                <tr key={r.bank} className={i % 2 === 0 ? "bg-card" : "bg-paper-2"}>
                  <td className="px-4 py-2.5 font-medium text-ink"><a href={r.href} rel="noopener" target="_blank" className="hover:underline">{r.bank}</a></td>
                  <td className="px-4 py-2.5 text-right text-ink">{r.rate1yr}</td>
                  <td className="px-4 py-2.5 text-right text-ink">{r.rate3yr}</td>
                  <td className="px-4 py-2.5 text-right text-ink">{r.rate5yr}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-xs text-ink-faint">Senior citizens usually get about 0.50% more at banks. Check the bank page before you book, because rates change without much notice.</p>
        <Link href="/calculators/fd" className="mt-1 inline-block text-xs text-forest hover:underline">FD calculator →</Link>
      </section>

      {/* Loans and gold */}
      <section className="mt-10">
        <h2 className="font-display text-xl text-ink mb-3">Home loan and gold rates</h2>
        <p className="max-w-3xl text-sm text-ink-soft">SBI home loans start at 8.00% a year as of 15 December 2026. Your own rate depends on your credit score and loan size, so work out the instalment with the <Link href="/calculators/emi" className="text-forest underline">home loan EMI calculator</Link>. Gold moves every day: see <Link href="/gold-rate" className="text-forest underline">today&apos;s gold rate</Link>, or read <Link href="/gold" className="text-forest underline">how to buy and hold gold in India</Link>.</p>
      </section>

      {/* Quick links */}
      <section className="mt-12 pt-6 border-t border-line">
        <p className="text-xs font-semibold uppercase tracking-wider text-ink-faint mb-3">Past rates</p>
        <div className="flex flex-wrap gap-2">
          {[
            { label: "PPF rate history", href: "/research/ppf-rate-history" },
            { label: "EPF rate history", href: "/research/epf-rate-history" },
            { label: "RBI repo rate history", href: "/research/rbi-repo-rate-history" },
            { label: "Income tax slab history", href: "/research/income-tax-slabs-history" },
            { label: "All rate tables", href: "/research" },
          ].map((l) => (
            <Link key={l.href} href={l.href} className="rounded-full border border-line px-3 py-1.5 text-sm text-ink-soft hover:border-forest hover:text-forest transition-colors">
              {l.label}
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
