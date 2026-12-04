import { routing } from "@/i18n/routing";

const PRODUCTION_URL = "https://www.makgeneraltransport.com";

/** Public origin (no trailing slash). Production falls back to the real domain, never localhost. */
export function siteUrl(): string {
  const fallback = process.env.NODE_ENV === "production" ? PRODUCTION_URL : "http://localhost:3000";
  return (process.env.SITE_URL || fallback).replace(/\/+$/, "");
}

/** Staging/preview/dev stay out of search results. Set SITE_NOINDEX=true on staging. */
export function isIndexable(): boolean {
  return process.env.NODE_ENV === "production" && process.env.SITE_NOINDEX !== "true";
}

export function localizedUrl(locale: string, path = ""): string {
  const p = path === "/" ? "" : path;
  return `${siteUrl()}/${locale}${p}`;
}

/** Region-qualified hreflang codes (UAE audience). */
const HREFLANG: Record<string, string> = { en: "en-AE", ar: "ar-AE" };

export function languageAlternates(path = ""): Record<string, string> {
  const out: Record<string, string> = {};
  for (const l of routing.locales) out[HREFLANG[l] ?? l] = localizedUrl(l, path);
  out["x-default"] = localizedUrl(routing.defaultLocale, path);
  return out;
}
