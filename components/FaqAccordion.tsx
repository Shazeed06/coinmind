import { ReactNode } from "react";
import { ChevronDown } from "lucide-react";

export interface FaqAccordionItem {
  q: string;
  a: ReactNode;
}

interface FaqAccordionProps {
  items: FaqAccordionItem[];
  variant?: "default" | "bleep";
  openFirst?: boolean;
  openCount?: number;
  className?: string;
}

export default function FaqAccordion({
  items,
  variant = "default",
  openFirst = true,
  openCount,
  className = "",
}: FaqAccordionProps) {
  if (!items.length) return null;

  const initialOpen = openCount ?? (openFirst ? 1 : 0);
  const cardTone =
    variant === "bleep"
      ? "border-[#d7e7f0] bg-white hover:border-brand/45 open:border-brand/55 open:shadow-[0_2px_10px_rgba(20,125,168,0.06)]"
      : "border-line bg-card hover:border-brand/45 open:border-brand/55 open:shadow-[0_2px_10px_rgba(20,125,168,0.06)]";

  const dividerTone =
    variant === "bleep" ? "border-[#e6f0f6]" : "border-line/70";

  return (
    <div className={`faq-accordion not-prose space-y-3 ${className}`}>
      {items.map((item, i) => (
        <details
          key={`${i}-${item.q}`}
          open={i < initialOpen}
          className={`group overflow-hidden rounded-xl border transition-colors duration-150 ${cardTone}`}
        >
          <summary className="flex w-full cursor-pointer list-none items-start justify-between gap-4 px-5 py-4 text-left select-none [&::-webkit-details-marker]:hidden">
            <span className="text-[15.5px] sm:text-base font-semibold leading-snug text-ink transition-colors group-hover:text-brand">
              {item.q}
            </span>
            <span
              aria-hidden="true"
              className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-paper-2 text-ink-soft transition-all duration-200 group-hover:bg-brand/10 group-hover:text-brand group-open:rotate-180 group-open:bg-brand group-open:text-white"
            >
              <ChevronDown className="h-3.5 w-3.5" />
            </span>
          </summary>
          <div
            className={`border-t ${dividerTone} px-5 pb-4 pt-3.5 text-left text-[15px] leading-[1.7] text-ink-soft`}
          >
            {typeof item.a === "string" ? (
              <p className="!m-0 !text-left !text-[15px] !leading-[1.7] !text-ink-soft ![hyphens:none]">
                {item.a}
              </p>
            ) : (
              item.a
            )}
          </div>
        </details>
      ))}
    </div>
  );
}
