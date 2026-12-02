import { cn } from "@/lib/utils";
import { isDev } from "@/data/gate";

/** Development-only marker for unpublished/unapproved content. Renders nothing in production. */
export function PendingBadge({ label, show = true, className }: { label: string; show?: boolean; className?: string }) {
  if (!isDev || !show) return null;
  return (
    <span className={cn("inline-flex items-center rounded-full border border-dashed border-red-500/50 bg-red-500/10 px-3 py-1 text-xs font-semibold text-red-700", className)}>
      {label}
    </span>
  );
}

/** Public label for proposed (not yet client-confirmed) content. */
export function ProposedBadge({ label, className }: { label: string; className?: string }) {
  return (
    <span className={cn("inline-flex items-center rounded-full bg-tint px-3 py-1 text-xs font-semibold text-green-600", className)}>
      {label}
    </span>
  );
}
