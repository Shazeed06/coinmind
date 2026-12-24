"use client";

import { useMemo, useState } from "react";
import { Currency, currencyMeta } from "@/lib/format";
import { CurrencyToggle, Stat } from "./shared";

const PRESETS = [5, 10, 15, 18, 20];

/* Shop and restaurant bills need paise and cents, so show two decimals when the
   amount is not a whole number. */
function money(value: number, currency: Currency): string {
  const rounded = Math.round((value + Number.EPSILON) * 100) / 100;
  return new Intl.NumberFormat(currencyMeta[currency].locale, {
    style: "currency",
    currency,
    minimumFractionDigits: Number.isInteger(rounded) ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(rounded);
}

const inputClass =
  "rounded-lg border border-line-strong bg-card px-3 py-2.5 text-sm font-semibold text-ink outline-none focus:border-forest w-full [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none";

export default function TipCalculator() {
  const [currency, setCurrency] = useState<Currency>("INR");
  const [bill, setBill] = useState(1500);
  const [tipPct, setTipPct] = useState(10);
  const [people, setPeople] = useState(2);

  const { tip, total, perPerson, tipPerPerson } = useMemo(() => {
    const safeBill = Number.isFinite(bill) && bill > 0 ? bill : 0;
    const safePct = Number.isFinite(tipPct) && tipPct > 0 ? tipPct : 0;
    const safePeople =
      Number.isFinite(people) && people >= 1 ? Math.floor(people) : 1;

    const tipAmount = (safeBill * safePct) / 100;
    const totalBill = safeBill + tipAmount;
    return {
      tip: tipAmount,
      total: totalBill,
      perPerson: totalBill / safePeople,
      tipPerPerson: tipAmount / safePeople,
    };
  }, [bill, tipPct, people]);

  const isPreset = PRESETS.includes(tipPct);

  return (
    <div className="calc-grid grid lg:grid-cols-[1fr_0.85fr] gap-6">
      {/* Inputs */}
      <div className="rounded-2xl border border-line bg-card p-6 sm:p-7">
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <h2 className="font-display text-xl text-ink">Bill details</h2>
          <CurrencyToggle value={currency} onChange={setCurrency} />
        </div>

        <div className="mt-6 space-y-6">
          {/* Bill amount */}
          <div>
            <label
              htmlFor="tip-bill"
              className="text-sm font-medium text-ink-soft"
            >
              Bill amount
            </label>
            <input
              id="tip-bill"
              type="number"
              inputMode="decimal"
              min={0}
              step={1}
              value={Number.isFinite(bill) ? bill : ""}
              onChange={(e) => setBill(Number(e.target.value))}
              className={`mt-2 ${inputClass}`}
              placeholder="0"
            />
          </div>

          {/* Tip % preset buttons */}
          <div>
            <p className="text-sm font-medium text-ink-soft mb-2.5">Tip %</p>
            <div className="flex flex-wrap gap-2">
              {PRESETS.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setTipPct(p)}
                  className={`rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
                    tipPct === p
                      ? "bg-forest text-white"
                      : "border border-line-strong bg-card text-ink-soft hover:border-forest"
                  }`}
                >
                  {p}%
                </button>
              ))}
            </div>

            {/* Custom tip % */}
            <div className="mt-4 rounded-2xl border border-line bg-paper-2/60 p-4">
              <div className="flex items-center justify-between gap-3">
                <label
                  htmlFor="tip-custom"
                  className="text-sm font-semibold text-ink"
                >
                  Custom tip
                </label>
                <div className="flex items-center rounded-xl border border-line-strong bg-white px-2.5 py-1.5 focus-within:border-ink focus-within:ring-2 focus-within:ring-gold/45 transition-all">
                  <input
                    id="tip-custom"
                    type="number"
                    inputMode="decimal"
                    min={0}
                    max={100}
                    step={1}
                    value={Number.isFinite(tipPct) ? tipPct : ""}
                    onChange={(e) =>
                      setTipPct(
                        Math.min(100, Math.max(0, Number(e.target.value)))
                      )
                    }
                    className="w-16 bg-transparent text-right text-sm font-bold tabular-nums text-ink outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                  />
                  <span className="text-xs font-semibold text-ink-faint ml-1">%</span>
                </div>
              </div>
              <input
                type="range"
                min={0}
                max={30}
                step={1}
                value={Number.isFinite(tipPct) ? Math.min(tipPct, 30) : 0}
                onChange={(e) => setTipPct(Number(e.target.value))}
                style={{ ["--range-fill" as string]: `${Math.max(0, Math.min(100, ((Number.isFinite(tipPct) ? Math.min(tipPct, 30) : 0) / 30) * 100))}%` }}
                className="mt-3.5 w-full"
                aria-label="Custom tip percentage"
              />
              <div className="mt-2 flex items-center justify-between text-[11px] font-medium text-ink-faint tabular-nums">
                <span>0%</span>
                <span>30%</span>
              </div>
              {!isPreset && (
                <p className="mt-1.5 text-xs text-gold-ink font-medium">
                  Custom {tipPct}% tip
                </p>
              )}
            </div>
          </div>

          {/* Split between N people */}
          <div>
            <label
              htmlFor="tip-people"
              className="text-sm font-medium text-ink-soft"
            >
              Split between N people
            </label>
            <input
              id="tip-people"
              type="number"
              inputMode="numeric"
              min={1}
              step={1}
              value={Number.isFinite(people) ? people : ""}
              onChange={(e) => setPeople(Math.floor(Number(e.target.value)))}
              className={`mt-2 ${inputClass}`}
              placeholder="1"
            />
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="calc-result rounded-3xl p-6 sm:p-7">
        <p className="text-xs font-semibold uppercase tracking-wider text-brass">
          Total bill
        </p>
        <p className="mt-1 font-display text-4xl font-600 text-forest break-words">
          {money(total, currency)}
        </p>

        <div className="mt-6">
          <Stat
            label="Tip amount"
            value={money(tip, currency)}
            accent="brass"
          />
          <Stat
            label="Total bill (bill + tip)"
            value={money(total, currency)}
            accent="forest"
          />
          <Stat
            label="Per person"
            value={money(perPerson, currency)}
            accent="ink"
          />
          <Stat
            label="Tip per person"
            value={money(tipPerPerson, currency)}
            accent="ink"
          />
        </div>

        <div className="mt-5 rounded-xl bg-card border border-line p-4 text-sm text-ink-soft leading-relaxed">
          Splitting between{" "}
          <strong className="text-ink">
            {Number.isFinite(people) && people >= 1 ? Math.floor(people) : 1}
          </strong>{" "}
          {(Number.isFinite(people) && people >= 1 ? Math.floor(people) : 1) ===
          1
            ? "person"
            : "people"}{" "}
          at a <strong className="text-ink">{Number.isFinite(tipPct) ? tipPct : 0}%</strong> tip.
          Round up to the nearest note if you&apos;re paying in cash.
        </div>
      </div>
    </div>
  );
}
