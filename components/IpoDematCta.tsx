import Link from "next/link";

export default function IpoDematCta() {
  return (
    <section className="rounded-[24px] border border-line bg-paper-2 p-6 sm:p-7">
      <div className="flex flex-wrap items-center gap-2 mb-2">
        <span className="inline-flex items-center rounded-full bg-gold-soft border border-gold/40 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-gold-ink">
          Application Readiness
        </span>
      </div>
      <h2 className="font-display text-lg sm:text-xl font-semibold text-ink tracking-tight mb-1.5">
        Before you apply: you need an active Demat &amp; UPI-enabled bank account
      </h2>
      <p className="text-sm text-ink-soft leading-relaxed max-w-[68ch]">
        Applying for an Indian mainboard or SME IPO requires a{" "}
        <Link href="/glossary/demat-account" className="text-gold-ink font-semibold hover:underline underline-offset-4">
          demat account
        </Link>{" "}
        to hold allotted shares, paired with a{" "}
        <Link href="/glossary/trading-account" className="text-gold-ink font-semibold hover:underline underline-offset-4">
          trading account
        </Link>{" "}
        for ASBA or UPI mandate blocking. Under SEBI T+3 settlement rules, blocked funds are released automatically if shares are not allotted.
      </p>
      <div className="mt-4 flex flex-wrap gap-2 text-xs">
        <Link
          href="/blog/how-to-open-demat-account"
          className="rounded-full bg-ink text-white px-4 py-2 font-semibold hover:opacity-90 transition-opacity"
        >
          How to open a Demat account
        </Link>
        <Link
          href="/blog/groww-vs-zerodha-vs-angel-one-2026"
          className="rounded-full bg-white border border-line text-ink px-4 py-2 font-semibold hover:border-line-strong transition-colors"
        >
          Compare brokers: Groww vs Zerodha
        </Link>
        <Link
          href="/ipos/ipo-allotment-status"
          className="rounded-full bg-white border border-line text-ink px-4 py-2 font-semibold hover:border-line-strong transition-colors"
        >
          Allotment check guide
        </Link>
        <Link
          href="/glossary/ipo"
          className="rounded-full bg-white border border-line text-ink px-4 py-2 font-semibold hover:border-line-strong transition-colors"
        >
          What is an IPO?
        </Link>
      </div>
    </section>
  );
}
