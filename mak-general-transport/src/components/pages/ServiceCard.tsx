import type { ReactNode } from "react";
import { Link } from "@/i18n/routing";
import { GlassCard } from "@/components/ui";
import type { ServiceIcon } from "@/data/services";

export function ServiceCard({
  href, title, summary, cta, badges,
}: { href: string; icon?: ServiceIcon; title: string; summary: string; cta: string; badges?: ReactNode }) {
  return (
    <GlassCard variant="light" shine className="group flex h-full flex-col">
      <span aria-hidden className="mb-5 block h-1 w-12 rounded-full bg-[#087c41]" />
      {badges && <div className="mb-3 flex flex-wrap gap-2">{badges}</div>}
      <h3 className="text-xl font-bold text-[#101820]">{title}</h3>
      <p className="mt-2 flex-1 text-pretty leading-relaxed text-[#34443c]">{summary}</p>
      <Link href={href} className="mt-5 inline-flex min-h-11 items-center gap-2 font-semibold text-[#087c41] underline-offset-4 hover:underline">
        {cta}
      </Link>
    </GlassCard>
  );
}
