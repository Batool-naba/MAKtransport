"use client";
import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * One full "screen" of a slide-over stack. Each panel is position:sticky, so the next panel slides up over it as you scroll.
 * Panels taller than the viewport scroll until their bottom edge reaches the viewport bottom, then pin (top = viewport - height),
 * so no content is ever hidden. Sticky is applied from JS after mount: server HTML is a plain page; reduced-motion users and phones keep it.
 */
export function SlidePanel({ children, index, className }: { children: ReactNode; index: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // Off for reduced motion and on phones (< 768 px), where the normal page scroll is kept.
    const mq = window.matchMedia("(prefers-reduced-motion: reduce), (max-width: 767px)");
    const apply = () => {
      if (mq.matches) {
        el.style.position = ""; el.style.top = ""; el.style.zIndex = "";
        return;
      }
      el.style.position = "sticky";
      el.style.zIndex = String(index + 1);
      el.style.top = `${Math.min(0, window.innerHeight - el.offsetHeight)}px`;
    };
    apply();
    const ro = new ResizeObserver(apply);
    ro.observe(el);
    window.addEventListener("resize", apply);
    mq.addEventListener("change", apply);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", apply);
      mq.removeEventListener("change", apply);
      el.style.position = ""; el.style.top = ""; el.style.zIndex = "";
    };
  }, [index]);
  return (
    <div ref={ref} className={cn(index > 0 && "shadow-[0_-24px_50px_rgba(0,0,0,.28)]", className)}>
      {children}
    </div>
  );
}
