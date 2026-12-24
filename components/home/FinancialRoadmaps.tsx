import Link from "next/link";
import Tabs from "./Tabs";
import s from "./home.module.css";

const ROADMAPS = [
  {
    title: "For Starters",
    caption: "Your first salary or first savings",
    items: [
      { label: "Build an Emergency Fund", href: "/blog/emergency-fund-guide" },
      { label: "Start Your First SIP", href: "/calculators/sip" },
      { label: "Understand Your Salary", href: "/calculators/take-home-salary" },
    ],
  },
  {
    title: "For Growing",
    caption: "You save every month and want it to grow",
    items: [
      { label: "Compare SIP and FD", href: "/comparisons/sip-vs-fd" },
      { label: "Plan Your Retirement", href: "/calculators/retirement" },
      { label: "Step-Up Your SIP", href: "/calculators/step-up-sip" },
    ],
  },
  {
    title: "For Retirement",
    caption: "Plan a monthly income after work",
    items: [
      { label: "NPS Calculator", href: "/calculators/nps" },
      { label: "EPF Maturity", href: "/calculators/epf" },
      { label: "SWP Plan", href: "/calculators/swp" },
    ],
  },
  {
    title: "For Advanced",
    caption: "Work out returns and goals in detail",
    items: [
      { label: "CAGR Calculator", href: "/calculators/cagr" },
      { label: "Goal SIP Planning", href: "/calculators/goal-sip" },
      { label: "Compound Interest", href: "/calculators/compound-interest" },
    ],
  },
];

export default function FinancialRoadmaps() {
  return (
    <section className={`${s.wrap} ${s.sec}`}>
      <div className={s.mid}>
        <p className={s.kicker}>Journeys</p>
        <h2 className={s.h2}>Not sure where to start?</h2>
        <p className={s.sub}>Pick the stage that fits you and open the right tool.</p>
      </div>
      <Tabs
        label="Life stage"
        listClass={s.seg}
        tabs={ROADMAPS.map((r) => r.title)}
        panels={ROADMAPS.map((r) => (
          <div key={r.title} className={s.road}>
            <h3>{r.title}</h3>
            <p>{r.caption}</p>
            <ul>
              {r.items.map((item) => (
                <li key={item.label}>
                  <Link href={item.href}>{item.label}<span aria-hidden="true">→</span></Link>
                </li>
              ))}
            </ul>
            <p>Explore more in <Link href="/calculators" className={s.textLink}>Calculators</Link></p>
          </div>
        ))}
      />
    </section>
  );
}
