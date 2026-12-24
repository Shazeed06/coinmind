"use client";

import { useMemo, useState } from "react";
import { formatCurrency } from "@/lib/format";
import { Field, Donut } from "./shared";
import { CheckCircle2, AlertCircle, Info, Building2, Home, Sparkles } from "lucide-react";

// Rule 279 of the Income-tax Rules, 2026 (tax year 2026-27 onward): 50% of salary
// in eight cities, 40% elsewhere. For FY 2025-26 and earlier only Delhi, Mumbai,
// Kolkata and Chennai were at 50%.
export default function HraCalculator() {
  // Input frequency: monthly or annual
  const [period, setPeriod] = useState<"monthly" | "annual">("monthly");

  // Monthly values as base state
  const [basicMonthly, setBasicMonthly] = useState(50000);
  const [hraReceivedMonthly, setHraReceivedMonthly] = useState(20000);
  const [rentPaidMonthly, setRentPaidMonthly] = useState(18000);
  const [city, setCity] = useState<"metro" | "nonmetro">("metro");
  const [taxSlab, setTaxSlab] = useState<number>(0.20); // 20% slab default

  // Annual equivalents
  const basicAnnual = basicMonthly * 12;
  const hraReceivedAnnual = hraReceivedMonthly * 12;
  const rentPaidAnnual = rentPaidMonthly * 12;

  // Active values based on period
  const basic = period === "monthly" ? basicMonthly : basicAnnual;
  const hraReceived = period === "monthly" ? hraReceivedMonthly : hraReceivedAnnual;
  const rentPaid = period === "monthly" ? rentPaidMonthly : rentPaidAnnual;

  const handleBasicChange = (val: number) => {
    if (period === "monthly") {
      setBasicMonthly(Math.max(0, val));
    } else {
      setBasicMonthly(Math.max(0, Math.round(val / 12)));
    }
  };

  const handleHraChange = (val: number) => {
    if (period === "monthly") {
      setHraReceivedMonthly(Math.max(0, val));
    } else {
      setHraReceivedMonthly(Math.max(0, Math.round(val / 12)));
    }
  };

  const handleRentChange = (val: number) => {
    if (period === "monthly") {
      setRentPaidMonthly(Math.max(0, val));
    } else {
      setRentPaidMonthly(Math.max(0, Math.round(val / 12)));
    }
  };

  const {
    actualHra,
    cityLimit,
    rentMinusBasic,
    exemptAnnual,
    taxableAnnual,
    exemptMonthly,
    taxableMonthly,
    binding,
    isFullyExempt,
    isRentTooLow,
    taxSavedAnnual,
    taxSavedMonthly,
  } = useMemo(() => {
    const cityPct = city === "metro" ? 0.5 : 0.4;
    const a = hraReceivedAnnual;
    const b = cityPct * basicAnnual;
    const rawC = rentPaidAnnual - 0.1 * basicAnnual;
    const c = Math.max(0, rawC);

    const e = Math.max(0, Math.min(a, b, c));
    const t = Math.max(0, hraReceivedAnnual - e);

    const rentLow = rawC <= 0;
    const fullyExempt = e > 0 && e === a;

    // Identify which statutory rule is binding
    let rule: "actual" | "city" | "rent";
    if (e === a) {
      rule = "actual";
    } else if (e === b) {
      rule = "city";
    } else {
      rule = "rent";
    }

    // Tax saved = exempt * (taxSlab + 4% cess)
    const effectiveTaxRate = taxSlab * 1.04;
    const taxSaved = Math.round(e * effectiveTaxRate);

    return {
      actualHra: a,
      cityLimit: b,
      rentMinusBasic: c,
      exemptAnnual: e,
      taxableAnnual: t,
      exemptMonthly: Math.round(e / 12),
      taxableMonthly: Math.round(t / 12),
      binding: rule,
      isFullyExempt: fullyExempt,
      isRentTooLow: rentLow,
      taxSavedAnnual: taxSaved,
      taxSavedMonthly: Math.round(taxSaved / 12),
    };
  }, [basicAnnual, hraReceivedAnnual, rentPaidAnnual, city, taxSlab]);

  const cityPctLabel = city === "metro" ? "50%" : "40%";

  return (
    <div className="calc-grid grid lg:grid-cols-[1.1fr_0.9fr] gap-6 items-start">
      {/* Left Input Form Panel */}
      <div className="rounded-2xl border border-line bg-card p-5 sm:p-7 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
          <div>
            <h2 className="font-display text-xl text-ink">Salary and rent details</h2>
            <p className="text-xs text-ink-faint mt-0.5">Enter your monthly or annual salary components</p>
          </div>

          {/* Monthly vs Annual Toggle */}
          <div className="inline-flex rounded-lg border border-line-strong bg-paper-2 p-1">
            <button
              type="button"
              onClick={() => setPeriod("monthly")}
              className={`rounded-md px-3.5 py-1 text-xs font-semibold transition-all ${
                period === "monthly"
                  ? "bg-forest text-white shadow-sm"
                  : "text-ink-soft hover:text-ink"
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setPeriod("annual")}
              className={`rounded-md px-3.5 py-1 text-xs font-semibold transition-all ${
                period === "annual"
                  ? "bg-forest text-white shadow-sm"
                  : "text-ink-soft hover:text-ink"
              }`}
            >
              Annually
            </button>
          </div>
        </div>

        {/* City Selector */}
        <div className="mt-5">
          <label className="text-sm font-semibold text-ink flex items-center justify-between mb-2">
            <span>City you live in</span>
            <span className="text-xs font-normal text-forest">{cityPctLabel} of basic salary limit</span>
          </label>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setCity("metro")}
              className={`flex flex-col text-left p-3 rounded-xl border transition-all ${
                city === "metro"
                  ? "border-forest bg-forest-soft/60 ring-2 ring-forest/20 text-ink"
                  : "border-line bg-card hover:border-line-strong text-ink-soft"
              }`}
            >
              <div className="flex items-center gap-1.5 font-semibold text-sm">
                <Building2 className={`h-4 w-4 ${city === "metro" ? "text-ink" : "text-ink-faint"}`} />
                <span>50% cities</span>
              </div>
              <span className="text-xs text-ink-faint mt-1">Delhi, Mumbai, Kolkata, Chennai, Bengaluru, Hyderabad, Pune, Ahmedabad</span>
            </button>

            <button
              type="button"
              onClick={() => setCity("nonmetro")}
              className={`flex flex-col text-left p-3 rounded-xl border transition-all ${
                city === "nonmetro"
                  ? "border-forest bg-forest-soft/60 ring-2 ring-forest/20 text-ink"
                  : "border-line bg-card hover:border-line-strong text-ink-soft"
              }`}
            >
              <div className="flex items-center gap-1.5 font-semibold text-sm">
                <Home className={`h-4 w-4 ${city === "nonmetro" ? "text-ink" : "text-ink-faint"}`} />
                <span>Other places (40%)</span>
              </div>
              <span className="text-xs text-ink-faint mt-1">Everywhere else, including Noida and Gurugram</span>
            </button>
          </div>
          <p className="mt-2 text-xs text-ink-faint">
            For FY 2025-26 or earlier, choose 40% for Bengaluru, Hyderabad, Pune and Ahmedabad.
          </p>
        </div>

        {/* Sliders and text fields */}
        <div className="mt-6 space-y-6">
          <Field
            label={`Basic salary + DA (${period === "monthly" ? "per month" : "per year"})`}
            value={basic}
            onChange={handleBasicChange}
            min={0}
            max={period === "monthly" ? 500000 : 6000000}
            step={period === "monthly" ? 2000 : 25000}
            prefix="₹"
            hint={period === "monthly" ? `Annual: ${formatCurrency(basicAnnual, "INR")}` : `Monthly: ${formatCurrency(basicMonthly, "INR")}`}
          />

          <Field
            label={`HRA received from employer (${period === "monthly" ? "per month" : "per year"})`}
            value={hraReceived}
            onChange={handleHraChange}
            min={0}
            max={period === "monthly" ? 300000 : 3600000}
            step={period === "monthly" ? 1000 : 15000}
            prefix="₹"
            hint={period === "monthly" ? `Annual: ${formatCurrency(hraReceivedAnnual, "INR")}` : `Monthly: ${formatCurrency(hraReceivedMonthly, "INR")}`}
          />

          <Field
            label={`Rent paid (${period === "monthly" ? "per month" : "per year"})`}
            value={rentPaid}
            onChange={handleRentChange}
            min={0}
            max={period === "monthly" ? 300000 : 3600000}
            step={period === "monthly" ? 1000 : 15000}
            prefix="₹"
            hint={period === "monthly" ? `Annual: ${formatCurrency(rentPaidAnnual, "INR")}` : `Monthly: ${formatCurrency(rentPaidMonthly, "INR")}`}
          />
        </div>

        {/* Tax Slab for Savings Calculation */}
        <div className="mt-6 pt-5 border-t border-line">
          <div className="flex items-center justify-between mb-2.5">
            <label className="text-xs font-semibold text-ink-soft uppercase tracking-wider">
              Your income tax slab (old regime)
            </label>
            <span className="text-xs font-medium text-forest">
              {Math.round(taxSlab * 100)}% (+4% cess)
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {[
              { rate: 0, label: "Nil (up to ₹5L)" },
              { rate: 0.20, label: "20% (₹5L - ₹10L)" },
              { rate: 0.30, label: "30% (above ₹10L)" },
            ].map((slab) => (
              <button
                key={slab.rate}
                type="button"
                onClick={() => setTaxSlab(slab.rate)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium border transition-colors ${
                  taxSlab === slab.rate
                    ? "bg-forest-soft border-forest text-forest font-semibold"
                    : "bg-paper-2 border-line text-ink-soft hover:border-line-strong hover:text-ink"
                }`}
              >
                {slab.label}
              </button>
            ))}
          </div>
          <p className="mt-2 text-xs text-ink-faint">
            Taxable income after deductions. Up to ₹5 lakh the Section 87A rebate already makes old-regime tax nil. The saving assumes all your exempt HRA falls in this slab.
          </p>
        </div>

        {/* Small Regime Advisory */}
        <div className="mt-6 rounded-xl bg-paper-2 p-3.5 border border-line flex items-start gap-2.5 text-xs text-ink-soft">
          <Info className="h-4 w-4 text-ink shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            You can claim the HRA exemption only in the <strong className="text-ink">old tax regime</strong>. In the new tax regime, all HRA is taxable.
          </p>
        </div>
      </div>

      {/* Right Result Card Panel */}
      <div className="space-y-4">
        <div className="calc-result rounded-3xl p-6 sm:p-7 shadow-sm">
          {/* Main Exempt Display */}
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-forest-soft px-3 py-1 text-xs font-semibold text-forest">
              <Sparkles className="h-3 w-3" />
              Tax-free HRA
            </span>
            <span className="text-xs font-medium text-ink-faint">
              Old section 10(13A)
            </span>
          </div>

          <div className="mt-3">
            <p className="text-xs font-medium uppercase tracking-wider text-ink-soft">
              HRA exempt from tax
            </p>
            <div className="mt-1 flex items-baseline gap-2">
              <span className="font-display text-3xl sm:text-4xl font-bold text-forest">
                {formatCurrency(exemptAnnual, "INR")}
              </span>
              <span className="text-sm font-medium text-ink-soft">/ year</span>
            </div>
            <p className="text-sm text-ink-faint mt-0.5">
              Equivalent to <strong className="text-ink font-semibold">{formatCurrency(exemptMonthly, "INR")}</strong> per month
            </p>
          </div>

          {/* Quick Metrics Grid */}
          <div className="mt-5 grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-line bg-card p-3.5">
              <p className="text-xs font-medium text-ink-faint uppercase tracking-wider">Taxable HRA</p>
              <p className="mt-1 text-lg font-bold text-brass">
                {formatCurrency(taxableAnnual, "INR")}
              </p>
              <p className="text-xs text-ink-faint mt-0.5">
                {formatCurrency(taxableMonthly, "INR")}/mo added to income
              </p>
            </div>

            <div className="rounded-xl border border-line bg-card p-3.5">
              <p className="text-xs font-medium text-ink-faint uppercase tracking-wider">Tax saved (est.)</p>
              <p className="mt-1 text-lg font-bold text-forest">
                {formatCurrency(taxSavedAnnual, "INR")}
              </p>
              <p className="text-xs text-ink-faint mt-0.5">
                {formatCurrency(taxSavedMonthly, "INR")}/mo saved at {Math.round(taxSlab * 100)}% slab
              </p>
            </div>
          </div>

          {/* Visual Donut Chart */}
          <div className="mt-6 pt-5 border-t border-line">
            <div className="flex items-center justify-between text-xs font-semibold text-ink-soft mb-3">
              <span>Tax-free and taxable HRA</span>
              <span className="text-forest">
                {hraReceivedAnnual > 0 ? `${Math.round((exemptAnnual / hraReceivedAnnual) * 100)}% Tax-Free` : "0%"}
              </span>
            </div>
            <Donut
              primary={exemptAnnual}
              secondary={taxableAnnual}
              primaryLabel="Tax-Free HRA"
              secondaryLabel="Taxable HRA"
              size={180}
            />
          </div>

          {/* The 3 Statutory Limits Comparison Table */}
          <div className="mt-6 pt-5 border-t border-line">
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs font-bold uppercase tracking-wider text-ink-soft">
                The three limits (Rule 279)
              </p>
              <span className="text-[11px] text-ink-faint">Lowest is exempt</span>
            </div>

            <div className="space-y-2 mt-3">
              {/* Limit 1: Actual HRA */}
              <div
                className={`p-3 rounded-xl border transition-colors ${
                  binding === "actual" && !isRentTooLow
                    ? "border-forest bg-forest-soft/70 shadow-xs"
                    : "border-line bg-card"
                }`}
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-ink-soft">1. HRA received</span>
                  {binding === "actual" && !isRentTooLow && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-forest">
                      <CheckCircle2 className="h-3 w-3" /> Lowest (Exempt)
                    </span>
                  )}
                </div>
                <p className="text-base font-semibold text-ink mt-0.5">
                  {formatCurrency(actualHra, "INR")}
                </p>
              </div>

              {/* Limit 2: City Limit */}
              <div
                className={`p-3 rounded-xl border transition-colors ${
                  binding === "city" && !isRentTooLow
                    ? "border-forest bg-forest-soft/70 shadow-xs"
                    : "border-line bg-card"
                }`}
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-ink-soft">
                    2. {cityPctLabel} of basic salary
                  </span>
                  {binding === "city" && !isRentTooLow && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-forest">
                      <CheckCircle2 className="h-3 w-3" /> Lowest (Exempt)
                    </span>
                  )}
                </div>
                <p className="text-base font-semibold text-ink mt-0.5">
                  {formatCurrency(cityLimit, "INR")}
                </p>
              </div>

              {/* Limit 3: Rent - 10% of Basic */}
              <div
                className={`p-3 rounded-xl border transition-colors ${
                  binding === "rent" || isRentTooLow
                    ? "border-forest bg-forest-soft/70 shadow-xs"
                    : "border-line bg-card"
                }`}
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-ink-soft">3. Rent paid − 10% of basic salary</span>
                  {(binding === "rent" || isRentTooLow) && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-forest">
                      <CheckCircle2 className="h-3 w-3" /> Lowest (Exempt)
                    </span>
                  )}
                </div>
                <p className="text-base font-semibold text-ink mt-0.5">
                  {formatCurrency(rentMinusBasic, "INR")}
                </p>
                <span className="text-[11px] text-ink-faint">
                  ({formatCurrency(rentPaidAnnual, "INR")} − {formatCurrency(0.1 * basicAnnual, "INR")})
                </span>
              </div>
            </div>
          </div>

          {/* Dynamic Explanation Note */}
          <div className="mt-5 rounded-xl border border-line bg-card p-4 text-xs text-ink-soft leading-relaxed">
            {isRentTooLow ? (
              <div className="flex items-start gap-2 text-amber-800">
                <AlertCircle className="h-4 w-4 text-ink shrink-0 mt-0.5" />
                <span>
                  <strong>No exemption available:</strong> Your annual rent ({formatCurrency(rentPaidAnnual, "INR")}) is less than or equal to 10% of your basic salary ({formatCurrency(0.1 * basicAnnual, "INR")}). Rent must be more than 10% of basic salary before any HRA is exempt.
                </span>
              </div>
            ) : isFullyExempt ? (
              <div className="flex items-start gap-2 text-forest">
                <CheckCircle2 className="h-4 w-4 text-ink shrink-0 mt-0.5" />
                <span>
                  <strong>Fully exempt:</strong> All your HRA is tax-free because the HRA received ({formatCurrency(actualHra, "INR")}) is the lowest of the three limits.
                </span>
              </div>
            ) : (
              <div>
                Your exemption is limited to{" "}
                <span className="text-forest font-semibold">{formatCurrency(exemptAnnual, "INR")}</span> by{" "}
                {binding === "rent"
                  ? "rent paid minus 10% of basic salary"
                  : binding === "city"
                    ? `${cityPctLabel} of your basic salary`
                    : "the actual HRA received from your employer"}
                . The remaining <span className="text-brass font-semibold">{formatCurrency(taxableAnnual, "INR")}</span> is added to your taxable income.
              </div>
            )}
          </div>
        </div>

        {/* Landlord PAN Advisory Banner if Rent > 1 Lakh */}
        {rentPaidAnnual > 100000 && (
          <div className="rounded-xl border border-amber-200 bg-amber-50/80 p-4 text-xs text-amber-900 flex items-start gap-2.5">
            <AlertCircle className="h-4 w-4 text-ink shrink-0 mt-0.5" />
            <div className="leading-relaxed">
              <strong className="font-semibold text-amber-950">Landlord PAN needed:</strong> Your yearly rent of{" "}
              {formatCurrency(rentPaidAnnual, "INR")} ({formatCurrency(rentPaidMonthly, "INR")}/month) is above{" "}
              <strong>₹1,00,000</strong>, so give your employer the landlord&apos;s name, address, PAN and your relationship with them in Form 124 (earlier Form 12BB).
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
