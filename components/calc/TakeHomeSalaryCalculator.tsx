"use client";

import { useMemo, useState } from "react";
import { formatCurrency } from "@/lib/format";
import { computeInHandFromCtc } from "@/lib/pseo-inhand";
import { Field, Donut, Stat } from "./shared";

export default function TakeHomeSalaryCalculator({ initialCtc = 1200000 }: { initialCtc?: number }) {
  const [ctc, setCtc] = useState(initialCtc);
  const [basicPct, setBasicPct] = useState(50);
  const [pfCapped, setPfCapped] = useState(false);
  const [noProfTax, setNoProfTax] = useState(false);
  const [oldRegime, setOldRegime] = useState(false);
  const [deductions, setDeductions] = useState(200000);

  const r = useMemo(
    () =>
      computeInHandFromCtc(ctc, basicPct, pfCapped, {
        profTax: noProfTax ? 0 : 2400,
        oldRegimeDeductions: oldRegime ? deductions : undefined,
      }),
    [ctc, basicPct, pfCapped, noProfTax, oldRegime, deductions],
  );

  return (
    <div className="calc-grid grid lg:grid-cols-[1fr_0.95fr] gap-6">
      <div className="rounded-2xl border border-line bg-card p-6 sm:p-7">
        <h2 className="font-display text-xl text-ink">Your package</h2>
        <p className="mt-1 text-sm text-ink-faint">
          India · {oldRegime ? "old" : "new"} tax regime · FY 2026-27
        </p>
        <div className="mt-6 space-y-7">
          <Field
            label="Annual CTC"
            value={ctc}
            onChange={setCtc}
            min={0}
            max={10000000}
            step={50000}
            prefix="₹"
          />
          <Field
            label="Basic salary (% of CTC)"
            value={basicPct}
            onChange={setBasicPct}
            min={30}
            max={60}
            step={5}
            suffix="%"
            hint="PF and gratuity are worked out on basic. Check the figure on your offer letter."
          />
          <label className="flex items-start gap-3 text-sm text-ink-soft cursor-pointer">
            <input
              type="checkbox"
              checked={pfCapped}
              onChange={(e) => setPfCapped(e.target.checked)}
              className="mt-0.5 h-5 w-5 shrink-0 accent-[var(--color-forest)]"
            />
            <span>
              <span className="font-medium text-ink">My PF is capped at ₹3,000 a month</span>
              <br />
              Tick this if your payslip shows PF on the ₹25,000 wage ceiling and not on your full basic.
            </span>
          </label>
          <label className="flex items-start gap-3 text-sm text-ink-soft cursor-pointer">
            <input
              type="checkbox"
              checked={noProfTax}
              onChange={(e) => setNoProfTax(e.target.checked)}
              className="mt-0.5 h-5 w-5 shrink-0 accent-[var(--color-forest)]"
            />
            <span>
              <span className="font-medium text-ink">My state has no professional tax</span>
              <br />
              Delhi, Haryana, Uttar Pradesh and Rajasthan do not charge it.
            </span>
          </label>
          <label className="flex items-start gap-3 text-sm text-ink-soft cursor-pointer">
            <input
              type="checkbox"
              checked={oldRegime}
              onChange={(e) => setOldRegime(e.target.checked)}
              className="mt-0.5 h-5 w-5 shrink-0 accent-[var(--color-forest)]"
            />
            <span>
              <span className="font-medium text-ink">I use the old tax regime</span>
              <br />
              Tick this to enter your deductions. Leave it blank for the new regime.
            </span>
          </label>
          {oldRegime && (
            <Field
              label="Total old regime deductions"
              value={deductions}
              onChange={setDeductions}
              min={0}
              max={1000000}
              step={10000}
              prefix="₹"
              hint="Add HRA exemption, 80C (your PF counts, up to ₹1.5 lakh), 80D and home loan interest. The ₹50,000 standard deduction is already included."
            />
          )}
        </div>

        <div className="mt-7 rounded-xl bg-paper-2 p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-ink-faint">
            Salary breakdown (annual)
          </p>
          <div className="mt-2">
            <Stat label="Cost to company (CTC)" value={formatCurrency(ctc)} accent="ink" />
            <Stat label="− Employer PF + gratuity" value={formatCurrency(r.employerPF + r.gratuity)} accent="brass" />
            <Stat label="Gross salary" value={formatCurrency(r.gross)} accent="ink" />
            <Stat label={pfCapped ? "− Your PF (12%, capped)" : "− Your PF (12% of basic)"} value={formatCurrency(r.employeePF)} accent="brass" />
            <Stat label="− Professional tax" value={formatCurrency(r.profTax)} accent="brass" />
            <Stat label="− Income tax (+ cess)" value={formatCurrency(r.tax)} accent="brass" />
          </div>
        </div>
      </div>

      <div className="calc-result rounded-3xl p-6 sm:p-7">
        <p className="text-xs font-semibold uppercase tracking-wider text-brass">
          Monthly in-hand
        </p>
        <p className="mt-1 font-display text-4xl font-600 text-forest break-words">
          {formatCurrency(r.monthly)}
        </p>
        <p className="mt-1 text-sm text-ink-faint">
          {formatCurrency(r.netAnnual)} per year
        </p>

        <div className="mt-6">
          <Donut
            primary={r.netAnnual}
            secondary={r.totalDeductions + r.employerPF + r.gratuity}
            primaryLabel="In-hand"
            secondaryLabel="Deductions & contributions"
            size={190}
          />
        </div>

        <div className="mt-6">
          <Stat label="Annual in-hand" value={formatCurrency(r.netAnnual)} accent="forest" />
          <Stat label="Total deductions" value={formatCurrency(r.totalDeductions)} accent="brass" />
          <Stat label="Take-home %" value={`${r.takeHomePct.toFixed(1)}%`} accent="ink" />
        </div>

        <p className="mt-4 text-xs text-ink-faint leading-relaxed">
          Estimate only. Actual pay varies with your salary structure, allowances,
          bonus and the proofs you submit.
        </p>
      </div>
    </div>
  );
}
