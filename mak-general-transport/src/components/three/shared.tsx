'use client';
/* eslint-disable react-hooks/set-state-in-effect, react-hooks/refs, react-hooks/immutability, @typescript-eslint/no-unused-vars -- R3F mutates three objects in frame loops; mount-detection effects are intentional */

import { Component, useEffect, useRef, type CSSProperties, type ReactNode } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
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

/** Fires once after the first rendered frame of its (suspense-resolved) tree. */
export function ReadySignal({ onReady }: { onReady: () => void }) {
  const done = useRef(false);
  useFrame(() => {
    if (!done.current) {
      done.current = true;
      onReady();
    }
  });
  return null;
}

/** Static CSS poster (decorative). Shown before WebGL, on low-end devices and as the fallback. */
export function Poster({
  variant = 'hero',
  className,
  style,
}: {
  variant?: 'hero' | 'fleet';
  className?: string;
  style?: CSSProperties;
}) {
  const hero = variant === 'hero';
  return (
    <div
      aria-hidden="true"
      className={className}
      data-three-poster={variant}
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        background: hero
          ? 'radial-gradient(60% 55% at 68% 60%, rgba(8,124,65,0.28) 0%, rgba(8,124,65,0) 70%), radial-gradient(40% 30% at 72% 82%, rgba(199,25,36,0.18) 0%, rgba(199,25,36,0) 70%), linear-gradient(180deg,#0b1218 0%,#101820 55%,#070b0f 100%)'
          : 'radial-gradient(55% 50% at 50% 62%, rgba(8,124,65,0.22) 0%, rgba(8,124,65,0) 70%), linear-gradient(180deg,#121b23 0%,#0d141a 100%)',
        ...style,
      }}
    >
      <svg
        viewBox="0 0 800 260"
        preserveAspectRatio="xMidYMax meet"
        style={{
          position: 'absolute',
          left: hero ? '30%' : '8%',
          right: hero ? '-4%' : '8%',
          bottom: '8%',
          width: hero ? '74%' : '84%',
          opacity: 0.9,
        }}
      >
        <ellipse cx="400" cy="232" rx="360" ry="12" fill="rgba(0,0,0,0.55)" />
        <rect x="20" y="120" width="470" height="14" rx="3" fill="#1b252d" />
        <rect x="30" y="108" width="450" height="14" rx="2" fill="#2a343c" />
        <rect x="500" y="64" width="190" height="130" rx="14" fill="#C71924" />
        <path d="M640 74h42l22 60h-64z" fill="#0c1318" />
        <rect x="690" y="150" width="46" height="40" rx="6" fill="#161e24" />
        <rect x="500" y="132" width="190" height="8" fill="#087C41" />
        <rect x="726" y="164" width="12" height="10" rx="2" fill="#ffe9a8" />
        <rect x="110" y="168" width="520" height="14" fill="#161e24" />
        {[150, 210, 560, 620, 690].map((x) => (
          <g key={x}>
            <circle cx={x} cy="196" r="30" fill="#0c0f12" />
            <circle cx={x} cy="196" r="15" fill="#aeb6bd" />
          </g>
        ))}
      </svg>
    </div>
  );
}
