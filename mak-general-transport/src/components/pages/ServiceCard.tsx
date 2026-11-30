import { ArrowRight, Boxes, Briefcase, Container as ContainerIcon, HardHat, KeyRound, Layers, Truck, Weight } from "lucide-react";
import type { ReactNode } from "react";
import { Link } from "@/i18n/routing";
import { GlassCard } from "@/components/ui";
import type { ServiceIcon } from "@/data/services";

const ICONS: Record<ServiceIcon, typeof Truck> = {
  truck: Truck, heavy: Weight, flatbed: Layers, lowbed: Boxes, container: ContainerIcon,
  construction: HardHat, rental: KeyRound, corporate: Briefcase,
};

export function ServiceGlyph({ icon, className = "size-6" }: { icon: ServiceIcon; className?: string }) {
  const I = ICONS[icon];
  return <I className={className} aria-hidden />;
}

export function ServiceCard({
  href, icon, title, summary, cta, badges,
}: { href: string; icon: ServiceIcon; title: string; summary: string; cta: string; badges?: ReactNode }) {
  return (
    <GlassCard variant="light" shine className="group flex h-full flex-col">
      <span className="mb-5 grid size-14 place-items-center rounded-2xl bg-[#e9f6ef] text-[#087c41]">
        <ServiceGlyph icon={icon} className="size-7" />
      </span>
      {badges && <div className="mb-3 flex flex-wrap gap-2">{badges}</div>}
      <h3 className="text-xl font-bold text-[#101820]">{title}</h3>
      <p className="mt-2 flex-1 text-pretty leading-relaxed text-[#34443c]">{summary}</p>
      <Link href={href} className="mt-5 inline-flex min-h-11 items-center gap-2 font-semibold text-[#087c41] underline-offset-4 hover:underline">
        {cta}
        <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
      </Link>
    </GlassCard>
  );
}
