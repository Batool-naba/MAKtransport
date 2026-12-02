import type { ReactNode } from "react";
import { Breadcrumb, Container, type Crumb } from "@/components/ui";

/** Compact cinematic dark banner (breadcrumb + unique H1). Transparent navbar sits over it via data-hero. */
export function PageBanner({
  crumbs, crumbLabel, eyebrow, title, lead, children,
}: { crumbs: Crumb[]; crumbLabel: string; eyebrow?: string; title: ReactNode; lead?: ReactNode; children?: ReactNode }) {
  return (
    <section data-hero="dark" className="mode-dark relative isolate overflow-hidden pt-28 pb-10 sm:pt-32 sm:pb-14">
      <div aria-hidden className="blob-green pointer-events-none absolute -top-24 start-[-8rem] -z-10 size-[26rem] opacity-40 blur-3xl" />
      <div aria-hidden className="blob-red pointer-events-none absolute -bottom-32 end-[-6rem] -z-10 size-[22rem] opacity-20 blur-3xl" />
      <Container>
        <Breadcrumb items={crumbs} label={crumbLabel} tone="dark" className="mb-5" />
        {eyebrow && (
          <p className="mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-green-400 rtl:text-sm rtl:tracking-normal">
            <span aria-hidden className="h-0.5 w-8 rounded-full bg-green-400" />
            {eyebrow}
          </p>
        )}
        <h1 className="max-w-3xl text-balance text-3xl font-bold leading-[1.1] text-white sm:text-4xl lg:text-5xl">{title}</h1>
        {lead && <p className="mt-4 max-w-2xl text-pretty text-base leading-relaxed text-white/80 sm:text-lg">{lead}</p>}
        {children && <div className="mt-6 flex flex-wrap gap-3">{children}</div>}
      </Container>
    </section>
  );
}
