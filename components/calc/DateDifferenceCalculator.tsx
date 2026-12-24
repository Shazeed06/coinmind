"use client";

import { useMemo, useState } from "react";
import { Stat } from "./shared";

type Unit = "days" | "weeks" | "months" | "years";

/* Format a Date (in UTC) as an ISO yyyy-mm-dd string for <input type="date">. */
function toInputValue(d: Date): string {
  const y = d.getUTCFullYear();
  const m = String(d.getUTCMonth() + 1).padStart(2, "0");
  const day = String(d.getUTCDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

/* Parse a yyyy-mm-dd input string into a UTC Date, avoiding local-timezone
   off-by-one. Returns null for empty/invalid input. */
function parseInput(s: string): Date | null {
  if (!s) return null;
  const parts = s.split("-");
  if (parts.length !== 3) return null;
  const [y, m, d] = parts.map(Number);
  if (!Number.isFinite(y) || !Number.isFinite(m) || !Number.isFinite(d)) return null;
  const date = new Date(Date.UTC(y, m - 1, d));
  // Guard against overflow (e.g. 2025-02-31 rolling into March).
  if (
    date.getUTCFullYear() !== y ||
    date.getUTCMonth() !== m - 1 ||
    date.getUTCDate() !== d
  ) {
    return null;
  }
  return date;
}

const MS_PER_DAY = 86_400_000;
const WEEKDAY_NAMES = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];
const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

/* Whole days between two UTC dates (b - a). Uses UTC so DST never shifts it. */
function daysBetween(a: Date, b: Date): number {
  return Math.round((b.getTime() - a.getTime()) / MS_PER_DAY);
}

/* Add calendar months, holding the day at the target month's last day when it
   does not exist there (31 Jan + 1 month = 28 or 29 Feb). */
function addMonths(d: Date, n: number): Date {
  const first = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + n, 1));
  const lastDay = new Date(
    Date.UTC(first.getUTCFullYear(), first.getUTCMonth() + 1, 0),
  ).getUTCDate();
  first.setUTCDate(Math.min(d.getUTCDate(), lastDay));
  return first;
}

/* Calendar Y/M/D difference, earlier -> later. Counts whole months first, then
   the days left over. A start day the target month does not have (31 Jan + 1
   month) is held at that month's last day, so days can never go negative. */
function calendarDiff(start: Date, end: Date) {
  let total =
    (end.getUTCFullYear() - start.getUTCFullYear()) * 12 +
    (end.getUTCMonth() - start.getUTCMonth());
  if (end.getUTCDate() < start.getUTCDate()) total -= 1;
  const days = daysBetween(addMonths(start, total), end);
  return { years: Math.floor(total / 12), months: total % 12, days };
}

/* Count weekday vs weekend days across the span [start, end] inclusive of the
   start day and exclusive of the end day (i.e. per elapsed day). */
function countDayTypes(start: Date, end: Date) {
  const total = daysBetween(start, end);
  let weekdays = 0;
  let weekends = 0;
  for (let i = 0; i < total; i++) {
    const dow = new Date(start.getTime() + i * MS_PER_DAY).getUTCDay();
    if (dow === 0 || dow === 6) weekends++;
    else weekdays++;
  }
  return { weekdays, weekends };
}

function formatFullDate(d: Date): string {
  const dow = WEEKDAY_NAMES[d.getUTCDay()];
  const day = d.getUTCDate();
  const month = MONTH_NAMES[d.getUTCMonth()];
  const year = d.getUTCFullYear();
  return `${dow}, ${day} ${month} ${year}`;
}

function pluralize(n: number, word: string): string {
  return `${n} ${word}${Math.abs(n) === 1 ? "" : "s"}`;
}

export default function DateDifferenceCalculator() {
  const [mode, setMode] = useState<"between" | "addsub">("between");

  // Today, normalised to a UTC midnight so it lines up with parsed inputs.
  const todayInput = useMemo(() => {
    const now = new Date();
    return toInputValue(
      new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate())),
    );
  }, []);

  // Mode 1 state
  const [start, setStart] = useState<string>("");
  const [end, setEnd] = useState<string>(todayInput);
  const [includeEnd, setIncludeEnd] = useState(false);

  // Mode 2 state
  const [baseDate, setBaseDate] = useState<string>(todayInput);
  const [amount, setAmount] = useState<string>("30");
  const [unit, setUnit] = useState<Unit>("days");

  const between = useMemo(() => {
    const a = parseInput(start);
    const b = parseInput(end);
    if (!a || !b) return null;

    const swapped = b.getTime() < a.getTime();
    const lo = swapped ? b : a;
    const last = swapped ? a : b;
    // An inclusive count runs to the end of the last day, i.e. one day further.
    const hi = includeEnd ? new Date(last.getTime() + MS_PER_DAY) : last;

    const totalDays = daysBetween(lo, hi);
    const cal = calendarDiff(lo, hi);
    const { weekdays, weekends } = countDayTypes(lo, hi);

    return {
      swapped,
      totalDays,
      cal,
      weeks: Math.floor(totalDays / 7),
      weekDaysRemainder: totalDays % 7,
      totalWeeks: totalDays / 7,
      totalMonths: cal.years * 12 + cal.months,
      totalHours: totalDays * 24,
      weekdays,
      weekends,
    };
  }, [start, end, includeEnd]);

  const result = useMemo(() => {
    const base = parseInput(baseDate);
    const n = Math.trunc(Number(amount));
    if (!base || !Number.isFinite(n)) return null;

    const out =
      unit === "days"
        ? new Date(base.getTime() + n * MS_PER_DAY)
        : unit === "weeks"
          ? new Date(base.getTime() + n * 7 * MS_PER_DAY)
          : addMonths(base, unit === "months" ? n : n * 12);
    if (Number.isNaN(out.getTime())) return null;

    return {
      date: out,
      dayOfWeek: WEEKDAY_NAMES[out.getUTCDay()],
      elapsedDays: daysBetween(base, out),
    };
  }, [baseDate, amount, unit]);

  const inputClass =
    "rounded-lg border border-line-strong bg-card px-3 py-2.5 text-sm font-semibold text-ink outline-none focus:border-forest w-full";
  const labelClass = "text-sm font-medium text-ink-soft";

  return (
    <div className="calc-grid grid lg:grid-cols-[1fr_0.85fr] gap-6">
      {/* Inputs */}
      <div className="rounded-2xl border border-line bg-card p-6 sm:p-7">
        <div>
          <p className="text-sm font-medium text-ink-soft mb-2.5">Mode</p>
          <div className="inline-flex rounded-lg border border-line-strong bg-card p-0.5">
            <button
              type="button"
              onClick={() => setMode("between")}
              className={`rounded-md px-4 py-1.5 text-xs font-semibold transition-colors ${
                mode === "between"
                  ? "bg-forest text-white"
                  : "text-ink-soft hover:text-ink"
              }`}
            >
              Difference between dates
            </button>
            <button
              type="button"
              onClick={() => setMode("addsub")}
              className={`rounded-md px-4 py-1.5 text-xs font-semibold transition-colors ${
                mode === "addsub"
                  ? "bg-forest text-white"
                  : "text-ink-soft hover:text-ink"
              }`}
            >
              Add / subtract from a date
            </button>
          </div>
        </div>

        {mode === "between" ? (
          <div className="mt-6 space-y-5">
            <div className="space-y-2">
              <label htmlFor="dd-start" className={labelClass}>
                Start date
              </label>
              <input
                id="dd-start"
                type="date"
                value={start}
                onChange={(e) => setStart(e.target.value)}
                className={inputClass}
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="dd-end" className={labelClass}>
                End date
              </label>
              <input
                id="dd-end"
                type="date"
                value={end}
                onChange={(e) => setEnd(e.target.value)}
                className={inputClass}
              />
            </div>
            <label className="flex items-center gap-2.5 text-sm font-medium text-ink-soft">
              <input
                type="checkbox"
                checked={includeEnd}
                onChange={(e) => setIncludeEnd(e.target.checked)}
                className="h-4 w-4 accent-forest"
              />
              Include the end date (adds 1 day)
            </label>
            {between?.swapped && (
              <p className="rounded-lg bg-forest-soft px-3 py-2 text-xs font-medium text-forest">
                Your end date is before your start date. We&apos;ve swapped them so
                the result stays positive.
              </p>
            )}
          </div>
        ) : (
          <div className="mt-6 space-y-5">
            <div className="space-y-2">
              <label htmlFor="dd-base" className={labelClass}>
                Start date
              </label>
              <input
                id="dd-base"
                type="date"
                value={baseDate}
                onChange={(e) => setBaseDate(e.target.value)}
                className={inputClass}
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="dd-amount" className={labelClass}>
                Add or subtract (use a minus sign to go back)
              </label>
              <input
                id="dd-amount"
                type="number"
                inputMode="numeric"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className={`${inputClass} [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none`}
              />
            </div>
            <div className="space-y-2">
              <p className={labelClass}>Unit</p>
              <div className="flex flex-wrap gap-2">
                {(["days", "weeks", "months", "years"] as Unit[]).map((u) => (
                  <button
                    key={u}
                    type="button"
                    onClick={() => setUnit(u)}
                    className={`rounded-lg px-4 py-2 text-sm font-semibold capitalize transition-colors ${
                      unit === u
                        ? "bg-forest text-white"
                        : "border border-line-strong bg-card text-ink-soft hover:border-forest"
                    }`}
                  >
                    {u}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Results */}
      <div className="calc-result rounded-3xl p-6 sm:p-7">
        {mode === "between" ? (
          <>
            <p className="text-xs font-semibold uppercase tracking-wider text-brass">
              Time between dates
            </p>
            <p className="mt-1 font-display text-4xl font-600 text-forest break-words">
              {between ? pluralize(between.totalDays, "day") : "N/A"}
            </p>
            {between && (between.cal.years > 0 || between.cal.months > 0) && (
              <p className="mt-1 text-sm text-ink-soft">
                {between.cal.years > 0 && `${pluralize(between.cal.years, "year")}, `}
                {pluralize(between.cal.months, "month")} and{" "}
                {pluralize(between.cal.days, "day")}
              </p>
            )}

            <div className="mt-6">
              <Stat
                label="Total days"
                value={between ? between.totalDays.toLocaleString() : "N/A"}
                accent="forest"
              />
              <Stat
                label="Full weeks"
                value={
                  between
                    ? `${between.weeks.toLocaleString()} wk${
                        between.weekDaysRemainder
                          ? ` ${between.weekDaysRemainder} d`
                          : ""
                      }`
                    : "N/A"
                }
                accent="ink"
              />
              <Stat
                label="Total months"
                value={between ? between.totalMonths.toLocaleString() : "N/A"}
                accent="ink"
              />
              <Stat
                label="Total hours"
                value={between ? between.totalHours.toLocaleString() : "N/A"}
                accent="brass"
              />
              <Stat
                label="Weekdays (Mon-Fri)"
                value={between ? between.weekdays.toLocaleString() : "N/A"}
                accent="ink"
              />
              <Stat
                label="Weekend days"
                value={between ? between.weekends.toLocaleString() : "N/A"}
                accent="ink"
              />
            </div>

            <div className="mt-5 rounded-xl bg-card border border-line p-4 text-sm text-ink-soft leading-relaxed">
              {includeEnd ? (
                <>
                  <strong className="text-ink">Inclusive</strong> count: both the
                  first and the last day are counted.
                </>
              ) : (
                <>
                  <strong className="text-ink">Elapsed</strong> count: the start
                  date is counted and the end date is not. Tick &ldquo;Include
                  the end date&rdquo; to count both.
                </>
              )}
            </div>
          </>
        ) : (
          <>
            <p className="text-xs font-semibold uppercase tracking-wider text-brass">
              Resulting date
            </p>
            <p className="mt-1 font-display text-4xl font-600 text-forest break-words">
              {result ? formatFullDate(result.date) : "N/A"}
            </p>

            <div className="mt-6">
              <Stat
                label="Lands on"
                value={result ? result.dayOfWeek : "N/A"}
                accent="forest"
              />
              <Stat
                label="Days from start"
                value={result ? result.elapsedDays.toLocaleString() : "N/A"}
                accent="brass"
              />
            </div>

            <div className="mt-5 rounded-xl bg-card border border-line p-4 text-sm text-ink-soft leading-relaxed">
              Adding <strong className="text-ink">months</strong> or{" "}
              <strong className="text-ink">years</strong> keeps the same day
              number where possible. If that day doesn&apos;t exist (e.g. 31
              January + 1 month), you get the last day of the month: 28 or 29
              February.
            </div>
          </>
        )}
      </div>
    </div>
  );
}
