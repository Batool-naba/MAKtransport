import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Container({
  as: Tag = "div", className, children, narrow,
}: { as?: ElementType; className?: string; children: ReactNode; narrow?: boolean }) {
  return (
    <Tag className={cn("mx-auto w-full px-5 sm:px-8", narrow ? "max-w-4xl" : "max-w-[1280px]", className)}>
      {children}
    </Tag>
  );
}
