'use client';
/* eslint-disable react-hooks/set-state-in-effect, react-hooks/refs, react-hooks/immutability, @typescript-eslint/no-unused-vars -- R3F mutates three objects in frame loops; mount-detection effects are intentional */

import { Suspense, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type Ref } from 'react';
import { Canvas } from '@react-three/fiber';
import { FleetViewer, type FleetViewerHandle, type ViewPreset } from './FleetViewer';
import { preloadTruck } from './Truck';
import { ContextGuard, PerfGovernor, Poster, SceneErrorBoundary } from './shared';
import {
  useDeviceTier,
  useInViewport,
  usePageVisible,
  usePrefersReducedMotion,
  useReportCanvasVisible,
  useWebGLSupport,
} from './hooks';
import type { TruckVariant } from './variants';

export type { FleetViewerHandle, ViewPreset };

export interface FleetControlLabels {
  group: string;
  rotateLeft: string;
  rotateRight: string;
  zoomIn: string;
  zoomOut: string;
  reset: string;
  autoRotate: string;
  front: string;
  side: string;
  rear: string;
  cab: string;
}
export const DEFAULT_FLEET_LABELS: FleetControlLabels = {
  group: '3D viewer controls',
  rotateLeft: 'Rotate left',
  rotateRight: 'Rotate right',
  zoomIn: 'Zoom in',
  zoomOut: 'Zoom out',
  reset: 'Reset view',
  autoRotate: 'Auto-rotate',
  front: 'Front',
  side: 'Side',
  rear: 'Rear',
  cab: 'Cab',
};

export interface FleetCanvasProps {
  /** Required: accessible description of the 3D view (canvas gets role="img"). */
  ariaLabel: string;
  variant?: TruckVariant;
  className?: string;
  style?: CSSProperties;
  /** Imperative handle (React 19 ref prop) - drive the viewer from your own buttons. */
  ref?: Ref<FleetViewerHandle>;
  autoRotate?: boolean;
  onAutoRotateChange?: (v: boolean) => void;
  /** Built-in keyboard-accessible toolbar. Default true. */
  showControls?: boolean;
  labels?: Partial<FleetControlLabels>;
  azimuthLimits?: [number, number];
  polarLimits?: [number, number];
  onPresetChange?: (p: ViewPreset) => void;
  allowOnMinimal?: boolean;
  onReady?: () => void;
}

const btn: CSSProperties = {
  minWidth: 40,
  minHeight: 40,
  padding: '0 12px',
  borderRadius: 10,
  border: '1px solid rgba(255,255,255,0.18)',
  background: 'rgba(16,24,32,0.72)',
  backdropFilter: 'blur(8px)',
  color: '#fff',
  font: '600 13px/1 system-ui, sans-serif',
  cursor: 'pointer',
};

export function FleetCanvas({
  ariaLabel,
  variant = 'reefer-semi',
  className,
  style,
  ref,
  autoRotate: autoRotateProp = false,
  onAutoRotateChange,
  showControls = true,
  labels,
  azimuthLimits,
  polarLimits,
  onPresetChange,
  allowOnMinimal = true,
  onReady,
}: FleetCanvasProps) {
  const L = { ...DEFAULT_FLEET_LABELS, ...labels };
  const wrap = useRef<HTMLDivElement>(null);
  const near = useInViewport(wrap, '200px');
  useReportCanvasVisible('fleet', near);
  const pageVisible = usePageVisible();
  const reduced = usePrefersReducedMotion();
  const tier = useDeviceTier();
  const webgl = useWebGLSupport();

  const [auto, setAuto] = useState(autoRotateProp);
  useEffect(() => setAuto(autoRotateProp), [autoRotateProp]);
  const [preset, setPreset] = useState<ViewPreset>('default');
  const [ready, setReady] = useState(false);
  const [lost, setLost] = useState(false);
  const [failed, setFailed] = useState(false);
  const [epoch, setEpoch] = useState(0);
  const [dpr, setDpr] = useState(1);
  const [effects, setEffects] = useState(true);
  const handle = useRef<FleetViewerHandle | null>(null);

  const lowEndBlocked = tier === 'minimal' && !allowOnMinimal;
  // Strict "one canvas": only mounted while in/near the viewport (fleet wins over hero).
  const canRender = tier !== null && webgl === true && !lowEndBlocked && !lost && !failed && near;
  const maxDpr = tier === 'high' ? 1.5 : 1;
  const frameloop = pageVisible && !reduced ? 'always' : 'demand';

  useEffect(() => {
    if (canRender) preloadTruck(variant);
  }, [canRender, variant]);
  useEffect(() => setDpr(maxDpr), [maxDpr]);
  useEffect(() => {
    if (!canRender) setReady(false);
  }, [canRender]);
  useEffect(() => {
    if (!canRender || ready) return;
    const t = setTimeout(() => setReady(true), 9000);
    return () => clearTimeout(t);
  }, [canRender, ready]);

  const setHandle = (h: FleetViewerHandle | null) => {
    handle.current = h;
    if (typeof ref === 'function') ref(h);
    else if (ref) (ref as { current: FleetViewerHandle | null }).current = h;
  };

  const choosePreset = (p: ViewPreset) => {
    handle.current?.setPreset(p);
    setPreset(p);
  };
  const toggleAuto = () => {
    setAuto((a) => {
      onAutoRotateChange?.(!a);
      return !a;
    });
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const h = handle.current;
    if (!h) return;
    const map: Record<string, () => void> = {
      ArrowLeft: h.rotateLeft,
      ArrowRight: h.rotateRight,
      '+': h.zoomIn,
      '=': h.zoomIn,
      '-': h.zoomOut,
      '0': h.reset,
    };
    const fn = map[e.key];
    if (fn) {
      e.preventDefault();
      fn();
    }
  };

  const presets: [ViewPreset, string][] = [
    ['front', L.front],
    ['side', L.side],
    ['rear', L.rear],
    ['cab', L.cab],
  ];

  return (
    <div
      ref={wrap}
      className={className}
      style={{ position: 'relative', overflow: 'hidden', ...style }}
      onKeyDown={onKeyDown}
      data-three="fleet"
      data-variant={variant}
    >
      <div role="img" aria-label={ariaLabel} style={{ position: 'absolute', inset: 0 }}>
        <Poster variant="fleet" />
        {canRender && (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              opacity: ready ? 1 : 0,
              transition: reduced ? 'none' : 'opacity 500ms ease',
            }}
          >
            <SceneErrorBoundary fallback={null} onError={() => setFailed(true)}>
              <Canvas
                key={epoch}
                frameloop={frameloop}
                dpr={dpr}
                camera={{ fov: 34, near: 0.1, far: 300, position: [12, 3.2, 12] }}
                gl={{ antialias: true, powerPreference: 'high-performance', alpha: false }}
                style={{ position: 'absolute', inset: 0 }}
              >
                <ContextGuard
                  onLost={() => {
                    setLost(true);
                    setReady(false);
                  }}
                  onRestored={() => {
                    setLost(false);
                    setEpoch((e) => e + 1);
                  }}
                />
                <PerfGovernor maxDpr={maxDpr} onDpr={setDpr} onFallback={() => setEffects(false)} />
                <Suspense fallback={null}>
                  <FleetViewer
                    variant={variant}
                    handleRef={setHandle}
                    autoRotate={auto}
                    azimuthLimits={azimuthLimits}
                    polarLimits={polarLimits}
                    reducedMotion={reduced}
                    lowPower={tier !== 'high' || !effects}
                    onPresetChange={(p) => {
                      setPreset(p);
                      onPresetChange?.(p);
                    }}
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

      {showControls && (
        <div
          role="group"
          aria-label={L.group}
          style={{
            position: 'absolute',
            left: 12,
            right: 12,
            bottom: 12,
            display: 'flex',
            flexWrap: 'wrap',
            gap: 8,
            justifyContent: 'center',
          }}
        >
          <button type="button" style={btn} aria-label={L.rotateLeft} onClick={() => handle.current?.rotateLeft()}>
            <span aria-hidden="true">&#8249;</span>
          </button>
          <button type="button" style={btn} aria-label={L.rotateRight} onClick={() => handle.current?.rotateRight()}>
            <span aria-hidden="true">&#8250;</span>
          </button>
          <button type="button" style={btn} aria-label={L.zoomIn} onClick={() => handle.current?.zoomIn()}>
            <span aria-hidden="true">+</span>
          </button>
          <button type="button" style={btn} aria-label={L.zoomOut} onClick={() => handle.current?.zoomOut()}>
            <span aria-hidden="true">&#8722;</span>
          </button>
          <button type="button" style={btn} onClick={() => choosePreset('default')}>
            {L.reset}
          </button>
          {presets.map(([p, label]) => (
            <button
              key={p}
              type="button"
              style={{ ...btn, background: preset === p ? '#087C41' : btn.background }}
              aria-pressed={preset === p}
              onClick={() => choosePreset(p)}
            >
              {label}
            </button>
          ))}
          {!reduced && (
            <button
              type="button"
              style={{ ...btn, background: auto ? '#087C41' : btn.background }}
              aria-pressed={auto}
              onClick={toggleAuto}
            >
              {L.autoRotate}
            </button>
          )}
        </div>
      )}
    </div>
  );
}

export default FleetCanvas;
