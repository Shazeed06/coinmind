// Effect of the EPF wage ceiling rising from ₹15,000 to ₹25,000 a month on
// 17 September 2026 (S.O. 5109(E)). Rules follow the EPFO FAQ of 24 September 2026:
// - wages up to the ceiling: EPF and EPS membership is compulsory
// - wages above it: contributions may be limited to the ceiling, unless the
//   member already pays on higher wages, which the new ceiling does not reduce.
import { EPF_WAGE_CEILING } from "./pseo-inhand";

export const OLD_EPF_WAGE_CEILING = 15000;
const RATE = 0.12;

/** How PF was paid before the change. */
export type PfBefore = "capped" | "none" | "full";

export function pfCeilingChange(wages: number, before: PfBefore, employerShareInsideCtc: boolean) {
  const share = (w: number) => Math.round(w * RATE);
  const oldPf = before === "none" ? 0 : share(before === "full" ? wages : Math.min(wages, OLD_EPF_WAGE_CEILING));
  const compulsory = wages <= EPF_WAGE_CEILING;
  const newPf =
    before === "full"
      ? share(wages)
      : before === "none" && !compulsory
        ? 0
        : share(Math.min(wages, EPF_WAGE_CEILING));
  const extra = newPf - oldPf;

  let note: string;
  if (before === "full")
    note =
      extra === 0 && wages > OLD_EPF_WAGE_CEILING && compulsory
        ? "Your deduction stays the same. If you were not in the pension scheme (EPS), you join it now, and part of your employer's share moves there."
        : "Your deduction stays the same. The higher ceiling does not cut PF that is already paid on a higher basic.";
  else if (before === "none" && !compulsory)
    note = "PF is not compulsory above ₹25,000 of basic plus DA. You can still join if your employer agrees.";
  else if (before === "none")
    note = "At this pay, PF, pension (EPS) and insurance (EDLI) are now compulsory. Your employer has to enrol you.";
  else if (extra === 0) note = "Your basic is within the old ceiling, so nothing changes for you.";
  else note = "The extra money goes to your PF account and pension, not to your employer.";

  return {
    before: { employee: oldPf, employer: oldPf },
    after: { employee: newPf, employer: newPf },
    extraSaved: extra * 2,
    // 0 - x avoids showing negative zero.
    takeHomeChange: 0 - extra * (employerShareInsideCtc ? 2 : 1),
    note,
  };
}
