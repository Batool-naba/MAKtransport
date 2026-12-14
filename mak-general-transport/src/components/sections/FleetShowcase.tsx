"use client";
import { useCallback, useRef, useState, type KeyboardEvent } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui";
import { VehiclePhoto } from "@/components/pages/VehiclePhoto";

export type ShowcaseItem = {
  id: string; src: string; fit: "contain" | "cover"; quote: string;
  tab: string; title: string; text?: string; uses: string[];
};

export function FleetShowcase({ items }: { items: ShowcaseItem[] }) {
  const t = useTranslations("home.fleet");
  const [id, setId] = useState<string>(items[0]?.id ?? "");
  const tabs = useRef<Array<HTMLButtonElement | null>>([]);

  const onKey = useCallback((e: KeyboardEvent, i: number) => {
    const n = items.length;
    const rtl = document.documentElement.dir === "rtl";
    let next = i;
    if (e.key === "ArrowRight") next = (i + (rtl ? -1 : 1) + n) % n;
    else if (e.key === "ArrowLeft") next = (i + (rtl ? 1 : -1) + n) % n;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = n - 1;
    else return;
    e.preventDefault();
    setId(items[next].id);
    tabs.current[next]?.focus();
  }, [items]);


  const cur = items.find((v) => v.id === id) ?? items[0];
  if (!cur) return null;

  return (
    <div>
      <div role="tablist" aria-label={t("tablistLabel")} className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-2 [scrollbar-width:none]">
        {items.map((v, i) => {
          const on = v.id === id;
          return (
            <button
              key={v.id}
              ref={(el) => { tabs.current[i] = el; }}
              role="tab"
              id={`fleet-tab-${v.id}`}
              aria-selected={on}
              aria-controls="fleet-panel"
              tabIndex={on ? 0 : -1}
              onClick={() => setId(v.id)}
              onKeyDown={(e) => onKey(e, i)}
              className={`min-h-11 shrink-0 rounded-full border px-5 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                on ? "border-green-400 bg-green-500 text-white shadow-[0_8px_24px_rgba(8,124,65,.4)]" : "border-white/20 bg-white/5 text-white/80 hover:bg-white/15"
              }`}
            >
              {v.tab}
            </button>
          );
        })}
      </div>

      <div id="fleet-panel" role="tabpanel" aria-labelledby={`fleet-tab-${id}`} tabIndex={0} className="mt-6 grid gap-6 outline-none lg:grid-cols-[1.4fr_1fr]">
        <div className="min-w-0 overflow-hidden rounded-3xl border border-white/10">
          <VehiclePhoto key={id} v={cur} alt={cur.title} sizes="(min-width:1024px) 55vw, 100vw" className="aspect-[4/3] sm:aspect-[16/10] lg:h-[520px] lg:aspect-auto" />
        </div>
        <div className="glass-dark min-w-0 p-6 sm:p-8" aria-live="polite">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-green-400 rtl:text-sm rtl:tracking-normal">{t("specTitle")}</p>
          <h3 className="mt-2 font-display text-2xl font-bold text-white">{cur.title}</h3>
          {cur.text && <p className="mt-3 leading-relaxed text-white/80">{cur.text}</p>}
          <ul className="mt-5 space-y-2">
            {cur.uses.map((u) => (
              <li key={u} className="flex items-start gap-2 text-white/90">
                <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-green-400" />
                {u}
              </li>
            ))}
          </ul>
          <div className="mt-6 rounded-2xl border border-dashed border-white/25 bg-white/5 p-4">
            <p className="text-sm font-semibold text-white">{t("specNote")}</p>
            <p className="mt-1 text-sm text-white/70">{t("specNoteText")}</p>
          </div>
          <Button href={cur.quote ? `/quote?service=${cur.quote}` : "/quote"} variant="cta" className="mt-6">
            {t("ask")}
          </Button>
        </div>
      </div>
    </div>
  );
}
