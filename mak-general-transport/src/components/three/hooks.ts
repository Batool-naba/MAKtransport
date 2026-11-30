'use client';
/* eslint-disable react-hooks/set-state-in-effect, react-hooks/refs, react-hooks/immutability, @typescript-eslint/no-unused-vars -- R3F mutates three objects in frame loops; mount-detection effects are intentional */

/**
 * Shared client hooks for the 3D layer: motion preference, device tier,
 * WebGL support, tab/viewport visibility and the "one active canvas" registry.
 */
import { useEffect, useState, useSyncExternalStore, type RefObject } from 'react';
import type { MutableRefObject } from 'react';

/** A number or a ref holding a number (refs avoid React re-renders at 60fps). */
export type Live = number | MutableRefObject<number>;
export const readLive = (v: Live | undefined, fallback = 0): number =>
  v === undefined ? fallback : typeof v === 'number' ? v : v.current;

/* ---------------- reduced motion ---------------- */
const RM_QUERY = '(prefers-reduced-motion: reduce)';
function subscribeRM(cb: () => void) {
  const mq = window.matchMedia(RM_QUERY);
  mq.addEventListener('change', cb);
  return () => mq.removeEventListener('change', cb);
}
export function usePrefersReducedMotion(): boolean {
  return useSyncExternalStore(
    subscribeRM,
    () => window.matchMedia(RM_QUERY).matches,
    () => false,
  );
}

/* ---------------- device tier ---------------- */
/**
 * minimal: data-saver / very weak device -> poster only (unless forced)
 * low:     phones / mid devices -> 3D allowed, no postprocessing, DPR 1, fewer lights
 * high:    desktops -> everything
 */
export type DeviceTier = 'minimal' | 'low' | 'high';

export function detectDeviceTier(): DeviceTier {
  const nav = navigator as Navigator & {
    deviceMemory?: number;
    connection?: { saveData?: boolean; effectiveType?: string };
  };
  const cores = nav.hardwareConcurrency ?? 4;
  const mem = nav.deviceMemory ?? 4;
  const saveData = nav.connection?.saveData === true;
  const slowNet = /(^|-)2g$|^3g$/.test(nav.connection?.effectiveType ?? '');
  const coarse = window.matchMedia('(pointer: coarse)').matches;
  const small = window.innerWidth < 768;
  if (saveData || slowNet || mem <= 1 || cores <= 2) return 'minimal';
  if ((coarse && small) || mem <= 2 || cores <= 4) return 'low';
  return 'high';
}

/** null until measured on the client (never render a canvas before this resolves). */
export function useDeviceTier(): DeviceTier | null {
  const [tier, setTier] = useState<DeviceTier | null>(null);
  useEffect(() => setTier(detectDeviceTier()), []);
  return tier;
}

/* ---------------- WebGL support ---------------- */
export function detectWebGL(): boolean {
  try {
    const c = document.createElement('canvas');
    const opts = { failIfMajorPerformanceCaveat: true };
    const gl = (c.getContext('webgl2', opts) || c.getContext('webgl', opts)) as WebGLRenderingContext | null;
    if (!gl) return false;
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return true;
  } catch {
    return false;
  }
}
/** null until checked. */
export function useWebGLSupport(): boolean | null {
  const [ok, setOk] = useState<boolean | null>(null);
  useEffect(() => setOk(detectWebGL()), []);
  return ok;
}

/* ---------------- visibility ---------------- */
export function usePageVisible(): boolean {
  return useSyncExternalStore(
    (cb) => {
      document.addEventListener('visibilitychange', cb);
      return () => document.removeEventListener('visibilitychange', cb);
    },
    () => document.visibilityState === 'visible',
    () => true,
  );
}

export function useInViewport(ref: RefObject<Element | null>, rootMargin = '0px'): boolean {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { rootMargin });
    io.observe(el);
    return () => io.disconnect();
  }, [ref, rootMargin]);
  return inView;
}

/* ---------------- one active WebGL canvas at a time ---------------- */
export type CanvasId = 'hero' | 'fleet';
const PRIORITY: CanvasId[] = ['fleet', 'hero']; // earlier = wins
const visibleSet = new Set<CanvasId>();
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());
const activeSnapshot = (): CanvasId | null => PRIORITY.find((id) => visibleSet.has(id)) ?? null;

/** Which canvas is currently allowed to render (highest-priority visible one). */
export function useActiveCanvas(): CanvasId | null {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    activeSnapshot,
    () => null,
  );
}

/** Report this canvas's viewport visibility to the registry. */
export function useReportCanvasVisible(id: CanvasId, visible: boolean) {
  useEffect(() => {
    if (visible) visibleSet.add(id);
    else visibleSet.delete(id);
    emit();
    return () => {
      visibleSet.delete(id);
      emit();
    };
  }, [id, visible]);
}
