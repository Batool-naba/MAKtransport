import { publishedOnly, visible, type Gated } from "./gate";
import type { Photo, VehicleId } from "./vehicles";

/** Site photos for the construction service (owner supplied). */
const constructionPhotos: readonly Photo[] = [
  { src: "/images/construction/dump-1.webp", fit: "cover" },
  { src: "/images/construction/dump-2.webp", fit: "cover" },
  { src: "/images/construction/dump-3.webp", fit: "cover" },
];

export type ServiceId =
  | "fleet-rental" | "light-truck-transport" | "heavy-truck-transport"
  | "flatbed-transport" | "container-transport" | "refrigerated-transport"
  | "construction-logistics" | "low-bed-heavy-equipment" | "corporate-cargo";

export type ServiceIcon = "truck" | "heavy" | "flatbed" | "lowbed" | "container" | "construction" | "rental" | "corporate";
export type ServiceGroup = "vehicles" | "trucks" | "construction";

export type Service = Gated & {
  id: ServiceId;
  /** Slug equals id; used in /services/[slug]. */
  slug: ServiceId;
  /** Quote form service id (SERVICE_META in lib/validation.ts), so /quote preselects the right option. */
  quote: string;
  group: ServiceGroup;
  confirmed: boolean;
  icon: ServiceIcon;
  vehicles: readonly VehicleId[];
  /** Overrides the vehicle photos on the service card and page. */
  photos?: readonly Photo[];
  related: readonly ServiceId[];
};

export const services: readonly Service[] = [
  { id: "fleet-rental", slug: "fleet-rental", quote: "rental", group: "vehicles", published: true, confirmed: true, icon: "rental", vehicles: ["prado", "fortuner", "hilux", "hiluxWork"], related: ["construction-logistics", "light-truck-transport"] },
  { id: "light-truck-transport", slug: "light-truck-transport", quote: "light-truck", group: "trucks", published: true, confirmed: true, icon: "truck", vehicles: ["box", "flatbed"], related: ["refrigerated-transport", "heavy-truck-transport"] },
  { id: "heavy-truck-transport", slug: "heavy-truck-transport", quote: "heavy-truck", group: "trucks", published: true, confirmed: true, icon: "heavy", vehicles: ["container", "flatbed"], related: ["container-transport", "flatbed-transport"] },
  { id: "flatbed-transport", slug: "flatbed-transport", quote: "flatbed", group: "trucks", published: true, confirmed: true, icon: "flatbed", vehicles: ["flatbed"], related: ["heavy-truck-transport", "construction-logistics"] },
  { id: "container-transport", slug: "container-transport", quote: "container", group: "trucks", published: true, confirmed: true, icon: "container", vehicles: ["container"], related: ["heavy-truck-transport", "flatbed-transport"] },
  { id: "refrigerated-transport", slug: "refrigerated-transport", quote: "reefer", group: "trucks", published: true, confirmed: true, icon: "truck", vehicles: ["reefer"], related: ["light-truck-transport", "container-transport"] },
  { id: "construction-logistics", slug: "construction-logistics", quote: "construction", group: "construction", published: true, confirmed: true, icon: "construction", vehicles: ["flatbed", "container"], photos: constructionPhotos, related: ["fleet-rental", "flatbed-transport"] },
  // Not confirmed by the owner: hidden in production.
  { id: "low-bed-heavy-equipment", slug: "low-bed-heavy-equipment", quote: "low-bed", group: "construction", published: false, confirmed: false, icon: "lowbed", vehicles: [], related: ["flatbed-transport", "construction-logistics"] },
  { id: "corporate-cargo", slug: "corporate-cargo", quote: "corporate", group: "trucks", published: false, confirmed: false, icon: "corporate", vehicles: [], related: ["light-truck-transport", "container-transport"] },
];

export const visibleServices = () => visible(services);
export const publishedServices = () => publishedOnly(services);
export const getService = (slug: string) => visibleServices().find((s) => s.slug === slug);
