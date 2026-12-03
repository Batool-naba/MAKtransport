"use client";
import { useEffect, useRef, useState, type ElementType } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/** Word-by-word masked reveal (words slide up from an overflow-hidden mask). Plain string text; splits by words so Arabic shaping is preserved. */
export function TextReveal({
  text, as: Tag = "span", className, delay = 0, stagger = 60,
}: { text: string; as?: ElementType; className?: string; delay?: number; stagger?: number }) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const [armed, setArmed] = useState(false);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) return;
    setArmed(true);
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight && r.bottom > 0) {
      const id = requestAnimationFrame(() => requestAnimationFrame(() => setShown(true)));
      return () => cancelAnimationFrame(id);
    }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setShown(true); io.disconnect(); } }, { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, [reduced]);

  const words = text.split(" ");
  const off = armed && !shown && !reduced;
  return (
    <Tag ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      {words.map((w, i) => (
        <span key={i} aria-hidden>
          <span className="inline-block overflow-hidden pb-[0.12em] align-bottom">
            <span
              className="inline-block will-change-transform"
              style={{
                transform: off ? "translate3d(0,110%,0)" : "none",
                transition: armed ? `transform 800ms cubic-bezier(.22,1,.36,1) ${delay + i * stagger}ms` : undefined,
              }}
            >
              {w}
            </span>
          </span>
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </Tag>
  );
}
