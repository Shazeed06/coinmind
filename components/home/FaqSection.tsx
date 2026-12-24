import FaqAccordion from "@/components/FaqAccordion";
import { FAQS } from "@/lib/faqs";
import s from "./home.module.css";

// Every FAQ is in the served HTML: the homepage's FAQPage data lists all of them.
export default function FaqSection() {
  return (
    <section className={`${s.wrap} ${s.sec}`}>
      <div className={s.mid}>
        <p className={s.kicker}>FAQ</p>
        <h2 className={s.h2}>Common money questions</h2>
              </div>
      <FaqAccordion items={FAQS.map((f) => ({ q: f.q, a: f.a }))} />
    </section>
  );
}
