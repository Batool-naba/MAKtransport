import { visible, type Gated } from "./gate";

export type FleetVariant = "reefer-semi" | "flatbed-semi" | "container-semi" | "box-truck";
export type FleetId = "light-trucks" | "heavy-trucks" | "flatbed" | "container" | "reefer";

export type FleetCategory = Gated & {
  id: FleetId;
  variant: FleetVariant;
  /** Approved specs only (capacity, dimensions...). Empty until the client supplies verified values. */
  specs: readonly { labelKey: "payload" | "dimensions" | "bodyType"; value: string }[];
};

export const fleet: readonly FleetCategory[] = [
  { id: "light-trucks", variant: "box-truck", published: true, specs: [] },
  { id: "heavy-trucks", variant: "flatbed-semi", published: true, specs: [] },
  // Candidate categories: await client approval.
  { id: "flatbed", variant: "flatbed-semi", published: false, specs: [] },
  { id: "container", variant: "container-semi", published: false, specs: [] },
  { id: "reefer", variant: "reefer-semi", published: false, specs: [] },
];

export const visibleFleet = () => visible(fleet);
