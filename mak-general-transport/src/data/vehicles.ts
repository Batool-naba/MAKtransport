/** Vehicles shown on the home Fleet section, the /fleet page and the service pages. */
export type VehicleId = "prado" | "fortuner" | "hilux" | "hiluxWork" | "reefer" | "box" | "flatbed" | "container";
export type VehicleGroup = "cars" | "trucks";

export type Vehicle = {
  id: VehicleId;
  group: VehicleGroup;
  src: string;
  /** contain = studio shot on white; cover = lifestyle photo. */
  fit: "contain" | "cover";
  /** Quote form service id (see SERVICE_META in lib/validation.ts). */
  quote: string;
};

export const vehicles: readonly Vehicle[] = [
  { id: "prado", group: "cars", src: "/images/vehicles/prado.webp", fit: "contain", quote: "rental" },
  { id: "fortuner", group: "cars", src: "/images/vehicles/fortuner-desert.webp", fit: "cover", quote: "rental" },
  { id: "hilux", group: "cars", src: "/images/vehicles/hilux-rocco.webp", fit: "cover", quote: "rental" },
  { id: "hiluxWork", group: "cars", src: "/images/vehicles/hilux-single-cab.webp", fit: "contain", quote: "rental" },
  { id: "box", group: "trucks", src: "/images/vehicles/box-truck.webp", fit: "contain", quote: "light-truck" },
  { id: "reefer", group: "trucks", src: "/images/vehicles/reefer.webp", fit: "contain", quote: "reefer" },
  { id: "flatbed", group: "trucks", src: "/images/vehicles/flatbed.webp", fit: "contain", quote: "flatbed" },
  { id: "container", group: "trucks", src: "/images/vehicles/container.webp", fit: "cover", quote: "container" },
];

/** Minimal photo shape accepted by VehiclePhoto. */
export type Photo = { src: string; fit: "contain" | "cover" };

export const getVehicle = (id: VehicleId) => vehicles.find((v) => v.id === id)!;
