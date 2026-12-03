"use client";

import { useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { contactSchema, fieldErrors, type ApiResult } from "@/lib/validation";
import { Field, Honeypot, Turnstile, inputCls, turnstileSiteKey } from "./fields";

const EMPTY = { name: "", contact: "", subject: "", message: "", privacy: false };

export default function ContactForm({ phones }: { phones: string[] }) {
  const t = useTranslations("contact");
  const locale = useLocale();
  const [v, setV] = useState(EMPTY);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [hp, setHp] = useState("");
  const [token, setToken] = useState("");
  const [resetKey, setResetKey] = useState(0);
  const [status, setStatus] = useState<"idle" | "sending" | "failed" | "done">("idle");
  const [formError, setFormError] = useState("");
  const [done, setDone] = useState<{ ref: string; dev?: boolean } | null>(null);
  const lock = useRef(false);
  const heading = useRef<HTMLHeadingElement>(null);

  const set = (k: keyof typeof EMPTY, val: string | boolean) => {
    setV((p) => ({ ...p, [k]: val }));
    if (errors[k]) setErrors((p) => { const n = { ...p }; delete n[k]; return n; });
  };
  const err = (k: string) => (errors[k] ? t(`errors.${errors[k]}` as never) : undefined);
  const payload = () => ({ ...v, privacy: v.privacy as true, website: hp, turnstileToken: token || undefined });

  const submit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (lock.current) return;
    const r = contactSchema.safeParse(payload());
    if (!r.success) { setErrors(fieldErrors(r.error)); setFormError(t("errors.summary")); setStatus("idle"); return; }
    if (turnstileSiteKey && !token) { setFormError(t("errors.captcha")); return; }
    lock.current = true; setStatus("sending"); setFormError(""); setErrors({});
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-locale": locale },
        body: JSON.stringify(payload()),
      });
      let data: ApiResult | null = null;
      try { data = (await res.json()) as ApiResult; } catch { /* non-JSON */ }
      if (res.ok && data?.ok) { setDone({ ref: data.ref, dev: data.devMode }); setStatus("done"); requestAnimationFrame(() => heading.current?.focus()); }
      else {
        const code = data && !data.ok ? data.code : "server";
        if (data && !data.ok && data.fields) setErrors(data.fields);
        setFormError(t(`errors.${code}` as never)); setStatus("failed"); setToken(""); setResetKey((k) => k + 1);
      }
    } catch {
      setFormError(t("errors.network")); setStatus("failed"); setToken(""); setResetKey((k) => k + 1);
    } finally { lock.current = false; }
  };

  if (done) {
    return (
      <div className="glass-light p-6 sm:p-8" role="status">
        <h2 ref={heading} tabIndex={-1} className="font-[family-name:var(--font-display)] text-2xl font-bold outline-none">{t("success.title")}</h2>
        <p className="mt-3 text-[var(--mak-body)]">{t("success.body")}</p>
        <p className="mt-4 text-sm"><span className="font-semibold">{t("success.ref")}:</span> <span dir="ltr">{done.ref}</span></p>
        {done.dev ? <p className="mt-2 text-sm text-[var(--mak-muted)]">{t("success.dev")}</p> : null}
      </div>
    );
  }

  const sending = status === "sending";
  return (
    <form onSubmit={submit} noValidate className="glass-light relative p-5 sm:p-8" aria-labelledby="contact-form-title">
      <h2 id="contact-form-title" className="mb-1 font-[family-name:var(--font-display)] text-xl font-bold sm:text-2xl">{t("form.title")}</h2>
      <p className="mb-4 text-sm text-[var(--mak-muted)]">{t("form.requiredNote")}</p>
      <div aria-live="polite" className="mb-4">
        {formError ? (
          <div role="alert" className="rounded-xl border border-[var(--mak-red-500)]/40 bg-red-50 p-4 text-sm text-[var(--mak-red-700)]">
            <p className="font-semibold">{status === "failed" ? t("failure.title") : formError}</p>
            {status === "failed" ? (
              <>
                <p className="mt-1">{formError} {t("failure.body")}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {phones.map((p) => (
                    <a key={p} href={`tel:${p.replace(/\s/g, "")}`} className="btn btn-green min-h-11 !px-5 !py-2.5 text-sm" dir="ltr">
                      {t("failure.call", { phone: p })}
                    </a>
                  ))}
                </div>
              </>
            ) : null}
          </div>
        ) : null}
      </div>
      <Honeypot value={hp} onChange={setHp} />
      <div className="grid gap-4">
        <Field id="c-name" label={t("form.name")} required error={err("name")}>
          {(p) => <input {...p} className={inputCls} maxLength={100} autoComplete="name" value={v.name} onChange={(e) => set("name", e.target.value)} />}
        </Field>
        <Field id="c-contact" label={t("form.contact")} required hint={t("form.contactHint")} error={err("contact")}>
          {(p) => <input {...p} dir="ltr" className={`${inputCls} text-start`} maxLength={254} autoComplete="email" value={v.contact} onChange={(e) => set("contact", e.target.value)} />}
        </Field>
        <Field id="c-subject" label={t("form.subject")} required error={err("subject")}>
          {(p) => <input {...p} className={inputCls} maxLength={120} value={v.subject} onChange={(e) => set("subject", e.target.value)} />}
        </Field>
        <Field id="c-message" label={t("form.message")} required error={err("message")}>
          {(p) => <textarea {...p} className={inputCls} rows={5} maxLength={2000} value={v.message} onChange={(e) => set("message", e.target.value)} />}
        </Field>
        <div>
          <label className="flex min-h-11 items-start gap-3 text-sm text-[var(--mak-body)]">
            <input type="checkbox" className="mt-1 size-5 shrink-0 accent-[var(--mak-green-500)]" checked={v.privacy}
              aria-invalid={!!errors.privacy} aria-describedby={errors.privacy ? "c-privacy-err" : undefined}
              onChange={(e) => set("privacy", e.target.checked)} />
            <span>{t("form.privacy")}</span>
          </label>
          {errors.privacy ? <p id="c-privacy-err" className="mt-1 text-sm font-medium text-[var(--mak-red-500)]">{err("privacy")}</p> : null}
        </div>
        <div><span className="sr-only">{t("form.security")}</span><Turnstile onToken={setToken} resetKey={resetKey} locale={locale} /></div>
      </div>
      <button type="submit" disabled={sending} aria-busy={sending} className="btn btn-cta mt-6 min-h-11 !px-8 !py-2.5 disabled:opacity-60">
        {sending ? t("form.sending") : status === "failed" ? t("form.retry") : t("form.send")}
      </button>
    </form>
  );
}
