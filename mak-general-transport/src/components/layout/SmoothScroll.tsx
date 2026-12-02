"use client";
import { useEffect, type ReactNode } from "react";
import Lenis from "lenis";

/** Lenis smooth scroll driven by requestAnimationFrame. Disabled for reduced motion; pauses while scroll is locked. */
export function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let lenis: Lenis | null = null;
    let raf = 0;
    let mo: MutationObserver | null = null;

    const start = () => {
      if (lenis) return;
      lenis = new Lenis({ lerp: 0.1, smoothWheel: true, anchors: true });
      const loop = (t: number) => { lenis?.raf(t); raf = requestAnimationFrame(loop); };
      raf = requestAnimationFrame(loop);
      const root = document.documentElement;
      const sync = () => (root.hasAttribute("data-scroll-locked") ? lenis?.stop() : lenis?.start());
      mo = new MutationObserver(sync);
      mo.observe(root, { attributes: true, attributeFilter: ["data-scroll-locked"] });
      sync();
    };
    const stop = () => {
      mo?.disconnect(); mo = null;
      cancelAnimationFrame(raf);
      lenis?.destroy(); lenis = null;
    };
    const apply = () => (mq.matches ? stop() : start());
    apply();
    mq.addEventListener("change", apply);
    return () => { mq.removeEventListener("change", apply); stop(); };
  }, []);

  return <>{children}</>;
}
