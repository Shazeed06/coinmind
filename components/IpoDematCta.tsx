import Link from "next/link";

export default function IpoDematCta() {
  return (
    <section className="rounded-[24px] border border-line bg-paper-2 p-6 sm:p-7">
      <div className="flex flex-wrap items-center gap-2 mb-2">
        <span className="inline-flex items-center rounded-full bg-gold-soft border border-gold/40 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-gold-ink">
          Before you apply
        </span>
      </div>
      <h2 className="font-display text-lg sm:text-xl font-semibold text-ink tracking-tight mb-1.5">
        What you need to apply for an IPO
      </h2>
      <p className="text-sm text-ink-soft leading-relaxed max-w-[68ch]">
        You need a PAN, a{" "}
        <Link href="/glossary/demat-account" className="text-gold-ink font-semibold hover:underline underline-offset-4">
          demat account
        </Link>{" "}
        to hold the shares, and a bank account or UPI ID in your own name. The money stays blocked in your bank until allotment. If you get no shares, it is released by the second working day after the IPO closes. To sell the shares later you also need a{" "}
        <Link href="/glossary/trading-account" className="text-gold-ink font-semibold hover:underline underline-offset-4">
          trading account
        </Link>
        .
      </p>
      <div className="mt-4 flex flex-wrap gap-2 text-xs">
        <Link
          href="/blog/how-to-open-demat-account"
          className="rounded-full bg-ink text-white px-4 py-2 font-semibold hover:opacity-90 transition-opacity"
        >
          How to open a demat account
        </Link>
        <Link
          href="/blog/groww-vs-zerodha-vs-angel-one-2026"
          className="rounded-full bg-white border border-line text-ink px-4 py-2 font-semibold hover:border-line-strong transition-colors"
        >
          Compare Groww, Zerodha and Angel One
        </Link>
        <Link
          href="/ipos/ipo-allotment-status"
          className="rounded-full bg-white border border-line text-ink px-4 py-2 font-semibold hover:border-line-strong transition-colors"
        >
          How to check IPO allotment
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
