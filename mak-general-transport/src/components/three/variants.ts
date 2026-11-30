/**
 * Truck variants backed by the client-supplied GLBs in /public/models/trucks.
 * The optimized copies (meshopt + WebP, 1024px textures) live in /optimized and are the ones loaded.
 * Node contract: Tractor/Body, Steering_Wheel, Wheel_N_Left/Right, Trailer, Trailer_Wheel_N_Left/Right.
 * Model forward axis is +Z; <Truck/> normalises it to +X, centred, wheels on y=0.
 */
export type TruckVariant = 'reefer-semi' | 'flatbed-semi' | 'container-semi' | 'box-truck';

export interface TruckVariantInfo {
  url: string;
  /** original, untouched client file */
  originalUrl: string;
  /** normalised overall length in scene metres (model is scaled to this) */
  length: number;
  /** wheel radius in source-model metres */
  wheelRadius: number;
  /** root node name of the cab / body (used to place headlights) */
  frontNode: string;
  /** headlight height in source metres */
  lampY: number;
  label: string;
}

export const TRUCK_VARIANTS: Record<TruckVariant, TruckVariantInfo> = {
  'reefer-semi': {
    url: '/models/trucks/optimized/reefer-semi.glb',
    originalUrl: '/models/trucks/reefer-semi.glb',
    length: 16, wheelRadius: 0.52, frontNode: 'Tractor', lampY: 0.95, label: 'Reefer semi-trailer',
  },
  'flatbed-semi': {
    url: '/models/trucks/optimized/flatbed-semi.glb',
    originalUrl: '/models/trucks/flatbed-semi.glb',
    length: 16, wheelRadius: 0.52, frontNode: 'Tractor', lampY: 0.95, label: 'Flatbed semi-trailer',
  },
  'container-semi': {
    url: '/models/trucks/optimized/container-semi.glb',
    originalUrl: '/models/trucks/container-semi.glb',
    length: 16, wheelRadius: 0.52, frontNode: 'Tractor', lampY: 0.95, label: 'Container semi-trailer',
  },
  'box-truck': {
    url: '/models/trucks/optimized/box-truck.glb',
    originalUrl: '/models/trucks/box-truck.glb',
    length: 8, wheelRadius: 0.42, frontNode: 'Body', lampY: 0.85, label: 'Box truck',
  },
};
