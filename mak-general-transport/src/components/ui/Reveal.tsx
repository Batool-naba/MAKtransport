"use client";
import { useEffect, useRef, useState, type CSSProperties, type ElementType, type ReactNode } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

/**
 * Scroll reveal (IntersectionObserver; opacity/transform only). SSR renders visible content;
 * the hidden state is armed only after mount for elements below the fold.
 */
export function Reveal({
  children, as: Tag = "div", direction = "up", delay = 0, distance = 28, duration = 700, once = true, className,
}: {
  children: ReactNode; as?: ElementType; direction?: "up" | "down" | "start" | "end" | "none" | "scale";
  delay?: number; distance?: number; duration?: number; once?: boolean; className?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const [armed, setArmed] = useState(false);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) return;
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight * 0.92 && r.bottom > 0) { setShown(true); return; }
    setArmed(true);
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setShown(true); if (once) io.disconnect(); }
      else if (!once) setShown(false);
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, [reduced, once]);

  const from =
    direction === "up" ? `translate3d(0,${distance}px,0)` :
    direction === "down" ? `translate3d(0,${-distance}px,0)` :
    direction === "start" ? `translate3d(calc(${distance}px * var(--dir) * -1),0,0)` :
    direction === "end" ? `translate3d(calc(${distance}px * var(--dir)),0,0)` :
    direction === "scale" ? "scale(.94)" : "none";
  const hidden = armed && !shown && !reduced;
  const ease = "cubic-bezier(.22,1,.36,1)";
  const style: CSSProperties = {
    opacity: hidden ? 0 : 1,
    transform: hidden ? from : "none",
    transition: armed ? `opacity ${duration}ms ${ease} ${delay}ms, transform ${duration}ms ${ease} ${delay}ms` : undefined,
  };
  return (
    <Tag ref={ref} style={style} className={cn("[--dir:1] rtl:[--dir:-1]", className)}>
      {children}
    </Tag>
  );
}
