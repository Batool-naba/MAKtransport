import fs from "node:fs/promises";
import path from "node:path";
import { fleetGroups, type FleetGroup, type FleetItem } from "@/data/vehicles";

/**
 * Fleet photos are read from public/fleet/<cars|trucks|construction>. Drop an image into one of those
 * folders and it appears in the home Fleet section, /fleet and the service pages on the next build.
 * File name = id (messages vehicles.items.<id> gives it a translated title; otherwise the name is humanised).
 */
const ROOT = path.join(process.cwd(), "public", "fleet");
const EXT = /\.(jpe?g|png|webp|avif|gif|jfif)$/i;

/** Curated order first; everything else follows alphabetically. */
const ORDER = ["prado", "fortuner", "hilux", "hiluxWork", "box", "reefer", "flatbed", "container", "dump-1", "dump-2", "dump-3"];

const QUOTE: Record<string, string> = {
  prado: "rental", fortuner: "rental", hilux: "rental", hiluxWork: "rental",
  box: "light-truck", reefer: "reefer", flatbed: "flatbed", container: "container",
};
const GROUP_QUOTE: Record<FleetGroup, string> = { cars: "rental", trucks: "", construction: "construction" };

/** Studio shots (near-white corners) are shown whole on white; other photos fill the frame. */
async function detectFit(file: string): Promise<"contain" | "cover"> {
  try {
    const sharp = (await import("sharp")).default;
    const { data, info } = await sharp(file).resize(40, 40, { fit: "fill" }).removeAlpha().raw().toBuffer({ resolveWithObject: true });
    const px = (x: number, y: number) => { const i = (y * info.width + x) * 3; return [data[i], data[i + 1], data[i + 2]]; };
    const corners = [px(0, 0), px(39, 0), px(0, 39), px(39, 39), px(20, 0)];
    return corners.every((c) => c.every((v) => v > 235)) ? "contain" : "cover";
  } catch {
    return "contain";
  }
}

let cache: Promise<FleetItem[]> | null = null;

async function load(): Promise<FleetItem[]> {
  const out: FleetItem[] = [];
  for (const group of fleetGroups) {
    let names: string[] = [];
    try { names = await fs.readdir(path.join(ROOT, group)); } catch { continue; }
    for (const name of names.filter((n) => EXT.test(n))) {
      const id = name.replace(EXT, "");
      out.push({
        id, group, src: `/fleet/${group}/${encodeURIComponent(name)}`,
        fit: await detectFit(path.join(ROOT, group, name)),
        quote: QUOTE[id] ?? GROUP_QUOTE[group],
      });
    }
  }
  const rank = (id: string) => { const i = ORDER.indexOf(id); return i === -1 ? ORDER.length : i; };
  return out.sort((a, b) => rank(a.id) - rank(b.id) || a.id.localeCompare(b.id));
}

/** All fleet photos, optionally for one group. Cached per build. */
export async function getFleetItems(group?: FleetGroup | readonly FleetGroup[]): Promise<FleetItem[]> {
  cache ??= load();
  const all = await cache;
  if (!group) return all;
  const g = Array.isArray(group) ? group : [group];
  return all.filter((i) => (g as readonly string[]).includes(i.group));
}

export async function getFleetByIds(ids: readonly string[]): Promise<FleetItem[]> {
  const all = await getFleetItems();
  return ids.map((id) => all.find((i) => i.id === id)).filter((i): i is FleetItem => !!i);
}

/** "hiluxWork" / "toyota-hilux_4x4" -> "Hilux Work" / "Toyota Hilux 4x4". */
export function humanize(id: string): string {
  return id.replace(/([a-z])([A-Z])/g, "$1 $2").replace(/[-_]+/g, " ").trim().replace(/\b\w/g, (c) => c.toUpperCase());
}

/** Photo for a service card or page header: first photo of its folder, else of its first vehicle. */
export async function getServicePhoto(sv: { vehicles: readonly string[]; photoGroup?: FleetGroup }): Promise<FleetItem | undefined> {
  if (sv.photoGroup) { const g = await getFleetItems(sv.photoGroup); if (g[0]) return g[0]; }
  return (await getFleetByIds(sv.vehicles.slice(0, 1)))[0];
}

/** Construction-site photos from public/sites (drop images there; they show on the construction service page). */
export async function getSitePhotos(): Promise<{ src: string; id: string }[]> {
  try {
    const names = (await fs.readdir(path.join(process.cwd(), "public", "sites"))).filter((n) => EXT.test(n)).sort();
    return names.map((n) => ({ id: n.replace(EXT, ""), src: `/sites/${encodeURIComponent(n)}` }));
  } catch { return []; }
}
