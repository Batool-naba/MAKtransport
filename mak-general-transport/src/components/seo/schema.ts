import { company } from "@/data/company";
import { localizedUrl, siteUrl } from "./site";

/** Verified fields only (letterhead). No ratings, founding date, geo, hours or logo until approved. */
export function organizationSchema(locale: string) {
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "LocalBusiness"],
    "@id": `${siteUrl()}/#organization`,
    name: company.name,
    alternateName: company.short,
    description: company.description,
    slogan: company.tagline,
    url: localizedUrl(locale),
    telephone: [...company.phones],
    email: company.emails[0],
    address: { "@type": "PostalAddress", addressLocality: "Abu Dhabi", addressCountry: "AE" },
    contactPoint: [{
      "@type": "ContactPoint", contactType: "customer service",
      telephone: company.phones[0], email: company.emails[0],
    }],
  };
}

export function serviceSchema(locale: string, { name, description, slug }: { name: string; description: string; slug: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: localizedUrl(locale, `/services/${slug}`),
    provider: { "@id": `${siteUrl()}/#organization` },
  };
}

export function faqSchema(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question", name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function breadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: it.url })),
  };
}
