'use client';
/* eslint-disable react-hooks/set-state-in-effect, react-hooks/refs, react-hooks/immutability, @typescript-eslint/no-unused-vars -- R3F mutates three objects in frame loops; mount-detection effects are intentional */

/**
 * <Truck/> - client-supplied GLB trucks (see variants.ts), normalised to:
 *   forward = +X, centred on X/Z, wheels on y = 0, scaled to TRUCK_VARIANTS[v].length.
 * Wheels (Wheel_* / Trailer_Wheel_*) are rotated about their local X axis (model axle axis),
 * synced to `speed` (m/s, scene units). A lightweight procedural truck is used only as the
 * Suspense / error fallback. Licence & provenance of the GLBs are unconfirmed (ASSET-LICENSES.md).
 */
import { Suspense, forwardRef, useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import { useFrame, type ThreeElements } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import { readLive, type Live } from './hooks';
import { SceneErrorBoundary } from './shared';
import { TRUCK_VARIANTS, type TruckVariant } from './variants';

export interface TruckProps extends Omit<ThreeElements['group'], 'ref'> {
  variant?: TruckVariant;
  /** Override the GLB url (must follow the same node-name contract). */
  modelUrl?: string;
  /** Forward speed in m/s (number or ref). Drives wheel rotation. */
  speed?: Live;
  /** 0..1 headlight level (number or ref). */
  lightLevel?: Live;
  /** Tint paint red / stripes green (brand). Default true. */
  brand?: boolean;
  /** Add the two headlight SpotLights. Default true. */
  spotLights?: boolean;
  /** Called once the GLB (or, on failure, the fallback) is on screen. */
  onLoaded?: () => void;
}

export const BRAND = { red: '#C71924', green: '#087C41', dark: '#101820' } as const;
const WHEEL_RE = /^(Trailer_)?Wheel_\d+_(Left|Right)$/;

export function preloadTruck(variant: TruckVariant) {
  useGLTF.preload(TRUCK_VARIANTS[variant].url, false, true);
}

export function Truck({ variant = 'reefer-semi', modelUrl, onLoaded, ...rest }: TruckProps) {
  return (
    <SceneErrorBoundary fallback={<ProceduralTruck {...rest} onMounted={onLoaded} />}>
      <Suspense fallback={<ProceduralTruck {...rest} />}>
        <GltfTruck variant={variant} modelUrl={modelUrl} onLoaded={onLoaded} {...rest} />
      </Suspense>
    </SceneErrorBoundary>
  );
}

function GltfTruck({
  variant = 'reefer-semi',
  modelUrl,
  speed,
  lightLevel = 1,
  brand = true,
  spotLights = true,
  onLoaded,
  ...group
}: TruckProps) {
  const info = TRUCK_VARIANTS[variant];
  const { scene } = useGLTF(modelUrl ?? info.url, false, true);

  const model = useMemo(() => {
    const root = scene.clone(true);
    // Clone only the materials we touch so the cached glTF stays pristine.
    const owned: THREE.Material[] = [];
    const ledMats: { m: THREE.MeshStandardMaterial; base: number }[] = [];
    const swap = new Map<THREE.Material, THREE.MeshStandardMaterial>();
    root.traverse((o) => {
      const mesh = o as THREE.Mesh;
      if (!mesh.isMesh) return;
      const m = mesh.material as THREE.MeshStandardMaterial;
      const wantTint = brand && /^Paint_/.test(m.name);
      const wantStripe = brand && /^Stripe_(Blue|Red)$/.test(m.name);
      const isLed = m.name === 'LED';
      if (!wantTint && !wantStripe && !isLed) return;
      let c = swap.get(m);
      if (!c) {
        c = m.clone();
        if (wantTint) c.color.set(BRAND.red);
        if (wantStripe) c.color.set(BRAND.green);
        swap.set(m, c);
        owned.push(c);
        if (isLed) ledMats.push({ m: c, base: Math.max(c.emissiveIntensity, 1) });
      }
      mesh.material = c;
    });

    root.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(root);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    const s = info.length / size.z;
    const front = new THREE.Box3().setFromObject(root.getObjectByName(info.frontNode) ?? root);

    const wheels: THREE.Object3D[] = [];
    root.traverse((o) => {
      if (WHEEL_RE.test(o.name)) wheels.push(o);
    });

    return {
      root,
      owned,
      ledMats,
      wheels,
      s,
      offset: new THREE.Vector3(-center.x * s, -box.min.y * s, -center.z * s),
      // headlight x in scene space (model +Z -> scene +X)
      lampX: (front.max.z - center.z) * s - 0.1,
      lampZ: Math.min(0.85, (front.max.x - front.min.x) * 0.3) * s,
    };
  }, [scene, info, brand]);

  useEffect(() => () => model.owned.forEach((m) => m.dispose()), [model]);
  useEffect(() => {
    onLoaded?.();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [model]);

  const angle = useRef(0);
  const lights = useRef<(THREE.SpotLight | null)[]>([]);
  useFrame((_, dt) => {
    const sp = readLive(speed);
    if (sp !== 0) {
      angle.current += (sp * dt) / (info.wheelRadius * model.s);
      for (const w of model.wheels) w.rotation.x = angle.current;
    }
    const lv = readLive(lightLevel, 1);
    for (const l of model.ledMats) l.m.emissiveIntensity = l.base * (0.03 + 3 * lv);
    for (const l of lights.current) if (l) l.intensity = 260 * lv;
  });

  const lampY = info.lampY * model.s;
  return (
    <group {...group}>
      <group rotation={[0, Math.PI / 2, 0]}>
        <group scale={model.s} position={model.offset}>
          <primitive object={model.root} />
        </group>
      </group>
      {spotLights &&
        [-1, 1].map((sgn, i) => (
          <HeadSpot
            key={sgn}
            ref={(l) => {
              lights.current[i] = l;
            }}
            position={[model.lampX, lampY, sgn * model.lampZ]}
          />
        ))}
    </group>
  );
}

const HeadSpot = forwardRef<THREE.SpotLight, { position: [number, number, number] }>(function HeadSpot(
  { position },
  ref,
) {
  const target = useMemo(() => new THREE.Object3D(), []);
  useLayoutEffect(() => {
    target.position.set(position[0] + 14, 0.2, position[2] * 1.2);
    target.updateMatrixWorld();
  }, [target, position]);
  return (
    <>
      <spotLight
        ref={ref}
        position={position}
        target={target}
        angle={0.5}
        penumbra={0.85}
        decay={2}
        distance={40}
        intensity={0}
        color="#fff1d0"
      />
      <primitive object={target} />
    </>
  );
});

/* ------------------------------------------------------------------ */
/* Lightweight procedural fallback (loading / GLB failure only)         */
/* ------------------------------------------------------------------ */
function ProceduralTruck({
  speed,
  onMounted,
  variant: _v,
  modelUrl: _m,
  lightLevel: _l,
  brand: _b,
  spotLights: _s,
  onLoaded: _o,
  ...group
}: TruckProps & { onMounted?: () => void }) {
  const wheels = useRef<THREE.Group[]>([]);
  const angle = useRef(0);
  useEffect(() => {
    onMounted?.();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useFrame((_, dt) => {
    angle.current += (readLive(speed) * dt) / 0.52;
    for (const w of wheels.current) w.rotation.z = -angle.current;
  });
  const wheelX = [6.2, 3.0, 1.7, -4.6, -5.9];
  return (
    <group {...group}>
      <mesh position={[6.4, 2.2, 0]}>
        <boxGeometry args={[2.2, 2.4, 2.5]} />
        <meshStandardMaterial color={BRAND.red} roughness={0.4} metalness={0.3} />
      </mesh>
      <mesh position={[-1.2, 1.3, 0]}>
        <boxGeometry args={[14, 0.3, 2.5]} />
        <meshStandardMaterial color="#26303a" roughness={0.7} />
      </mesh>
      {wheelX.map((x) =>
        [-1, 1].map((sgn) => (
          <group
            key={`${x}${sgn}`}
            position={[x, 0.52, sgn * 1.05]}
            ref={(g) => {
              if (!g) return;
              wheels.current.push(g);
              return () => {
                wheels.current = wheels.current.filter((w) => w !== g);
              };
            }}
          >
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.52, 0.52, 0.32, 20]} />
              <meshStandardMaterial color="#14171a" roughness={0.9} />
            </mesh>
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.28, 0.28, 0.34, 12]} />
              <meshStandardMaterial color="#b9c0c6" metalness={0.9} roughness={0.3} />
            </mesh>
          </group>
        )),
      )}
    </group>
  );
}
