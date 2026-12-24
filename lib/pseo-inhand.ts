// Programmatic-SEO helpers for the "₹X LPA in-hand salary" landing pages.
//
// The computation here is shared with components/calc/TakeHomeSalaryCalculator.tsx
// (India, new regime, FY 2026-27):
// Basic = 50% of CTC, employer PF 12% of basic, gratuity 4.81% of basic,
// employee PF 12% of basic, professional tax ₹2,400/yr, ₹75,000 standard
// deduction, then computeNewRegimeTax() for the rebate, marginal relief,
// surcharge and cess, so all tax rules live in lib/pseo-tax.ts.
// The calculator imports computeInHandFromCtc(), so the two cannot drift.
//
// NOTE ON INTENT: these pages answer "what lands in my bank account each
// month", which is deliberately a DIFFERENT question from /income-tax/[slug]
// ("how much tax do I pay"). The two clusters cross-link rather than overlap.

import { computeNewRegimeTax, computeOldRegimeTax } from "./pseo-tax";

/**
 * EPF wage ceiling: raised from ₹15,000 to ₹25,000 a month from 17 September
 * 2026 (S.O. 5109(E)). Employers may stop PF at this wage, which caps both the
 * employee's and the employer's share at ₹3,000 a month.
 */
export const EPF_WAGE_CEILING = 25000;
export const PF_CAP_MONTHLY = 0.12 * EPF_WAGE_CEILING;

/**
 * The CTC values (in lakh per annum) that get their own landing page.
 * Chosen from real Google autocomplete demand for "<X> lpa in hand salary",
 * which surfaces both whole and half steps from 3 LPA up to 40+ LPA.
 */
export const INHAND_LPA: number[] = [
  // Common whole, half, and real Indian offer-letter decimal CTC steps (TCS/Infosys/Wipro/Accenture/product startups).
  2, 2.5, 3, 3.5, 4, 4.2, 4.5, 4.8, 5, 5.2, 5.5, 5.8, 6, 6.2, 6.5, 6.8,
  7, 7.2, 7.5, 7.8, 8, 8.2, 8.5, 8.8, 9, 9.2, 9.5, 10, 10.2, 10.5, 10.8,
  11, 11.2, 11.5, 12, 12.5, 12.8, 13, 13.2, 13.5, 14, 14.2, 14.5, 15, 15.5,
  16, 16.5, 16.8, 17, 17.5, 18, 18.5, 19, 19.5, 20, 20.5, 21, 21.5, 22, 22.5,
  23, 23.5, 24, 24.5, 25, 25.5, 26, 27, 27.5, 28, 29, 30, 31, 32, 33, 34, 35,
  36, 38, 40, 42, 45, 48, 50, 55, 60, 65, 70, 75, 80, 90, 100,
];

const LAKH = 100000;

/** 12 → "12-lpa", 16.5 → "16.5-lpa". */
export function lpaSlug(lpa: number): string {
  return `${Number(lpa.toFixed(1))}-lpa`;
}

/** Reverse of lpaSlug: returns null for anything not in INHAND_LPA. */
export function parseLpaSlug(slug: string): number | null {
  const m = /^(\d+(?:\.\d+)?)-lpa$/.exec(slug);
  if (!m) return null;
  const value = Number(m[1]);
  if (!Number.isFinite(value)) return null;
  return INHAND_LPA.includes(value) ? value : null;
}

/** 12 → "12 LPA", 16.5 → "16.5 LPA". */
export function lpaLabel(lpa: number): string {
  return `${Number(lpa.toFixed(1))} LPA`;
}

export type InHandBreakdown = {
  ctc: number;
  basic: number;
  employerPF: number;
  gratuity: number;
  gross: number;
  employeePF: number;
  profTax: number;
  taxableIncome: number;
  tax: number;
  totalDeductions: number;
  netAnnual: number;
  monthly: number;
  takeHomePct: number;
};

/**
 * CTC → in-hand, replicating TakeHomeSalaryCalculator.tsx exactly.
 * `basicPct` and `pfCapped` are exposed because they are the two reasons
 * "in-hand salary" sites quote different numbers for the same CTC: how much of
 * the package is basic, and whether PF stops at the statutory wage ceiling.
 */
export function computeInHand(lpa: number, basicPct = 50, pfCapped = false): InHandBreakdown {
  return computeInHandFromCtc(lpa * LAKH, basicPct, pfCapped);
}

export type InHandOptions = {
  /** Professional tax a year. Zero in states that do not charge it. */
  profTax?: number;
  /** Old regime deductions other than the standard deduction and professional tax. Leave out for the new regime. */
  oldRegimeDeductions?: number;
};

export function computeInHandFromCtc(
  ctc: number,
  basicPct = 50,
  pfCapped = false,
  { profTax = 2400, oldRegimeDeductions }: InHandOptions = {},
): InHandBreakdown {
  const basic = (ctc * basicPct) / 100;
  const pfWage = pfCapped ? Math.min(basic, EPF_WAGE_CEILING * 12) : basic;
  const employerPF = 0.12 * pfWage;
  const gratuity = 0.0481 * basic;
  const gross = ctc - employerPF - gratuity;
  const employeePF = 0.12 * pfWage;
  // Professional tax is deductible only in the old regime.
  const old =
    oldRegimeDeductions === undefined ? null : computeOldRegimeTax(gross, oldRegimeDeductions + profTax);
  const taxableIncome = old ? old.taxableIncome : Math.max(0, gross - 75000);
  const tax = old ? old.totalTax : computeNewRegimeTax(gross).totalTax;
  const totalDeductions = employeePF + profTax + tax;
  const netAnnual = gross - totalDeductions;
  return {
    ctc,
    basic,
    employerPF,
    gratuity,
    gross,
    employeePF,
    profTax,
    taxableIncome,
    tax,
    totalDeductions,
    netAnnual,
    monthly: netAnnual / 12,
    takeHomePct: ctc > 0 ? (netAnnual / ctc) * 100 : 0,
  };
}

/**
 * The pay structures a reader is likely to have, best monthly cash first.
 * Basic below 50% is left out on purpose: since 21 November 2025 the labour
 * codes count at least half of total pay as wages, so a smaller basic no longer
 * shrinks PF when PF is paid on full wages.
 */
export function payStructures(
  lpa: number
): { key: string; label: string; monthly: number; pfMonthly: number; tax: number }[] {
  return [
    { key: "cap", label: "Basic 50%, PF capped at ₹3,000", pct: 50, cap: true },
    { key: "50", label: "Basic 50%, PF on full basic", pct: 50, cap: false },
    { key: "55", label: "Basic 55%, PF on full basic", pct: 55, cap: false },
    { key: "60", label: "Basic 60%, PF on full basic", pct: 60, cap: false },
  ].map(({ key, label, pct, cap }) => {
    const r = computeInHand(lpa, pct, cap);
    return { key, label, monthly: r.monthly, pfMonthly: r.employeePF / 12, tax: r.tax };
  });
}

/** What the next raises are worth in monthly cash. */
export function raiseSteps(lpa: number): { lpa: number; monthly: number; extra: number }[] {
  const now = computeInHand(lpa).monthly;
  const steps = lpa < 20 ? [1, 2, 3] : [2, 5, 10];
  return steps.map((s) => {
    const monthly = computeInHand(lpa + s).monthly;
    return { lpa: lpa + s, monthly, extra: monthly - now };
  });
}

/** Slugs for every generated page, consumed by the sitemap and IndexNow. */
export const INHAND_SLUGS: string[] = INHAND_LPA.map(lpaSlug);

/**
 * Bands that work for visitors but stay out of the index and the sitemap.
 * They were added on 18 Dec 2026 and share about 96% of their text with the
 * neighbouring band. Take a band out of this set once its page says something
 * the neighbouring page does not.
 */
export const NOINDEX_INHAND_SLUGS: ReadonlySet<string> = new Set(
  [
    4.2, 4.8, 5.2, 5.8, 6.2, 6.8, 7.2, 7.8, 8.2, 8.8, 9.2, 10.2, 10.8, 11.2,
    12.8, 13.2, 14.2, 16.8, 20.5, 21.5, 22.5, 23.5, 24.5, 25.5, 27.5, 31, 33,
  ].map(lpaSlug),
);

/** Bands that are in the index, nearest to `lpa` first. */
export function nearestIndexed(lpa: number, count: number): number[] {
  return INHAND_LPA.filter((v) => v !== lpa && !NOINDEX_INHAND_SLUGS.has(lpaSlug(v)))
    .sort((a, b) => Math.abs(a - lpa) - Math.abs(b - lpa))
    .slice(0, count)
    .sort((a, b) => a - b);
}
