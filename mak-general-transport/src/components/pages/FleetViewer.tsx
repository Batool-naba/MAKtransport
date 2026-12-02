"use client";
import { useSyncExternalStore } from "react";
import { preload } from "react-dom";
import { TRUCK_VARIANTS } from "@/components/three/variants";
import { Truck } from "lucide-react";
import { FleetCanvasLazy } from "@/components/three";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import type { FleetVariant } from "@/data/fleet";

function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch { return false; }
}

/** 3D viewer (lazy, WebGL only) with a static card fallback for no-WebGL / reduced-motion users. */
export function FleetViewer({ variant, title, note }: { variant: FleetVariant; title: string; note: string }) {
  const reduced = useReducedMotion();
  preload(TRUCK_VARIANTS[variant].url, { as: "fetch", crossOrigin: "anonymous" });
  const gl = useSyncExternalStore(() => () => {}, hasWebGL, () => false);
  const show3d = gl && !reduced;

  return (
    <div className="mode-dark relative min-h-[18rem] overflow-hidden rounded-3xl sm:min-h-[24rem]">
      {show3d ? (
        <div className="absolute inset-0">
          <FleetCanvasLazy variant={variant} className="size-full" ariaLabel={`${title}. ${note}`} showControls={false} />
        </div>
      ) : (
        <div className="grid min-h-[18rem] place-items-center p-8 text-center sm:min-h-[24rem]">
          <div>
            <Truck aria-hidden className="mx-auto size-20 text-[#27ba73]" />
            <p className="mt-4 text-xl font-bold text-white">{title}</p>
            <p className="mt-1 text-sm text-white/70">{note}</p>
          </div>
        </div>
      )}
    </div>
  );
}
