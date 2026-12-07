"use client";

import { useState } from "react";
import { Section } from "@/components/ui";
import SectionIntro from "./SectionIntro";
import { ChevronDown } from "lucide-react";
import { FAQS } from "@/lib/faqs";

// Number of FAQs shown before the reader clicks "Show all".
const PREVIEW_COUNT = 5;

export default function FaqSection() {
  const [open, setOpen] = useState<number | null>(0);
  const [showAll, setShowAll] = useState(false);

  // Every FAQ is rendered into the DOM, always. The homepage emits a FAQPage
  // with all of FAQS in it, and Google requires each declared Q and A to have an
  // on-page counterpart in the served HTML. Collapsing the extras with CSS is
  // fine; slicing them out of the array (which is what this used to do) left
  // three structured-data entries with nothing behind them.
  return (
    <Section variant="alt">
      <SectionIntro eyebrow="FAQ" title="Frequently Asked Questions" />
      <p className="body text-text-muted text-center max-w-[720px] mx-auto mb-10">
        Below are the questions we hear most often from users about CoinMind calculators, data accuracy, privacy, and how our tools work. If your question is not listed here, you can ask our free AI assistant for an instant answer.
      </p>
      <div className="max-w-[760px] mx-auto space-y-3" role="region" aria-label="Frequently asked questions">
        {FAQS.map((faq, i) => {
          const isOpen = open === i;
          const id = `faq-${i}`;
          const panelId = `faq-panel-${i}`;
          // Collapsed visually (height and opacity), never unmounted, so the
          // text stays in the served HTML. Collapsed rows are also taken out of
          // the tab order, since an invisible focusable button is a trap.
          const collapsed = i >= PREVIEW_COUNT && !showAll;
          return (
            <div
              key={i}
              className={`overflow-hidden rounded-xl border bg-card transition-all duration-200 ${
                collapsed
                  ? "max-h-0 overflow-hidden opacity-0 pointer-events-none border-transparent !mt-0"
                  : isOpen
                  ? "border-brand/55 shadow-[0_2px_10px_rgba(20,125,168,0.06)]"
                  : "border-line hover:border-brand/45"
              }`}
              aria-hidden={collapsed}
            >
              <button
                id={id}
                onClick={() => setOpen(isOpen ? null : i)}
                tabIndex={collapsed ? -1 : undefined}
                className="group flex w-full items-start justify-between gap-4 px-5 py-4 text-left"
                aria-expanded={isOpen}
                aria-controls={panelId}
              >
                <span className="text-[15.5px] sm:text-base font-semibold leading-snug text-ink transition-colors group-hover:text-brand">
                  {faq.q}
                </span>
                <span
                  aria-hidden="true"
                  className={`mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full transition-all duration-200 ${
                    isOpen
                      ? "rotate-180 bg-brand text-white"
                      : "bg-paper-2 text-ink-soft group-hover:bg-brand/10 group-hover:text-brand"
                  }`}
                >
                  <ChevronDown className="h-3.5 w-3.5" />
                </span>
              </button>
              <div
                id={panelId}
                role="region"
                aria-labelledby={id}
                className={`overflow-hidden transition-all duration-200 ${isOpen ? "max-h-[500px] opacity-100 border-t border-line/70" : "max-h-0 opacity-0"}`}
              >
                <p className="px-5 pb-4 pt-3.5 text-[15px] leading-[1.7] text-ink-soft text-left">{faq.a}</p>
              </div>
            </div>
          );
        })}

        {!showAll && FAQS.length > PREVIEW_COUNT && (
          <div className="mt-8 text-center">
            <button
              onClick={() => setShowAll(true)}
              className="inline-flex items-center gap-2 rounded-pill border border-border px-6 py-3 text-sm font-medium text-text hover:border-brand hover:text-brand transition-colors"
            >
              Show all {FAQS.length} FAQs <ChevronDown className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    </Section>
  );
}
