import type { ReactNode } from "react";
import { Link } from "@/i18n/routing";
import { GlassCard } from "@/components/ui";
import type { ServiceIcon } from "@/data/services";
import type { Vehicle } from "@/data/vehicles";
import { VehiclePhoto } from "./VehiclePhoto";

export function ServiceCard({
  href, title, summary, cta, badges, photo,
}: { href: string; icon?: ServiceIcon; title: string; summary: string; cta: string; badges?: ReactNode; photo?: Vehicle }) {
  return (
    <GlassCard variant="light" shine padded={false} className="group flex h-full flex-col overflow-hidden">
      {photo && <VehiclePhoto v={photo} alt={title} sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="aspect-[16/10] border-b border-line" />}
      <div className="flex flex-1 flex-col p-6">
        <span aria-hidden className="mb-4 block h-1 w-12 rounded-full bg-hiviz-500" />
        {badges && <div className="mb-3 flex flex-wrap gap-2">{badges}</div>}
        <h3 className="text-xl font-bold text-ink">{title}</h3>
        <p className="mt-2 flex-1 text-pretty leading-relaxed text-body">{summary}</p>
        <Link href={href} className="mt-5 inline-flex min-h-11 items-center gap-2 font-semibold text-green-500 underline-offset-4 hover:underline">
          {cta}<span className="sr-only">: {title}</span>
        </Link>
      </div>
    </GlassCard>
  );
}
