"use client";

import { useMemo, useState } from "react";
import { formatCurrency } from "@/lib/format";
import { Field, Donut, Stat } from "./shared";

// SCSS (Senior Citizen Savings Scheme): 5-year term, interest paid out QUARTERLY
// as a simple payout (not compounded); the principal is returned at maturity.
const TERM_YEARS = 5;
const MAX_DEPOSIT = 3000000;

export default function ScssCalculator() {
  const [amount, setAmount] = useState(500000);
  const [rate, setRate] = useState(8.2);

  const principal = Math.min(amount, MAX_DEPOSIT);
  const valid = principal > 0 && rate > 0;

  const { quarterly, annual, totalInterest } = useMemo(() => {
    if (!valid) return { quarterly: NaN, annual: NaN, totalInterest: NaN };
    const yearlyInterest = (principal * rate) / 100;
    return {
      quarterly: yearlyInterest / 4,
      annual: yearlyInterest,
      totalInterest: yearlyInterest * TERM_YEARS,
    };
  }, [principal, rate, valid]);


  return (
    <div className="calc-grid grid lg:grid-cols-[1fr_0.85fr] gap-6">
      <div className="rounded-2xl border border-line bg-card p-6 sm:p-7">
        <h2 className="font-display text-xl text-ink">Deposit details</h2>
        <div className="mt-6 space-y-7">
          <Field
            label="Investment amount"
            value={amount}
            onChange={setAmount}
            min={0}
            max={MAX_DEPOSIT}
            step={50000}
            prefix="₹"
            hint={
              amount > MAX_DEPOSIT
                ? "The limit is ₹30 lakh per person, so the result uses that amount."
                : "Maximum ₹30 lakh per person across all SCSS accounts."
            }
          />
          <Field
            label="Interest rate (p.a.)"
            value={rate}
            onChange={setRate}
            min={1}
            max={15}
            step={0.1}
            suffix="%"
            hint="8.2% for October to December 2026. The rate on the day you open the account stays fixed for 5 years."
          />
          <Stat label="Term" value={`${TERM_YEARS} years (fixed)`} accent="ink" />
        </div>
      </div>

      <div className="calc-result rounded-3xl p-6 sm:p-7">
        <p className="text-xs font-semibold uppercase tracking-wider text-brass">
          Quarterly payout
        </p>
        <p className="mt-1 font-display text-4xl font-600 text-forest break-words">
          {valid ? formatCurrency(quarterly) : "N/A"}
        </p>
        <p className="mt-1 text-sm text-ink-faint">paid every quarter</p>

        {valid && (
          <div className="mt-6">
            <Donut
              primary={principal}
              secondary={totalInterest}
              primaryLabel="Invested"
              secondaryLabel="Interest over 5 yrs"
              size={190}
            />
          </div>
        )}

        <div className="mt-6">
          <Stat
            label="Quarterly payout"
            value={valid ? formatCurrency(quarterly) : "N/A"}
            accent="forest"
          />
          <Stat
            label="Annual income"
            value={valid ? formatCurrency(annual) : "N/A"}
            accent="brass"
          />
          <Stat
            label="Total interest (5 yrs)"
            value={valid ? formatCurrency(totalInterest) : "N/A"}
            accent="brass"
          />
          <Stat
            label="Maturity (principal back)"
            value={valid ? formatCurrency(principal) : "N/A"}
            accent="ink"
          />
        </div>

        {valid ? (
          <p className="mt-6 text-sm text-ink-soft leading-relaxed">
            You receive{" "}
            <strong className="text-ink">{formatCurrency(quarterly)}</strong>{" "}
            every quarter as interest, and your{" "}
            {formatCurrency(principal)} principal is returned in full
            when the 5-year term ends.
          </p>
        ) : (
          <p className="mt-6 text-sm text-ink-soft leading-relaxed">
            Enter an investment amount and interest rate greater than zero to see
            your SCSS quarterly income.
          </p>
        )}

        <p className="mt-3 text-xs text-ink-faint leading-relaxed">
          SCSS is open to people aged 60 and above (with some exceptions), and
          deposits qualify for the Section 80C deduction up to ₹1.5 lakh in the
          old tax regime. Interest is paid every quarter and is fully taxable.
        </p>
      </div>
    </div>
  );
}
