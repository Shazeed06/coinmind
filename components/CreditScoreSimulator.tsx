"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Sparkles, TrendingUp } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

function getTier(score: number): { label: string; badge: string } {
  if (score >= 780) return { label: "Excellent", badge: "bg-gold text-ink border-gold" };
  if (score >= 750) return { label: "Very good", badge: "bg-gold-soft text-gold-ink border-gold/40" };
  if (score >= 700) return { label: "Good", badge: "bg-paper-2 text-ink border-line-strong" };
  if (score >= 650) return { label: "Fair", badge: "bg-amber-50 text-amber-800 border-amber-200" };
  return { label: "Needs work", badge: "bg-rose-50 text-rose-800 border-rose-200" };
}

export default function CreditScoreSimulator() {
  const [currentScore, setCurrentScore] = useState(665);
  const [currentUtil, setCurrentUtil] = useState(62);
  const [targetUtil, setTargetUtil] = useState(18);
  const [onTimeStreak, setOnTimeStreak] = useState(true);
  const [disputeError, setDisputeError] = useState(false);
  const [noNewInquiries, setNoNewInquiries] = useState(true);
  const [keepOldCards, setKeepOldCards] = useState(true);
  const trackedRef = useRef(false);

  const trackSim = () => {
    if (trackedRef.current) return;
    trackedRef.current = true;
    trackEvent("simulator_used", { tool: "credit_score_90d" });
  };

  const sim = useMemo(() => {
    // Illustrative weights only: bureaus do not publish their formulas. The result
    // is capped at 845 and the copy below says it is not a prediction.
    const utilDrop = Math.max(0, currentUtil - targetUtil);
    let utilGain = 0;
    if (utilDrop > 0) {
      utilGain = Math.round(utilDrop * 0.65);
      if (currentUtil > 50 && targetUtil <= 30) utilGain += 12;
      if (targetUtil <= 10 && currentUtil > 20) utilGain += 8;
      utilGain = Math.min(utilGain, 65);
    }

    const paymentGain = onTimeStreak ? (currentScore < 700 ? 28 : currentScore < 750 ? 18 : 10) : 0;
    const disputeGain = disputeError ? (currentScore < 720 ? 35 : 18) : 0;
    const inquiryGain = noNewInquiries ? 10 : 0;
    const ageGain = keepOldCards ? 8 : 0;

    // Diminishing returns above 770
    const rawGain = utilGain + paymentGain + disputeGain + inquiryGain + ageGain;
    const scale = currentScore >= 780 ? 0.35 : currentScore >= 740 ? 0.65 : 1;
    const totalGain = Math.min(Math.round(rawGain * scale), Math.max(0, 845 - currentScore));
    const projected = Math.min(845, currentScore + totalGain);

    return {
      projected,
      totalGain,
      utilGain: Math.round(utilGain * scale),
      paymentGain: Math.round(paymentGain * scale),
      disputeGain: Math.round(disputeGain * scale),
      otherGain: Math.round((inquiryGain + ageGain) * scale),
      currentTier: getTier(currentScore),
      projectedTier: getTier(projected),
      pctCurrent: Math.min(100, Math.max(0, ((currentScore - 300) / 600) * 100)),
      pctProjected: Math.min(100, Math.max(0, ((projected - 300) / 600) * 100)),
    };
  }, [currentScore, currentUtil, targetUtil, onTimeStreak, disputeError, noNewInquiries, keepOldCards]);

  return (
    <div className="my-8 rounded-[28px] border border-line bg-white p-5 sm:p-7 not-prose">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-gold-soft px-3.5 py-1 text-xs font-semibold text-gold-ink">
          <Sparkles className="h-3.5 w-3.5" /> Credit score what-if tool
        </span>
        <span className="text-xs font-medium text-ink-faint">Runs in your browser · No PAN needed</span>
      </div>

      <h3 className="mt-3 text-xl sm:text-2xl font-display text-ink">
        See which habits could move your credit score
      </h3>
      <p className="mt-1 text-sm text-ink-soft">
        An illustration, not a prediction. Credit bureaus do not publish their formulas, so the points below are our own rough weights. Your real score may change by more, less or not at all.
      </p>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12" onChange={trackSim}>
        {/* Controls */}
        <div className="space-y-4 lg:col-span-7">
          <div className="rounded-2xl border border-line bg-paper-2/60 p-4">
            <div className="flex items-center justify-between text-sm">
              <label htmlFor="cibil-current" className="font-semibold text-ink">
                Current credit score
              </label>
              <span className="rounded-lg border border-line bg-white px-3 py-1 font-bold tabular-nums text-ink">
                {currentScore}
              </span>
            </div>
            <input
              id="cibil-current"
              type="range"
              min={500}
              max={820}
              step={5}
              value={currentScore}
              onChange={(e) => setCurrentScore(Number(e.target.value))}
              style={{ ["--range-fill" as string]: `${Math.max(0, Math.min(100, ((currentScore - 500) / 320) * 100))}%` }}
              className="mt-3.5 w-full"
            />
            <div className="mt-2 flex justify-between text-[11px] font-medium text-ink-faint">
              <span>500 (Low)</span>
              <span>650 (Fair)</span>
              <span>750 (Target)</span>
              <span>820+</span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-line bg-paper-2/60 p-4">
              <div className="flex items-center justify-between text-xs font-semibold text-ink">
                <label htmlFor="cibil-cur-util">Card limit used now</label>
                <span className="rounded-md bg-white px-2 py-0.5 font-bold tabular-nums text-ink">{currentUtil}%</span>
              </div>
              <input
                id="cibil-cur-util"
                type="range"
                min={5}
                max={95}
                step={1}
                value={currentUtil}
                onChange={(e) => {
                  const v = Number(e.target.value);
                  setCurrentUtil(v);
                  if (targetUtil > v) setTargetUtil(v);
                }}
                style={{ ["--range-fill" as string]: `${Math.max(0, Math.min(100, ((currentUtil - 5) / 90) * 100))}%` }}
                className="mt-3 w-full"
              />
            </div>

            <div className="rounded-2xl border border-line bg-paper-2/60 p-4">
              <div className="flex items-center justify-between text-xs font-semibold text-ink">
                <label htmlFor="cibil-tgt-util">Card limit used later</label>
                <span className="rounded-md bg-white px-2 py-0.5 font-bold tabular-nums text-gold-ink">{targetUtil}%</span>
              </div>
              <input
                id="cibil-tgt-util"
                type="range"
                min={5}
                max={Math.max(5, currentUtil)}
                step={1}
                value={targetUtil}
                onChange={(e) => setTargetUtil(Number(e.target.value))}
                style={{ ["--range-fill" as string]: `${Math.max(0, Math.min(100, ((targetUtil - 5) / Math.max(1, Math.max(5, currentUtil) - 5)) * 100))}%` }}
                className="mt-3 w-full"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {[
              { checked: onTimeStreak, set: setOnTimeStreak, label: "Pay every EMI and card bill on time for 3 months" },
              { checked: disputeError, set: setDisputeError, label: "Correct a wrong late-payment entry" },
              { checked: noNewInquiries, set: setNoNewInquiries, label: "Pause new loan/card applications" },
              { checked: keepOldCards, set: setKeepOldCards, label: "Keep oldest credit card active" },
            ].map((item) => (
              <label
                key={item.label}
                className={`flex items-start gap-2.5 rounded-xl border p-3 text-xs cursor-pointer transition-colors ${
                  item.checked
                    ? "border-ink/40 bg-gold-soft/50 text-ink font-medium"
                    : "border-line bg-white text-ink-soft hover:border-line-strong"
                }`}
              >
                <input
                  type="checkbox"
                  checked={item.checked}
                  onChange={(e) => item.set(e.target.checked)}
                  className="mt-0.5 accent-ink"
                />
                <span>{item.label}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Live Result Card */}
        <div className="calc-result flex flex-col justify-between rounded-[24px] p-5 sm:p-6 lg:col-span-5">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-ink-faint">
                Illustrated score after 3 months
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-gold px-2.5 py-0.5 text-xs font-bold text-ink">
                <TrendingUp className="h-3.5 w-3.5" /> +{sim.totalGain} pts
              </span>
            </div>

            <div className="mt-3 flex items-baseline gap-3">
              <span className="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-gold tabular-nums">
                {sim.projected}
              </span>
              <span className="text-sm text-ink-soft">from {currentScore}</span>
            </div>

            <div className={`mt-3 inline-block rounded-full border px-3 py-1 text-xs font-semibold ${sim.projectedTier.badge}`}>
              {sim.projectedTier.label}
            </div>

            {/* Visual score bar */}
            <div className="mt-5">
              <div className="relative h-3 w-full overflow-hidden rounded-full bg-white/15">
                <div
                  className="absolute inset-y-0 left-0 rounded-full bg-gold/45 transition-all duration-300"
                  style={{ width: `${sim.pctProjected}%` }}
                />
                <div
                  className="absolute inset-y-0 left-0 rounded-full bg-gold transition-all duration-300"
                  style={{ width: `${sim.pctCurrent}%` }}
                />
              </div>
              <div className="mt-1.5 flex justify-between text-[11px] text-ink-faint tabular-nums">
                <span>300</span>
                <span>650</span>
                <span className="font-semibold text-gold">750+</span>
                <span>900</span>
              </div>
            </div>

            {/* Breakdown */}
            <div className="mt-5 space-y-2 border-t border-white/15 pt-3.5 text-xs">
              <div className="flex justify-between">
                <span className="text-ink-soft">Using less of the card limit ({currentUtil}% → {targetUtil}%)</span>
                <span className="font-semibold text-gold tabular-nums">+{sim.utilGain} pts</span>
              </div>
              <div className="flex justify-between">
                <span className="text-ink-soft">Three months of on-time payments</span>
                <span className="font-semibold text-gold tabular-nums">+{sim.paymentGain} pts</span>
              </div>
              {sim.disputeGain > 0 && (
                <div className="flex justify-between">
                  <span className="text-ink-soft">Correcting a report error</span>
                  <span className="font-semibold text-gold tabular-nums">+{sim.disputeGain} pts</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-ink-soft">No new applications, old card kept</span>
                <span className="font-semibold text-gold tabular-nums">+{sim.otherGain} pts</span>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-2 pt-4 border-t border-white/15">
            <Link
              href="/calculators/home-loan-eligibility"
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-gold px-4 py-2.5 text-xs font-bold text-ink transition-colors hover:bg-white"
            >
              Check loan eligibility <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/calculators/emi"
              className="inline-flex items-center justify-center gap-1 rounded-full border border-white/25 bg-white/10 px-3.5 py-2.5 text-xs font-semibold text-white hover:border-gold"
            >
              <CheckCircle2 className="h-3.5 w-3.5 text-gold" /> EMI calculator
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
