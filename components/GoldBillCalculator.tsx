"use client";

import { useState, useMemo, useId } from "react";
import { Calculator, ShieldCheck } from "lucide-react";
import s from "./GoldBillCalculator.module.css";

type Props = {
  initialGoldRate24K?: number;
  initialSilverRateKg?: number;
  cityName?: string;
};

export default function GoldBillCalculator({
  initialGoldRate24K = 116000,
  initialSilverRateKg = 141000,
  cityName = "India",
}: Props) {
  const id = useId();
  const [metal, setMetal] = useState<"GOLD" | "SILVER">("GOLD");
  const [karat, setKarat] = useState<"24K" | "22K" | "18K">("22K");
  const [silverType, setSilverType] = useState<"999" | "925">("999");
  const [weight, setWeight] = useState<number>(10);
  const [makingType, setMakingType] = useState<"PERCENT" | "FIXED">("PERCENT");
  const [makingPct, setMakingPct] = useState<number>(12);
  const [makingFixed, setMakingFixed] = useState<number>(450);

  // Derive per-gram base rate
  const ratePerGram = useMemo(() => {
    if (metal === "GOLD") {
      const p24kPerGram = initialGoldRate24K / 10;
      if (karat === "24K") return p24kPerGram;
      if (karat === "22K") return Math.round(p24kPerGram * (22 / 24));
      return Math.round(p24kPerGram * (18 / 24));
    } else {
      const pSilverPerGram = initialSilverRateKg / 1000;
      if (silverType === "999") return pSilverPerGram;
      return Math.round(pSilverPerGram * 0.925);
    }
  }, [metal, karat, silverType, initialGoldRate24K, initialSilverRateKg]);

  // Calculations
  const baseMetalCost = Math.round(ratePerGram * (weight || 0));

  const makingCost = useMemo(() => {
    if (metal === "GOLD" && karat === "24K") return 0; // Pure bullion has no jewellery making
    if (makingType === "PERCENT") {
      return Math.round(baseMetalCost * (makingPct / 100));
    }
    return Math.round((weight || 0) * makingFixed);
  }, [metal, karat, makingType, makingPct, makingFixed, baseMetalCost, weight]);

  const gstMetal = Math.round(baseMetalCost * 0.03); // 3% on raw metal
  const gstMaking = Math.round(makingCost * 0.05);   // 5% on making job work
  const totalGst = gstMetal + gstMaking;
  const grandTotal = baseMetalCost + makingCost + totalGst;

  return (
    <div className={s.calc}>
      <div className={s.head}>
        <div>
          <h3>
            <Calculator className="h-5 w-5 text-ink" aria-hidden="true" />
            Jewellery Bill & Making Charges Calculator ({cityName})
          </h3>
          <p>
            Cross-verify your jeweller&apos;s invoice: Pure metal value + Making charges + 3% GST.
          </p>
        </div>
        <div className={s.seg} role="group" aria-label="Metal">
          <button type="button" aria-pressed={metal === "GOLD"} onClick={() => setMetal("GOLD")}>
            Gold (24K/22K)
          </button>
          <button type="button" aria-pressed={metal === "SILVER"} onClick={() => setMetal("SILVER")}>
            Silver (999/925)
          </button>
        </div>
      </div>

      <div className={s.grid}>
        {/* Input Controls */}
        <div className={s.fields}>
          {metal === "GOLD" ? (
            <div role="group" aria-labelledby={`${id}-purity`}>
              <span id={`${id}-purity`} className={s.lab}>Select Purity</span>
              <div className={s.opts}>
                {[
                  { k: "22K", l: "22K (916)", d: "Jewellery standard" },
                  { k: "24K", l: "24K (999)", d: "Pure coin/bar" },
                  { k: "18K", l: "18K (750)", d: "Diamond jewellery" },
                ].map((item) => (
                  <button
                    key={item.k}
                    type="button"
                    className={s.opt}
                    aria-pressed={karat === item.k}
                    onClick={() => setKarat(item.k as "24K" | "22K" | "18K")}
                  >
                    <b>{item.l}</b>
                    <small>{item.d}</small>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div role="group" aria-labelledby={`${id}-grade`}>
              <span id={`${id}-grade`} className={s.lab}>Select Silver Grade</span>
              <div className={`${s.opts} ${s.two}`}>
                {[
                  { k: "999", l: "999 Fine Silver", d: "Pure bullion / coins" },
                  { k: "925", l: "925 Sterling Silver", d: "Silver jewellery / utensils" },
                ].map((item) => (
                  <button
                    key={item.k}
                    type="button"
                    className={s.opt}
                    aria-pressed={silverType === item.k}
                    onClick={() => setSilverType(item.k as "999" | "925")}
                  >
                    <b>{item.l}</b>
                    <small>{item.d}</small>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Weight Input */}
          <div>
            <div className={s.labRow}>
              <label htmlFor={`${id}-w`} className={s.lab}>Weight (Grams)</label>
              <b>₹{ratePerGram.toLocaleString("en-IN")}/g</b>
            </div>
            <div className={s.input}>
              <input
                id={`${id}-w`}
                type="number"
                inputMode="decimal"
                min="0.1"
                step="0.1"
                value={weight || ""}
                onChange={(e) => setWeight(parseFloat(e.target.value) || 0)}
                placeholder="Enter weight in grams..."
              />
              <span className={s.unit}>grams</span>
            </div>
            <div className={s.quick}>
              {[1, 5, 8, 10, 50, 100].map((g) => (
                <button key={g} type="button" onClick={() => setWeight(g)}>
                  {g === 8 ? "8g (1 Pavan)" : `${g}g`}
                </button>
              ))}
            </div>
          </div>

          {/* Making Charges */}
          {karat !== "24K" && (
            <div>
              <div className={s.labRow}>
                <span className={s.lab}>Making Charges (Jeweller Workmanship)</span>
                <div className={s.mini} role="group" aria-label="Making charge type">
                  <button type="button" aria-pressed={makingType === "PERCENT"} onClick={() => setMakingType("PERCENT")}>
                    Percentage %
                  </button>
                  <button type="button" aria-pressed={makingType === "FIXED"} onClick={() => setMakingType("FIXED")}>
                    ₹ per gram
                  </button>
                </div>
              </div>

              {makingType === "PERCENT" ? (
                <div>
                  <div className={s.rateLine}>
                    <span>Rate: {makingPct}%</span>
                    <span>Standard branded: 12% to 16%</span>
                  </div>
                  <input
                    type="range"
                    className={s.range}
                    aria-label="Making charge percentage"
                    min="3"
                    max="25"
                    step="1"
                    value={makingPct}
                    onChange={(e) => setMakingPct(parseInt(e.target.value))}
                    style={{ ["--range-fill" as string]: `${Math.max(0, Math.min(100, ((makingPct - 3) / 22) * 100))}%` }}
                  />
                </div>
              ) : (
                <div className={`${s.input} ${s.rs}`}>
                  <span className={s.rsMark}>₹</span>
                  <input
                    type="number"
                    inputMode="numeric"
                    aria-label="Making charge per gram"
                    value={makingFixed || ""}
                    onChange={(e) => setMakingFixed(parseInt(e.target.value) || 0)}
                    placeholder="Making charge per gram..."
                  />
                  <span className={s.unit}>/gram</span>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Invoice Summary Card */}
        <div className={s.bill} aria-live="polite">
          <header>
            <span>Estimated Invoice</span>
            <span>BIS Hallmarked</span>
          </header>

          <div className={s.lines}>
            <div>
                <span>Pure Metal ({weight}g @ ₹{ratePerGram.toLocaleString("en-IN")})</span>
              <b>₹{baseMetalCost.toLocaleString("en-IN")}</b>
              </div>

              {karat !== "24K" && (
              <div>
                  <span>Making Charges ({makingType === "PERCENT" ? `${makingPct}%` : `₹${makingFixed}/g`})</span>
                <b>₹{makingCost.toLocaleString("en-IN")}</b>
                </div>
              )}

            <div>
                <span>3% GST on Metal</span>
              <b>₹{gstMetal.toLocaleString("en-IN")}</b>
              </div>

              {makingCost > 0 && (
              <div>
                  <span>5% GST on Making Charges</span>
                <b>₹{gstMaking.toLocaleString("en-IN")}</b>
                </div>
              )}
            </div>

          <div className={s.totalRow}>
            <div>
              <p className={s.cap}>Total Payable</p>
              <p className={s.ok}>All taxes &amp; billing included</p>
            </div>
            <p className={s.grand}>₹{grandTotal.toLocaleString("en-IN")}</p>
          </div>

          <div className={s.alert}>
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              <span>
                <strong>Buyer Alert:</strong> Mandatory 6-digit alphanumeric <strong>HUID laser code</strong> must match on your physical jewellery and GST bill. Verify it on the free <strong>BIS CARE</strong> app.
              </span>
            </div>
          </div>
        </div>
      </div>
  );
}
