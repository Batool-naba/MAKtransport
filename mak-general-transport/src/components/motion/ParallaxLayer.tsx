"use client";
import { useEffect, useRef, type HTMLAttributes, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type Props = Omit<HTMLAttributes<HTMLDivElement>, "children"> & {
  /** Total travel as a % of the layer's own height. Positive drifts down while scrolling, negative drifts up. */
  speed?: number;
  /** Use for the first section on the page: motion starts at scrollY 0 instead of when the section enters the viewport. */
  fromTop?: boolean;
  children?: ReactNode;
};

/** Scroll-linked vertical drift for a decorative layer. Disabled on phones and for reduced motion; fully cleaned up on unmount. */
export function ParallaxLayer({ speed = 20, fromTop = false, className, children, ...rest }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const section = el.closest("section") ?? el.parentElement ?? el;
    // gsap is loaded after hydration so it never blocks first paint.
    let cancelled = false;
    let revert: (() => void) | undefined;
    import("./gsap").then(({ gsap, MOTION_DESKTOP }) => {
      if (cancelled) return;
      const mm = gsap.matchMedia();
      mm.add(MOTION_DESKTOP, () => {
        gsap.fromTo(
          el,
          { yPercent: fromTop ? 0 : -speed / 2 },
          {
            yPercent: fromTop ? speed : speed / 2,
            ease: "none",
            scrollTrigger: { trigger: section, start: fromTop ? "top top" : "top bottom", end: "bottom top", scrub: true },
          },
        );
      });
      revert = () => mm.revert();
    });
    return () => { cancelled = true; revert?.(); };
  }, [speed, fromTop]);
  return (
    <div ref={ref} className={cn("will-change-transform", className)} {...rest}>
      {children}
    </div>
  );
}
