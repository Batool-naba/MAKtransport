import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { languageAlternates, localizedUrl } from "@/components/seo/site";
import { publishedServices } from "@/data/services";
import { publishedOnly } from "@/data/gate";
import { industries } from "@/data/industries";
import { fleet } from "@/data/fleet";
import { hasPublishedGallery, hasPublishedProjects } from "@/data/projects";

/** Published routes only, in both locales. Empty sections (projects/gallery) are omitted. */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths: string[] = ["", "/about", "/services", "/quote", "/contact", "/safety", "/privacy", "/terms"];
  paths.push(...publishedServices().map((s) => `/services/${s.slug}`));
  if (publishedOnly(fleet).length) paths.push("/fleet");
  if (publishedOnly(industries).length) paths.push("/industries");
  if (hasPublishedProjects()) paths.push("/projects");
  if (hasPublishedGallery()) paths.push("/gallery");

  const lastModified = new Date(); // build/revalidation time
  return paths.flatMap((p) =>
    routing.locales.map((locale) => ({
      url: localizedUrl(locale, p),
      lastModified,
      alternates: { languages: languageAlternates(p) },
    })),
  );
}
