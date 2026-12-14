import { getTranslations } from "next-intl/server";
import { getFleetByIds, getFleetItems, humanize } from "@/lib/fleet";
import type { FleetGroup } from "@/data/vehicles";
import { VehiclePhoto } from "./VehiclePhoto";

/** Photo cards for the given fleet ids, or every photo in a group (read from public/fleet). */
export async function VehicleCards({ ids, group }: { ids?: readonly string[]; group?: FleetGroup }) {
  const t = await getTranslations("vehicles");
  const list = ids ? await getFleetByIds(ids) : await getFleetItems(group);
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {list.map((v) => {
        const title = t.has(`items.${v.id}.title`) ? t(`items.${v.id}.title`) : humanize(v.id);
        return (
          <li key={`${v.group}-${v.id}`} className="min-w-0">
            <figure className="flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white shadow-raised">
              <VehiclePhoto v={v} alt={title} sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw" />
              <figcaption className="flex-1 p-5">
                <h3 className="font-display text-lg font-bold text-ink">{title}</h3>
                {t.has(`items.${v.id}.text`) && <p className="mt-1 text-sm leading-relaxed text-body">{t(`items.${v.id}.text`)}</p>}
              </figcaption>
            </figure>
          </li>
        );
      })}
    </ul>
  );
}
