import { visible, type Gated } from "./gate";
import type { ServiceId } from "./services";

export type IndustryId = "construction" | "manufacturing" | "retail" | "ports" | "infrastructure" | "oilgas";

export type Industry = Gated & {
  id: IndustryId;
  /** false = proposed use case, rendered with a "Proposed use case" label until the client confirms. */
  approved: boolean;
  services: readonly ServiceId[];
};

export const industries: readonly Industry[] = [
  { id: "construction", published: true, approved: false, services: ["heavy-truck-transport", "light-truck-transport"] },
  { id: "manufacturing", published: true, approved: false, services: ["heavy-truck-transport", "light-truck-transport"] },
  { id: "retail", published: true, approved: false, services: ["light-truck-transport"] },
  { id: "ports", published: true, approved: false, services: ["heavy-truck-transport"] },
  { id: "infrastructure", published: true, approved: false, services: ["heavy-truck-transport"] },
  { id: "oilgas", published: false, approved: false, services: ["heavy-truck-transport"] },
];

export const visibleIndustries = () => visible(industries);
