/** Shared types for the fleet photo folders (see src/lib/fleet.ts). */
export type FleetGroup = "cars" | "trucks" | "construction";
export const fleetGroups: readonly FleetGroup[] = ["cars", "trucks", "construction"];

/** Minimal photo shape accepted by VehiclePhoto. contain = studio shot on white; cover = lifestyle photo. */
export type Photo = { src: string; fit: "contain" | "cover" };

export type FleetItem = Photo & {
  /** File name without extension, e.g. "prado". Also the key in messages vehicles.items.<id>. */
  id: string;
  group: FleetGroup;
  /** Quote form service id (SERVICE_META in lib/validation.ts), or "" for the plain quote page. */
  quote: string;
};
