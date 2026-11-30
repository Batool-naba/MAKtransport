'use client';
/* eslint-disable react-hooks/set-state-in-effect, react-hooks/refs, react-hooks/immutability, @typescript-eslint/no-unused-vars -- R3F mutates three objects in frame loops; mount-detection effects are intentional */

/**
 * Public API of the 3D layer. Import the *Lazy components from pages/sections;
 * they are client-only (next/dynamic, ssr:false) and show the CSS poster while the chunk loads.
 */
import { createElement } from 'react';
import dynamic from 'next/dynamic';
import { Poster } from './shared';
import type { HeroCanvasProps } from './HeroCanvas';
import type { FleetCanvasProps } from './FleetCanvas';

export const HeroCanvasLazy = dynamic<HeroCanvasProps>(() => import('./HeroCanvas').then((m) => m.HeroCanvas), {
  ssr: false,
  loading: () => createElement(Poster, { variant: 'hero' }),
});

export const FleetCanvasLazy = dynamic<FleetCanvasProps>(() => import('./FleetCanvas').then((m) => m.FleetCanvas), {
  ssr: false,
  loading: () => createElement(Poster, { variant: 'fleet' }),
});

export type { HeroCanvasProps, HeroFallbackReason } from './HeroCanvas';
export type { FleetCanvasProps, FleetControlLabels } from './FleetCanvas';
export type { FleetViewerHandle, ViewPreset } from './FleetViewer';
export type { TruckVariant, TruckVariantInfo } from './variants';
export { TRUCK_VARIANTS } from './variants';
export {
  usePrefersReducedMotion,
  useDeviceTier,
  useWebGLSupport,
  useActiveCanvas,
  type DeviceTier,
  type Live,
} from './hooks';
