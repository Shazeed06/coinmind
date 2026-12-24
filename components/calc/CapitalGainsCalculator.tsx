"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { formatCurrency } from "@/lib/format";
import { Field, Stat, Donut } from "./shared";

type Asset = {
  id: string;
  label: string;
  /** Held for MORE than this many months → long-term. null → always at slab. */
  longAfter: number | null;
  note: string;
};

// Tax year 2026-27 rules (sections 196 to 198 of the Income-tax Act, 2025, which
// replaced sections 111A, 112 and 112A). They apply to sales from 23 July 2024.
const ASSETS: Asset[] = [
  {
    id: "equity",
    label: "Listed shares / equity mutual fund",
    longAfter: 12,
    note: "Held for more than 12 months: 12.5% on gains above ₹1,25,000 a year. Held for 12 months or less: 20%. The ₹1,25,000 limit covers all your equity sales in the year together.",
  },
  {
    id: "property",
    label: "Land or building",
    longAfter: 24,
    note: "Held for more than 24 months: 12.5% without indexation. If a resident individual or HUF bought it before 23 July 2024, the tax cannot be more than 20% of the indexed gain. Held for 24 months or less: your slab rate.",
  },
  {
    id: "gold",
    label: "Physical gold or jewellery",
    longAfter: 24,
    note: "Held for more than 24 months: 12.5% without indexation. Held for 24 months or less: your slab rate.",
  },
  {
    id: "gold-etf",
    label: "Gold ETF (listed)",
    longAfter: 12,
    note: "Listed units held for more than 12 months: 12.5% without indexation. Held for 12 months or less: your slab rate. A gold mutual fund that is not listed needs more than 24 months.",
  },
  {
    id: "debt",
    label: "Debt mutual fund bought from 1 April 2023",
    longAfter: null,
    note: "Units bought on or after 1 April 2023 are always treated as short-term, so the gain is taxed at your slab rate however long you hold them.",
  },
  {
    id: "debt-old",
    label: "Debt mutual fund bought before 1 April 2023",
    longAfter: 24,
    note: "Older units held for more than 24 months: 12.5% without indexation. Held for 24 months or less: your slab rate.",
  },
];

const EQUITY_EXEMPTION = 125000;
const CESS = 1.04; // 4% health and education cess on the tax

// Cost inflation index notified by CBDT. Property bought before 1 April 2001 uses
// its fair market value on that date as cost, with the 2001-02 index.
const CII_SALE = 384; // 2026-27
const CII: [string, number][] = [
  ["2001-02 or earlier", 100],
  ["2002-03", 105],
  ["2003-04", 109],
  ["2004-05", 113],
  ["2005-06", 117],
  ["2006-07", 122],
  ["2007-08", 129],
  ["2008-09", 137],
  ["2009-10", 148],
  ["2010-11", 167],
  ["2011-12", 184],
  ["2012-13", 200],
  ["2013-14", 220],
  ["2014-15", 240],
  ["2015-16", 254],
  ["2016-17", 264],
  ["2017-18", 272],
  ["2018-19", 280],
  ["2019-20", 289],
  ["2020-21", 301],
  ["2021-22", 317],
  ["2022-23", 331],
  ["2023-24", 348],
  ["2024-25 (before 23 July 2024)", 363],
];

export default function CapitalGainsCalculator() {
  const [assetId, setAssetId] = useState("equity");
  const [buy, setBuy] = useState(100000);
  const [sell, setSell] = useState(300000);
  const [months, setMonths] = useState(18);
  // Index of the purchase year, or 0 when bought on or after 23 July 2024.
  const [buyIndex, setBuyIndex] = useState(0);

  const asset = ASSETS.find((a) => a.id === assetId) ?? ASSETS[0];

  const result = useMemo(() => {
    const gain = sell - buy;
    const positive = Math.max(0, gain);
    const { longAfter } = ASSETS.find((a) => a.id === assetId) ?? ASSETS[0];
    const isLong = longAfter !== null && months > longAfter;

    if (isLong) {
      const exemption = assetId === "equity" ? Math.min(positive, EQUITY_EXEMPTION) : 0;
      let taxable = positive - exemption;
      let tax = taxable * 0.125 * CESS;
      let rateLabel = "12.5% + 4% cess";
      if (assetId === "property" && buyIndex > 0) {
        const indexedGain = Math.max(0, sell - (buy * CII_SALE) / buyIndex);
        const indexedTax = indexedGain * 0.2 * CESS;
        if (indexedTax < tax) {
          tax = indexedTax;
          taxable = indexedGain;
          rateLabel = "20% of the indexed gain + 4% cess";
        }
      }
      return {
        gain,
        classification: "Long-term (LTCG)",
        slabBased: false,
        exemption,
        taxable,
        tax,
        net: sell - tax,
        rateLabel,
      };
    }

    if (assetId === "equity") {
      const tax = positive * 0.2 * CESS;
      return {
        gain,
        classification: "Short-term (STCG)",
        slabBased: false,
        exemption: 0,
        taxable: positive,
        tax,
        net: sell - tax,
        rateLabel: "20% + 4% cess",
      };
    }

    return {
      gain,
      classification: longAfter === null ? "Taxed at your slab" : "Short-term (STCG)",
      slabBased: true,
      exemption: 0,
      taxable: positive,
      tax: NaN,
      net: NaN,
      rateLabel: "your slab",
    };
  }, [assetId, buy, sell, months, buyIndex]);

  const hasGain = result.gain > 0;
  const showDonut = hasGain && !result.slabBased;
  const gainKept = showDonut ? result.gain - result.tax : 0;

  return (
    <div className="calc-grid grid lg:grid-cols-[1fr_0.9fr] gap-6">
      <div className="rounded-2xl border border-line bg-card p-6 sm:p-7">
        <h2 className="font-display text-xl text-ink">
          Sale details
        </h2>
        <p className="mt-1 text-sm text-ink-faint">FY 2026-27 · India</p>
        <div className="mt-6 space-y-7">
          <div>
            <label
              htmlFor="cg-asset"
              className="text-sm font-medium text-ink-soft"
            >
              Asset type
            </label>
            <select
              id="cg-asset"
              value={assetId}
              onChange={(e) => setAssetId(e.target.value)}
              className="mt-2 w-full rounded-lg border border-line-strong bg-card px-3 py-2.5 text-sm font-medium text-ink outline-none focus:border-forest focus:ring-2 focus:ring-forest/25 transition-colors"
            >
              {ASSETS.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.label}
                </option>
              ))}
            </select>
          </div>

          <Field
            label="Buy price"
            value={buy}
            onChange={setBuy}
            min={0}
            max={50000000}
            step={10000}
            prefix="₹"
          />
          <Field
            label="Sell price"
            value={sell}
            onChange={setSell}
            min={0}
            max={50000000}
            step={10000}
            prefix="₹"
          />
          <Field
            label="Holding period"
            value={months}
            onChange={setMonths}
            min={1}
            max={240}
            step={1}
            suffix="mo"
            hint="Number of months you held the asset before selling."
          />
          {assetId === "property" && (
            <div>
              <label htmlFor="cg-buy-year" className="text-sm font-medium text-ink-soft">
                Financial year you bought it
              </label>
              <select
                id="cg-buy-year"
                value={buyIndex}
                onChange={(e) => setBuyIndex(Number(e.target.value))}
                className="mt-2 w-full rounded-lg border border-line-strong bg-card px-3 py-2.5 text-sm font-medium text-ink outline-none focus:border-forest focus:ring-2 focus:ring-forest/25 transition-colors"
              >
                <option value={0}>On or after 23 July 2024</option>
                {CII.map(([label, index]) => (
                  <option key={label} value={index}>
                    {label}
                  </option>
                ))}
              </select>
              <p className="mt-2 text-xs text-ink-faint leading-relaxed">
                For property bought before 23 July 2024, the result is the lower
                of 12.5% of the gain and 20% of the indexed gain. This is for
                resident individuals and HUFs.
              </p>
            </div>
          )}
        </div>
      </div>

      <div className="calc-result rounded-3xl p-6 sm:p-7">
        <p className="text-xs font-semibold uppercase tracking-wider text-brass">
          Tax on capital gains
        </p>

        {result.slabBased ? (
          <>
            <p className="mt-1 font-display text-3xl font-600 text-forest break-words">
              At your slab
            </p>
            <p className="mt-3 text-sm text-ink-soft leading-relaxed">
              This gain is added to your income and taxed at your slab rate.
              Estimate it with the{" "}
              <Link
                href="/calculators/income-tax"
                className="text-forest underline underline-offset-2"
              >
                income tax calculator
              </Link>
              .
            </p>
          </>
        ) : (
          <>
            <p className="mt-1 font-display text-4xl font-600 text-forest break-words">
              {hasGain ? formatCurrency(result.tax) : formatCurrency(0)}
            </p>
            <p className="mt-1 text-sm text-ink-faint">
              {result.classification} at {result.rateLabel}
            </p>

            {showDonut && (
              <div className="mt-6">
                <Donut
                  primary={gainKept}
                  secondary={result.tax}
                  primaryLabel="Gain kept"
                  secondaryLabel="Tax"
                  size={190}
                />
              </div>
            )}
          </>
        )}

        <div className="mt-6">
          <Stat
            label="Capital gain"
            value={hasGain ? formatCurrency(result.gain) : formatCurrency(Math.max(0, result.gain))}
            accent="ink"
          />
          <Stat label="Classification" value={result.classification} accent="brass" />
          <Stat
            label="Exemption applied"
            value={result.exemption > 0 ? formatCurrency(result.exemption) : "N/A"}
            accent="brass"
          />
          <Stat
            label="Taxable gain"
            value={formatCurrency(result.taxable)}
            accent="ink"
          />
          <Stat
            label="Tax payable"
            value={result.slabBased ? "At your slab" : formatCurrency(hasGain ? result.tax : 0)}
            accent="forest"
          />
          <Stat
            label="Net proceeds"
            value={result.slabBased ? "N/A" : formatCurrency(Number.isFinite(result.net) ? result.net : sell)}
            accent="forest"
          />
        </div>

        <div className="mt-5 rounded-xl bg-card border border-line p-4 text-sm text-ink-soft leading-relaxed">
          {asset.note}
        </div>

        <p className="mt-3 text-xs text-ink-faint leading-relaxed">
          Estimate for sales in FY 2026-27, including 4% cess. It leaves out
          surcharge, brokerage, transfer costs, past losses and any unused
          basic exemption limit. Check with a tax professional before filing.
        </p>
      </div>
    </div>
  );
}
