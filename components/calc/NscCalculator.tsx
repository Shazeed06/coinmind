"use client";

import { useMemo, useState } from "react";
import { formatCurrency } from "@/lib/format";
import { Field, Donut, Stat } from "./shared";

// NSC (National Savings Certificate): fixed 5-year term, interest compounded
// annually and paid in full at maturity. Maturity = P × (1 + r/100)^5.
const TERM_YEARS = 5;

export default function NscCalculator() {
  const [principal, setPrincipal] = useState(100000);
  const [rate, setRate] = useState(7.7);

  const valid = principal > 0 && rate > 0;

  const { maturity, interest } = useMemo(() => {
    if (!valid) return { maturity: NaN, interest: NaN };
    const m = principal * Math.pow(1 + rate / 100, TERM_YEARS);
    return { maturity: m, interest: m - principal };
  }, [principal, rate, valid]);


  return (
    <div className="calc-grid grid lg:grid-cols-[1fr_0.85fr] gap-6">
      <div className="rounded-2xl border border-line bg-card p-6 sm:p-7">
        <h2 className="font-display text-xl text-ink">Certificate details</h2>
        <div className="mt-6 space-y-7">
          <Field
            label="Investment amount"
            value={principal}
            onChange={setPrincipal}
            min={0}
            max={10000000}
            step={5000}
            prefix="₹"
          />
          <Field
            label="Interest rate (p.a.)"
            value={rate}
            onChange={setRate}
            min={1}
            max={15}
            step={0.1}
            suffix="%"
            hint="7.7% for October to December 2026. The rate on the day you buy stays fixed for 5 years."
          />
          <Stat label="Term" value={`${TERM_YEARS} years (fixed)`} accent="ink" />
        </div>
      </div>

      <div className="calc-result rounded-3xl p-6 sm:p-7">
        <p className="text-xs font-semibold uppercase tracking-wider text-brass">
          Maturity value
        </p>
        <p className="mt-1 font-display text-4xl font-600 text-forest break-words">
          {valid ? formatCurrency(maturity) : "N/A"}
        </p>
        <p className="mt-1 text-sm text-ink-faint">after {TERM_YEARS} years</p>

        {valid && (
          <div className="mt-6">
            <Donut
              primary={principal}
              secondary={interest}
              primaryLabel="Invested"
              secondaryLabel="Interest earned"
              size={190}
            />
          </div>
        )}

        <div className="mt-6">
          <Stat
            label="Invested amount"
            value={valid ? formatCurrency(principal) : "N/A"}
            accent="ink"
          />
          <Stat
            label="Total interest"
            value={valid ? formatCurrency(interest) : "N/A"}
            accent="brass"
          />
          <Stat
            label="Maturity value"
            value={valid ? formatCurrency(maturity) : "N/A"}
            accent="forest"
          />
        </div>

        {valid ? (
          <p className="mt-6 text-sm text-ink-soft leading-relaxed">
            Your {formatCurrency(principal)} grows to{" "}
            <strong className="text-ink">{formatCurrency(maturity)}</strong>{" "}
            at maturity, with interest compounded annually and paid out in full
            after 5 years.
          </p>
        ) : (
          <p className="mt-6 text-sm text-ink-soft leading-relaxed">
            Enter an investment amount and interest rate greater than zero to see
            your NSC maturity value.
          </p>
        )}

        <p className="mt-3 text-xs text-ink-faint leading-relaxed">
          NSC qualifies for the Section 80C deduction, up to ₹1.5 lakh a year, in
          the old tax regime. The government reviews the rate for new certificates
          every quarter.
        </p>
      </div>
    </div>
  );
}
