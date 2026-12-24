"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { formatCurrency } from "@/lib/format";
import { Field, Stat, Donut } from "./shared";

type Section = {
  id: string;
  label: string;
  code: string; // section of the 1961 Act, which most people still search by
  rate: number | null; // null → slab-based (salary)
  threshold: number; // no TDS up to this amount
  basis: string; // what the amount and the threshold are measured over
  note: string;
};

// Rates and limits from section 393(1) of the Income-tax Act, 2025, for tax year
// 2026-27. TDS is due on the whole amount once the limit is crossed.
const SECTIONS: Section[] = [
  {
    id: "salary",
    label: "Salary (old 192)",
    code: "192",
    rate: null,
    threshold: 0,
    basis: "a year",
    note: "TDS on salary is deducted at your average income-tax rate, not a flat percentage. Use the income tax calculator to work out the yearly liability.",
  },
  {
    id: "interest",
    label: "Bank or post office interest (old 194A)",
    code: "194A",
    rate: 10,
    threshold: 50000,
    basis: "a year",
    note: "10% once interest from one bank or post office crosses ₹50,000 in the year. You can submit Form 121 (earlier 15G) if your tax for the year is nil.",
  },
  {
    id: "interest-senior",
    label: "Bank or post office interest, age 60+ (old 194A)",
    code: "194A",
    rate: 10,
    threshold: 100000,
    basis: "a year",
    note: "10% once interest from one bank or post office crosses ₹1,00,000 in the year. Form 121 replaces the old Form 15H.",
  },
  {
    id: "interest-other",
    label: "Interest from others (old 194A)",
    code: "194A",
    rate: 10,
    threshold: 10000,
    basis: "a year",
    note: "10% on interest paid by a company, firm or other specified person that is not a bank, once it crosses ₹10,000 in the year.",
  },
  {
    id: "professional",
    label: "Professional fees (old 194J)",
    code: "194J",
    rate: 10,
    threshold: 50000,
    basis: "a year",
    note: "10% on professional fees above ₹50,000 in the year. For director's fees there is no minimum limit.",
  },
  {
    id: "technical",
    label: "Technical services (old 194J)",
    code: "194J",
    rate: 2,
    threshold: 50000,
    basis: "a year",
    note: "2% on technical service fees and on payments to call centres, once they cross ₹50,000 in the year.",
  },
  {
    id: "rent",
    label: "Rent of land, building or furniture (old 194I)",
    code: "194I",
    rate: 10,
    threshold: 50000,
    basis: "a month",
    note: "10% when a business pays rent above ₹50,000 for a month. Rent of plant and machinery is 2%.",
  },
  {
    id: "rent-individual",
    label: "Rent paid by a tenant who is an individual (old 194-IB)",
    code: "194-IB",
    rate: 2,
    threshold: 50000,
    basis: "a month",
    note: "2% when an individual or HUF not covered by tax audit pays rent above ₹50,000 a month. It is deducted once, from the last month's rent of the year or tenancy, on the rent for the period.",
  },
  {
    id: "contractor",
    label: "Contractor: individual or HUF (old 194C)",
    code: "194C",
    rate: 1,
    threshold: 30000,
    basis: "a single payment",
    note: "1% on a single payment above ₹30,000. Smaller payments also face TDS once they add up to more than ₹1,00,000 in the year.",
  },
  {
    id: "contractor-company",
    label: "Contractor: company or firm (old 194C)",
    code: "194C",
    rate: 2,
    threshold: 30000,
    basis: "a single payment",
    note: "2% on a single payment above ₹30,000. Smaller payments also face TDS once they add up to more than ₹1,00,000 in the year.",
  },
  {
    id: "commission",
    label: "Commission or brokerage (old 194H)",
    code: "194H",
    rate: 2,
    threshold: 20000,
    basis: "a year",
    note: "2% once commission or brokerage crosses ₹20,000 in the year. The rate was 5% until 30 September 2024. Insurance commission has its own rule.",
  },
];

export default function TdsCalculator() {
  const [sectionId, setSectionId] = useState("interest");
  const [amount, setAmount] = useState(100000);
  const [hasPan, setHasPan] = useState(true);

  const section = SECTIONS.find((s) => s.id === sectionId) ?? SECTIONS[1];
  const isSalary = section.rate === null;
  const belowLimit = !isSalary && amount <= section.threshold;

  const { rate, tds, net } = useMemo(() => {
    if (isSalary || amount <= 0) return { rate: NaN, tds: NaN, net: NaN };
    if (amount <= section.threshold) return { rate: 0, tds: 0, net: amount };
    // Section 397 (old 206AA): no PAN → 20%, or the normal rate if that is higher.
    const base = section.rate as number;
    const r = hasPan ? base : Math.max(base, 20);
    const t = (amount * r) / 100;
    return { rate: r, tds: t, net: amount - t };
  }, [isSalary, amount, hasPan, section]);

  const valid = !isSalary && amount > 0;

  return (
    <div className="calc-grid grid lg:grid-cols-[1fr_0.85fr] gap-6">
      <div className="rounded-2xl border border-line bg-card p-6 sm:p-7">
        <h2 className="font-display text-xl text-ink">Payment details</h2>
        <div className="mt-6 space-y-7">
          <div>
            <label
              htmlFor="tds-section"
              className="text-sm font-medium text-ink-soft"
            >
              Payment type
            </label>
            <select
              id="tds-section"
              value={sectionId}
              onChange={(e) => setSectionId(e.target.value)}
              className="mt-2 w-full rounded-lg border border-line-strong bg-card px-3 py-2.5 text-sm font-medium text-ink outline-none focus:border-forest focus:ring-2 focus:ring-forest/25 transition-colors"
            >
              {SECTIONS.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.label}
                </option>
              ))}
            </select>
          </div>

          <Field
            label={`Amount paid (${section.basis})`}
            value={amount}
            onChange={setAmount}
            min={0}
            max={10000000}
            step={5000}
            prefix="₹"
          />

          <div>
            <p className="text-sm font-medium text-ink-soft mb-2.5">
              Recipient has PAN?
            </p>
            <div className="inline-flex rounded-lg border border-line-strong bg-card p-0.5">
              <button
                type="button"
                aria-pressed={hasPan}
                onClick={() => setHasPan(true)}
                className={`rounded-md px-4 py-1.5 text-xs font-semibold transition-colors ${
                  hasPan ? "bg-forest text-white" : "text-ink-soft hover:text-ink"
                }`}
              >
                Has PAN
              </button>
              <button
                type="button"
                aria-pressed={!hasPan}
                onClick={() => setHasPan(false)}
                className={`rounded-md px-4 py-1.5 text-xs font-semibold transition-colors ${
                  !hasPan ? "bg-forest text-white" : "text-ink-soft hover:text-ink"
                }`}
              >
                No PAN
              </button>
            </div>
            <p className="mt-2 text-xs text-ink-faint leading-relaxed">
              Without a valid PAN, TDS is 20% instead of the normal rate.
            </p>
          </div>
        </div>
      </div>

      <div className="calc-result rounded-3xl p-6 sm:p-7">
        <p className="text-xs font-semibold uppercase tracking-wider text-brass">
          TDS deducted
        </p>

        {isSalary ? (
          <>
            <p className="mt-1 font-display text-3xl font-600 text-forest break-words">
              Slab-based
            </p>
            <p className="mt-3 text-sm text-ink-soft leading-relaxed">
              TDS on salary (section 392, old section 192) is deducted at your average income-tax
              rate across the year, not a flat percentage. Estimate it with the{" "}
              <Link
                href="/calculators/income-tax"
                className="text-forest underline underline-offset-2"
              >
                income tax calculator
              </Link>{" "}
              and divide by 12 for the monthly deduction.
            </p>
          </>
        ) : (
          <>
            <p className="mt-1 font-display text-4xl font-600 text-forest break-words">
              {valid ? formatCurrency(tds) : "N/A"}
            </p>
            <p className="mt-1 text-sm text-ink-faint">
              {belowLimit
                ? `No TDS: the limit is ${formatCurrency(section.threshold)} (${section.basis})`
                : `at ${Number.isFinite(rate) ? `${rate}%` : "N/A"}, section 393(1), old section ${section.code}`}
            </p>

            {valid && (
              <div className="mt-6">
                <Donut
                  primary={net}
                  secondary={tds}
                  primaryLabel="Net paid"
                  secondaryLabel="TDS"
                  size={190}
                />
              </div>
            )}

            <div className="mt-6">
              <Stat
                label="Gross payment"
                value={valid ? formatCurrency(amount) : "N/A"}
                accent="ink"
              />
              <Stat
                label={`TDS rate (${section.code})`}
                value={Number.isFinite(rate) ? `${rate}%` : "N/A"}
                accent="brass"
              />
              <Stat
                label="TDS amount"
                value={valid ? formatCurrency(tds) : "N/A"}
                accent="brass"
              />
              <Stat
                label="Net amount after TDS"
                value={valid ? formatCurrency(net) : "N/A"}
                accent="forest"
              />
            </div>
          </>
        )}

        <div className="mt-5 rounded-xl bg-card border border-line p-4 text-sm text-ink-soft leading-relaxed">
          {section.note}
        </div>

        <p className="mt-3 text-xs text-ink-faint leading-relaxed">
          Rates and limits for payments to residents in tax year 2026-27.
          Special cases are not covered, so check the Income Tax Department
          rules before you deduct.
        </p>
      </div>
    </div>
  );
}
