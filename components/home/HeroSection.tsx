import Link from "next/link";
import HeroGold from "./HeroGold";
import SipDial from "./SipDial";
import s from "./home.module.css";
import h from "./hero.module.css";

// The highest-intent pages, as quick jumps under the hero.
const QUICK = [
  { label: "In-hand salary", href: "/calculators/take-home-salary" },
  { label: "Income tax FY 2026-27", href: "/calculators/income-tax" },
  { label: "SIP calculator", href: "/calculators/sip" },
  { label: "EMI calculator", href: "/calculators/emi" },
  { label: "Upcoming IPOs", href: "/ipos/upcoming-ipo" },
  { label: "IPO allotment status", href: "/ipos/ipo-allotment-status" },
  { label: "Gold rate today", href: "/gold-rate" },
  { label: "YouTube earnings", href: "/calculators/youtube-earnings" },
  { label: "Days between dates", href: "/calculators/date-difference-calculator" },
];

export default function HeroSection() {
  return (
    <>
      <section className={h.hero} data-no-reveal>
        <HeroGold>
          <p className={h.badge}>Free · No sign-up · Made for India</p>
          <h1>
            <span>Free financial</span>{" "}
            <span>calculators</span>{" "}
            <span className={h.gold}>for India</span>
        </h1>
          <p className={h.lead}>
          Work out your in-hand salary, income tax for FY 2026-27, SIP returns and loan EMI. Every calculator shows how it got the answer.
        </p>
          {/* A plain GET form, so search works without client JavaScript. */}
          <form action="/search" method="GET" role="search" className={h.find}>
            <label htmlFor="hero-search" className="sr-only">Search calculators, guides and tools</label>
            <input id="hero-search" name="q" type="search" placeholder="Try: salary, home loan, income tax" />
            <button type="submit">Search</button>
        </form>
          <div className={h.acts}>
            <Link href="/calculators" className={s.btn}>Explore all calculators</Link>
            <Link href="/blog" className={s.textLink}>Read guides</Link>
        </div>
        </HeroGold>
      </section>
      <p className={`${s.wrap} ${h.popular}`}>
        <b>Popular:</b>
        {QUICK.map((q) => <Link key={q.label} href={q.href}>{q.label}</Link>)}
        </p>
      <section className={`${s.wrap} ${s.sec}`} aria-label="SIP estimate">
        <SipDial />
    </section>
    </>
  );
}
