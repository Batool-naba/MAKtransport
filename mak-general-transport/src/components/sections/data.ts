import { company } from "@/data/company";

export type ServiceKey = "pickdrop" | "light" | "heavy" | "reefer" | "flatbed" | "container" | "equipment";
export type ServiceItem = { key: ServiceKey; slug: string; approved: boolean; icon: "truck" | "heavy" | "snow" | "flat" | "box" | "wrench" };

/** Only `approved: true` items render in production. Candidates render in development only. */
export const services: ServiceItem[] = [
  { key: "pickdrop", slug: "fleet-rental", approved: true, icon: "truck" },
  { key: "light", slug: "light-truck-transport", approved: true, icon: "truck" },
  { key: "heavy", slug: "heavy-truck-transport", approved: true, icon: "heavy" },
  { key: "reefer", slug: "refrigerated-transport", approved: true, icon: "snow" },
  { key: "flatbed", slug: "flatbed-transport", approved: true, icon: "flat" },
  { key: "container", slug: "container-transport", approved: true, icon: "box" },
  { key: "equipment", slug: "construction-logistics", approved: true, icon: "wrench" },
];

export function visibleServices() {
  return services.filter((s) => s.approved || process.env.NODE_ENV !== "production");
}

/** Every vehicle shown in the home Fleet section: photo models first, then the 3D truck bodies. */
export const fleetVariants = ["prado", "fortuner", "hilux", "hiluxWork", "flatbed", "container", "box"] as const;
export const fleetPhotos = {
  prado: { src: "/images/vehicles/prado.webp", fit: "contain" },
  fortuner: { src: "/images/vehicles/fortuner-desert.webp", fit: "cover" },
  hilux: { src: "/images/vehicles/hilux-rocco.webp", fit: "cover" },
  hiluxWork: { src: "/images/vehicles/hilux-single-cab.webp", fit: "contain" },
} as const;
export type FleetVariant = (typeof fleetVariants)[number];

/**
 * Coverage block on the home page. Stays hidden until the company confirms its real service areas;
 * today every line of it would read "to be confirmed", which is not credible to visitors.
 */
export const coveragePublished = false;

export const industryKeys = ["construction", "food", "retail", "industrial", "general"] as const;

export const phones = company.phones.map((p) => ({ label: p, href: `https://wa.me/${p.replace(/\D/g, "")}` }));
