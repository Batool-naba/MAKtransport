import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Eyebrow + title + lead. `tone="dark"` is for dark sections (light text). */
export function SectionHeading({
  eyebrow, title, lead, align = "start", tone = "light", as: Tag = "h2", id, className,
}: {
  eyebrow?: ReactNode; title: ReactNode; lead?: ReactNode;
  align?: "start" | "center"; tone?: "light" | "dark"; as?: ElementType; id?: string; className?: string;
}) {
  const dark = tone === "dark";
  return (
    <header className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && (
        <p className={cn("mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] rtl:text-sm rtl:tracking-normal",
          dark ? "text-[#27ba73]" : "text-[#087c41]")}>
          <span aria-hidden className={cn("h-0.5 w-8 rounded-full", dark ? "bg-[#27ba73]" : "bg-[#087c41]")} />
          {eyebrow}
        </p>
      )}
      <Tag id={id} className={cn("text-balance text-3xl font-bold leading-[1.1] sm:text-4xl lg:text-5xl", dark ? "text-white" : "text-[#101820]")}>
        {title}
      </Tag>
      {lead && (
        <p className={cn("mt-4 text-pretty text-base leading-relaxed sm:text-lg", dark ? "text-white/80" : "text-[#34443c]")}>{lead}</p>
      )}
    </header>
  );
}
