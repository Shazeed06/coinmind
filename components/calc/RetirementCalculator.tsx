"use client";

import { useMemo, useState } from "react";
import { Currency, currencyMeta, formatCurrency, formatCompact } from "@/lib/format";
import { Field, CurrencyToggle, Stat } from "./shared";

export default function RetirementCalculator() {
  const [currency, setCurrency] = useState<Currency>("INR");
  const [age, setAge] = useState(30);
  const [retireAge, setRetireAge] = useState(60);
  const [monthlyExpense, setMonthlyExpense] = useState(50000);
  const [savings, setSavings] = useState(0);
  const [inflation, setInflation] = useState(6);
  const [preReturn, setPreReturn] = useState(12);
  const [postReturn, setPostReturn] = useState(7);
  const [lifeExpectancy, setLifeExpectancy] = useState(85);

  const r = useMemo(() => {
    const yearsToRetire = retireAge - age;
    const postYears = lifeExpectancy - retireAge;
    if (yearsToRetire <= 0 || postYears <= 0) return null;

    // Monthly expense at retirement, inflated.
    const futureMonthly = monthlyExpense * Math.pow(1 + inflation / 100, yearsToRetire);
    const annualAtRetire = futureMonthly * 12;

    // Real return AFTER retirement (post-retirement return net of inflation).
    // Each year's spending is taken out at the start of that year.
    const realRate = (1 + postReturn / 100) / (1 + inflation / 100) - 1;
    const corpus =
      Math.abs(realRate) < 1e-6
        ? annualAtRetire * postYears
        : annualAtRetire *
          ((1 - Math.pow(1 + realRate, -postYears)) / realRate) *
          (1 + realRate);

    // Monthly SIP needed to build that corpus, after today's savings have grown.
    const i = preReturn / 100 / 12;
    const n = yearsToRetire * 12;
    const savingsGrown = savings * Math.pow(1 + i, n);
    const factor = i === 0 ? n : ((Math.pow(1 + i, n) - 1) / i) * (1 + i);
    const monthlySip = Math.max(0, corpus - savingsGrown) / factor;

    return { futureMonthly, corpus, savingsGrown, monthlySip, yearsToRetire };
  }, [age, retireAge, monthlyExpense, savings, inflation, preReturn, postReturn, lifeExpectancy]);

  const sym = currencyMeta[currency].symbol;

  return (
    <div className="calc-grid grid lg:grid-cols-[1fr_0.85fr] gap-6">
      <div className="rounded-2xl border border-line bg-card p-6 sm:p-7">
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <h2 className="font-display text-xl text-ink">About you</h2>
          <CurrencyToggle value={currency} onChange={setCurrency} />
        </div>
        <div className="mt-6 space-y-6">
          <Field label="Current age" value={age} onChange={setAge} min={18} max={59} step={1} suffix="yrs" />
          <Field label="Retirement age" value={retireAge} onChange={setRetireAge} min={40} max={70} step={1} suffix="yrs" />
          <Field label="Monthly expenses (today)" value={monthlyExpense} onChange={setMonthlyExpense} min={0} max={1000000} step={5000} prefix={sym} />
          <Field label="Retirement savings you have now" value={savings} onChange={setSavings} min={0} max={50000000} step={50000} prefix={sym} hint="EPF, NPS, PPF and mutual funds kept for retirement." />
          <Field label="Expected inflation" value={inflation} onChange={setInflation} min={2} max={12} step={0.5} suffix="%" />
          <Field label="Return before retirement" value={preReturn} onChange={setPreReturn} min={4} max={20} step={0.5} suffix="%" />
          <Field label="Return after retirement" value={postReturn} onChange={setPostReturn} min={3} max={12} step={0.5} suffix="%" hint="Usually lower, because retired people hold more in deposits and bonds." />
          <Field label="Life expectancy" value={lifeExpectancy} onChange={setLifeExpectancy} min={70} max={100} step={1} suffix="yrs" />
        </div>
      </div>

      <div className="calc-result rounded-3xl p-6 sm:p-7">
        <p className="text-xs font-semibold uppercase tracking-wider text-brass">Corpus you&apos;ll need</p>
        {r ? (
          <>
            <p className="mt-1 font-display text-4xl font-600 text-forest break-words">{formatCompact(r.corpus, currency)}</p>
            <p className="mt-1 text-sm text-ink-faint">by age {retireAge}, to last until {lifeExpectancy}</p>

            <div className="mt-6 rounded-xl bg-forest-soft p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-forest-deep">Monthly investment needed</p>
              <p className="mt-1 font-display text-2xl font-600 text-forest-deep">{formatCurrency(r.monthlySip, currency)}</p>
              <p className="mt-1 text-xs text-forest-deep/70">
                {r.monthlySip > 0
                  ? `for the next ${r.yearsToRetire} ${r.yearsToRetire === 1 ? "year" : "years"} to reach your goal`
                  : "Your current savings already reach the goal at this return."}
              </p>
            </div>

            <div className="mt-5">
              <Stat label="Monthly expense at retirement" value={formatCurrency(r.futureMonthly, currency)} accent="brass" />
              <Stat label="Current savings at retirement" value={formatCurrency(r.savingsGrown, currency)} accent="ink" />
              <Stat label="Required corpus" value={formatCurrency(r.corpus, currency)} accent="forest" />
            </div>
          </>
        ) : (
          <p className="mt-3 text-sm text-ink-soft leading-relaxed">
            Retirement age must be above your current age and below your life expectancy.
          </p>
        )}
      </div>
    </div>
  );
}
