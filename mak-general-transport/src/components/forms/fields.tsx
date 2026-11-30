"use client";

import { useEffect, useRef } from "react";

export const inputCls =
  "block w-full min-h-11 rounded-xl border border-[var(--mak-border)] bg-white px-4 py-2.5 text-base text-[var(--mak-ink)] placeholder:text-[var(--mak-muted)]/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--mak-green-500)] aria-[invalid=true]:border-[var(--mak-red-500)]";

export function Field({
  id, label, error, hint, optionalLabel, required, children,
}: {
  id: string; label: string; error?: string; hint?: string; optionalLabel?: string; required?: boolean;
  children: (p: { id: string; "aria-invalid": boolean; "aria-describedby"?: string }) => React.ReactNode;
}) {
  const desc = [hint ? `${id}-hint` : "", error ? `${id}-err` : ""].filter(Boolean).join(" ") || undefined;
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-semibold text-[var(--mak-ink)]">
        {label}
        {required ? <span aria-hidden="true" className="text-[var(--mak-red-500)]"> *</span> : null}
        {optionalLabel ? <span className="ms-1 font-normal text-[var(--mak-muted)]">({optionalLabel})</span> : null}
      </label>
      {children({ id, "aria-invalid": !!error, "aria-describedby": desc })}
      {hint ? <p id={`${id}-hint`} className="text-xs text-[var(--mak-muted)]">{hint}</p> : null}
      {error ? <p id={`${id}-err`} className="text-sm font-medium text-[var(--mak-red-500)]">{error}</p> : null}
    </div>
  );
}

/** Honeypot: hidden from people and assistive tech; bots fill it. */
export function Honeypot({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div aria-hidden="true" style={{ position: "absolute", insetInlineStart: "-10000px", width: 1, height: 1, overflow: "hidden" }}>
      <label>
        Website
        <input type="text" name="website" tabIndex={-1} autoComplete="off" value={value} onChange={(e) => onChange(e.target.value)} />
      </label>
    </div>
  );
}

declare global {
  interface Window {
    turnstile?: {
      render: (el: HTMLElement, o: Record<string, unknown>) => string;
      reset: (id?: string) => void;
      remove: (id?: string) => void;
    };
  }
}

const SCRIPT = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
export const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "";

/** Cloudflare Turnstile widget. Renders nothing when no site key is configured. */
export function Turnstile({ onToken, resetKey, locale }: { onToken: (t: string) => void; resetKey: number; locale: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!turnstileSiteKey || !ref.current) return;
    let widget: string | undefined;
    let cancelled = false;
    const mount = () => {
      if (cancelled || !ref.current || !window.turnstile) return;
      widget = window.turnstile.render(ref.current, {
        sitekey: turnstileSiteKey,
        language: locale === "ar" ? "ar" : "en",
        callback: (t: string) => onToken(t),
        "expired-callback": () => onToken(""),
        "error-callback": () => onToken(""),
      });
    };
    if (window.turnstile) mount();
    else {
      let s = document.querySelector<HTMLScriptElement>(`script[src="${SCRIPT}"]`);
      if (!s) {
        s = document.createElement("script");
        s.src = SCRIPT; s.async = true; s.defer = true;
        document.head.appendChild(s);
      }
      s.addEventListener("load", mount);
    }
    return () => {
      cancelled = true;
      onToken("");
      if (widget && window.turnstile) window.turnstile.remove(widget);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resetKey, locale]);
  if (!turnstileSiteKey) return null;
  return <div ref={ref} className="min-h-[65px]" />;
}
