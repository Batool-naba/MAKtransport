import { company } from "@/data/company";

export type ServiceKey = "pickdrop" | "light" | "heavy" | "reefer" | "flatbed" | "container" | "equipment";
export type ServiceItem = { key: ServiceKey; approved: boolean; icon: "truck" | "heavy" | "snow" | "flat" | "box" | "wrench" };

/** Only `approved: true` items render in production. Candidates render in development only. */
export const services: ServiceItem[] = [
  { key: "pickdrop", approved: true, icon: "truck" },
  { key: "light", approved: true, icon: "truck" },
  { key: "heavy", approved: true, icon: "heavy" },
  { key: "reefer", approved: false, icon: "snow" },
  { key: "flatbed", approved: true, icon: "flat" },
  { key: "container", approved: true, icon: "box" },
  { key: "equipment", approved: true, icon: "wrench" },
];

export function visibleServices() {
  return services.filter((s) => s.approved || process.env.NODE_ENV !== "production");
}

export const fleetVariants = ["reefer", "flatbed", "container", "box"] as const;
export type FleetVariant = (typeof fleetVariants)[number];

/**
 * Coverage block on the home page. Stays hidden until the company confirms its real service areas;
 * today every line of it would read "to be confirmed", which is not credible to visitors.
 */
export const coveragePublished = false;

export const industryKeys = ["construction", "food", "retail", "industrial", "general"] as const;

export const phones = company.phones.map((p) => ({ label: p, href: `tel:${p.replace(/[^+\d]/g, "")}` }));
