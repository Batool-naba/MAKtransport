"use client";
import { useCallback, useRef, useState, type KeyboardEvent } from "react";
import type { FleetViewerHandle, TruckVariant } from "@/components/three";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { RotateCcw, RotateCw, ZoomIn, ZoomOut, Maximize2 } from "lucide-react";
import { Button } from "@/components/ui";
import { FleetCanvasLoader } from "./CanvasLoaders";
import { TruckPoster } from "./TruckPoster";
import { fleetVariants, fleetPhotos, type FleetVariant } from "./data";

const MODEL: Partial<Record<FleetVariant, TruckVariant>> = {
  flatbed: "flatbed-semi", container: "container-semi", box: "box-truck",
};

export function FleetShowcase() {
  const t = useTranslations("home.fleet");
  const [variant, setVariant] = useState<FleetVariant>("prado");
  const viewer = useRef<FleetViewerHandle>(null);
  const tabs = useRef<Array<HTMLButtonElement | null>>([]);

  const onKey = useCallback((e: KeyboardEvent, i: number) => {
    const n = fleetVariants.length;
    const rtl = document.documentElement.dir === "rtl";
    let next = i;
    if (e.key === "ArrowRight") next = (i + (rtl ? -1 : 1) + n) % n;
    else if (e.key === "ArrowLeft") next = (i + (rtl ? 1 : -1) + n) % n;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = n - 1;
    else return;
    e.preventDefault();
    setVariant(fleetVariants[next]);
    tabs.current[next]?.focus();
  }, []);

  const photo = variant in fleetPhotos ? fleetPhotos[variant as keyof typeof fleetPhotos] : null;
  const model = MODEL[variant];
  const reset = () => viewer.current?.reset();
  const uses = t.raw(`variants.${variant}.uses`) as string[];
  const ctl = "grid size-11 place-items-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white disabled:opacity-40";

  return (
    <div>
      <div role="tablist" aria-label={t("tablistLabel")} className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-2 [scrollbar-width:none]">
        {fleetVariants.map((v, i) => {
          const on = v === variant;
          return (
            <button
              key={v}
              ref={(el) => { tabs.current[i] = el; }}
              role="tab"
              id={`fleet-tab-${v}`}
              aria-selected={on}
              aria-controls="fleet-panel"
              tabIndex={on ? 0 : -1}
              onClick={() => setVariant(v)}
              onKeyDown={(e) => onKey(e, i)}
              className={`min-h-11 shrink-0 rounded-full border px-5 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                on ? "border-green-400 bg-green-500 text-white shadow-[0_8px_24px_rgba(8,124,65,.4)]" : "border-white/20 bg-white/5 text-white/80 hover:bg-white/15"
              }`}
            >
              {t(`variants.${v}.tab`)}
            </button>
          );
        })}
      </div>

      <div id="fleet-panel" role="tabpanel" aria-labelledby={`fleet-tab-${variant}`} tabIndex={0} className="mt-6 grid gap-6 outline-none lg:grid-cols-[1.4fr_1fr]">
        <div className="relative min-w-0">
          <div className="relative h-[300px] overflow-hidden rounded-3xl border border-white/10 bg-black/20 sm:h-[420px] lg:h-[520px]">
            {photo ? (
              <>
                <div className={photo.fit === "contain" ? "absolute inset-0 bg-white" : "absolute inset-0"} />
                <Image key={variant} src={photo.src} alt={t(`variants.${variant}.title`)} fill sizes="(min-width:1024px) 55vw, 100vw" className={photo.fit === "contain" ? "object-contain" : variant === "fortuner" ? "object-cover object-[30%_center]" : "object-cover"} />
              </>
            ) : model ? (
              <>
                <TruckPoster />
                <FleetCanvasLoader variant={model} handleRef={viewer} ariaLabel={`${t(`variants.${variant}.title`)} - ${t("illustrative")}`} className="absolute inset-0" />
                <span className="absolute start-4 top-4 rounded-full bg-black/40 px-3 py-1 text-xs font-semibold text-white/80">{t("illustrative")}</span>
              </>
            ) : null}
          </div>
          {model && <div role="group" aria-label={t("controls.label")} className="mt-4 flex flex-wrap justify-center gap-2">
            <button type="button" className={ctl} aria-label={t("controls.rotateStart")} onClick={() => viewer.current?.rotateLeft()}><RotateCcw className="size-5" aria-hidden /></button>
            <button type="button" className={ctl} aria-label={t("controls.rotateEnd")} onClick={() => viewer.current?.rotateRight()}><RotateCw className="size-5" aria-hidden /></button>
            <button type="button" className={ctl} aria-label={t("controls.zoomOut")} onClick={() => viewer.current?.zoomOut()}><ZoomOut className="size-5" aria-hidden /></button>
            <button type="button" className={ctl} aria-label={t("controls.zoomIn")} onClick={() => viewer.current?.zoomIn()}><ZoomIn className="size-5" aria-hidden /></button>
            <button type="button" className={ctl} aria-label={t("controls.reset")} onClick={reset}><Maximize2 className="size-5" aria-hidden /></button>
          </div>}
        </div>

        <div className="glass-dark min-w-0 p-6 sm:p-8" aria-live="polite">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-green-400 rtl:text-sm rtl:tracking-normal">{t("specTitle")}</p>
          <h3 className="mt-2 font-display text-2xl font-bold text-white">{t(`variants.${variant}.title`)}</h3>
          <p className="mt-3 leading-relaxed text-white/80">{t(`variants.${variant}.text`)}</p>
          <ul className="mt-5 space-y-2">
            {uses.map((u) => (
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
          <Button href="/quote" variant="cta" className="mt-6">
            {t("ask")}
          </Button>
        </div>
      </div>
    </div>
  );
}
