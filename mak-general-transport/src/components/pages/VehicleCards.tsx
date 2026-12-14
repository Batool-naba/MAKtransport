import { getTranslations } from "next-intl/server";
import { vehicles, type VehicleId } from "@/data/vehicles";
import { VehiclePhoto } from "./VehiclePhoto";

/** Photo cards for the given vehicles (all vehicles of a group, or a service's vehicles). */
export async function VehicleCards({ ids, group }: { ids?: readonly VehicleId[]; group?: "cars" | "trucks" }) {
  const t = await getTranslations("vehicles");
  const list = vehicles.filter((v) => (ids ? ids.includes(v.id) : group ? v.group === group : true));
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {list.map((v) => (
        <li key={v.id} className="min-w-0">
          <figure className="flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white shadow-raised">
            <VehiclePhoto v={v} alt={t(`items.${v.id}.title`)} sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw" />
            <figcaption className="flex-1 p-5">
              <h3 className="font-display text-lg font-bold text-ink">{t(`items.${v.id}.title`)}</h3>
              <p className="mt-1 text-sm leading-relaxed text-body">{t(`items.${v.id}.text`)}</p>
            </figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );
}
