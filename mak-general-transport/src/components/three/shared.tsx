'use client';
/* eslint-disable react-hooks/refs -- R3F mutates three objects in frame loops; mount-detection effects are intentional */

import { Component, useEffect, useRef, type ReactNode } from 'react';
import { useThree } from '@react-three/fiber';
import { PerformanceMonitor } from '@react-three/drei';

/** Error boundary usable both outside (-> poster) and inside (-> procedural truck) a Canvas. */
export class SceneErrorBoundary extends Component<
  { fallback: ReactNode; onError?: (e: unknown) => void; children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(e: unknown) {
    console.error('[3D] scene failed, using fallback:', e);
    this.props.onError?.(e);
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

/** Detects WebGL context loss / restore on the canvas element. */
export function ContextGuard({ onLost, onRestored }: { onLost: () => void; onRestored: () => void }) {
  const gl = useThree((s) => s.gl);
  const cb = useRef({ onLost, onRestored });
  cb.current = { onLost, onRestored };
  useEffect(() => {
    const el = gl.domElement;
    const lost = (e: Event) => {
      e.preventDefault();
      cb.current.onLost();
    };
    const restored = () => cb.current.onRestored();
    el.addEventListener('webglcontextlost', lost);
    el.addEventListener('webglcontextrestored', restored);
    return () => {
      el.removeEventListener('webglcontextlost', lost);
      el.removeEventListener('webglcontextrestored', restored);
    };
  }, [gl]);
  return null;
}

/** Adaptive DPR within [1, maxDpr]; falls back to "no effects" if perf keeps flip-flopping. */
export function PerfGovernor({
  maxDpr,
  onDpr,
  onFallback,
}: {
  maxDpr: number;
  onDpr: (d: number) => void;
  onFallback: () => void;
}) {
  return (
    <PerformanceMonitor
      flipflops={3}
      onDecline={() => onDpr(1)}
      onIncline={() => onDpr(maxDpr)}
      onFallback={() => {
        onDpr(1);
        onFallback();
      }}
    />
  );
}

export { Poster } from './poster';
