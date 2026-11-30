import { ChevronRight } from "lucide-react";
import { Link } from "@/i18n/routing";
import { cn } from "@/lib/utils";

export type Crumb = { label: string; href?: string };

/** Last item is the current page. Pass a localized `label` for the nav aria-label. */
export function Breadcrumb({
  items, label = "Breadcrumb", tone = "light", className,
}: { items: Crumb[]; label?: string; tone?: "light" | "dark"; className?: string }) {
  return (
    <nav aria-label={label} className={className}>
      <ol className={cn("flex flex-wrap items-center gap-x-1 gap-y-1 text-sm", tone === "dark" ? "text-white/75" : "text-[#52645b]")}>
        {items.map((c, i) => {
          const last = i === items.length - 1;
          return (
            <li key={i} className="flex items-center gap-1">
              {c.href && !last ? (
                <Link href={c.href} className="inline-flex min-h-11 items-center rounded px-1 underline-offset-4 hover:underline">{c.label}</Link>
              ) : (
                <span aria-current={last ? "page" : undefined} className={cn("px-1", last && (tone === "dark" ? "font-semibold text-white" : "font-semibold text-[#101820]"))}>{c.label}</span>
              )}
              {!last && <ChevronRight aria-hidden className="size-4 opacity-60 rtl:rotate-180" />}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
