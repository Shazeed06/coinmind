"use client";

import { useMemo, useState } from "react";
import { formatCurrency, type Currency } from "@/lib/format";

type CountryId = "IN" | "UK";
type Basis = "annual" | "monthly";

interface Country {
  id: CountryId;
  name: string;
  currency: Currency;
  symbol: string;
  /** Who the percentiles count, used in the result sentence. */
  population: string;
  /** Shown under the result: where the figures come from and their year. */
  source: { label: string; href: string; note: string };
  /* [annual income in local currency, share of the population below it], copied
     from the published table in `source`. Points in between are estimated. */
  anchors: [number, number][];
}

const COUNTRIES: Country[] = [
  {
    id: "IN",
    name: "India",
    currency: "INR",
    symbol: "₹",
    population: "adults in India",
    source: {
      label: "World Inequality Lab working paper 2024/09, Table 2",
      href: "https://wid.world/www-site/uploads/2024/03/WorldInequalityLab_WP2024_09_Income-and-Wealth-Inequality-in-India-1922-2023_Final.pdf",
      note: "Income before tax for each adult aged 20 or above in 2022-23, in 2022 prices.",
    },
    anchors: [
      [0, 0],
      [105_413, 50],
      [290_848, 90],
      [2_073_846, 99],
      [8_220_379, 99.9],
      [34_606_044, 99.99],
    ],
  },
  {
    id: "UK",
    name: "United Kingdom",
    currency: "GBP",
    symbol: "£",
    population: "income tax payers in the United Kingdom",
    source: {
      label: "HMRC percentile points for total income, Table 3.1a",
      href: "https://www.gov.uk/government/statistics/percentile-points-from-1-to-99-for-total-income-before-and-after-tax",
      note: "Total income before tax in 2023-24. It counts only people who pay income tax.",
    },
    anchors: [
      [0, 0],
      [12_800, 1],
      [15_700, 10],
      [20_800, 25],
      [29_700, 50],
      [45_000, 75],
      [67_400, 90],
      [93_600, 95],
      [207_000, 99],
    ],
  },
];

/* Estimates the share of people below an income. High incomes thin out by a
   constant ratio, not in a straight line, so between two published points the
   share ABOVE is interpolated on log scales. The first band starts at zero and
   uses a straight line. Clamped to the highest published point. */
function percentileForIncome(annual: number, anchors: [number, number][]): number {
  if (!Number.isFinite(annual) || annual <= 0) return 0;
  const top = anchors[anchors.length - 1];
  if (annual >= top[0]) return top[1];
  for (let i = 0; i < anchors.length - 1; i++) {
    const [x0, p0] = anchors[i];
    const [x1, p1] = anchors[i + 1];
    if (annual <= x1) {
      if (x0 <= 0) return p0 + (annual / x1) * (p1 - p0);
      const t = Math.log(annual / x0) / Math.log(x1 / x0);
      const above = Math.exp(
        Math.log(100 - p0) + t * (Math.log(100 - p1) - Math.log(100 - p0)),
      );
      return 100 - above;
    }
  }
  return 0;
}

function verdict(pct: number): { title: string; note: string } {
  if (pct >= 99)
    return {
      title: "Top 1% by income",
      note: "Your income is above that of at least 99 in 100 people in this group. Being rich also depends on what you own and owe, which this tool does not count.",
    };
  if (pct >= 90)
    return {
      title: "Top 10% by income",
      note: "Your income is above that of at least 9 in 10 people in this group. In a costly city or with a large loan, it may not feel that way.",
    };
  if (pct >= 50)
    return {
      title: "Above the middle",
      note: "Your income is higher than that of at least half the people in this group.",
    };
  return {
    title: "Below the middle",
    note: "More than half the people in this group have a higher income. The estimate is least exact at this end, because the source gives fewer points.",
  };
}

const selectClass =
  "w-full rounded-lg border border-line-strong bg-card px-3 py-2.5 text-sm font-semibold text-ink outline-none focus:border-forest";

export default function IncomePercentile() {
  const [countryId, setCountryId] = useState<CountryId>("IN");
  const [basis, setBasis] = useState<Basis>("annual");
  const [amount, setAmount] = useState("600000");

  const country = useMemo(
    () => COUNTRIES.find((c) => c.id === countryId) ?? COUNTRIES[0],
    [countryId],
  );

  const handleAmount = (raw: string) => {
    // Digits + a single decimal point only: no minus, no clamping while typing.
    let cleaned = raw.replace(/[^\d.]/g, "");
    const firstDot = cleaned.indexOf(".");
    if (firstDot !== -1) {
      cleaned =
        cleaned.slice(0, firstDot + 1) +
        cleaned.slice(firstDot + 1).replace(/\./g, "");
    }
    setAmount(cleaned);
  };

  const selectCountry = (id: CountryId) => {
    setCountryId(id);
  };

  // Parse the typed amount; blank / partial entries yield NaN.
  const amountNum = useMemo(() => {
    const t = amount.trim();
    if (t === "" || t === ".") return NaN;
    const n = Number(t);
    return Number.isFinite(n) ? n : NaN;
  }, [amount]);

  const annualIncome = useMemo(() => {
    if (!Number.isFinite(amountNum) || amountNum <= 0) return NaN;
    return basis === "monthly" ? amountNum * 12 : amountNum;
  }, [amountNum, basis]);

  const pct = useMemo(
    () => percentileForIncome(annualIncome, country.anchors),
    [annualIncome, country],
  );

  const hasResult = Number.isFinite(annualIncome) && annualIncome > 0;
  const topPct = Math.max(0.01, 100 - pct);

  // Big "more than X%" number: decimals at the very top so it never rounds to 100.
  const pctLabel =
    pct >= 99.9 ? pct.toFixed(2) : pct >= 99 ? pct.toFixed(1) : String(Math.round(pct));
  const topLabel =
    topPct <= 0.1 ? topPct.toFixed(2) : topPct <= 1 ? topPct.toFixed(1) : String(Math.round(topPct));
  const gaugeFill = Math.max(1, Math.min(100, pct));

  const monthly = basis === "monthly" ? amountNum : annualIncome / 12;
  const v = verdict(pct);

  return (
    <div className="grid lg:grid-cols-[1fr_0.9fr] gap-6">
      {/* Input card */}
      <div className="rounded-2xl border border-line bg-card p-6 sm:p-7">
        <h2 className="font-display text-xl text-ink">Your income</h2>

        <div className="mt-5 space-y-6">
          {/* Country */}
          <div>
            <label
              htmlFor="ip-country"
              className="text-sm font-medium text-ink-soft"
            >
              Country
            </label>
            <select
              id="ip-country"
              value={countryId}
              onChange={(e) => selectCountry(e.target.value as CountryId)}
              className={`mt-1.5 ${selectClass}`}
            >
              {COUNTRIES.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name} ({c.symbol})
                </option>
              ))}
            </select>
          </div>

          {/* Income basis */}
          <div>
            <p className="text-sm font-medium text-ink-soft mb-2.5">
              Income basis
            </p>
            <div
              role="group"
              aria-label="Income basis"
              className="inline-flex rounded-lg border border-line-strong bg-card p-0.5"
            >
              <button
                type="button"
                aria-pressed={basis === "annual"}
                onClick={() => setBasis("annual")}
                className={`rounded-md px-4 py-1.5 text-xs font-semibold transition-colors ${
                  basis === "annual"
                    ? "bg-forest text-white"
                    : "text-ink-soft hover:text-ink"
                }`}
              >
                Annual
              </button>
              <button
                type="button"
                aria-pressed={basis === "monthly"}
                onClick={() => setBasis("monthly")}
                className={`rounded-md px-4 py-1.5 text-xs font-semibold transition-colors ${
                  basis === "monthly"
                    ? "bg-forest text-white"
                    : "text-ink-soft hover:text-ink"
                }`}
              >
                Monthly
              </button>
            </div>
          </div>

          {/* Amount */}
          <div>
            <label
              htmlFor="ip-amount"
              className="text-sm font-medium text-ink-soft"
            >
              {basis === "monthly" ? "Monthly income" : "Annual income"} (before
              tax)
            </label>
            <div className="mt-1.5 flex items-center rounded-lg border border-line-strong bg-card px-3 py-2.5 focus-within:border-forest focus-within:ring-2 focus-within:ring-forest/25 transition-colors">
              <span className="text-sm text-ink-faint mr-1.5">
                {country.symbol}
              </span>
              <input
                id="ip-amount"
                type="text"
                inputMode="decimal"
                value={amount}
                onChange={(e) => handleAmount(e.target.value)}
                placeholder="0"
                aria-label={`${basis === "monthly" ? "Monthly" : "Annual"} income in ${country.currency}`}
                className="w-full bg-transparent text-sm font-semibold text-ink outline-none"
              />
            </div>
            <p className="mt-2 text-xs text-ink-faint">
              {hasResult ? (
                <>
                  That&apos;s about{" "}
                  <strong className="text-ink-soft">
                    {formatCurrency(annualIncome, country.currency)}
                  </strong>{" "}
                  a year
                  {basis === "annual" && Number.isFinite(monthly) ? (
                    <>
                      {" "}
                      (
                      {formatCurrency(monthly, country.currency)}/mo)
                    </>
                  ) : null}
                  .
                </>
              ) : (
                <>Enter your income to see where you rank.</>
              )}
            </p>
          </div>
        </div>

        <div className="mt-6 rounded-xl bg-paper-2 border border-line p-4 text-xs text-ink-soft leading-relaxed">
          {country.source.note} Source:{" "}
          <a
            href={country.source.href}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-brand hover:underline"
          >
            {country.source.label}
          </a>
          .
        </div>
      </div>

      {/* Result card */}
      <div className="rounded-2xl border border-line bg-paper-2 p-6 sm:p-7">
        <p className="text-xs font-semibold uppercase tracking-wider text-brass">
          Where you rank in {country.name}
        </p>

        {hasResult ? (
          <>
            <p className="mt-2 font-display text-6xl font-600 text-forest leading-none">
              {pctLabel}
              <span className="text-3xl">%</span>
            </p>
            <p className="mt-3 text-sm text-ink-soft">
              You earn more than about{" "}
              <strong className="text-ink">{pctLabel}%</strong> of{" "}
              {country.population}, which puts you in the{" "}
              <strong className="text-ink">top {topLabel}%</strong>.
            </p>

            {/* Gauge */}
            <div className="mt-6" aria-live="polite">
              <div className="relative h-3 rounded-full bg-line-strong overflow-hidden">
                <div
                  className="absolute inset-y-0 left-0 rounded-full"
                  style={{
                    width: `${gaugeFill}%`,
                    background:
                      "linear-gradient(90deg, var(--color-forest), var(--color-brass))",
                    transition: "width 0.5s ease",
                  }}
                />
                <div
                  className="absolute top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-forest"
                  style={{
                    left: `${gaugeFill}%`,
                    boxShadow: "0 1px 4px rgba(30,64,175,0.4)",
                    transition: "left 0.5s ease",
                  }}
                  aria-hidden="true"
                />
              </div>
              <div className="mt-2 flex justify-between text-[11px] text-ink-faint">
                <span>Lowest income</span>
                <span>Middle</span>
                <span>Highest income</span>
              </div>
            </div>

            {/* Verdict */}
            <div className="mt-6 rounded-xl bg-card border border-line p-4">
              <p className="font-display text-lg font-600 text-ink">
                {v.title}
              </p>
              <p className="mt-1.5 text-sm text-ink-soft leading-relaxed">
                {v.note}
              </p>
            </div>
          </>
        ) : (
          <>
            <p className="mt-2 font-display text-6xl font-600 text-ink-faint leading-none">
              N/A
            </p>
            <p className="mt-3 text-sm text-ink-faint">
              Enter an income to see where it ranks.
            </p>
          </>
        )}

        <p className="mt-6 text-[11px] text-ink-faint leading-relaxed">
          Incomes between the published points are estimated. The figures are not
          adjusted for inflation since then, so a salary earned today ranks a
          little lower than shown.
        </p>
      </div>
    </div>
  );
}
