import { publishedOnly, visible, type Gated } from "./gate";
import type { FleetId } from "./fleet";

export type ServiceId =
  | "light-truck-transport" | "heavy-truck-transport"
  | "flatbed-transport" | "low-bed-heavy-equipment" | "container-transport"
  | "construction-logistics" | "fleet-rental" | "corporate-cargo";

export type ServiceIcon = "truck" | "heavy" | "flatbed" | "lowbed" | "container" | "construction" | "rental" | "corporate";

export type Service = Gated & {
  id: ServiceId;
  /** Slug equals id; used in /services/[slug] and /quote?service=<slug>. */
  slug: ServiceId;
  /** true = printed on the client letterhead; false = candidate category needing approval. */
  confirmed: boolean;
  icon: ServiceIcon;
  vehicles: readonly FleetId[];
  related: readonly ServiceId[];
};

export const services: readonly Service[] = [
  { id: "light-truck-transport", slug: "light-truck-transport", published: true, confirmed: true, icon: "truck", vehicles: ["light-trucks"], related: ["heavy-truck-transport", "corporate-cargo"] },
  { id: "heavy-truck-transport", slug: "heavy-truck-transport", published: true, confirmed: true, icon: "heavy", vehicles: ["heavy-trucks"], related: ["light-truck-transport", "flatbed-transport"] },
  { id: "flatbed-transport", slug: "flatbed-transport", published: false, confirmed: false, icon: "flatbed", vehicles: ["flatbed"], related: ["heavy-truck-transport", "low-bed-heavy-equipment"] },
  { id: "low-bed-heavy-equipment", slug: "low-bed-heavy-equipment", published: false, confirmed: false, icon: "lowbed", vehicles: ["heavy-trucks"], related: ["flatbed-transport", "construction-logistics"] },
  { id: "container-transport", slug: "container-transport", published: false, confirmed: false, icon: "container", vehicles: ["container"], related: ["heavy-truck-transport", "corporate-cargo"] },
  { id: "construction-logistics", slug: "construction-logistics", published: false, confirmed: false, icon: "construction", vehicles: ["heavy-trucks"], related: ["low-bed-heavy-equipment", "heavy-truck-transport"] },
  { id: "fleet-rental", slug: "fleet-rental", published: false, confirmed: false, icon: "rental", vehicles: ["light-trucks", "heavy-trucks"], related: ["light-truck-transport", "heavy-truck-transport"] },
  { id: "corporate-cargo", slug: "corporate-cargo", published: false, confirmed: false, icon: "corporate", vehicles: ["light-trucks"], related: ["light-truck-transport", "container-transport"] },
];

export const visibleServices = () => visible(services);
export const publishedServices = () => publishedOnly(services);
export const getService = (slug: string) => visibleServices().find((s) => s.slug === slug);
