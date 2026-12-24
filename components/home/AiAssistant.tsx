import Link from "next/link";
import s from "./home.module.css";

const CHAT = [
  { me: true, text: "How much SIP do I need for ₹1 crore in 20 years?" },
  { me: false, text: "About ₹10,000 a month if returns average 12% a year. If you raise the SIP by 10% every year, you can start at about ₹5,000. Returns are not guaranteed." },
  { me: true, text: "Which tax regime saves more for ₹15 lakh salary?" },
];

export default function AiAssistant() {
  return (
    <section className={s.wrap}>
      <div className={s.ai}>
        <div className={s.two}>
          <div>
            <p className={s.kicker}>AI Assistant</p>
            <h2 className={s.h2}>Ask a money question</h2>
            <p className={s.sub}>Get a plain answer from our AI assistant. AI can make mistakes, so check important figures with a calculator or an official source.</p>
            <p><Link href="/ai-assistant" className={s.btn}>Ask Your Question</Link></p>
          </div>
          <div className={s.chat}>
            {CHAT.map((m) => <p key={m.text} className={m.me ? s.me : s.bot}>{m.text}</p>)}
          </div>
        </div>
              </div>
    </section>
  );
}
