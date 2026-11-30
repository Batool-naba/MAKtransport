'use client';
/* eslint-disable react-hooks/set-state-in-effect, react-hooks/refs, react-hooks/immutability, @typescript-eslint/no-unused-vars -- R3F mutates three objects in frame loops; mount-detection effects are intentional */

import { Suspense, useEffect, useRef, useState, type CSSProperties } from 'react';
import { Canvas } from '@react-three/fiber';
import { HeroScene } from './HeroScene';
import { preloadTruck } from './Truck';
import { Poster, ContextGuard, PerfGovernor, SceneErrorBoundary } from './shared';
import {
  useActiveCanvas,
  useDeviceTier,
  useInViewport,
  usePageVisible,
  usePrefersReducedMotion,
  useReportCanvasVisible,
  useWebGLSupport,
  type Live,
} from './hooks';
import type { TruckVariant } from './variants';

export type HeroFallbackReason = 'no-webgl' | 'low-end' | 'context-lost' | 'error' | 'other-canvas';

export interface HeroCanvasProps {
  /** Size/position the wrapper with your own class (it fills its box; needs a height). */
  className?: string;
  style?: CSSProperties;
  /** Scroll progress 0..1 (number or ref) - camera only, never hijacks scroll. */
  progress?: Live;
  variant?: Extract<TruckVariant, 'reefer-semi' | 'flatbed-semi'>;
  /** m/s once revealed. 0 = parked. Ignored under reduced motion. */
  cruiseSpeed?: number;
  /** External pause (e.g. a modal is open). */
  paused?: boolean;
  /** Render 3D even on data-saver / very weak devices. Default false (poster only). */
  allowOnMinimal?: boolean;
  /** Fraction of width to push the truck right (text|visual split). Default 0.17. */
  viewShift?: number;
  onFallback?: (reason: HeroFallbackReason) => void;
  onReady?: () => void;
}

export function HeroCanvas({
  className,
  style,
  progress,
  variant = 'reefer-semi',
  cruiseSpeed = 5,
  paused = false,
  allowOnMinimal = false,
  viewShift = 0.17,
  onFallback,
  onReady,
}: HeroCanvasProps) {
  const wrap = useRef<HTMLDivElement>(null);
  const inView = useInViewport(wrap, '100px');
  useReportCanvasVisible('hero', inView);
  const active = useActiveCanvas();
  const pageVisible = usePageVisible();
  const reduced = usePrefersReducedMotion();
  const tier = useDeviceTier();
  const webgl = useWebGLSupport();

  const [lost, setLost] = useState(false);
  const [failed, setFailed] = useState(false);
  const [ready, setReady] = useState(false);
  const [epoch, setEpoch] = useState(0);
  const [dpr, setDpr] = useState(1);
  const [effects, setEffects] = useState(true);

  const otherCanvas = active === 'fleet';
  const lowEndBlocked = tier === 'minimal' && !allowOnMinimal;
  const canRender = tier !== null && webgl === true && !lowEndBlocked && !lost && !failed && !otherCanvas;
  const maxDpr = tier === 'high' ? 1.5 : 1;

  const fb = useRef(onFallback);
  fb.current = onFallback;
  useEffect(() => {
    if (webgl === false) fb.current?.('no-webgl');
    else if (lowEndBlocked) fb.current?.('low-end');
  }, [webgl, lowEndBlocked]);
  useEffect(() => {
    if (otherCanvas) fb.current?.('other-canvas');
  }, [otherCanvas]);

  useEffect(() => {
    if (canRender) preloadTruck(variant);
  }, [canRender, variant]);
  useEffect(() => {
    setDpr(maxDpr);
  }, [maxDpr]);
  useEffect(() => {
    if (!otherCanvas) return;
    setReady(false);
  }, [otherCanvas]);

  // never leave the poster up forever if the model is slow
  useEffect(() => {
    if (!canRender || ready) return;
    const t = setTimeout(() => setReady(true), 9000);
    return () => clearTimeout(t);
  }, [canRender, ready]);

  const running = inView && pageVisible && !paused;
  const frameloop = running && !reduced ? 'always' : 'demand';

  return (
    <div
      ref={wrap}
      className={className}
      style={{ position: 'relative', overflow: 'hidden', ...style }}
      aria-hidden="true"
      data-three="hero"
    >
      <Poster variant="hero" />
      {canRender && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            opacity: ready ? 1 : 0,
            transition: reduced ? 'none' : 'opacity 700ms ease',
          }}
        >
          <SceneErrorBoundary
            fallback={null}
            onError={() => {
              setFailed(true);
              fb.current?.('error');
            }}
          >
            <Canvas
              key={epoch}
              frameloop={frameloop}
              dpr={dpr}
              camera={{ fov: 32, near: 0.1, far: 220, position: [24, 0.7, 17] }}
              gl={{ antialias: tier === 'high' && !effects, powerPreference: 'high-performance', alpha: false }}
              style={{ position: 'absolute', inset: 0 }}
              onCreated={({ gl }) => {
                gl.toneMappingExposure = 1.05;
              }}
            >
              <ContextGuard
                onLost={() => {
                  setLost(true);
                  setReady(false);
                  fb.current?.('context-lost');
                }}
                onRestored={() => {
                  setLost(false);
                  setEpoch((e) => e + 1);
                }}
              />
              <PerfGovernor maxDpr={maxDpr} onDpr={setDpr} onFallback={() => setEffects(false)} />
              <Suspense fallback={null}>
                <HeroScene
                  variant={variant}
                  progress={progress}
                  cruiseSpeed={cruiseSpeed}
                  postprocessing={tier === 'high' && effects}
                  lowPower={tier !== 'high'}
                  reducedMotion={reduced}
                  viewShift={viewShift}
                  onLoaded={() => {
                    setReady(true);
                    onReady?.();
                  }}
                />
              </Suspense>
            </Canvas>
          </SceneErrorBoundary>
        </div>
      )}
    </div>
  );
}

export default HeroCanvas;
