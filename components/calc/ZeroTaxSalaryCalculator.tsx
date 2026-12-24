"use client";

import { BadgeCheck, Target, Pin, Copy } from "lucide-react";
import { useState, useMemo, useCallback } from "react";
import { formatCurrency, formatCompact } from "@/lib/format";
import { computeNewRegimeTax, computeOldRegimeTax } from "@/lib/pseo-tax";
import { Field } from "./shared";
import Link from "next/link";

const SALARY_PRESETS = [
  { label: "₹10 Lakh", val: 1000000 },
  { label: "₹12.75 Lakh", val: 1275000 },
  { label: "₹15 Lakh", val: 1500000 },
  { label: "₹20 Lakh", val: 2000000 },
];

// Both regimes use the shared tax functions, so surcharge above ₹50 lakh and the
// marginal relief just above ₹12 lakh match the income tax calculator. An
// employer's NPS contribution is deducted in both regimes.
function calcNewRegimeTax(gross: number, employerNps: number = 0) {
  const r = computeNewRegimeTax(Math.max(0, gross - employerNps));
  return { taxable: r.taxableIncome, totalTax: Math.round(r.totalTax) };
}

function calcOldRegimeTax(
  gross: number,
  sec80c: number,
  sec80ccd: number,
  sec80d: number,
  hra: number,
  homeLoanInterest: number,
  employerNps: number
) {
  const deductions =
    Math.min(150000, sec80c) +
    Math.min(50000, sec80ccd) +
    Math.min(100000, sec80d) +
    hra +
    Math.min(200000, homeLoanInterest) +
    employerNps;
  const r = computeOldRegimeTax(gross, deductions);
  return {
    taxable: r.taxableIncome,
    totalDeductions: 50000 + deductions, // standard deduction included
    totalTax: Math.round(r.totalTax),
  };
}

export default function ZeroTaxSalaryCalculator() {
  const [grossSalary, setGrossSalary] = useState(1000000);
  const [sec80c, setSec80c] = useState(150000);
  const [sec80ccd, setSec80ccd] = useState(50000);
  const [sec80d, setSec80d] = useState(50000);
  const [hra, setHra] = useState(200000);
  const [homeLoanInterest, setHomeLoanInterest] = useState(50000);
  const [employerNps, setEmployerNps] = useState(0);

  const newRegime = useMemo(
    () => calcNewRegimeTax(grossSalary, employerNps),
    [grossSalary, employerNps]
  );

  const oldRegime = useMemo(
    () =>
      calcOldRegimeTax(
        grossSalary,
        sec80c,
        sec80ccd,
        sec80d,
        hra,
        homeLoanInterest,
        employerNps
      ),
    [grossSalary, sec80c, sec80ccd, sec80d, hra, homeLoanInterest, employerNps]
  );

  // Calculate deduction required to reach 0 tax in Old Regime
  // Old regime tax is 0 if taxable <= 5,00,000 => deductions >= gross - 5,00,000
  const oldRegimeRequiredDeductions = Math.max(0, grossSalary - 500000);
  const oldRegimeGap = Math.max(0, oldRegimeRequiredDeductions - oldRegime.totalDeductions);

  // New regime tax is 0 while taxable <= 12,00,000, i.e. gross <= 12,75,000 + employerNps
  const zeroInNew = newRegime.totalTax === 0;
  const zeroInOld = oldRegime.totalTax === 0;

  const handleCopy = useCallback(() => {
    const text = `Zero tax salary result (CoinMind):
Gross Salary: ${formatCurrency(grossSalary, "INR")}
New Regime Tax: ${formatCurrency(newRegime.totalTax, "INR")}
Old Regime Tax: ${formatCurrency(oldRegime.totalTax, "INR")} (Total Deductions: ${formatCurrency(oldRegime.totalDeductions, "INR")})
Zero-Tax Gap (Old Regime): ${oldRegimeGap === 0 ? "None, tax is ₹0" : formatCurrency(oldRegimeGap, "INR") + " more needed"}
Lower-tax regime: ${newRegime.totalTax <= oldRegime.totalTax ? newRegime.totalTax === oldRegime.totalTax ? "Same in both" : "New tax regime" : "Old tax regime"}
Plan your taxes at https://coinmind.in/calculators/zero-tax-salary`;
    navigator.clipboard.writeText(text);
  }, [grossSalary, newRegime, oldRegime, oldRegimeGap]);

  return (
    <div className="calc-grid grid lg:grid-cols-[1.25fr_0.75fr] gap-6 items-start">
      {/* Controls & Deductions Breakdown */}
      <div className="rounded-2xl border border-line bg-card p-6 sm:p-7">
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <h2 className="font-display text-xl text-ink">Salary and deductions</h2>
          <span className="rounded-md bg-paper-2 px-2.5 py-1 text-xs font-semibold text-ink-soft">
            FY 2026-27 (AY 2027-28)
          </span>
        </div>

        {/* Salary Slider + Presets */}
        <div className="mt-5 space-y-3">
          <Field
            label="Yearly gross salary"
            value={grossSalary}
            onChange={setGrossSalary}
            min={300000}
            max={3000000}
            step={25000}
            prefix="₹"
            hint="Salary before tax. Leave out the employer's EPF and gratuity that are part of CTC."
          />
          <Field
            label="Employer's NPS contribution (yearly)"
            value={employerNps}
            onChange={setEmployerNps}
            min={0}
            max={500000}
            step={5000}
            prefix="₹"
            hint="Include it in the gross salary above. Deductible in both regimes, up to 14% of basic + DA in the new regime (10% in the old regime for private staff)."
          />
          <div className="flex flex-wrap items-center gap-1.5 pt-1">
            <span className="text-xs text-ink-faint mr-1">Presets:</span>
            {SALARY_PRESETS.map((p) => (
              <button
                key={p.label}
                type="button"
                onClick={() => setGrossSalary(p.val)}
                className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-colors ${
                  grossSalary === p.val
                    ? "bg-forest text-white"
                    : "bg-paper-2 text-ink-soft hover:bg-paper-3 hover:text-ink"
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        {/* Old Regime Tax Deductions Accordion */}
        <div className="mt-7 pt-5 border-t border-line">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-semibold text-sm text-ink">
                Old regime deductions
              </h3>
              <p className="text-xs text-ink-faint">
                The new regime allows none of these except the standard deduction.
              </p>
            </div>
            <span className="text-xs font-bold text-forest bg-forest/10 px-2.5 py-1 rounded-md">
              Claimed: {formatCompact(oldRegime.totalDeductions, "INR")}
            </span>
          </div>

          <div className="space-y-4 text-xs">
            {/* Standard Deduction Notice */}
            <div className="flex items-center justify-between p-3 rounded-xl bg-paper-2 border border-line">
              <div>
                <span className="font-medium text-ink block">Standard deduction (salaried)</span>
                <span className="text-[11px] text-ink-faint">
                  Automatic: ₹50,000 in the old regime, ₹75,000 in the new
                </span>
              </div>
              <span className="font-semibold text-ink">₹50,000</span>
            </div>

            {/* Section 80C */}
            <Field
              label="Section 80C (EPF, PPF, ELSS, life insurance)"
              value={sec80c}
              onChange={setSec80c}
              min={0}
              max={150000}
              step={5000}
              prefix="₹"
              hint="Max limit: ₹1,50,000 per financial year."
            />

            {/* Section 80CCD(1B) NPS */}
            <Field
              label="Section 80CCD(1B) (your own NPS contribution)"
              value={sec80ccd}
              onChange={setSec80ccd}
              min={0}
              max={50000}
              step={5000}
              prefix="₹"
              hint="Up to ₹50,000 for NPS Tier 1, over and above 80C."
            />

            {/* Section 80D Health Insurance */}
            <Field
              label="Section 80D (health insurance premium)"
              value={sec80d}
              onChange={setSec80d}
              min={0}
              max={100000}
              step={5000}
              prefix="₹"
              hint="Up to ₹25,000 for your family and ₹50,000 for parents aged 60 or above. ₹1 lakh only if you are also 60 or above."
            />

            {/* HRA Exemption */}
            <Field
              label="HRA exemption"
              value={hra}
              onChange={setHra}
              min={0}
              max={400000}
              step={10000}
              prefix="₹"
              hint="The exempt amount, not the HRA you receive. Work it out with the HRA calculator."
            />

            {/* Home Loan Interest Section 24b */}
            <Field
              label="Section 24(b) (home loan interest)"
              value={homeLoanInterest}
              onChange={setHomeLoanInterest}
              min={0}
              max={200000}
              step={10000}
              prefix="₹"
              hint="Max ₹2,00,000 for self-occupied home."
            />
          </div>
        </div>
      </div>

      {/* Comparison & Verdict Panel */}
      <div className="calc-result rounded-3xl p-6 sm:p-7 flex flex-col justify-between">
        <div>
          {/* Verdict Status Card */}
          <div
            className={`rounded-xl border p-4 transition-all ${
              zeroInOld || zeroInNew
                ? "border-forest/40 bg-forest/10"
                : "border-brass/30 bg-brass/5"
            }`}
          >
            <div className="flex items-center gap-2">
              <span className="text-xl">
                {zeroInOld || zeroInNew ? <BadgeCheck className="h-7 w-7" aria-hidden="true" /> : <Target className="h-7 w-7" aria-hidden="true" />}
              </span>
              <div>
                <p className="text-sm font-bold text-ink">
                  {zeroInNew && zeroInOld
                    ? "Tax is ₹0 in both regimes"
                    : zeroInNew
                    ? "Tax is ₹0 in the new regime"
                    : zeroInOld
                    ? "Tax is ₹0 in the old regime"
                    : `Lowest tax: ${formatCurrency(Math.min(oldRegime.totalTax, newRegime.totalTax), "INR")}`}
                </p>
                <p className="text-xs text-ink-soft mt-0.5">
                  {zeroInNew
                    ? "Taxable income is within ₹12 lakh, so the Section 87A rebate cancels the tax. You need no deductions."
                    : zeroInOld
                    ? "Your deductions bring taxable income to ₹5 lakh or less, so the Section 87A rebate cancels the tax."
                    : `The old regime needs ${formatCurrency(oldRegimeGap, "INR")} more in deductions to reach ₹0.`}
                </p>
              </div>
            </div>
          </div>

          {/* Side-by-Side Comparison Grid */}
          <div className="mt-5 grid grid-cols-2 gap-3">
            {/* New Regime Card */}
            <div
              className={`rounded-xl border p-3.5 transition-all ${
                newRegime.totalTax <= oldRegime.totalTax
                  ? "border-forest bg-card shadow-xs"
                  : "border-line bg-paper"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-ink">New regime</span>
                {newRegime.totalTax < oldRegime.totalTax && (
                  <span className="rounded bg-forest/10 px-1.5 py-0.5 text-[10px] font-bold text-forest">
                    LOWER TAX
                  </span>
                )}
              </div>
              <p className="mt-2 text-2xl font-display font-bold text-ink">
                {formatCurrency(newRegime.totalTax, "INR")}
              </p>
              <p className="text-[11px] text-ink-faint mt-1">
                Taxable: {formatCompact(newRegime.taxable, "INR")}
              </p>
              <p className="text-[10px] text-ink-faint">Standard deduction: ₹75,000</p>
            </div>

            {/* Old Regime Card */}
            <div
              className={`rounded-xl border p-3.5 transition-all ${
                oldRegime.totalTax < newRegime.totalTax
                  ? "border-forest bg-card shadow-xs"
                  : "border-line bg-paper"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-ink">Old regime</span>
                {oldRegime.totalTax < newRegime.totalTax && (
                  <span className="rounded bg-forest/10 px-1.5 py-0.5 text-[10px] font-bold text-forest">
                    LOWER TAX
                  </span>
                )}
              </div>
              <p className="mt-2 text-2xl font-display font-bold text-ink">
                {formatCurrency(oldRegime.totalTax, "INR")}
              </p>
              <p className="text-[11px] text-ink-faint mt-1">
                Taxable: {formatCompact(oldRegime.taxable, "INR")}
              </p>
              <p className="text-[10px] text-ink-faint">
                Deductions: {formatCompact(oldRegime.totalDeductions, "INR")}
              </p>
            </div>
          </div>

          {/* Savings Metric */}
          <div className="mt-5 rounded-xl border border-line bg-card p-4 space-y-2 text-xs">
            <div className="flex items-center justify-between text-ink-soft">
              <span>Difference between regimes:</span>
              <span className="font-bold text-forest text-sm">
                {formatCurrency(Math.abs(newRegime.totalTax - oldRegime.totalTax), "INR")}
              </span>
            </div>
            <div className="flex items-center justify-between text-ink-soft border-t border-line pt-2">
              <span>Deductions needed for ₹0 in the old regime:</span>
              <span className="font-semibold text-ink">
                {formatCurrency(oldRegimeRequiredDeductions, "INR")}
              </span>
            </div>
            <div className="flex items-center justify-between text-ink-soft">
              <span>Your deductions now:</span>
              <span className="font-semibold text-forest">
                {formatCurrency(oldRegime.totalDeductions, "INR")}
              </span>
            </div>
          </div>

          {/* The Formula Blueprint */}
          <div className="mt-4 rounded-xl bg-paper p-3 text-[11px] text-ink-soft leading-relaxed border border-line">
            <strong className="text-ink font-semibold block mb-0.5">
              <Pin className="h-4 w-4 mr-1 inline" aria-hidden="true" />Example: ₹10 lakh in the old regime
            </strong>
            ₹10,00,000 salary - ₹50,000 standard deduction - ₹1,50,000 (80C) - ₹50,000 (NPS) - ₹50,000 (80D) - ₹2,00,000 (HRA) = ₹5,00,000 taxable income.
            The ₹12,500 tax on it is cancelled by the Section 87A rebate. In the new regime the same salary has ₹0 tax with none of these.
          </div>
        </div>

        <div className="mt-6 pt-4 border-t border-line flex flex-wrap gap-2">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 rounded-lg border border-line-strong bg-card px-3 py-2 text-xs font-medium text-ink-soft hover:text-forest hover:border-forest transition-colors"
          >
            <Copy className="mr-1.5 inline h-4 w-4" aria-hidden="true" />Copy tax plan
          </button>
          <Link
            href="/tax-regime-break-even"
            className="inline-flex items-center gap-1.5 rounded-lg bg-forest/10 px-3 py-2 text-xs font-semibold text-forest hover:bg-forest/20 transition-colors ml-auto"
          >
            Old vs new regime break-even →
          </Link>
        </div>
      </div>
    </div>
  );
}
