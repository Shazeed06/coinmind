"use client";

import { useMemo, useState } from "react";
import { formatCurrency } from "@/lib/format";
import { Field, Donut, Stat } from "./shared";

// Post Office MIS (Monthly Income Scheme): 5-year term, interest paid out
// MONTHLY as a simple payout; the principal is returned at maturity.
const TERM_YEARS = 5;
const SINGLE_LIMIT = 900000;
const JOINT_LIMIT = 1500000;

export default function PostOfficeMisCalculator() {
  const [joint, setJoint] = useState(false);
  const [amount, setAmount] = useState(500000);
  const [rate, setRate] = useState(7.4);

  const limit = joint ? JOINT_LIMIT : SINGLE_LIMIT;
  const principal = Math.min(amount, limit);
  const valid = principal > 0 && rate > 0;

  const { monthly, annual, totalInterest } = useMemo(() => {
    if (!valid) return { monthly: NaN, annual: NaN, totalInterest: NaN };
    const yearlyInterest = (principal * rate) / 100;
    return {
      monthly: yearlyInterest / 12,
      annual: yearlyInterest,
      totalInterest: yearlyInterest * TERM_YEARS,
    };
  }, [principal, rate, valid]);


  return (
    <div className="calc-grid grid lg:grid-cols-[1fr_0.85fr] gap-6">
      <div className="rounded-2xl border border-line bg-card p-6 sm:p-7">
        <h2 className="font-display text-xl text-ink">Deposit details</h2>
        <div className="mt-6 space-y-7">
          <div>
            <p className="text-sm font-medium text-ink-soft mb-2.5">Account type</p>
            <div className="inline-flex rounded-lg border border-line-strong bg-card p-0.5">
              {[
                { v: false, label: "Single" },
                { v: true, label: "Joint" },
              ].map((o) => (
                <button
                  key={o.label}
                  type="button"
                  aria-pressed={joint === o.v}
                  onClick={() => setJoint(o.v)}
                  className={`rounded-md px-4 py-1.5 text-xs font-semibold transition-colors ${
                    joint === o.v ? "bg-forest text-white" : "text-ink-soft hover:text-ink"
                  }`}
                >
                  {o.label}
                </button>
              ))}
            </div>
          </div>
          <Field
            label="Investment amount"
            value={amount}
            onChange={setAmount}
            min={0}
            max={limit}
            step={10000}
            prefix="₹"
            hint={
              amount > limit
                ? `The limit is ${formatCurrency(limit)}, so the result uses that amount.`
                : "Maximum ₹9 lakh in a single account, ₹15 lakh in a joint account."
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
            hint="7.4% for October to December 2026. The rate on the day you open the account stays fixed for 5 years."
          />
          <Stat label="Term" value={`${TERM_YEARS} years (fixed)`} accent="ink" />
        </div>
      </div>

      <div className="calc-result rounded-3xl p-6 sm:p-7">
        <p className="text-xs font-semibold uppercase tracking-wider text-brass">
          Monthly income
        </p>
        <p className="mt-1 font-display text-4xl font-600 text-forest break-words">
          {valid ? formatCurrency(monthly) : "N/A"}
        </p>
        <p className="mt-1 text-sm text-ink-faint">paid every month</p>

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
            label="Monthly income"
            value={valid ? formatCurrency(monthly) : "N/A"}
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
            <strong className="text-ink">{formatCurrency(monthly)}</strong>{" "}
            every month as income, and your{" "}
            {formatCurrency(principal)} principal is returned in full
            when the 5-year term ends.
          </p>
        ) : (
          <p className="mt-6 text-sm text-ink-soft leading-relaxed">
            Enter an investment amount and interest rate greater than zero to see
            your Post Office MIS monthly income.
          </p>
        )}

        <p className="mt-3 text-xs text-ink-faint leading-relaxed">
          The Post Office Monthly Income Scheme pays a fixed monthly payout for 5
          years and returns your principal at maturity. Interest is a simple
          payout, not compounded, and is fully taxable in your hands.
        </p>
      </div>
    </div>
  );
}
