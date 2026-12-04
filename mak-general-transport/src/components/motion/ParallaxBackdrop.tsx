"use client";
import Image from "next/image";
import { ParallaxLayer } from "./ParallaxLayer";

/**
 * Full-bleed photographic background with parallax and a brand-colour scrim for text contrast.
 * Renders nothing when `src` is empty, so no placeholder or invented imagery ever ships.
 * Use only real company photos or properly licensed images (record them in ASSET-LICENSES.md).
 */
export function ParallaxBackdrop({ src, speed = 24, priority = false }: { src?: string | null; speed?: number; priority?: boolean }) {
  if (!src) return null;
  return (
    <>
      <ParallaxLayer speed={speed} fromTop={priority} aria-hidden className="pointer-events-none absolute inset-x-0 -inset-y-[14%] -z-20">
        <Image src={src} alt="" fill sizes="100vw" priority={priority} className="object-cover object-center" />
      </ParallaxLayer>
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-asphalt-950/90 via-asphalt-950/60 to-asphalt-950/20 rtl:bg-gradient-to-l" />
    </>
  );
}
