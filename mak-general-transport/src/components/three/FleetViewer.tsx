'use client';
/* eslint-disable react-hooks/set-state-in-effect, react-hooks/refs, react-hooks/immutability, @typescript-eslint/no-unused-vars -- R3F mutates three objects in frame loops; mount-detection effects are intentional */

import { useEffect, useImperativeHandle, useRef, useState, type Ref } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { ContactShadows, Environment, Lightformer, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import { Truck } from './Truck';
import { TRUCK_VARIANTS, type TruckVariant } from './variants';
import type { Live } from './hooks';

export type ViewPreset = 'default' | 'front' | 'side' | 'rear' | 'cab';

/** Imperative controls - wire these to your own buttons, or use FleetCanvas's built-in toolbar. */
export interface FleetViewerHandle {
  rotateLeft: () => void;
  rotateRight: () => void;
  zoomIn: () => void;
  zoomOut: () => void;
  reset: () => void;
  setPreset: (p: ViewPreset) => void;
}

export interface FleetViewerProps {
  variant?: TruckVariant;
  handleRef?: Ref<FleetViewerHandle>;
  autoRotate?: boolean;
  /** [min, max] azimuth radians. Default: unlimited (360 turntable). */
  azimuthLimits?: [number, number];
  /** [min, max] polar radians. Default keeps the camera above the road. */
  polarLimits?: [number, number];
  speed?: Live;
  reducedMotion?: boolean;
  lowPower?: boolean;
  onPresetChange?: (p: ViewPreset) => void;
  onLoaded?: () => void;
}

/** Camera pose for a preset, relative to the truck length L (truck is centred, forward = +X). */
function presetPose(p: ViewPreset, L: number) {
  const y = (k: number) => Math.max(1.6, k * L);
  switch (p) {
    case 'front':
      return { pos: new THREE.Vector3(1.0 * L, y(0.13), 0.14 * L), target: new THREE.Vector3(0.3 * L, 1.6, 0) };
    case 'side':
      return { pos: new THREE.Vector3(0, y(0.14), 1.2 * L), target: new THREE.Vector3(0, 1.7, 0) };
    case 'rear':
      return { pos: new THREE.Vector3(-1.05 * L, y(0.16), -0.3 * L), target: new THREE.Vector3(-0.2 * L, 1.7, 0) };
    case 'cab':
      return { pos: new THREE.Vector3(0.64 * L, y(0.12), 0.36 * L), target: new THREE.Vector3(0.4 * L, 1.9, 0) };
    default:
      return { pos: new THREE.Vector3(0.75 * L, y(0.2), 0.75 * L), target: new THREE.Vector3(0, 1.6, 0) };
  }
}

function Rig({
  L,
  handleRef,
  autoRotate,
  azimuthLimits,
  polarLimits,
  reducedMotion,
  onPresetChange,
}: Pick<FleetViewerProps, 'handleRef' | 'autoRotate' | 'azimuthLimits' | 'polarLimits' | 'reducedMotion' | 'onPresetChange'> & {
  L: number;
}) {
  const camera = useThree((s) => s.camera);
  const invalidate = useThree((s) => s.invalidate);
  const controls = useRef<OrbitControlsImpl>(null);
  const tween = useRef<null | { t: number; fromP: THREE.Vector3; toP: THREE.Vector3; fromT: THREE.Vector3; toT: THREE.Vector3 }>(null);
  const tmp = useRef({ off: new THREE.Vector3(), sph: new THREE.Spherical(), to: new THREE.Vector3() });

  const polarMin = polarLimits?.[0] ?? 0.25;
  const polarMax = polarLimits?.[1] ?? Math.PI / 2 - 0.04;
  const minD = 0.3 * L;
  const maxD = 1.9 * L;

  const flyTo = (toP: THREE.Vector3, toT: THREE.Vector3) => {
    const c = controls.current;
    if (!c) return;
    if (reducedMotion) {
      camera.position.copy(toP);
      c.target.copy(toT);
      c.update();
      invalidate();
      return;
    }
    tween.current = { t: 0, fromP: camera.position.clone(), toP: toP.clone(), fromT: c.target.clone(), toT: toT.clone() };
    invalidate();
  };

  const orbitBy = (dTheta: number, scale: number) => {
    const c = controls.current;
    if (!c) return;
    const { off, sph, to } = tmp.current;
    off.copy(tween.current ? tween.current.toP : camera.position).sub(tween.current ? tween.current.toT : c.target);
    sph.setFromVector3(off);
    sph.theta += dTheta;
    if (azimuthLimits) sph.theta = THREE.MathUtils.clamp(sph.theta, azimuthLimits[0], azimuthLimits[1]);
    sph.phi = THREE.MathUtils.clamp(sph.phi, polarMin, polarMax);
    sph.radius = THREE.MathUtils.clamp(sph.radius * scale, minD, maxD);
    to.setFromSpherical(sph).add(tween.current ? tween.current.toT : c.target);
    flyTo(to, tween.current ? tween.current.toT : c.target.clone());
  };

  const goPreset = (p: ViewPreset) => {
    const { pos, target } = presetPose(p, L);
    flyTo(pos, target);
    onPresetChange?.(p);
  };

  useImperativeHandle(
    handleRef,
    () => ({
      rotateLeft: () => orbitBy(-Math.PI / 8, 1),
      rotateRight: () => orbitBy(Math.PI / 8, 1),
      zoomIn: () => orbitBy(0, 0.8),
      zoomOut: () => orbitBy(0, 1.25),
      reset: () => goPreset('default'),
      setPreset: goPreset,
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [L, reducedMotion, azimuthLimits, polarMin, polarMax],
  );

  // initial pose / when truck variant (length) changes
  useEffect(() => {
    const c = controls.current;
    if (!c) return;
    const { pos, target } = presetPose('default', L);
    camera.position.copy(pos);
    c.target.copy(target);
    c.update();
    invalidate();
  }, [L, camera, invalidate]);

  // user grabs the camera -> cancel any programmatic move
  useEffect(() => {
    const c = controls.current;
    if (!c) return;
    const stop = () => {
      tween.current = null;
    };
    c.addEventListener('start', stop);
    return () => c.removeEventListener('start', stop);
  }, []);

  useFrame((_, dt) => {
    const c = controls.current;
    const tw = tween.current;
    if (c && tw) {
      tw.t = Math.min(1, tw.t + dt / 0.7);
      const e = 1 - Math.pow(1 - tw.t, 3);
      camera.position.lerpVectors(tw.fromP, tw.toP, e);
      c.target.lerpVectors(tw.fromT, tw.toT, e);
      if (tw.t >= 1) tween.current = null;
      else invalidate();
    }
    c?.update();
  });

  return (
    <OrbitControls
      ref={controls}
      makeDefault
      enablePan={false}
      enableDamping
      dampingFactor={0.08}
      minDistance={minD}
      maxDistance={maxD}
      minPolarAngle={polarMin}
      maxPolarAngle={polarMax}
      minAzimuthAngle={azimuthLimits?.[0] ?? -Infinity}
      maxAzimuthAngle={azimuthLimits?.[1] ?? Infinity}
      autoRotate={!!autoRotate && !reducedMotion}
      autoRotateSpeed={0.9}
      rotateSpeed={0.7}
      zoomSpeed={0.7}
    />
  );
}

export function FleetViewer({
  variant = 'reefer-semi',
  handleRef,
  autoRotate,
  azimuthLimits,
  polarLimits,
  speed = 0,
  reducedMotion = false,
  lowPower = false,
  onPresetChange,
  onLoaded,
}: FleetViewerProps) {
  const L = TRUCK_VARIANTS[variant].length;
  const [loaded, setLoaded] = useState(false);
  useEffect(() => setLoaded(false), [variant]);

  return (
    <>
      <color attach="background" args={['#0d141a']} />
      <fog attach="fog" args={['#0d141a', 1.6 * L, 4.2 * L]} />

      <Environment resolution={lowPower ? 128 : 256} frames={1} environmentIntensity={0.9}>
        <Lightformer form="rect" intensity={3} color="#ffffff" position={[-5, 7, 6]} scale={[14, 4, 1]} />
        <Lightformer form="rect" intensity={2} color="#dfeaff" position={[7, 4, -7]} scale={[12, 3, 1]} />
        <Lightformer form="rect" intensity={1.5} color="#0fb35f" position={[-9, 2, -4]} scale={[7, 3, 1]} />
        <Lightformer form="ring" intensity={1.6} color="#ffffff" position={[0, 10, 0]} rotation={[Math.PI / 2, 0, 0]} scale={9} />
      </Environment>
      <directionalLight position={[6, 9, 7]} intensity={0.8} />

      {/* studio floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.001, 0]}>
        <circleGeometry args={[L * 1.5, 64]} />
        <meshStandardMaterial color="#10181f" roughness={0.75} metalness={0.2} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.002, 0]}>
        <ringGeometry args={[L * 0.74, L * 0.745, 96]} />
        <meshBasicMaterial color="#087C41" transparent opacity={0.65} toneMapped={false} />
      </mesh>

      <Truck
        key={variant}
        variant={variant}
        speed={speed}
        lightLevel={0.8}
        onLoaded={() => {
          setLoaded(true);
          onLoaded?.();
        }}
      />
      <ContactShadows
        key={`${variant}-${loaded}`}
        position={[0, 0.02, 0]}
        frames={2}
        resolution={lowPower ? 512 : 1024}
        scale={[L * 1.5, L * 0.5]}
        blur={2.4}
        far={4}
        opacity={0.8}
      />

      <Rig
        L={L}
        handleRef={handleRef}
        autoRotate={autoRotate}
        azimuthLimits={azimuthLimits}
        polarLimits={polarLimits}
        reducedMotion={reducedMotion}
        onPresetChange={onPresetChange}
      />
    </>
  );
}
