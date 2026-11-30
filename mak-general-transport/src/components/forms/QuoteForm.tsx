"use client";

import { useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { quoteSchema, fieldErrors, SERVICE_META, isServiceId, uaeToday, type ApiResult } from "@/lib/validation";
import { whatsappLink } from "@/lib/whatsapp";
import { Field, Honeypot, Turnstile, inputCls, turnstileSiteKey } from "./fields";

type V = {
  service: string; pickup: string; destination: string; cargo: string; weight: string; weightUnit: "kg" | "ton";
  dimensions: string; date: string; name: string; company: string; phone: string; email: string; notes: string; privacy: boolean;
};
const EMPTY: V = {
  service: "", pickup: "", destination: "", cargo: "", weight: "", weightUnit: "kg", dimensions: "", date: "",
  name: "", company: "", phone: "", email: "", notes: "", privacy: false,
};
const STEP_FIELDS: string[][] = [
  ["service", "pickup", "destination", "cargo", "weight", "weightUnit", "dimensions", "date"],
  ["name", "company", "phone", "email", "notes", "privacy"],
  [],
];

export default function QuoteForm({
  initialService, phones, whatsapp,
}: { initialService?: string; phones: string[]; whatsapp: string }) {
  const t = useTranslations("quote");
  const locale = useLocale();
  const [v, setV] = useState<V>({ ...EMPTY, service: isServiceId(initialService) ? initialService : "" });
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [hp, setHp] = useState("");
  const [token, setToken] = useState("");
  const [resetKey, setResetKey] = useState(0);
  const [status, setStatus] = useState<"idle" | "sending" | "failed" | "done">("idle");
  const [formError, setFormError] = useState("");
  const [done, setDone] = useState<{ ref: string; dev?: boolean } | null>(null);
  const lock = useRef(false);
  const heading = useRef<HTMLHeadingElement>(null);

  const set = <K extends keyof V>(k: K, val: V[K]) => {
    setV((p) => ({ ...p, [k]: val }));
    if (errors[k]) setErrors((p) => { const n = { ...p }; delete n[k]; return n; });
  };
  const err = (k: string) => (errors[k] ? t(`errors.${errors[k]}` as never) : undefined);

  const payload = () => ({ ...v, privacy: v.privacy as true, website: hp, turnstileToken: token || undefined });
  const validate = (upTo: number) => {
    const r = quoteSchema.safeParse(payload());
    if (r.success) return {};
    const all = fieldErrors(r.error);
    const keys = STEP_FIELDS.slice(0, upTo + 1).flat();
    return Object.fromEntries(Object.entries(all).filter(([k]) => keys.includes(k)));
  };
  const focusTop = () => requestAnimationFrame(() => heading.current?.focus());

  const next = () => {
    const e = validate(step);
    setErrors(e);
    if (Object.keys(e).length) { setFormError(t("errors.summary")); return; }
    setFormError(""); setStep(step + 1); focusTop();
  };
  const back = () => { setFormError(""); setStep(step - 1); focusTop(); };

  const submit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (step < 2) return next();
    if (lock.current) return; // double-submit guard
    const e = validate(2);
    if (Object.keys(e).length) {
      setErrors(e); setFormError(t("errors.summary"));
      setStep(STEP_FIELDS[0].some((k) => e[k]) ? 0 : 1); focusTop(); return;
    }
    if (turnstileSiteKey && !token) { setFormError(t("errors.captcha")); return; }
    lock.current = true; setStatus("sending"); setFormError("");
    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-locale": locale },
        body: JSON.stringify(payload()),
      });
      let data: ApiResult | null = null;
      try { data = (await res.json()) as ApiResult; } catch { /* non-JSON */ }
      if (res.ok && data?.ok) {
        setDone({ ref: data.ref, dev: data.devMode }); setStatus("done"); focusTop();
      } else {
        const code = data && !data.ok ? data.code : "server";
        if (code === "validation" && data && !data.ok && data.fields) {
          setErrors(data.fields);
          setStep(STEP_FIELDS[0].some((k) => data.fields![k]) ? 0 : 1);
        }
        setFormError(t(`errors.${code}` as never)); setStatus("failed");
        setToken(""); setResetKey((k) => k + 1);
      }
    } catch {
      setFormError(t("errors.network")); setStatus("failed"); setToken(""); setResetKey((k) => k + 1);
    } finally {
      lock.current = false;
    }
  };

  const sending = status === "sending";
  const svcLabel = (id: string) => t(`services.${id}` as never);
  const reviewRows: [string, string][] = [
    [t("fields.service"), v.service ? svcLabel(v.service) : ""],
    [t("fields.pickup"), v.pickup], [t("fields.destination"), v.destination], [t("fields.cargo"), v.cargo],
    [t("fields.weight"), v.weight ? `${v.weight} ${t(`fields.${v.weightUnit}` as never)}` : ""],
    [t("fields.dimensions"), v.dimensions], [t("fields.date"), v.date],
    [t("fields.name"), v.name], [t("fields.company"), v.company], [t("fields.phone"), v.phone],
    [t("fields.email"), v.email], [t("fields.notes"), v.notes],
  ];

  if (done) {
    return (
      <div className="glass-light p-6 sm:p-10" role="status">
        <h2 ref={heading} tabIndex={-1} className="font-[family-name:var(--font-display)] text-2xl font-bold outline-none">{t("success.title")}</h2>
        <p className="mt-3 text-[var(--mak-body)]">{t("success.body")}</p>
        <p className="mt-4 text-sm"><span className="font-semibold">{t("success.ref")}:</span> <span dir="ltr">{done.ref}</span></p>
        {done.dev ? <p className="mt-2 text-sm text-[var(--mak-muted)]">{t("success.dev")}</p> : null}
        <button type="button" className="btn btn-green mt-6 min-h-11" onClick={() => { setDone(null); setV({ ...EMPTY }); setStep(0); setStatus("idle"); }}>
          {t("actions.newQuote")}
        </button>
      </div>
    );
  }

  const waLines = [
    t("whatsappIntro"),
    ...reviewRows.filter(([, val]) => val).map(([k, val]) => `${k}: ${val}`),
  ];

  return (
    <form onSubmit={submit} noValidate className="glass-light relative p-5 sm:p-8" aria-labelledby="quote-step-title">
      <ol className="mb-6 flex gap-2" aria-label={t("progress")}>
        {(["transport", "contact", "review"] as const).map((k, i) => (
          <li key={k} aria-current={i === step ? "step" : undefined} className="flex-1">
            <div className={`h-1.5 rounded-full ${i <= step ? "bg-[var(--mak-green-500)]" : "bg-[var(--mak-border)]"}`} />
            <span className={`mt-1.5 block text-xs sm:text-sm ${i === step ? "font-bold text-[var(--mak-ink)]" : "text-[var(--mak-muted)]"}`}>
              {t(`steps.${k}`)}
            </span>
          </li>
        ))}
      </ol>
      <p className="text-sm text-[var(--mak-muted)]">{t("stepOf", { current: step + 1, total: 3 })}</p>
      <h2 id="quote-step-title" ref={heading} tabIndex={-1} className="mb-1 mt-1 font-[family-name:var(--font-display)] text-xl font-bold outline-none sm:text-2xl">
        {t(`steps.${(["transport", "contact", "review"] as const)[step]}`)}
      </h2>
      {step < 2 ? <p className="mb-4 text-sm text-[var(--mak-muted)]">{t("requiredNote")}</p> : null}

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

      {step === 0 && (
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <Field id="q-service" label={t("fields.service")} required error={err("service")}>
              {(p) => (
                <select {...p} className={inputCls} value={v.service} onChange={(e) => set("service", e.target.value)}>
                  <option value="">{t("fields.servicePlaceholder")}</option>
                  {SERVICE_META.map((s) => <option key={s.id} value={s.id}>{svcLabel(s.id)}</option>)}
                </select>
              )}
            </Field>
          </div>
          <Field id="q-pickup" label={t("fields.pickup")} required error={err("pickup")}>
            {(p) => <input {...p} className={inputCls} maxLength={120} autoComplete="off" placeholder={t("fields.pickupPh")} value={v.pickup} onChange={(e) => set("pickup", e.target.value)} />}
          </Field>
          <Field id="q-dest" label={t("fields.destination")} required error={err("destination")}>
            {(p) => <input {...p} className={inputCls} maxLength={120} autoComplete="off" placeholder={t("fields.destinationPh")} value={v.destination} onChange={(e) => set("destination", e.target.value)} />}
          </Field>
          <div className="sm:col-span-2">
            <Field id="q-cargo" label={t("fields.cargo")} required error={err("cargo")}>
              {(p) => <textarea {...p} className={inputCls} rows={3} maxLength={500} placeholder={t("fields.cargoPh")} value={v.cargo} onChange={(e) => set("cargo", e.target.value)} />}
            </Field>
          </div>
          <div className="grid grid-cols-[1fr_auto] gap-2">
            <Field id="q-weight" label={t("fields.weight")} optionalLabel={t("optional")} error={err("weight")}>
              {(p) => <input {...p} className={inputCls} inputMode="decimal" dir="ltr" value={v.weight} onChange={(e) => set("weight", e.target.value)} />}
            </Field>
            <Field id="q-unit" label={t("fields.unit")}>
              {(p) => (
                <select {...p} className={inputCls} value={v.weightUnit} onChange={(e) => set("weightUnit", e.target.value as "kg" | "ton")}>
                  <option value="kg">{t("fields.kg")}</option>
                  <option value="ton">{t("fields.ton")}</option>
                </select>
              )}
            </Field>
          </div>
          <Field id="q-dim" label={t("fields.dimensions")} optionalLabel={t("optional")} error={err("dimensions")}>
            {(p) => <input {...p} className={inputCls} maxLength={120} placeholder={t("fields.dimensionsPh")} value={v.dimensions} onChange={(e) => set("dimensions", e.target.value)} />}
          </Field>
          <Field id="q-date" label={t("fields.date")} optionalLabel={t("optional")} error={err("date")}>
            {(p) => <input {...p} type="date" min={uaeToday()} className={inputCls} value={v.date} onChange={(e) => set("date", e.target.value)} />}
          </Field>
        </div>
      )}

      {step === 1 && (
        <div className="grid gap-4 sm:grid-cols-2">
          <Field id="q-name" label={t("fields.name")} required error={err("name")}>
            {(p) => <input {...p} className={inputCls} maxLength={100} autoComplete="name" value={v.name} onChange={(e) => set("name", e.target.value)} />}
          </Field>
          <Field id="q-company" label={t("fields.company")} optionalLabel={t("optional")} error={err("company")}>
            {(p) => <input {...p} className={inputCls} maxLength={100} autoComplete="organization" value={v.company} onChange={(e) => set("company", e.target.value)} />}
          </Field>
          <Field id="q-phone" label={t("fields.phone")} required hint={t("fields.phoneHint")} error={err("phone")}>
            {(p) => <input {...p} type="tel" dir="ltr" className={`${inputCls} text-start`} maxLength={30} autoComplete="tel" placeholder="+971 50 123 4567" value={v.phone} onChange={(e) => set("phone", e.target.value)} />}
          </Field>
          <Field id="q-email" label={t("fields.email")} optionalLabel={t("optional")} error={err("email")}>
            {(p) => <input {...p} type="email" dir="ltr" className={`${inputCls} text-start`} maxLength={254} autoComplete="email" value={v.email} onChange={(e) => set("email", e.target.value)} />}
          </Field>
          <div className="sm:col-span-2">
            <Field id="q-notes" label={t("fields.notes")} optionalLabel={t("optional")} error={err("notes")}>
              {(p) => <textarea {...p} className={inputCls} rows={3} maxLength={1000} value={v.notes} onChange={(e) => set("notes", e.target.value)} />}
            </Field>
          </div>
          <div className="sm:col-span-2">
            <label className="flex min-h-11 items-start gap-3 text-sm text-[var(--mak-body)]">
              <input type="checkbox" className="mt-1 size-5 shrink-0 accent-[var(--mak-green-500)]" checked={v.privacy}
                aria-invalid={!!errors.privacy} aria-describedby={errors.privacy ? "q-privacy-err" : undefined}
                onChange={(e) => set("privacy", e.target.checked)} />
              <span>{t("fields.privacy")}</span>
            </label>
            {errors.privacy ? <p id="q-privacy-err" className="mt-1 text-sm font-medium text-[var(--mak-red-500)]">{err("privacy")}</p> : null}
          </div>
        </div>
      )}

      {step === 2 && (
        <div>
          <p className="mb-3 text-sm text-[var(--mak-muted)]">{t("review.hint")}</p>
          <dl className="divide-y divide-[var(--mak-border)] rounded-xl border border-[var(--mak-border)] bg-white/70">
            {reviewRows.filter(([, val]) => val).map(([k, val]) => (
              <div key={k} className="grid gap-1 px-4 py-3 sm:grid-cols-[10rem_1fr]">
                <dt className="text-sm text-[var(--mak-muted)]">{k}</dt>
                <dd className="break-words whitespace-pre-wrap text-sm font-medium">{val}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-4">
            <span className="sr-only">{t("security")}</span>
            <Turnstile onToken={setToken} resetKey={resetKey} locale={locale} />
          </div>
        </div>
      )}

      <div className="mt-6 flex flex-wrap items-center gap-3">
        {step > 0 && (
          <button type="button" onClick={back} disabled={sending} className="btn min-h-11 border border-[var(--mak-border)] bg-white !px-6 !py-2.5 text-[var(--mak-ink)]">
            {t("actions.back")}
          </button>
        )}
        {step < 2 ? (
          <button type="submit" className="btn btn-green min-h-11 !px-8 !py-2.5">{t("actions.next")}</button>
        ) : (
          <button type="submit" disabled={sending} aria-busy={sending} className="btn btn-cta min-h-11 !px-8 !py-2.5 disabled:opacity-60">
            {sending ? t("actions.sending") : status === "failed" ? t("actions.retry") : t("actions.submit")}
          </button>
        )}
        {step === 2 && whatsapp ? (
          <a href={whatsappLink(whatsapp, waLines)} target="_blank" rel="noopener noreferrer" className="btn min-h-11 border border-[var(--mak-green-500)] !px-6 !py-2.5 text-[var(--mak-green-700)]">
            {t("actions.whatsapp")}
          </a>
        ) : null}
      </div>
      {step === 2 && whatsapp ? <p className="mt-2 text-xs text-[var(--mak-muted)]">{t("whatsappNote")}</p> : null}
    </form>
  );
}
