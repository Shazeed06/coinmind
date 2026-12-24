"use client";

import { useMemo, useState } from "react";
import { formatCurrency } from "@/lib/format";
import { pfCeilingChange, type PfBefore } from "@/lib/epf-ceiling";
import { Field, Stat } from "./shared";

const BEFORE: { v: PfBefore; label: string }[] = [
  { v: "capped", label: "₹1,800 or less (capped)" },
  { v: "none", label: "No PF" },
  { v: "full", label: "12% of my full basic" },
];

export default function EpfWageCeilingCalculator() {
  const [wages, setWages] = useState(30000);
  const [before, setBefore] = useState<PfBefore>("capped");
  const [insideCtc, setInsideCtc] = useState(false);

  const r = useMemo(() => pfCeilingChange(wages, before, insideCtc), [wages, before, insideCtc]);

  return (
    <div className="calc-grid grid lg:grid-cols-[1fr_0.95fr] gap-6">
      <div className="rounded-2xl border border-line bg-card p-6 sm:p-7">
        <h2 className="font-display text-xl text-ink">Your pay</h2>
        <div className="mt-6 space-y-7">
          <Field
            label="Basic pay plus DA, a month"
            value={wages}
            onChange={setWages}
            min={0}
            max={150000}
            step={1000}
            prefix="₹"
            hint="Use the basic and DA lines on your payslip, not your gross salary."
          />
          <fieldset>
            <legend className="mb-2.5 text-sm font-medium text-ink-soft">Your PF before 17 September 2026</legend>
            <div className="space-y-2.5">
              {BEFORE.map((o) => (
                <label key={o.v} className="flex cursor-pointer items-center gap-3 text-sm text-ink-soft">
                  <input
                    type="radio"
                    name="pf-before"
                    checked={before === o.v}
                    onChange={() => setBefore(o.v)}
                    className="h-5 w-5 shrink-0 accent-[var(--color-forest)]"
                  />
                  {o.label}
                </label>
              ))}
            </div>
          </fieldset>
          <label className="flex cursor-pointer items-start gap-3 text-sm text-ink-soft">
            <input
              type="checkbox"
              checked={insideCtc}
              onChange={(e) => setInsideCtc(e.target.checked)}
              className="mt-0.5 h-5 w-5 shrink-0 accent-[var(--color-forest)]"
            />
            <span>
              <span className="font-medium text-ink">My employer keeps my CTC the same</span>
              <br />
              Tick this if the employer&apos;s extra PF comes out of your gross pay.
            </span>
          </label>
        </div>
      </div>

      <div className="calc-result rounded-3xl p-6 sm:p-7" aria-live="polite">
        <p className="text-xs font-semibold uppercase tracking-wider text-brass">Change in monthly take-home</p>
        <p className="mt-1 break-words font-display text-4xl font-600 text-forest">
          {r.takeHomeChange === 0 ? "No change" : `− ${formatCurrency(-r.takeHomeChange)}`}
        </p>
        <p className="mt-1 text-sm text-ink-faint">Before any change in income tax</p>

        <div className="mt-6">
          <Stat label="Your PF before" value={formatCurrency(r.before.employee)} accent="ink" />
          <Stat label="Your PF now" value={formatCurrency(r.after.employee)} accent="ink" />
          <Stat label="Employer share before" value={formatCurrency(r.before.employer)} accent="brass" />
          <Stat label="Employer share now" value={formatCurrency(r.after.employer)} accent="brass" />
          <Stat label="Extra saved for you each month" value={formatCurrency(r.extraSaved)} accent="forest" />
        </div>
        <p className="mt-4 text-sm leading-relaxed text-ink-soft">{r.note}</p>
      </div>
    </div>
  );
}
