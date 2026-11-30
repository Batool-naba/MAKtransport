export type NavKey = "home" | "about" | "services" | "fleet" | "industries" | "projects" | "gallery" | "safety" | "contact";

/** Primary header links (all routes exist in the sitemap plan). */
export const PRIMARY_NAV: { key: NavKey; href: string }[] = [
  { key: "home", href: "/" },
  { key: "about", href: "/about" },
  { key: "services", href: "/services" },
  { key: "fleet", href: "/fleet" },
  { key: "projects", href: "/projects" },
  { key: "contact", href: "/contact" },
];

/** Extra links shown in mobile drawer + footer. */
export const SECONDARY_NAV: { key: NavKey; href: string }[] = [
  { key: "industries", href: "/industries" },
  { key: "gallery", href: "/gallery" },
  { key: "safety", href: "/safety" },
];

/** Services dropdown entries: only the two categories confirmed on the client letterhead. */
export const SERVICE_LINKS: { key: "lightTrucks" | "heavyTrucks"; href: string }[] = [
  { key: "lightTrucks", href: "/services/light-truck-transport" },
  { key: "heavyTrucks", href: "/services/heavy-truck-transport" },
];

export function isActivePath(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/");
}
