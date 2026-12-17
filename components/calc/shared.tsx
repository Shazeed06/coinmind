"use client";

import { useState } from "react";
import { Currency, currencyMeta } from "@/lib/format";

/* Compact tick label for slider bounds (keeps mobile layouts clean). */
function formatRangeTick(n: number, prefix?: string, suffix?: string): string {
  const pre = prefix ?? "";
  const suf = suffix ? (suffix.startsWith("%") ? suffix : ` ${suffix.trim()}`) : "";
  if (prefix === "₹") {
    if (n >= 1e7) return `${pre}${+(n / 1e7).toFixed(2)}Cr`;
    if (n >= 1e5) return `${pre}${+(n / 1e5).toFixed(1)}L`;
    if (n >= 1e3) return `${pre}${n.toLocaleString("en-IN")}`;
    return `${pre}${n}`;
  }
  return `${pre}${n.toLocaleString("en-IN")}${suf}`;
}

/* Slider + number field + tactile steppers combined, the core calculator input.
   The text box lets people clear it and type ANY number freely: no minimum,
   no per-keystroke clamping. While focused we keep a free-text "draft"; when it
   loses focus we fall back to the live value so the slider stays in sync. */
export function Field({
  label,
  value,
  onChange,
  min,
  max,
  step = 1,
  prefix,
  suffix,
  hint,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  min: number;
  max: number;
  step?: number;
  prefix?: string;
  suffix?: string;
  hint?: string;
}) {
  const [draft, setDraft] = useState<string | null>(null);
  const display = draft ?? (Number.isFinite(value) ? String(value) : "");

  const handleType = (str: string) => {
    // Keep it a clean number entry (digits + one decimal point), but never clamp.
    const cleaned = str.replace(/[^\d.]/g, "");
    setDraft(cleaned);
    if (cleaned === "" || cleaned === ".") return; // still typing. Don't push NaN
    const n = Number(cleaned);
    if (Number.isFinite(n)) onChange(n);
  };

  const handleBlur = () => {
    const n = Number(draft);
    if (draft !== null && draft !== "" && Number.isFinite(n)) onChange(n);
    setDraft(null); // show the committed live value again
  };

  const bump = (dir: -1 | 1) => {
    const base = Number.isFinite(value) ? value : min;
    const dec = step < 1 ? 2 : 0;
    const next = Number((base + dir * step).toFixed(dec));
    onChange(Math.min(max, Math.max(min, next)));
  };

  // The slider thumb rests within its range even if the typed value is outside it.
  const sliderValue = Math.min(max, Math.max(min, Number.isFinite(value) ? value : min));
  const fillPct = max > min ? Math.max(0, Math.min(100, ((sliderValue - min) / (max - min)) * 100)) : 0;

  return (
    <div className="rounded-2xl border border-line bg-paper-2/60 p-4 sm:p-[18px] transition-all focus-within:border-ink/40 focus-within:bg-white focus-within:shadow-[0_10px_28px_-18px_rgba(14,14,16,0.22)]">
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <label className="text-sm font-semibold text-ink leading-snug">{label}</label>
        <div className="flex items-center gap-1.5 ml-auto">
          <button
            type="button"
            onClick={() => bump(-1)}
            disabled={sliderValue <= min}
            aria-label={`Decrease ${label}`}
            className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-line bg-white text-base font-semibold leading-none text-ink-soft transition-all hover:border-ink hover:text-ink active:scale-95 disabled:opacity-40 disabled:pointer-events-none"
          >
            &minus;
          </button>
          <div className="flex items-center rounded-xl border border-line-strong bg-white px-2.5 py-1.5 shadow-[0_1px_2px_rgba(14,14,16,0.04)] focus-within:border-ink focus-within:ring-2 focus-within:ring-gold/45 transition-all">
            {prefix && (
              <span className="text-xs font-semibold text-ink-faint mr-1 select-none">{prefix}</span>
            )}
            <input
              type="text"
              inputMode="decimal"
              value={display}
              onFocus={(e) => {
                setDraft(Number.isFinite(value) ? String(value) : "");
                e.target.select();
              }}
              onChange={(e) => handleType(e.target.value)}
              onBlur={handleBlur}
              className="w-20 sm:w-24 bg-transparent text-right text-sm font-bold tabular-nums text-ink outline-none"
              aria-label={label}
            />
            {suffix && (
              <span className="text-xs font-semibold text-ink-faint ml-1 select-none">{suffix}</span>
            )}
          </div>
          <button
            type="button"
            onClick={() => bump(1)}
            disabled={sliderValue >= max}
            aria-label={`Increase ${label}`}
            className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-line bg-white text-base font-semibold leading-none text-ink-soft transition-all hover:border-ink hover:text-ink active:scale-95 disabled:opacity-40 disabled:pointer-events-none"
          >
            +
          </button>
        </div>
      </div>
      <div className="mt-4">
        <input
          type="range"
          value={sliderValue}
          min={min}
          max={max}
          step={step}
          onChange={(e) => onChange(Number(e.target.value))}
          style={{ ["--range-fill" as string]: `${fillPct}%` }}
          className="block w-full"
          aria-label={label}
        />
        <div className="mt-2 flex items-center justify-between text-[11px] font-medium text-ink-faint tabular-nums">
          <span>{formatRangeTick(min, prefix, suffix)}</span>
          <span>{formatRangeTick(max, prefix, suffix)}</span>
        </div>
      </div>
      {hint && <p className="mt-2 text-xs text-ink-faint leading-relaxed">{hint}</p>}
    </div>
  );
}

/* Donut chart (pure SVG, no dependency) showing two-part split. */
export function Donut({
  primary,
  secondary,
  primaryLabel,
  secondaryLabel,
  size = 200,
}: {
  primary: number;
  secondary: number;
  primaryLabel: string;
  secondaryLabel: string;
  size?: number;
}) {
  const total = primary + secondary || 1;
  const r = size / 2 - 16;
  const c = 2 * Math.PI * r;
  const primaryLen = (primary / total) * c;
  const cx = size / 2;

  return (
    <div className="flex items-center justify-center gap-7">
      <svg className="h-32 w-32 shrink-0" viewBox={`0 0 ${size} ${size}`} role="img" aria-label={`${primaryLabel} versus ${secondaryLabel}`}>
        <circle
          cx={cx}
          cy={cx}
          r={r}
          fill="none"
          stroke="var(--color-ink)"
          strokeWidth="16"
        />
        <circle
          cx={cx}
          cy={cx}
          r={r}
          fill="none"
          stroke="var(--color-gold)"
          strokeWidth="16"
          strokeDasharray={`${primaryLen} ${c - primaryLen}`}
          strokeDashoffset={c / 4}
          transform={`rotate(-90 ${cx} ${cx})`}
          strokeLinecap="round"
          style={{ transition: "stroke-dasharray 0.5s ease" }}
        />
      </svg>
      <div className="flex flex-col gap-2.5">
        <LegendDot color="var(--color-gold)" label={primaryLabel} />
        <LegendDot color="var(--color-ink)" label={secondaryLabel} />
      </div>
    </div>
  );
}

function LegendDot({ color, label }: { color: string; label: string }) {
  return (
    <span className="flex items-center gap-2 text-xs text-ink-soft">
      <span
        className="h-2.5 w-2.5 rounded-full"
        style={{ backgroundColor: color }}
      />
      {label}
    </span>
  );
}

/* Currency toggle: INR / USD / GBP for global audience. */
export function CurrencyToggle({
  value,
  onChange,
}: {
  value: Currency;
  onChange: (c: Currency) => void;
}) {
  const options: Currency[] = ["INR", "USD", "GBP"];
  return (
    <div role="group" aria-label="Display currency" className="inline-flex rounded-full border border-line bg-paper-2 p-1">
      {options.map((c) => (
        <button
          key={c}
          type="button"
          aria-pressed={value === c}
          onClick={() => onChange(c)}
          className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
            value === c
              ? "bg-ink text-white shadow-xs"
              : "text-ink-soft hover:text-ink"
          }`}
        >
          {currencyMeta[c].label}
        </button>
      ))}
    </div>
  );
}

/* Result stat row for the summary panel. */
export function Stat({
  label,
  value,
  accent,
}: {
  label: string;
  value: string;
  accent?: "forest" | "brass" | "ink";
}) {
  const color =
    accent === "forest"
      ? "text-forest"
      : accent === "brass"
        ? "text-brass"
        : "text-ink";
  return (
    <div className="stat flex items-center justify-between gap-3 border-b border-line py-3 last:border-0">
      <span className="text-sm text-ink-soft">{label}</span>
      <span className={`font-display text-lg font-600 ${color}`}>{value}</span>
    </div>
  );
}
