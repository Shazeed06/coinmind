"use client";

import { useRef, useState, useEffect } from "react";
import { IconArrow, IconSparkle } from "@/components/icons";
import { trackEvent } from "@/lib/analytics";
import s from "./AiMoneyChat.module.css";

type Msg = { role: "user" | "assistant"; content: string };

const STARTERS = [
  "How much SIP to reach ₹1 crore in 15 years?",
  "New vs old tax regime: which is better for me?",
  "How do I start investing with ₹5,000 a month?",
  "Best free AI tools for students?",
];

export default function AiMoneyChat() {
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (messages.length) scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, loading]);

  async function send(text: string) {
    const q = text.trim();
    if (!q || loading) return;
    trackEvent("ai_prompt_sent", { length: q.length });
    const next = [...messages, { role: "user" as const, content: q }];
    setMessages(next);
    setInput("");
    setLoading(true);
    try {
      const res = await fetch("/api/ai-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next }),
      });
      const data = await res.json();
      setMessages([
        ...next,
        { role: "assistant", content: data.reply || "Sorry, please try again." },
      ]);
    } catch {
      setMessages([
        ...next,
        { role: "assistant", content: "Network issue. Please try again." },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className={s.chat}>
      <div className={s.top}>
        <span className={s.dot} aria-hidden="true" />
        <span>CoinMind AI</span>
      </div>

      {/* Messages */}
      <div ref={scrollRef} className={s.log} role="log" aria-live="polite">
        {messages.length === 0 && (
          <div className={s.empty}>
            <span className={s.spark}>
              <IconSparkle className="h-7 w-7" />
            </span>
            <h2>Ask me anything about money & AI</h2>
            <p>
              Free, instant answers on investing, taxes, saving and AI tools. Try
              one of these:
            </p>
            <div className={s.starters}>
              {STARTERS.map((st) => (
                <button key={st} type="button" onClick={() => send(st)} className={s.starter}>
                  {st}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((m, i) => (
          <div key={i} className={`${s.row} ${m.role === "user" ? s.me : s.ai}`}>
            <div className={s.bubble}>{m.content}</div>
          </div>
        ))}

        {loading && (
          <div className={`${s.row} ${s.ai}`}>
            <div className={s.bubble} aria-label="Typing">
              <span className={s.typing}><i /><i /><i /></span>
            </div>
          </div>
        )}
      </div>

      {/* Input */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          send(input);
        }}
        className={s.form}
      >
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              send(input);
            }
          }}
          rows={1}
          aria-label="Your question"
          placeholder="Ask about SIP, tax, budgeting, AI tools…"
          className={s.input}
        />
        <button type="submit" disabled={loading || !input.trim()} className={s.send} aria-label="Send">
          <IconArrow className="h-5 w-5" />
        </button>
      </form>

      <p className={s.foot}>
        Educational information, not personalised financial advice. Verify figures
        before acting.
      </p>
    </div>
  );
}
