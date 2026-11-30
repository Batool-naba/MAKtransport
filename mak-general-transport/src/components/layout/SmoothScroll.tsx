"use client";
import { useEffect, type ReactNode } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/** Lenis smooth scroll synced to GSAP ScrollTrigger. Disabled for reduced motion; pauses while scroll is locked. */
export function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let lenis: Lenis | null = null;
    let tick: ((t: number) => void) | null = null;
    let mo: MutationObserver | null = null;

    const start = () => {
      if (lenis) return;
      lenis = new Lenis({ lerp: 0.1, smoothWheel: true, anchors: true });
      lenis.on("scroll", ScrollTrigger.update);
      tick = (t) => lenis?.raf(t * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      const root = document.documentElement;
      const sync = () => (root.hasAttribute("data-scroll-locked") ? lenis?.stop() : lenis?.start());
      mo = new MutationObserver(sync);
      mo.observe(root, { attributes: true, attributeFilter: ["data-scroll-locked"] });
      sync();
    };
    const stop = () => {
      mo?.disconnect(); mo = null;
      if (tick) gsap.ticker.remove(tick);
      tick = null;
      lenis?.destroy(); lenis = null;
    };
    const apply = () => (mq.matches ? stop() : start());
    apply();
    mq.addEventListener("change", apply);
    return () => { mq.removeEventListener("change", apply); stop(); };
  }, []);

  return <>{children}</>;
}
