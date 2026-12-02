# 3D models

## trucks/ (client-supplied GLBs)
Original untouched files now live in `/source-assets/trucks-original/` (outside `public/`, not served). Only `trucks/optimized/` is served.

| Variant | Original | Optimized (loaded by the site) |
|---|---|---|
| reefer-semi | trucks/reefer-semi.glb (8.06 MB) | trucks/optimized/reefer-semi.glb (1.95 MB) |
| flatbed-semi | trucks/flatbed-semi.glb (8.06 MB) | trucks/optimized/flatbed-semi.glb (1.95 MB) |
| container-semi | trucks/container-semi.glb (7.94 MB) | trucks/optimized/container-semi.glb (1.88 MB) |
| box-truck | trucks/box-truck.glb (4.31 MB) | trucks/optimized/box-truck.glb (1.62 MB) |

Originals are untouched. `optimized/` was produced with `@gltf-transform/cli@4`:
`resize --width 1024 --height 1024` -> `webp --quality 82` -> `meshopt --level medium`
(node names, hierarchy and per-wheel nodes preserved; do NOT use `optimize`, it joins/instances the wheels).
Loaded via drei `useGLTF(url, false, true)` (meshopt decoder is built in; no Draco files needed).

## Node contract (used by `<Truck/>`)
Semis: `Tractor`, `Steering_Wheel`, `Wheel_1..3_Left/Right`, `Trailer`, `Trailer_Wheel_1..2_Left/Right`.
Box truck: `Body`, `Steering_Wheel`, `Wheel_1..2_Left/Right`, `Roller_Door`, `Tail_Lift`.
Source forward axis = +Z, wheel axle = local X. `<Truck/>` rotates to +X forward, centres, grounds at y=0 and
scales to the length in `src/components/three/variants.ts`. Paint_* materials are tinted brand red and
Stripe_* green at runtime (prop `brand`); material `LED` drives the headlight fade.

## Licence
Provenance/licence of these GLBs is UNCONFIRMED - see /ASSET-LICENSES.md.

A tiny procedural truck is kept only as the loading/error fallback inside `Truck.tsx`.
