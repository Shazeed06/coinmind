"use client";

import { useMemo, useState } from "react";

// 8th Pay Commission salary estimator. The core revision is:
//   New Basic Pay = Current Basic Pay (7th CPC) x Fitment Factor
// The government has NOT announced a fitment factor. The commission is due to
// report by about May 2027. The presets are brokerage estimates, the 7th CPC
// figure and the staff side's demand.
//
// A fair comparison must include DA: DA is merged into the new basic and starts
// again from zero, so new basic is compared with today's basic + DA. DA is 63%
// from 1 July 2026. HRA is 30/20/10% today because DA is above 50%. After a pay
// revision it is assumed to restart at 24/18/9%, as it did under the 7th CPC.

const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

const FITMENT_PRESETS = [
  { v: 1.83, label: "1.83 (brokerage estimate)" },
  { v: 2.28, label: "2.28 (press estimate)" },
  { v: 2.57, label: "2.57 (used in 7th CPC)" },
  { v: 2.86, label: "2.86 (press estimate)" },
  { v: 3.833, label: "3.833 (staff demand)" },
];

const CITY_CLASSES = [
  { id: "X", label: "X - largest cities (HRA 30% now, 24% assumed later)", now: 0.3, later: 0.24 },
  { id: "Y", label: "Y - other cities (HRA 20% now, 18% assumed later)", now: 0.2, later: 0.18 },
  { id: "Z", label: "Z - other places (HRA 10% now, 9% assumed later)", now: 0.1, later: 0.09 },
] as const;

const inputClass =
  "rounded-lg border border-line-strong bg-card px-3 py-2.5 text-sm font-semibold text-ink outline-none focus:border-forest w-full [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none";

export default function EighthPayCommissionCalculator() {
  const [basic, setBasic] = useState("25500");
  const [da, setDa] = useState("63");
  const [fitment, setFitment] = useState(1.83);
  const [cityId, setCityId] = useState<"X" | "Y" | "Z">("X");

  const result = useMemo(() => {
    const b = Number(basic);
    if (!Number.isFinite(b) || b <= 0) return null;
    const city = CITY_CLASSES.find((c) => c.id === cityId)!;
    const daRate = Number(da);
    const daAmount = Number.isFinite(daRate) && daRate > 0 ? (b * daRate) / 100 : 0;
    const currentTotal = b + daAmount + b * city.now;
    const newBasic = b * fitment;
    const hra = newBasic * city.later;
    const total = newBasic + hra;
    const rise = total - currentTotal;
    return { newBasic, hra, total, daAmount, currentTotal, rise, risePct: (rise / currentTotal) * 100 };
  }, [basic, da, fitment, cityId]);

  return (
    <div className="calc-grid grid gap-6 lg:grid-cols-[1fr_0.85fr]">
      <div className="rounded-2xl border border-line bg-card p-6 sm:p-7">
        <div className="space-y-5">
          <div>
            <label className="text-sm font-medium text-ink-soft">
              Current basic pay (7th CPC, ₹/month)
            </label>
            <input
              type="number"
              inputMode="numeric"
              aria-label="Current basic pay"
              value={basic}
              placeholder="e.g. 25500"
              onChange={(e) => setBasic(e.target.value)}
              className={`mt-2 ${inputClass}`}
            />
            <p className="mt-1.5 text-xs text-ink-faint">
              Your basic pay only, not gross. Entry-level (Level 1) starts at ₹18,000.
            </p>
          </div>

          <div>
            <label className="text-sm font-medium text-ink-soft">
              Current dearness allowance (DA, %)
            </label>
            <input
              type="number"
              inputMode="decimal"
              aria-label="Current dearness allowance in percent"
              value={da}
              onChange={(e) => setDa(e.target.value)}
              className={`mt-2 ${inputClass}`}
            />
            <p className="mt-1.5 text-xs text-ink-faint">
              63% of basic pay from 1 July 2026.
            </p>
          </div>

          <div>
            <label className="text-sm font-medium text-ink-soft">
              Fitment factor (assumption)
            </label>
            <div className="mt-2 flex flex-wrap gap-2">
              {FITMENT_PRESETS.map((f) => (
                <button
                  key={f.v}
                  type="button"
                  onClick={() => setFitment(f.v)}
                  aria-pressed={fitment === f.v}
                  className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                    fitment === f.v
                      ? "bg-forest text-white"
                      : "border border-line-strong bg-card text-ink-soft hover:border-forest hover:text-forest"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
            <p className="mt-1.5 text-xs text-ink-faint">
              The government has not announced any fitment factor. Try more than one.
            </p>
          </div>

          <div>
            <label className="text-sm font-medium text-ink-soft">City class (for HRA)</label>
            <div className="mt-2 flex flex-col gap-1.5">
              {CITY_CLASSES.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setCityId(c.id)}
                  aria-pressed={cityId === c.id}
                  className={`rounded-lg px-3 py-2 text-left text-sm font-medium transition-colors ${
                    cityId === c.id
                      ? "bg-forest-soft text-forest"
                      : "border border-line bg-card text-ink-soft hover:border-forest/40"
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <p className="mt-6 text-xs text-ink-faint leading-relaxed">
          Estimate only, not an official figure. New basic = current basic x
          fitment factor. DA is taken as merged into the new basic and restarting
          at 0%. Transport allowance, NPS and tax are left out. DA will be higher
          by the time new pay starts, which makes the real rise smaller.
        </p>
      </div>

      <div className="calc-result rounded-3xl p-6 sm:p-7">
        <p className="text-xs font-semibold uppercase tracking-wider text-brass">
          Estimated new basic pay
        </p>
        <p className="mt-1 font-display text-4xl font-600 text-forest break-words">
          {result ? inr.format(Math.round(result.newBasic)) : "N/A"}
        </p>

        {result ? (
          <div className="mt-6 space-y-3">
            <div className="flex items-center justify-between rounded-xl bg-card border border-line px-4 py-3 text-sm">
              <span className="text-ink-soft">Today: basic + DA + HRA</span>
              <span className="font-semibold text-ink">{inr.format(Math.round(result.currentTotal))}</span>
            </div>
            <div className="flex items-center justify-between rounded-xl bg-card border border-line px-4 py-3 text-sm">
              <span className="text-ink-soft">New HRA (assumed rate)</span>
              <span className="font-semibold text-ink">{inr.format(Math.round(result.hra))}</span>
            </div>
            <div className="flex items-center justify-between rounded-xl bg-forest-soft/60 border border-forest/20 px-4 py-3 text-sm">
              <span className="font-medium text-ink">New basic + HRA (per month)</span>
              <span className="font-display text-lg font-bold text-forest">
                {inr.format(Math.round(result.total))}
              </span>
            </div>
            <div className="flex items-center justify-between rounded-xl bg-card border border-line px-4 py-3 text-sm">
              <span className="text-ink-soft">Real change per month</span>
              <span className="font-semibold text-ink">
                {result.rise >= 0 ? "+" : "-"}
                {inr.format(Math.abs(Math.round(result.rise)))} ({result.risePct.toFixed(1)}%)
              </span>
            </div>
          </div>
        ) : (
          <div className="mt-6 rounded-xl bg-card border border-line p-4 text-sm text-ink-soft leading-relaxed">
            Enter your current basic pay to see the estimated revised pay.
          </div>
        )}
      </div>
    </div>
  );
}
