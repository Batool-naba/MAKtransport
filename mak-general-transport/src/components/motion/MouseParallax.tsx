"use client";
import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Subtle pointer-follow offset for a decorative layer. Only for fine pointers with hover, never for reduced motion. Tracks the enclosing <section>. */
export function MouseParallax({ children, strength = 24, className }: { children?: ReactNode; strength?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const layer = ref.current;
    if (!layer) return;
    const area = layer.closest("section") ?? layer.parentElement;
    if (!area) return;
    // gsap is loaded after hydration so it never blocks first paint.
    let cancelled = false;
    let revert: (() => void) | undefined;
    import("./gsap").then(({ gsap }) => {
      if (cancelled) return;
      const mm = gsap.matchMedia();
      mm.add("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
        const xTo = gsap.quickTo(layer, "x", { duration: 0.7, ease: "power3.out" });
        const yTo = gsap.quickTo(layer, "y", { duration: 0.7, ease: "power3.out" });
        const move = (e: PointerEvent) => {
          const r = area.getBoundingClientRect();
          xTo(((e.clientX - r.left) / r.width - 0.5) * strength);
          yTo(((e.clientY - r.top) / r.height - 0.5) * strength);
        };
        const reset = () => { xTo(0); yTo(0); };
        area.addEventListener("pointermove", move as EventListener);
        area.addEventListener("pointerleave", reset);
        return () => {
          area.removeEventListener("pointermove", move as EventListener);
          area.removeEventListener("pointerleave", reset);
          gsap.killTweensOf(layer);
        };
      });
      revert = () => mm.revert();
    });
    return () => { cancelled = true; revert?.(); };
  }, [strength]);
  return <div ref={ref} className={cn("will-change-transform", className)}>{children}</div>;
}
