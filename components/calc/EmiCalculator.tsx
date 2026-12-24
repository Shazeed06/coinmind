"use client";

import { setShareState, takeSharedInputs } from "@/lib/shareState";
import { useMemo, useState, useEffect } from "react";
import { Currency, currencyMeta, formatCurrency } from "@/lib/format";
import { Field, Donut, CurrencyToggle, Stat } from "./shared";

export default function EmiCalculator({
  initialPrincipal = 2500000,
  initialRate = 8.5,
  initialYears = 20,
}: {
  initialPrincipal?: number;
  initialRate?: number;
  initialYears?: number;
} = {}) {
  const [currency, setCurrency] = useState<Currency>("INR");
  const [principal, setPrincipal] = useState(initialPrincipal);
  const [rate, setRate] = useState(initialRate);
  const [years, setYears] = useState(initialYears);
  const [prepay, setPrepay] = useState(0);
  const [prepayYear, setPrepayYear] = useState(1);

  useEffect(() => {
    const sp = takeSharedInputs(["p", "r", "y"]);
    const p = sp.get("p"); if (p && !isNaN(+p)) setPrincipal(+p);
    const r = sp.get("r"); if (r && !isNaN(+r)) setRate(+r);
    const y = sp.get("y"); if (y && !isNaN(+y)) setYears(+y);
  }, []);

  useEffect(() => {
    const sp = new URLSearchParams();
    sp.set("p", String(principal));
    sp.set("r", String(rate));
    sp.set("y", String(years));
    setShareState(sp);
  }, [principal, rate, years]);

  const { emi, totalInterest, totalPayment } = useMemo(() => {
    const n = years * 12;
    const r = rate / 100 / 12;
    const e =
      r === 0 ? principal / n : (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    const total = e * n;
    return { emi: e, totalInterest: total - principal, totalPayment: total };
  }, [principal, rate, years]);

  // Month-by-month schedule. A one-time prepayment is applied at the end of the
  // chosen year; the EMI stays the same, so the loan ends earlier.
  const plan = useMemo(() => {
    const r = rate / 100 / 12;
    const n = Math.round(years * 12);
    const rows: { year: number; principal: number; interest: number; balance: number }[] = [];
    let balance = principal;
    let interestPaid = 0;
    let months = 0;
    let yearPrincipal = 0;
    let yearInterest = 0;
    while (months < n && balance > 0.5) {
      months++;
      const interest = balance * r;
      const towards = Math.min(emi - interest, balance);
      balance -= towards;
      interestPaid += interest;
      yearPrincipal += towards;
      yearInterest += interest;
      if (prepay > 0 && months === prepayYear * 12) {
        const extra = Math.min(prepay, balance);
        balance -= extra;
        yearPrincipal += extra;
      }
      if (months % 12 === 0 || months === n || balance <= 0.5) {
        rows.push({
          year: Math.ceil(months / 12),
          principal: yearPrincipal,
          interest: yearInterest,
          balance: Math.max(0, balance),
        });
        yearPrincipal = 0;
        yearInterest = 0;
      }
    }
    return { rows, months, interestPaid, monthsSaved: n - months };
  }, [principal, rate, years, emi, prepay, prepayYear]);

  const interestSaved = Math.max(0, totalInterest - plan.interestPaid);
  const savedYears = Math.floor(plan.monthsSaved / 12);
  const savedMonths = plan.monthsSaved % 12;
  const timeSaved = [
    savedYears > 0 ? `${savedYears} yr` : "",
    savedMonths > 0 ? `${savedMonths} mo` : "",
  ]
    .filter(Boolean)
    .join(" ") || "0 mo";

  const sym = currencyMeta[currency].symbol;

  return (
    <div className="space-y-6">
    <div className="calc-grid grid lg:grid-cols-[1fr_0.85fr] gap-6">
      <div className="rounded-2xl border border-line bg-card p-6 sm:p-7">
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <h2 className="font-display text-xl text-ink">Loan details</h2>
          <CurrencyToggle value={currency} onChange={setCurrency} />
        </div>
        <div className="mt-6 space-y-7">
          <Field
            label="Loan amount"
            value={principal}
            onChange={setPrincipal}
            min={0}
            max={50000000}
            step={50000}
            prefix={sym}
          />
          <Field
            label="Interest rate (p.a.)"
            value={rate}
            onChange={setRate}
            min={4}
            max={24}
            step={0.1}
            suffix="%"
          />
          <Field
            label="Loan tenure"
            value={years}
            onChange={setYears}
            min={1}
            max={30}
            step={1}
            suffix="yrs"
          />
          <Field
            label="One-time prepayment (optional)"
            value={prepay}
            onChange={setPrepay}
            min={0}
            max={Math.max(principal, 50000)}
            step={10000}
            prefix={sym}
          />
          {prepay > 0 && (
            <Field
              label="Paid at the end of year"
              value={prepayYear}
              onChange={(v) => setPrepayYear(Math.max(1, Math.round(v)))}
              min={1}
              max={Math.max(1, years)}
              step={1}
              hint="The EMI stays the same and the loan ends earlier."
            />
          )}
        </div>
      </div>

      <div className="calc-result rounded-3xl p-6 sm:p-7">
        <p className="text-xs font-semibold uppercase tracking-wider text-brass">
          Monthly EMI
        </p>
        <p className="mt-1 font-display text-4xl font-600 text-forest break-words">
          {formatCurrency(emi, currency)}
        </p>
        <p className="mt-1 text-sm text-ink-faint">per month for {years * 12} months</p>

        <div className="mt-6">
          <Donut
            primary={principal}
            secondary={totalInterest}
            primaryLabel="Principal"
            secondaryLabel="Interest"
            size={190}
          />
        </div>

        <div className="mt-6">
          <Stat label="Principal amount" value={formatCurrency(principal, currency)} accent="ink" />
          <Stat label="Total interest" value={formatCurrency(totalInterest, currency)} accent="brass" />
          <Stat label="Total payment" value={formatCurrency(totalPayment, currency)} accent="forest" />
          {prepay > 0 && (
            <>
              <Stat label="Interest saved by prepaying" value={formatCurrency(interestSaved, currency)} accent="forest" />
              <Stat label="Loan ends earlier by" value={timeSaved} accent="ink" />
            </>
          )}
        </div>
      </div>
    </div>

      <details className="rounded-2xl border border-line bg-card p-6 sm:p-7">
        <summary className="cursor-pointer font-semibold text-ink">
          Year-by-year repayment schedule
        </summary>
        <div className="mt-5 overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="border-y border-line bg-paper-2 text-left text-ink">
                <th className="px-3 py-2.5 font-semibold">Year</th>
                <th className="px-3 py-2.5 font-semibold">Principal paid</th>
                <th className="px-3 py-2.5 font-semibold">Interest paid</th>
                <th className="px-3 py-2.5 font-semibold">Balance left</th>
              </tr>
            </thead>
            <tbody className="text-ink-soft">
              {plan.rows.map((row) => (
                <tr key={row.year} className="border-b border-line">
                  <td className="px-3 py-2.5 font-medium text-ink">{row.year}</td>
                  <td className="px-3 py-2.5">{formatCurrency(row.principal, currency)}</td>
                  <td className="px-3 py-2.5">{formatCurrency(row.interest, currency)}</td>
                  <td className="px-3 py-2.5">{formatCurrency(row.balance, currency)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </div>
  );
}
