import { cn } from "@/lib/utils";
import { isDev } from "@/data/gate";

/** Development-only marker for unpublished/unapproved content. Renders nothing in production. */
export function PendingBadge({ label, show = true, className }: { label: string; show?: boolean; className?: string }) {
  if (!isDev || !show) return null;
  return (
    <span className={cn("inline-flex items-center rounded-full border border-dashed border-[#c71924]/50 bg-[#c71924]/10 px-3 py-1 text-xs font-semibold text-[#a5121b]", className)}>
      {label}
    </span>
  );
}

/** Public label for proposed (not yet client-confirmed) content. */
export function ProposedBadge({ label, className }: { label: string; className?: string }) {
  return (
    <span className={cn("inline-flex items-center rounded-full bg-[#e9f6ef] px-3 py-1 text-xs font-semibold text-[#066a37]", className)}>
      {label}
    </span>
  );
}
