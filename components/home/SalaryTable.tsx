import Link from "next/link";
import { formatCurrency } from "@/lib/format";
import { computeInHand, lpaLabel, lpaSlug } from "@/lib/pseo-inhand";
import s from "./home.module.css";

// The CTCs people search for most, with figures from the salary calculator.
const POPULAR_LPA = [3, 3.5, 4, 4.5, 5, 6, 7, 8, 9, 10, 12, 15];

export default function SalaryTable() {
  return (
    <section className={`${s.wrap} ${s.sec}`} aria-labelledby="salary-title">
      <div className={s.mid}>
        <p className={s.kicker}>Salary</p>
        <h2 id="salary-title" className={s.h2}>In-hand salary by CTC</h2>
        <p className={s.sub}>
          Monthly in-hand pay for FY 2026-27 under the new tax regime, with basic at 50% of CTC and PF on
          full basic. Pick your package to see every deduction.
        </p>
      </div>
      <ul className={s.pay}>
        {POPULAR_LPA.map((lpa) => (
          <li key={lpa}>
            <Link href={`/in-hand-salary/${lpaSlug(lpa)}`}>
              <span>{lpaLabel(lpa)}</span>
              <b>{formatCurrency(computeInHand(lpa).monthly)}</b>
              <small>in hand a month</small>
            </Link>
          </li>
        ))}
      </ul>
      <p className={s.payMore}>
        <Link href="/calculators/take-home-salary" className={s.btn}>Use my own CTC</Link>
      </p>
    </section>
  );
}
