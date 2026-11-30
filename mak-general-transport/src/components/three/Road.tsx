'use client';
/* eslint-disable react-hooks/set-state-in-effect, react-hooks/refs, react-hooks/immutability, @typescript-eslint/no-unused-vars -- R3F mutates three objects in frame loops; mount-detection effects are intentional */

import { useEffect, useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { readLive, type Live } from './hooks';

/** Procedural asphalt tile (canvas width = `tileLen` m along the road, height = `width` m). */
function makeRoadTexture(tileLen: number, width: number, maxAniso: number) {
  const W = 1024;
  const H = Math.round((W / tileLen) * width);
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const g = c.getContext('2d')!;
  g.fillStyle = '#23272c';
  g.fillRect(0, 0, W, H);
  // grit
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < 9000; i++) {
    const v = 20 + Math.floor(rnd() * 40);
    g.fillStyle = `rgba(${v},${v + 2},${v + 5},${0.25 + rnd() * 0.4})`;
    g.fillRect(rnd() * W, rnd() * H, 1 + rnd() * 2, 1 + rnd() * 2);
  }
  // tyre-wear bands
  const ppm = H / width; // px per metre
  g.fillStyle = 'rgba(0,0,0,0.18)';
  for (const z of [-1.2, 1.2, -5, 5]) g.fillRect(0, H / 2 + (z - 0.5) * ppm, W, ppm);
  // edge lines (solid) + lane lines (dashed)
  g.fillStyle = '#d9dde0';
  const lw = Math.max(3, 0.16 * ppm);
  g.fillRect(0, 0.5 * ppm, W, lw);
  g.fillRect(0, H - 0.5 * ppm - lw, W, lw);
  const dash = (3 / tileLen) * W;
  for (const z of [-3.5, 3.5]) g.fillRect(0, H / 2 + z * ppm - lw / 2, dash, lw);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.anisotropy = Math.min(8, maxAniso);
  return tex;
}

export interface RoadProps {
  /** Ground speed m/s (number or ref); road scrolls toward -X, so the truck appears to drive toward +X. */
  speed?: Live;
  length?: number;
  width?: number;
  roughness?: number;
  position?: [number, number, number];
}

export function Road({ speed, length = 140, width = 14, roughness = 0.62, position = [0, 0, 0] }: RoadProps) {
  const maxAniso = useThree((s) => s.gl.capabilities.getMaxAnisotropy());
  const tileLen = 9;
  const tex = useMemo(() => {
    const t = makeRoadTexture(tileLen, width, maxAniso);
    t.repeat.set(length / tileLen, 1);
    return t;
  }, [width, length, maxAniso]);
  useEffect(() => () => tex.dispose(), [tex]);

  useFrame((_, dt) => {
    const sp = readLive(speed);
    if (sp !== 0) tex.offset.x = (tex.offset.x + (sp * dt) / tileLen) % 1;
  });

  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={position}>
      <planeGeometry args={[length, width]} />
      <meshStandardMaterial map={tex} roughness={roughness} metalness={0.05} />
    </mesh>
  );
}
