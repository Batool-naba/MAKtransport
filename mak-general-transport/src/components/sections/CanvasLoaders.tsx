"use client";
import type { Ref } from "react";
import { preload } from "react-dom";
import { useLocale } from "next-intl";
import { TRUCK_VARIANTS } from "@/components/three/variants";
import { HeroCanvasLazy, FleetCanvasLazy, type FleetViewerHandle, type TruckVariant } from "@/components/three";

/** Thin client wrappers so server sections can mount the lazy 3D layer. */
export function HeroCanvasLoader({ className }: { className?: string }) {
  const rtl = useLocale() === "ar";
  preload(TRUCK_VARIANTS["reefer-semi"].url, { as: "fetch", crossOrigin: "anonymous" });
  return <div className={className}><HeroCanvasLazy className="size-full" viewShift={rtl ? -0.2 : 0.2} /></div>;
}

export function FleetCanvasLoader({
  variant, className, ariaLabel, handleRef,
}: { variant: TruckVariant; className?: string; ariaLabel: string; handleRef?: Ref<FleetViewerHandle> }) {
  return <div className={className}><FleetCanvasLazy ref={handleRef} variant={variant} className="size-full" ariaLabel={ariaLabel} showControls={false} /></div>;
}
