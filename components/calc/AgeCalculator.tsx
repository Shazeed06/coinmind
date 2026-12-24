"use client";

import { useMemo, useState } from "react";
import { Stat } from "./shared";

const WEEKDAYS = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

/* Format a Date as a yyyy-mm-dd string for <input type="date"> (local time). */
function toInputValue(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

/* Parse a yyyy-mm-dd string into a local-midnight Date (avoids UTC drift). */
function parseInputValue(v: string): Date | null {
  if (!v) return null;
  const [y, m, d] = v.split("-").map(Number);
  if (!y || !m || !d) return null;
  const date = new Date(y, m - 1, d);
  // Reject overflow (e.g. 2023-02-30 rolling into March).
  if (
    date.getFullYear() !== y ||
    date.getMonth() !== m - 1 ||
    date.getDate() !== d
  ) {
    return null;
  }
  return date;
}

const MS_PER_DAY = 24 * 60 * 60 * 1000;

/* Whole days between two local-midnight dates. Rounding absorbs the 23 and 25
   hour days that daylight saving creates in some time zones. */
function wholeDays(a: Date, b: Date): number {
  return Math.round((b.getTime() - a.getTime()) / MS_PER_DAY);
}

/* Calendar gap from `start` to a later `end`: whole months first, then the days
   left over. If the start day does not exist in the target month (31 Jan + 1
   month), that month's last day is used, so days can never go negative. */
function calendarGap(start: Date, end: Date) {
  let total =
    (end.getFullYear() - start.getFullYear()) * 12 +
    (end.getMonth() - start.getMonth());
  if (end.getDate() < start.getDate()) total -= 1;
  const y = start.getFullYear();
  const m = start.getMonth() + total;
  const lastDay = new Date(y, m + 1, 0).getDate();
  const anchor = new Date(y, m, Math.min(start.getDate(), lastDay));
  return { months: total, days: wholeDays(anchor, end) };
}

export default function AgeCalculator() {
  const today = useMemo(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), now.getDate());
  }, []);

  const [dob, setDob] = useState<string>("");
  const [target, setTarget] = useState<string>(() => toInputValue(today));

  const result = useMemo(() => {
    const birth = parseInputValue(dob);
    const asOf = parseInputValue(target);

    if (!birth) {
      return { state: "empty" as const };
    }
    if (!asOf) {
      return { state: "empty" as const };
    }
    if (birth.getTime() > asOf.getTime()) {
      return {
        state: "error" as const,
        message:
          "The date of birth is after the target date. Check the two dates: a birth date can't be in the future.",
      };
    }

    // --- Exact age ---
    const age = calendarGap(birth, asOf);
    const years = Math.floor(age.months / 12);
    const months = age.months % 12;
    const days = age.days;

    // --- Totals ---
    const totalDays = wholeDays(birth, asOf);
    const totalWeeks = Math.floor(totalDays / 7);
    const totalMonths = years * 12 + months;
    const totalHours = totalDays * 24;
    const totalMinutes = totalHours * 60;

    // --- Day of week born ---
    const bornWeekday = WEEKDAYS[birth.getDay()];

    // --- Next birthday (relative to the target date) ---
    let nextBday = new Date(
      asOf.getFullYear(),
      birth.getMonth(),
      birth.getDate(),
    );
    // Handle Feb 29 birthdays in non-leap years by rolling to Mar 1.
    if (nextBday.getMonth() !== birth.getMonth()) {
      nextBday = new Date(asOf.getFullYear(), birth.getMonth() + 1, 1);
    }
    const isBirthdayToday =
      nextBday.getMonth() === asOf.getMonth() &&
      nextBday.getDate() === asOf.getDate();

    if (nextBday.getTime() < asOf.getTime()) {
      nextBday = new Date(
        asOf.getFullYear() + 1,
        birth.getMonth(),
        birth.getDate(),
      );
      if (nextBday.getMonth() !== birth.getMonth()) {
        nextBday = new Date(asOf.getFullYear() + 1, birth.getMonth() + 1, 1);
      }
    }

    // Months + days until the next birthday.
    const { months: bdMonths, days: bdDays } = calendarGap(asOf, nextBday);

    return {
      state: "ok" as const,
      years,
      months,
      days,
      totalMonths,
      totalWeeks,
      totalDays,
      totalHours,
      totalMinutes,
      bornWeekday,
      isBirthdayToday,
      bdMonths,
      bdDays,
    };
  }, [dob, target]);

  const nf = useMemo(() => new Intl.NumberFormat("en-US"), []);

  return (
    <div className="calc-grid grid lg:grid-cols-[1fr_0.85fr] gap-6">
      {/* Inputs */}
      <div className="rounded-2xl border border-line bg-card p-6 sm:p-7">
        <h2 className="font-display text-xl text-ink">Your dates</h2>
        <div className="mt-6 space-y-6">
          <div>
            <label
              htmlFor="age-dob"
              className="text-sm font-medium text-ink-soft"
            >
              Date of birth
            </label>
            <input
              id="age-dob"
              type="date"
              value={dob}
              max={target || undefined}
              onChange={(e) => setDob(e.target.value)}
              className="mt-2 rounded-lg border border-line-strong bg-card px-3 py-2.5 text-sm font-semibold text-ink outline-none focus:border-forest w-full"
            />
          </div>
          <div>
            <label
              htmlFor="age-target"
              className="text-sm font-medium text-ink-soft"
            >
              Age at the date of
            </label>
            <input
              id="age-target"
              type="date"
              value={target}
              onChange={(e) => setTarget(e.target.value)}
              className="mt-2 rounded-lg border border-line-strong bg-card px-3 py-2.5 text-sm font-semibold text-ink outline-none focus:border-forest w-full"
            />
            <p className="mt-1.5 text-xs text-ink-faint">
              Defaults to today. Change it to find your age on any past or
              future date.
            </p>
          </div>
        </div>

        {result.state === "ok" && (
          <div className="mt-6 rounded-xl bg-paper-2 border border-line p-4 text-sm text-ink-soft leading-relaxed">
            You were born on a{" "}
            <strong className="text-forest">{result.bornWeekday}</strong>.
          </div>
        )}
      </div>

      {/* Results */}
      <div className="calc-result rounded-3xl p-6 sm:p-7">
        <p className="text-xs font-semibold uppercase tracking-wider text-brass">
          Your age
        </p>

        {result.state === "empty" && (
          <p className="mt-3 text-sm text-ink-soft leading-relaxed">
            Pick your date of birth to see your exact age broken down into
            years, months and days.
          </p>
        )}

        {result.state === "error" && (
          <p className="mt-3 rounded-xl border border-line bg-card p-4 text-sm text-ink-soft leading-relaxed">
            {result.message}
          </p>
        )}

        {result.state === "ok" && (
          <>
            <p className="mt-1 font-display text-4xl font-600 text-forest break-words">
              {result.years} {result.years === 1 ? "year" : "years"}
            </p>
            <p className="mt-1 text-sm font-medium text-ink-soft">
              {result.months} {result.months === 1 ? "month" : "months"} and{" "}
              {result.days} {result.days === 1 ? "day" : "days"}
            </p>

            <div className="mt-6">
              <Stat
                label="Total months"
                value={nf.format(result.totalMonths)}
                accent="ink"
              />
              <Stat
                label="Total weeks"
                value={nf.format(result.totalWeeks)}
                accent="ink"
              />
              <Stat
                label="Total days"
                value={nf.format(result.totalDays)}
                accent="forest"
              />
              <Stat
                label="Total hours"
                value={nf.format(result.totalHours)}
                accent="ink"
              />
              <Stat
                label="Total minutes"
                value={nf.format(result.totalMinutes)}
                accent="brass"
              />
            </div>

            <div className="mt-5 rounded-xl bg-card border border-line p-4 text-sm text-ink-soft leading-relaxed">
              <p className="text-xs font-semibold uppercase tracking-wider text-brass">
                Next birthday
              </p>
              {result.isBirthdayToday ? (
                <p className="mt-1 font-display text-lg font-600 text-forest">
                  Today!
                </p>
              ) : (
                <p className="mt-1 text-ink">
                  In{" "}
                  <strong className="text-forest">
                    {result.bdMonths}{" "}
                    {result.bdMonths === 1 ? "month" : "months"}
                  </strong>{" "}
                  and{" "}
                  <strong className="text-forest">
                    {result.bdDays} {result.bdDays === 1 ? "day" : "days"}
                  </strong>
                  .
                </p>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
