'use client';
/* eslint-disable react-hooks/set-state-in-effect, react-hooks/refs, react-hooks/immutability, @typescript-eslint/no-unused-vars -- R3F mutates three objects in frame loops; mount-detection effects are intentional */

import { useEffect, useRef, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { ContactShadows, Environment, Lightformer } from '@react-three/drei';
import { Bloom, EffectComposer, ToneMapping, Vignette } from '@react-three/postprocessing';
import { ToneMappingMode } from 'postprocessing';
import * as THREE from 'three';
import { Truck } from './Truck';
import { Road } from './Road';
import { readLive, type Live } from './hooks';
import type { TruckVariant } from './variants';

export interface HeroSceneProps {
  variant?: TruckVariant;
  /** Scroll progress 0..1 (number or ref). Camera only - never hijacks scrolling. */
  progress?: Live;
  /** Cruise speed in m/s once the reveal finished (0 = parked). */
  cruiseSpeed?: number;
  postprocessing?: boolean;
  /** low-power: single rim light, no env lightformers beyond essentials */
  lowPower?: boolean;
  reducedMotion?: boolean;
  /** Fraction of width the truck is pushed to the right (desktop 5/7 text|visual split). */
  viewShift?: number;
  onLoaded?: () => void;
}

const BG = '#06090c';
const damp = (a: number, b: number, k: number, dt: number) => a + (b - a) * (1 - Math.exp(-k * dt));
const ease = (t: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, t)), 3);

const START = new THREE.Vector3(24, 0.7, 17);
const INTRO_END = new THREE.Vector3(15.5, 2.0, 10.5);
const SCROLL_END = new THREE.Vector3(2, 4.8, 19);
const T_START = new THREE.Vector3(2, 1.5, 0);
const T_END = new THREE.Vector3(-1, 1.2, 0);

function CameraRig({
  progress,
  reducedMotion,
  viewShift,
}: {
  progress?: Live;
  reducedMotion: boolean;
  viewShift: number;
}) {
  const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera;
  const size = useThree((s) => s.size);
  const t = useRef(0);
  const sp = useRef(0);
  const pos = useRef(new THREE.Vector3());
  const tgt = useRef(new THREE.Vector3());

  useEffect(() => {
    const shift = size.width / size.height > 0.9 ? viewShift : 0;
    camera.setViewOffset(size.width, size.height, -size.width * shift, 0, size.width, size.height);
    return () => camera.clearViewOffset();
  }, [camera, size.width, size.height, viewShift]);

  useFrame((_, dt) => {
    t.current += dt;
    const intro = reducedMotion ? 1 : ease((t.current - 0.3) / 3.4);
    sp.current = reducedMotion ? 0 : damp(sp.current, readLive(progress), 3, dt);
    pos.current.lerpVectors(START, INTRO_END, intro).lerp(SCROLL_END, sp.current);
    tgt.current.lerpVectors(T_START, T_END, sp.current);
    if (!reducedMotion) pos.current.y += Math.sin(t.current * 0.35) * 0.06 * intro;
    camera.position.copy(pos.current);
    camera.lookAt(tgt.current);
  });
  return null;
}

/** Owns the headlight fade-on and the gentle acceleration. */
function Director({
  light,
  speed,
  cruiseSpeed,
  reducedMotion,
}: {
  light: React.MutableRefObject<number>;
  speed: React.MutableRefObject<number>;
  cruiseSpeed: number;
  reducedMotion: boolean;
}) {
  const t = useRef(0);
  useFrame((_, dt) => {
    t.current += dt;
    if (reducedMotion) {
      light.current = 1;
      speed.current = 0;
      return;
    }
    const x = (t.current - 0.7) / 1.8; // lights on 0.7s -> 2.5s, with a tiny flicker-in
    const flick = x > 0 && x < 0.5 ? 0.85 + 0.15 * Math.sin(t.current * 60) : 1;
    light.current = ease(x) * flick;
    speed.current = damp(speed.current, t.current > 1.5 ? cruiseSpeed : 0, 0.8, dt);
  });
  return null;
}

export function HeroScene({
  variant = 'reefer-semi',
  progress,
  cruiseSpeed = 5,
  postprocessing = true,
  lowPower = false,
  reducedMotion = false,
  viewShift = 0.17,
  onLoaded,
}: HeroSceneProps) {
  const light = useRef(reducedMotion ? 1 : 0);
  const speed = useRef(0);
  const [loaded, setLoaded] = useState(false);
  const handleLoaded = () => {
    setLoaded(true);
    onLoaded?.();
  };

  return (
    <>
      <color attach="background" args={[BG]} />
      <fog attach="fog" args={[BG, 18, 70]} />

      <Environment resolution={lowPower ? 128 : 256} frames={1} environmentIntensity={0.55}>
        <Lightformer form="rect" intensity={2.2} color="#cfe3ff" position={[-6, 6, 8]} scale={[12, 3, 1]} />
        <Lightformer form="rect" intensity={1.2} color="#ffffff" position={[8, 4, -8]} scale={[10, 2, 1]} />
        <Lightformer form="rect" intensity={1.6} color="#0fb35f" position={[-10, 3, -6]} scale={[8, 3, 1]} />
        {!lowPower && (
          <Lightformer form="ring" intensity={1.4} color="#ffffff" position={[0, 9, 0]} rotation={[Math.PI / 2, 0, 0]} scale={8} />
        )}
      </Environment>

      <hemisphereLight args={['#2a3b4a', '#050607', 0.35]} />
      <directionalLight position={[8, 10, 10]} intensity={0.7} color="#dfe9ff" />
      {/* soft green rim from behind-left */}
      <pointLight position={[-10, 4, -7]} intensity={lowPower ? 220 : 380} distance={40} decay={2} color="#0fb35f" />
      {!lowPower && <pointLight position={[-4, 3, 9]} intensity={90} distance={30} decay={2} color="#087C41" />}

      <group position={[0, 0, 0]}>
        <Truck variant={variant} speed={speed} lightLevel={light} onLoaded={handleLoaded} spotLights />
        <Road speed={speed} />
      </group>

      <ContactShadows
        key={String(loaded)}
        position={[0, 0.02, 0]}
        frames={2}
        resolution={lowPower ? 512 : 1024}
        scale={[26, 8]}
        blur={2.6}
        far={4}
        opacity={0.85}
        color="#000000"
      />

      <Director light={light} speed={speed} cruiseSpeed={cruiseSpeed} reducedMotion={reducedMotion} />
      <CameraRig progress={progress} reducedMotion={reducedMotion} viewShift={viewShift} />

      {postprocessing && (
        <EffectComposer multisampling={0} enableNormalPass={false}>
          <Bloom intensity={0.75} luminanceThreshold={1} luminanceSmoothing={0.25} mipmapBlur />
          <Vignette offset={0.25} darkness={0.75} />
          <ToneMapping mode={ToneMappingMode.ACES_FILMIC} />
        </EffectComposer>
      )}
    </>
  );
}
