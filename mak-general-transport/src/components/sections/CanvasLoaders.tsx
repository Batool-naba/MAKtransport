"use client";
import type { Ref } from "react";
import { HeroCanvasLazy, FleetCanvasLazy, type FleetViewerHandle, type TruckVariant } from "@/components/three";

/** Thin client wrappers so server sections can mount the lazy 3D layer. */
export function HeroCanvasLoader({ className }: { className?: string }) {
  return <HeroCanvasLazy className={className} />;
}

export function FleetCanvasLoader({
  variant, className, ariaLabel, handleRef,
}: { variant: TruckVariant; className?: string; ariaLabel: string; handleRef?: Ref<FleetViewerHandle> }) {
  return <FleetCanvasLazy ref={handleRef} variant={variant} className={className} ariaLabel={ariaLabel} showControls={false} />;
}
