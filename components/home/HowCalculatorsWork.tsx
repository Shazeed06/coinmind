import Coin from "./Coin";
import { calculators, posts } from "@/lib/data";
import s from "./home.module.css";

const CALC_COUNT = calculators.filter((c) => c.live).length;
const STATS = [
  { n: `${CALC_COUNT}+`, l: "Free calculators" },
  { n: `${posts.length}+`, l: "In-depth guides" },
  { n: "FY 2026-27", l: "Tax rules in use" },
];

const STEPS = [
  { n: "01", title: "Pick a calculator", desc: "Choose salary, income tax, SIP, EMI, FD, PPF and more." },
  { n: "02", title: "Enter your numbers", desc: "Type your amounts, rates and years. Common Indian values are filled in for you." },
  { n: "03", title: "See the working", desc: "Get the answer with a breakup and the formula, so you can check it yourself." },
];

export default function HowCalculatorsWork() {
  return (
    <>
      <section className={`${s.wrap} ${s.sec}`}>
        <div className={s.split}>
          <p className={s.say}>The numbers you type into a calculator stay in your browser.</p>
          <Coin small />
          </div>
        <ul className={s.nums}>
          {STATS.map((x) => <li key={x.l}><b>{x.n}</b><span>{x.l}</span></li>)}
        </ul>
      </section>
      <section className={`${s.wrap} ${s.sec}`}>
        <div className={s.mid}>
          <p className={s.kicker}>How it works</p>
          <h2 className={s.h2}>Three steps to an answer</h2>
          <p className={s.sub}>You do not need to know finance to use them.</p>
        </div>
        <ol className={s.stack}>
          {STEPS.map((step, i) => (
            <li key={step.n} style={{ "--i": i } as React.CSSProperties}>
              <article>
                <b aria-hidden="true">{step.n}</b>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </article>
            </li>
        ))}
        </ol>
      </section>
    </>
  );
}
