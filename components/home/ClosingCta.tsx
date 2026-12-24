import Link from "next/link";
import s from "./home.module.css";

export default function ClosingCta() {
  return (
    <section className={s.wrap} style={{ paddingBottom: 24 }}>
      <div className={s.end}>
        <h2 className={s.h2}>Start with one number</h2>
        <p>Enter your CTC and see what reaches your bank account each month. It is free and needs no sign-up.</p>
        <div className={s.acts}>
          <Link href="/calculators/take-home-salary" className={s.btn}>Check my in-hand salary</Link>
          <Link href="/calculators" className={s.textLink}>See all calculators</Link>
        </div>
      </div>
    </section>
  );
}
