"use client";
import { useEffect, type ReactNode } from "react";
import type Lenis from "lenis";

/** Lenis smooth scroll driven by requestAnimationFrame. Disabled for reduced motion; pauses while scroll is locked. */
export function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let lenis: Lenis | null = null;
    let raf = 0;
    let mo: MutationObserver | null = null;

    let LenisCtor: typeof Lenis | null = null;
    let disposed = false;
    const start = () => {
      if (lenis || !LenisCtor) return;
      lenis = new LenisCtor({ lerp: 0.1, smoothWheel: true, anchors: true });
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
    // Lenis is fetched after hydration (and only when motion is allowed) so it never blocks first paint.
    if (!mq.matches) {
      import("lenis").then((m) => { if (disposed) return; LenisCtor = m.default; apply(); });
    }
    const onChange = () => {
      if (mq.matches) return stop();
      if (LenisCtor) return start();
      import("lenis").then((m) => { if (disposed) return; LenisCtor = m.default; apply(); });
    };
    mq.addEventListener("change", onChange);
    return () => { disposed = true; mq.removeEventListener("change", onChange); stop(); };
  }, []);

  return <>{children}</>;
}
