import Image, { type ImageProps } from "next/image";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const RATIOS = { "1/1": "aspect-square", "4/3": "aspect-[4/3]", "3/2": "aspect-[3/2]", "16/9": "aspect-video", "3/4": "aspect-[3/4]", "21/9": "aspect-[21/9]" } as const;

/** Rounded, aspect-locked image frame with optional caption. `alt` is required (use "" only when decorative). */
export function ImageFrame({
  ratio = "4/3", caption, alt, overlay = false, rounded = "3xl", className, imageClassName, ...img
}: Omit<ImageProps, "className" | "fill"> & {
  ratio?: keyof typeof RATIOS; caption?: ReactNode; overlay?: boolean;
  rounded?: "xl" | "2xl" | "3xl"; className?: string; imageClassName?: string;
}) {
  return (
    <figure className={cn("group relative overflow-hidden bg-[#e9f6ef] shadow-[0_10px_40px_rgba(16,24,32,.12)]",
      RATIOS[ratio], rounded === "xl" ? "rounded-xl" : rounded === "2xl" ? "rounded-2xl" : "rounded-3xl", className)}>
      <Image fill alt={alt} sizes={img.sizes ?? "(min-width:1024px) 50vw, 100vw"} {...img}
        className={cn("object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none", imageClassName)} />
      {overlay && <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#101820]/70 via-transparent to-transparent" />}
      {caption && <figcaption className="absolute inset-x-0 bottom-0 p-4 text-sm font-medium text-white">{caption}</figcaption>}
    </figure>
  );
}
