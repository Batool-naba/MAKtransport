"use client";
import { useId, useState, type ReactNode } from "react";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";

export type AccordionItem = { id?: string; question: ReactNode; answer: ReactNode };

/** Disclosure accordion (button + region). Arrow/Home/End move between headers. */
export function Accordion({
  items, multiple = false, defaultOpen = [], tone = "light", className,
}: { items: AccordionItem[]; multiple?: boolean; defaultOpen?: number[]; tone?: "light" | "dark"; className?: string }) {
  const uid = useId();
  const [open, setOpen] = useState<number[]>(defaultOpen);
  const toggle = (i: number) =>
    setOpen((o) => (o.includes(i) ? o.filter((x) => x !== i) : multiple ? [...o, i] : [i]));
  const dark = tone === "dark";

  const onKey = (e: React.KeyboardEvent<HTMLButtonElement>, i: number) => {
    const btns = Array.from(e.currentTarget.closest("[data-acc]")!.querySelectorAll<HTMLButtonElement>("button[data-acc-h]"));
    const to = e.key === "ArrowDown" ? (i + 1) % btns.length
      : e.key === "ArrowUp" ? (i - 1 + btns.length) % btns.length
      : e.key === "Home" ? 0 : e.key === "End" ? btns.length - 1 : -1;
    if (to >= 0) { e.preventDefault(); btns[to].focus(); }
  };

  return (
    <div data-acc className={cn("divide-y rounded-2xl border", dark ? "divide-white/10 border-white/15" : "divide-[#dce5df] border-[#dce5df] bg-white", className)}>
      {items.map((it, i) => {
        const isOpen = open.includes(i);
        const hid = `${uid}-h${i}`;
        const pid = `${uid}-p${i}`;
        return (
          <div key={it.id ?? i}>
            <h3>
              <button
                id={hid} data-acc-h type="button" aria-expanded={isOpen} aria-controls={pid}
                onClick={() => toggle(i)} onKeyDown={(e) => onKey(e, i)}
                className={cn("flex min-h-14 w-full items-center justify-between gap-4 px-5 py-4 text-start text-base font-semibold sm:text-lg",
                  dark ? "text-white" : "text-[#101820]")}
              >
                <span>{it.question}</span>
                <Plus aria-hidden className={cn("size-5 shrink-0 transition-transform duration-300", isOpen && "rotate-45", dark ? "text-[#27ba73]" : "text-[#087c41]")} />
              </button>
            </h3>
            <div id={pid} role="region" aria-labelledby={hid}
              className={cn("grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none", isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
              <div className="overflow-hidden" inert={!isOpen}>
                <div className={cn("px-5 pb-5 leading-relaxed", dark ? "text-white/80" : "text-[#34443c]")}>{it.answer}</div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
