"use client";
import { useEffect, useRef, type ElementType, type ReactNode } from "react";

/**
 * Staggered scroll reveal for the direct children of a group (e.g. service cards in a grid).
 * Server HTML is fully visible; only children still below the fold are hidden after mount, then revealed once.
 */
export function RevealGroup({
  as: Tag = "div", className, children, stagger = 0.12, distance = 36,
}: { as?: ElementType; className?: string; children: ReactNode; stagger?: number; distance?: number }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    // gsap is loaded after hydration so it never blocks first paint.
    let cancelled = false;
    let revert: (() => void) | undefined;
    import("./gsap").then(({ gsap, ScrollTrigger, MOTION_OK }) => {
      if (cancelled) return;
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const pending = (Array.from(root.children) as HTMLElement[]).filter((c) => c.getBoundingClientRect().top > window.innerHeight * 0.9);
        if (!pending.length) return;
        gsap.set(pending, { opacity: 0, y: distance });
        const st = ScrollTrigger.create({
          trigger: root, start: "top 88%", once: true,
          onEnter: () => gsap.to(pending, { opacity: 1, y: 0, duration: 0.8, stagger, ease: "power3.out", clearProps: "opacity,transform" }),
        });
        return () => { st.kill(); gsap.set(pending, { clearProps: "opacity,transform" }); };
      });
      revert = () => mm.revert();
    });
    return () => { cancelled = true; revert?.(); };
  }, [stagger, distance]);
  return <Tag ref={ref} className={className}>{children}</Tag>;
}
