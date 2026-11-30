"use client";
import { useRef, type HTMLAttributes, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export type GlassVariant = "dark" | "light" | "green";

/** Bounded glass panel. `tilt` adds a subtle 3D hover tilt on mouse pointers (transform only). */
export function GlassCard({
  variant = "light", tilt = false, shine = false, padded = true, className, children, ...rest
}: {
  variant?: GlassVariant; tilt?: boolean; shine?: boolean; padded?: boolean; className?: string; children: ReactNode;
} & HTMLAttributes<HTMLDivElement>) {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!tilt || e.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(900px) rotateX(${(-py * 6).toFixed(2)}deg) rotateY(${(px * 6).toFixed(2)}deg)`;
  };
  const reset = () => { if (ref.current) ref.current.style.transform = ""; };

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={reset}
      className={cn(
        `glass-${variant}`, shine && "glass-shine", padded && "p-6 sm:p-8",
        tilt && "transition-transform duration-300 ease-out will-change-transform",
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
}
