import Image from "next/image";
import type { Vehicle } from "@/data/vehicles";

/** Vehicle photo inside a fixed-ratio frame. Studio shots sit on white; lifestyle photos fill the frame. */
export function VehiclePhoto({ v, alt, sizes, className = "aspect-[16/10]" }: { v: Vehicle; alt: string; sizes: string; className?: string }) {
  return (
    <div className={`relative w-full overflow-hidden bg-white ${className}`}>
      <Image src={v.src} alt={alt} fill sizes={sizes} className={v.fit === "contain" ? "object-contain p-2" : "object-cover"} />
    </div>
  );
}
