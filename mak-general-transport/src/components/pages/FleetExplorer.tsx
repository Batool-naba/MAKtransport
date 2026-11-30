"use client";
import { useId, useRef, useState } from "react";
import { Button, GlassCard } from "@/components/ui";
import { cn } from "@/lib/utils";
import type { FleetVariant } from "@/data/fleet";
import { FleetViewer } from "./FleetViewer";

export type FleetTab = {
  id: string; variant: FleetVariant; title: string; summary: string;
  specs: { label: string; value: string }[]; pending: boolean; serviceSlug?: string;
};

export function FleetExplorer({
  tabs, tabsLabel, specsTitle, noSpecs, illustrative, quoteLabel, pendingLabel,
}: {
  tabs: FleetTab[]; tabsLabel: string; specsTitle: string; noSpecs: string; illustrative: string;
  quoteLabel: string; pendingLabel: string;
}) {
  const uid = useId();
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const cur = tabs[active];

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const dir = typeof document !== "undefined" && document.dir === "rtl" ? -1 : 1;
    const to = e.key === "ArrowRight" ? i + dir : e.key === "ArrowLeft" ? i - dir
      : e.key === "Home" ? 0 : e.key === "End" ? tabs.length - 1 : null;
    if (to === null) return;
    e.preventDefault();
    const n = (to + tabs.length) % tabs.length;
    setActive(n);
    refs.current[n]?.focus();
  };

  return (
    <div>
      <div role="tablist" aria-label={tabsLabel} className="flex flex-wrap gap-2">
        {tabs.map((t, i) => (
          <button
            key={t.id} ref={(el) => { refs.current[i] = el; }} role="tab" type="button"
            id={`${uid}-t${i}`} aria-selected={i === active} aria-controls={`${uid}-p`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)} onKeyDown={(e) => onKey(e, i)}
            className={cn("min-h-11 rounded-full border px-5 text-sm font-semibold transition-colors",
              i === active ? "border-[#087c41] bg-[#087c41] text-white" : "border-[#dce5df] bg-white text-[#101820] hover:border-[#087c41]")}
          >
            {t.title}
          </button>
        ))}
      </div>

      <div id={`${uid}-p`} role="tabpanel" aria-labelledby={`${uid}-t${active}`} className="mt-6 grid items-start gap-6 lg:grid-cols-[1.3fr_1fr]">
        <div className="min-w-0">
          <FleetViewer key={cur.id} variant={cur.variant} title={cur.title} note={illustrative} />
          <p className="mt-3 text-sm text-[#52645b]">{illustrative}</p>
        </div>
        <GlassCard variant="light">
          <h3 className="text-2xl font-bold text-[#101820]">{cur.title}</h3>
          {cur.pending && <p className="mt-2 inline-block rounded-full border border-dashed border-[#c71924]/50 bg-[#c71924]/10 px-3 py-1 text-xs font-semibold text-[#a5121b]">{pendingLabel}</p>}
          <p className="mt-3 leading-relaxed text-[#34443c]">{cur.summary}</p>
          <h4 className="mt-6 text-sm font-bold uppercase tracking-wider text-[#52645b] rtl:tracking-normal">{specsTitle}</h4>
          {cur.specs.length ? (
            <dl className="mt-2 divide-y divide-[#dce5df]">
              {cur.specs.map((s) => (
                <div key={s.label} className="flex justify-between gap-4 py-2">
                  <dt className="text-[#52645b]">{s.label}</dt><dd className="font-semibold text-[#101820]">{s.value}</dd>
                </div>
              ))}
            </dl>
          ) : <p className="mt-2 leading-relaxed text-[#52645b]">{noSpecs}</p>}
          <Button href={cur.serviceSlug ? `/quote?service=${cur.serviceSlug}` : "/quote"} variant="cta" className="mt-6">{quoteLabel}</Button>
        </GlassCard>
      </div>
    </div>
  );
}
