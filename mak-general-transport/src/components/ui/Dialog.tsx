"use client";
import { useEffect, useId, useRef, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { useFocusTrap } from "@/hooks/useFocusTrap";
import { cn } from "@/lib/utils";
import { lockScroll } from "@/lib/scrollLock";

/**
 * Modal dialog / lightbox primitive: focus trap, Escape, scroll lock, backdrop click, focus restore.
 * `variant="lightbox"` = near-fullscreen dark stage for media.
 */
export function Dialog({
  open, onClose, title, children, closeLabel = "Close", variant = "dialog", className, hideTitle = false,
}: {
  open: boolean; onClose: () => void; title: string; children: ReactNode;
  closeLabel?: string; variant?: "dialog" | "lightbox"; className?: string; hideTitle?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const tid = useId();
  useFocusTrap(ref, open, onClose);

  useEffect(() => {
    if (!open) return;
    return lockScroll();
  }, [open]);

  if (!open || typeof document === "undefined") return null;
  const lb = variant === "lightbox";
  return createPortal(
    <div className="fixed inset-0 z-[100] grid place-items-center p-4" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div aria-hidden className={cn("absolute inset-0", lb ? "bg-[#05090c]/92" : "bg-[#101820]/70 backdrop-blur-[6px]")} />
      <div
        ref={ref} role="dialog" aria-modal="true" aria-labelledby={tid} tabIndex={-1}
        className={cn("relative max-h-[92dvh] w-full overflow-auto outline-none",
          lb ? "max-w-6xl text-white" : "max-w-xl rounded-3xl bg-white p-6 text-[#101820] shadow-2xl sm:p-8", className)}
      >
        <h2 id={tid} className={cn(hideTitle || lb ? "sr-only" : "pe-12 text-xl font-bold")}>{title}</h2>
        <button
          type="button" onClick={onClose} aria-label={closeLabel}
          className={cn("absolute end-2 top-2 z-10 grid size-11 place-items-center rounded-full transition-colors",
            lb ? "bg-white/10 text-white hover:bg-white/20" : "text-[#34443c] hover:bg-[#e9f6ef]")}
        >
          <X aria-hidden className="size-5" />
        </button>
        <div className={cn(!lb && !hideTitle && "mt-4")}>{children}</div>
      </div>
    </div>,
    document.body,
  );
}
export { Dialog as Lightbox };
