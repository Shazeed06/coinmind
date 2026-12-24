import Link from "next/link";
import Tabs from "./Tabs";
import s from "./home.module.css";

const COMPARISONS = [
  { a: "SIP", b: "Lumpsum", desc: "Invest a little each month, or all at once. A SIP lowers the risk of buying at a high.", href: "/comparisons/sip-vs-lumpsum" },
  { a: "New Tax Regime", b: "Old Tax Regime", desc: "Lower rates with few deductions, or higher rates with 80C and HRA.", href: "/comparisons/old-vs-new-tax-regime" },
  { a: "FD", b: "Debt Funds", desc: "A fixed rate, or a return that moves with the market. Both are usually taxed at your slab rate.", href: "/comparisons/fd-vs-debt-mutual-fund" },
  { a: "Flat SIP", b: "Step-Up SIP", desc: "Pay the same amount each month, or raise it every year as your salary grows.", href: "/calculators/step-up-sip" },
  { a: "NPS", b: "PPF", desc: "A market-linked pension, or government-backed savings at a set rate.", href: "/comparisons/ppf-vs-nps" },
  { a: "Buy", b: "Rent", desc: "Own the home and pay an EMI, or rent and invest the difference.", href: "/calculators/rent-vs-buy" },
];

export default function ComparisonHub() {
  return (
    <section className={`${s.wrap} ${s.sec}`}>
      <div className={s.mid}>
        <p className={s.kicker}>Comparisons</p>
        <h2 className={s.h2}>Compare before you choose</h2>
        <p className={s.sub}>Returns, tax, risk and lock-in, side by side.</p>
      </div>
      <Tabs
        label="Choose a comparison"
        wrapClass={s.vs}
        listClass={s.vlist}
        tabs={COMPARISONS.map((c) => `${c.a} vs ${c.b}`)}
        panels={COMPARISONS.map((c) => (
          <div key={c.href} className={s.bout}>
            <h3 className={s.pair}>
              <span className={s.half}>{c.a}</span>{" "}
              <span className={s.badge}>vs</span>{" "}
              <span className={s.half}>{c.b}</span>
            </h3>
            <div className={s.vfoot}>
              <p>{c.desc}</p>
              <Link href={c.href} className={s.btn}>Compare →</Link>
            </div>
          </div>
        ))}
      />
    </section>
  );
}
