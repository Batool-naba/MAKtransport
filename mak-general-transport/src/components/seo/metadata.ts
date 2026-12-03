import type { Metadata } from "next";
import { isIndexable, languageAlternates, localizedUrl, siteUrl } from "./site";

/** Localized metadata with canonical + hreflang alternates, OG/Twitter and env-driven noindex. */
export function buildMetadata({
  locale, path = "", title, description,
}: { locale: string; path?: string; title: string; description: string }): Metadata {
  const url = localizedUrl(locale, path);
  const indexable = isIndexable();
  return {
    metadataBase: new URL(siteUrl()),
    title: { absolute: title },
    description,
    alternates: { canonical: url, languages: languageAlternates(path) },
    robots: indexable ? { index: true, follow: true } : { index: false, follow: false },
    openGraph: {
      type: "website", url, title, description,
      siteName: "M.A.K General Transport",
      locale: locale === "ar" ? "ar_AE" : "en_AE",
    },
    twitter: { card: "summary_large_image", title, description },
  };
}
