"use client";

import { useMemo, useState } from "react";
import { formatCurrency, formatCompact } from "@/lib/format";
import { Field, Donut, Stat } from "./shared";

// Employee and employer each pay 12% of PF wages (basic + DA). For an EPS member
// the employer's 12% is split: 8.33% of wages up to the wage ceiling goes to the
// pension fund (EPS) and the rest goes to EPF. The ceiling is ₹25,000 a month
// from 17 September 2026 (S.O. 5109(E)); it was ₹15,000 before that. EPS
// contributions stop at 58, after which the full 12% goes to EPF.
const CONTRIBUTION_RATE = 0.12;
const EPS_RATE = 0.0833;
const WAGE_CEILING = 25000;
const EPS_END_AGE = 58;

/** Split of one month's PF wages. EPS is rounded to the rupee, as EPFO does. */
function splitContribution(pfWage: number, inEps: boolean) {
  const share = pfWage * CONTRIBUTION_RATE;
  const eps = inEps ? Math.round(Math.min(pfWage, WAGE_CEILING) * EPS_RATE) : 0;
  return { employee: share, eps, employerEpf: share - eps };
}

function Choice({
  label,
  value,
  onChange,
  options,
  hint,
}: {
  label: string;
  value: boolean;
  onChange: (v: boolean) => void;
  options: { v: boolean; label: string }[];
  hint: string;
}) {
  return (
    <div>
      <p className="text-sm font-medium text-ink-soft mb-2.5">{label}</p>
      <div className="inline-flex rounded-lg border border-line-strong bg-card p-0.5">
        {options.map((o) => (
          <button
            key={o.label}
            type="button"
            aria-pressed={value === o.v}
            onClick={() => onChange(o.v)}
            className={`rounded-md px-4 py-1.5 text-xs font-semibold transition-colors ${
              value === o.v ? "bg-forest text-white" : "text-ink-soft hover:text-ink"
            }`}
          >
            {o.label}
          </button>
        ))}
      </div>
      <p className="mt-2 text-xs text-ink-faint leading-relaxed">{hint}</p>
    </div>
  );
}

export default function EpfCalculator() {
  const [currentAge, setCurrentAge] = useState(28);
  const [retireAge, setRetireAge] = useState(58);
  const [basic, setBasic] = useState(25000);
  const [openingBalance, setOpeningBalance] = useState(0);
  const [increase, setIncrease] = useState(5);
  const [rate, setRate] = useState(8.25);
  const [capped, setCapped] = useState(false);
  const [inEps, setInEps] = useState(true);

  const now = splitContribution(
    capped ? Math.min(basic, WAGE_CEILING) : basic,
    inEps && currentAge < EPS_END_AGE,
  );

  const { corpus, employeeTotal, employerTotal, interestTotal, invalid } =
    useMemo(() => {
      const years = retireAge - currentAge;
      if (years <= 0) {
        return {
          corpus: openingBalance,
          employeeTotal: 0,
          employerTotal: 0,
          interestTotal: 0,
          invalid: true,
        };
      }

      let balance = openingBalance;
      let empSum = 0;
      let emprSum = 0;
      let intSum = 0;
      let monthlyBasic = basic;

      for (let y = 0; y < years; y++) {
        const pfWage = capped ? Math.min(monthlyBasic, WAGE_CEILING) : monthlyBasic;
        const split = splitContribution(pfWage, inEps && currentAge + y < EPS_END_AGE);
        const yearContribution = (split.employee + split.employerEpf) * 12;

        empSum += split.employee * 12;
        emprSum += split.employerEpf * 12;

        // EPFO works interest on the monthly running balance and credits it once
        // a year. Twelve equal deposits, each earning from the month after it is
        // paid, earn 5.5 months of interest on average.
        const interest =
          (balance + (yearContribution * 5.5) / 12) * (rate / 100);
        intSum += interest;

        balance = balance + yearContribution + interest;

        // Salary grows for the next year.
        monthlyBasic = monthlyBasic * (1 + increase / 100);
      }

      return {
        corpus: balance,
        employeeTotal: empSum,
        employerTotal: emprSum,
        interestTotal: intSum,
        invalid: false,
      };
    }, [currentAge, retireAge, basic, openingBalance, increase, rate, capped, inEps]);

  const years = retireAge - currentAge;
  const contributions = employeeTotal + employerTotal + openingBalance;

  return (
    <div className="calc-grid grid lg:grid-cols-[1fr_0.85fr] gap-6">
      <div className="rounded-2xl border border-line bg-card p-6 sm:p-7">
        <h2 className="font-display text-xl text-ink">EPF details</h2>
        <div className="mt-6 space-y-7">
          <Field
            label="Current age"
            value={currentAge}
            onChange={setCurrentAge}
            min={18}
            max={58}
            step={1}
            suffix="yrs"
          />
          <Field
            label="Retirement age"
            value={retireAge}
            onChange={setRetireAge}
            min={40}
            max={60}
            step={1}
            suffix="yrs"
          />
          <Field
            label="Monthly basic salary + DA"
            value={basic}
            onChange={setBasic}
            min={0}
            max={500000}
            step={1000}
            prefix="₹"
          />
          <Choice
            label="PF is deducted on"
            value={capped}
            onChange={setCapped}
            options={[
              { v: false, label: "Full basic + DA" },
              { v: true, label: "₹25,000 limit" },
            ]}
            hint="Check your payslip. If your PF is ₹3,000 on a higher salary, your employer uses the limit."
          />
          <Choice
            label="Are you an EPS (pension) member?"
            value={inEps}
            onChange={setInEps}
            options={[
              { v: true, label: "Yes" },
              { v: false, label: "No" },
            ]}
            hint="If you are not in EPS, the employer's full 12% goes to your EPF account. Your EPFO passbook shows a pension contribution if you are a member."
          />
          <Field
            label="Current EPF balance"
            value={openingBalance}
            onChange={setOpeningBalance}
            min={0}
            max={50000000}
            step={10000}
            prefix="₹"
          />
          <Field
            label="Annual salary increase"
            value={increase}
            onChange={setIncrease}
            min={0}
            max={15}
            step={1}
            suffix="%"
          />
          <Field
            label="EPF interest rate (p.a.)"
            value={rate}
            onChange={setRate}
            min={5}
            max={12}
            step={0.05}
            suffix="%"
            hint="8.25% is the rate for FY 2025-26, the latest one declared."
          />
        </div>
        <p className="mt-6 text-xs text-ink-faint leading-relaxed">
          You and your employer each pay 12% of PF wages. For an EPS member,
          8.33% of wages up to ₹25,000 (at most ₹2,083 a month) goes to the
          pension fund and is not part of this corpus. The estimate keeps the
          ceiling and the interest rate the same every year.
        </p>
      </div>

      <div className="calc-result rounded-3xl p-6 sm:p-7">
        <p className="text-xs font-semibold uppercase tracking-wider text-brass">
          EPF corpus at retirement
        </p>
        <p className="mt-1 font-display text-4xl font-600 text-forest break-words">
          {formatCurrency(corpus)}
        </p>
        <p className="mt-1 text-sm text-ink-faint">
          {invalid
            ? "Retirement age must be greater than current age."
            : `in ${years} ${years === 1 ? "year" : "years"} · approx ${formatCompact(corpus)}`}
        </p>

        <div className="mt-6">
          <Donut
            primary={contributions}
            secondary={interestTotal}
            primaryLabel="Contributions"
            secondaryLabel="Interest earned"
            size={190}
          />
        </div>

        <div className="mt-6">
          <Stat label="Your PF now (per month)" value={formatCurrency(now.employee)} accent="ink" />
          <Stat label="Employer to EPF now (per month)" value={formatCurrency(now.employerEpf)} accent="ink" />
          <Stat label="Employer to EPS now (per month)" value={formatCurrency(now.eps)} accent="ink" />
          <Stat label="Your total contribution" value={formatCurrency(employeeTotal)} accent="ink" />
          <Stat label="Employer total (EPF share)" value={formatCurrency(employerTotal)} accent="ink" />
          <Stat label="Total interest earned" value={formatCurrency(interestTotal)} accent="brass" />
          <Stat label="EPF corpus at retirement" value={formatCurrency(corpus)} accent="forest" />
        </div>
      </div>
    </div>
  );
}
