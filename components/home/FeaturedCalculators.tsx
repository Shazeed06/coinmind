import Link from "next/link";
import CalcIcon from "@/components/CalcIcon";
import { calculators } from "@/lib/data";
import RailControls from "./RailControls";
import s from "./home.module.css";

const liveCount = calculators.filter((c) => c.live).length;

// A hand-picked set of the highest-intent calculators.
const FEATURED: { slug: string; title: string; blurb: string }[] = [
  { slug: "take-home-salary", title: "In-Hand Salary Calculator", blurb: "Turn your CTC into the amount that reaches your bank each month." },
  { slug: "income-tax", title: "Income Tax Calculator", blurb: "Compare the new and old regimes for FY 2026-27." },
  { slug: "sip", title: "SIP Calculator", blurb: "See what a monthly mutual fund SIP could grow to." },
  { slug: "crorepati-calculator", title: "Crorepati Calculator", blurb: "Find the monthly SIP needed to reach ₹1 crore." },
  { slug: "zero-tax-salary", title: "Zero Tax Salary Calculator", blurb: "See how a salary up to ₹12.75 lakh can be tax-free." },
  { slug: "youtube-earnings", title: "YouTube Earnings Calculator", blurb: "Estimate income in rupees from views and RPM." },
  { slug: "emi", title: "EMI Calculator", blurb: "Monthly payment for home, car and personal loans." },
  { slug: "fd", title: "FD Calculator", blurb: "Work out fixed deposit interest and maturity value." },
  { slug: "ppf", title: "PPF Calculator", blurb: "See your PPF balance at the end of 15 years." },
  { slug: "retirement", title: "Retirement Calculator", blurb: "Estimate how much you need to save to retire." },
];

export default function FeaturedCalculators() {
  return (
    <section className={s.sec}>
      <div className={`${s.wrap} ${s.mid}`}>
        <p className={s.kicker}>Calculators</p>
        <h2 className={s.h2}>Popular financial calculators</h2>
        <p className={s.sub}>Enter your numbers and see the result, the formula and the yearly breakup.</p>
      </div>
      <ul className={s.rail} id="calcrail" tabIndex={0} aria-label="Popular calculators">
        {FEATURED.map(({ slug, title, blurb }) => (
          <li key={slug}>
            <Link href={`/calculators/${slug}`} className={s.card}>
              <span><CalcIcon slug={slug} size={128} /></span>
              <h3>{title}</h3>
              <p>{blurb}</p>
              <span className={s.open}>Open calculator <i aria-hidden="true">→</i></span>
          </Link>
          </li>
        ))}
      </ul>
      <div className={`${s.wrap} ${s.ctrl}`}>
        <Link href="/calculators" className={s.textLink}>Browse all {liveCount} calculators</Link>
        <RailControls target="calcrail" />
      </div>
    </section>
  );
}
