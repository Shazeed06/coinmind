"use client";

import { useMemo, useState } from "react";
import { formatCurrency } from "@/lib/format";
import { Field, Stat } from "./shared";

export default function GratuityCalculator() {
  const [salary, setSalary] = useState(60000);
  const [years, setYears] = useState(10);

  const [extraMonths, setExtraMonths] = useState(0);
  const [fixedTerm, setFixedTerm] = useState(false);

  // Code on Social Security, 2020 (in force from 21 November 2025): 15 days'
  // wages for every completed year, and a part-year above six months counts as a
  // full year. Permanent staff need five years, fixed-term staff one year.
  const { gratuity, formulaAmount, countedYears, capped } = useMemo(() => {
    const counted = Math.floor(years) + (extraMonths > 6 ? 1 : 0);
    const g = (15 / 26) * salary * counted;
    const CAP = 2000000; // ₹20 lakh statutory ceiling
    return { gratuity: Math.min(g, CAP), formulaAmount: g, countedYears: counted, capped: g > CAP };
  }, [salary, years, extraMonths]);

  const eligible = years >= (fixedTerm ? 1 : 5);

  return (
    <div className="calc-grid grid lg:grid-cols-[1fr_0.85fr] gap-6">
      <div className="rounded-2xl border border-line bg-card p-6 sm:p-7">
        <h2 className="font-display text-xl text-ink">Your service</h2>
        <p className="mt-1 text-sm text-ink-faint">For private-sector employees covered by the gratuity law</p>
        <div className="mt-6 space-y-7">
          <Field label="Last drawn monthly salary" value={salary} onChange={setSalary} min={0} max={500000} step={5000} prefix="₹" hint="Basic salary + dearness allowance (DA). Under the labour codes this must be at least half of your total pay." />
          <div>
            <p className="text-sm font-medium text-ink-soft mb-2.5">Type of job</p>
            <div className="inline-flex rounded-lg border border-line-strong bg-card p-0.5">
              {[
                { v: false, label: "Permanent" },
                { v: true, label: "Fixed-term contract" },
              ].map((o) => (
                <button key={o.label} type="button" aria-pressed={fixedTerm === o.v} onClick={() => setFixedTerm(o.v)} className={`rounded-md px-4 py-1.5 text-xs font-semibold transition-colors ${fixedTerm === o.v ? "bg-forest text-white" : "text-ink-soft hover:text-ink"}`}>
                  {o.label}
                </button>
              ))}
            </div>
          </div>
          <Field label="Completed years of service" value={years} onChange={setYears} min={1} max={40} step={1} suffix="yrs" hint="Permanent staff need 5 years of continuous service, fixed-term staff need 1 year." />
          <Field label="Extra months after that" value={extraMonths} onChange={setExtraMonths} min={0} max={11} step={1} suffix="mo" hint="More than 6 extra months count as one more year." />
        </div>
      </div>

      <div className="calc-result rounded-3xl p-6 sm:p-7">
        <p className="text-xs font-semibold uppercase tracking-wider text-brass">Gratuity payable</p>
        <p className="mt-1 font-display text-4xl font-600 text-forest break-words">{formatCurrency(eligible ? gratuity : 0)}</p>
        {!eligible && (
          <p className="mt-2 text-sm text-brass">
            Not payable yet: {fixedTerm ? "fixed-term staff need 1 year" : "permanent staff need 5 years"} of service, except on death or disablement.
          </p>
        )}
        {eligible && capped && (
          <p className="mt-2 text-sm text-brass">
            The formula gives {formatCurrency(formulaAmount)}. The law requires your employer to pay at most ₹20 lakh. Anything above that is the employer&apos;s choice.
          </p>
        )}
        <div className="mt-6 rounded-xl bg-card border border-line p-4 text-sm text-ink-soft leading-relaxed">
          Formula: <span className="font-semibold text-ink">(15 ÷ 26) × last salary × years counted</span>. The 26 represents working days in a month, and 15 is half a month&apos;s wages for each completed year.
        </div>
        <div className="mt-5">
          <Stat label="Monthly salary (basic + DA)" value={formatCurrency(salary)} accent="ink" />
          <Stat label="Years counted" value={`${countedYears} ${countedYears === 1 ? "year" : "years"}`} accent="brass" />
          <Stat label="Gratuity amount" value={formatCurrency(eligible ? gratuity : 0)} accent="forest" />
        </div>
      </div>
    </div>
  );
}
