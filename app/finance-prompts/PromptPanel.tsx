"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import s from "./prompts.module.css";

// Dark prompt panel with a pill copy button. Text is passed in unchanged.
export default function PromptPanel({ label, prompt }: { label?: string; prompt: string }) {
  const [done, setDone] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(prompt);
    } catch {
      const t = document.createElement("textarea");
      t.value = prompt;
      document.body.appendChild(t);
      t.select();
      document.execCommand("copy");
      t.remove();
    }
    setDone(true);
    setTimeout(() => setDone(false), 2000);
  }

  return (
    <figure className={s.prompt}>
      <figcaption className={s.promptBar}>
        <span><i aria-hidden="true" />{label ?? "Prompt: paste into Claude"}</span>
        <button type="button" className={s.copy} data-done={done} onClick={copy} aria-live="polite">
          {done ? <Check size={16} aria-hidden="true" key="c" /> : <Copy size={16} aria-hidden="true" key="o" />}
          {done ? "Copied" : "Copy"}
        </button>
      </figcaption>
      <pre tabIndex={0}>{prompt}</pre>
    </figure>
  );
}
