"use client";

import { useMemo } from "react";
import * as THREE from "three";
import { useGLTF } from "@react-three/drei";
import type { ThreeElements } from "@react-three/fiber";
import { useDampedColor } from "../utils/useDampedColor";
import { MushroomLamp, TableStyling } from "./Tables";

type GroupProps = ThreeElements["group"];

/**
 * Photoreal furniture for the homepage hero: scanned/PBR models packed by
 * scripts/build-models.mjs into public/models/hero/.
 *  - Sofa: "GlamVelvetSofa" © 2021 Wayfair, LLC, CC BY 4.0 (Khronos glTF sample assets).
 *  - Armchair, coffee table, side table: Poly Haven (CC0).
 */
const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const URLS = {
  sofa: `${BASE}/models/hero/sofa.glb`,
  armchair: `${BASE}/models/hero/armchair.glb`,
  coffeeTable: `${BASE}/models/hero/coffee-table.glb`,
  sideTable: `${BASE}/models/hero/side-table.glb`,
};

// Start every download as soon as this module loads (it is imported only once the 3D scene starts).
Object.values(URLS).forEach((url) => useGLTF.preload(url));

/**
 * A private copy of a loaded model, turned by `turn`, standing on the floor
 * (y = 0) and centred on its footprint, with shadows on. Returns its size.
 */
function useModel(url: string, turn = 0) {
  const { scene } = useGLTF(url);
  return useMemo(() => {
    const inner = scene.clone(true);
    inner.rotation.y = turn;
    inner.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(inner);
    const centre = box.getCenter(new THREE.Vector3());
    inner.position.set(-centre.x, -box.min.y, -centre.z);
    inner.traverse((object) => {
      if ((object as THREE.Mesh).isMesh) {
        object.castShadow = true;
        object.receiveShadow = true;
      }
    });
    const root = new THREE.Group();
    root.add(inner);
    return { root, size: box.getSize(new THREE.Vector3()) };
  }, [scene, turn]);
}

/** Velvet takes a deeper body colour with a sheen in the swatch's own colour (how velvet reads in light). */
const velvetBody = (hex: string) => `#${new THREE.Color(hex).multiplyScalar(0.62).getHexString()}`;

/** Curved velvet sofa; `color` recolours the velvet (eased). Origin: floor, centre of footprint, facing +Z. */
export function RealSofa({ color, ...props }: GroupProps & { color: string }) {
  const { root } = useModel(URLS.sofa);
  // Its own velvet material, so recolouring never touches the cached model. Safe to run twice
  // (React may call a memo twice in development): a second run finds and returns the same copy.
  const velvet = useMemo(() => {
    let material: THREE.MeshPhysicalMaterial | null = null;
    root.traverse((object) => {
      const mesh = object as THREE.Mesh;
      if (!mesh.isMesh || !/fabric/i.test(mesh.name)) return;
      const current = mesh.material as THREE.MeshPhysicalMaterial;
      if (current.userData.heroVelvet) {
        material = current;
        return;
      }
      const copy = current.clone();
      copy.userData.heroVelvet = true;
      copy.color.set(velvetBody(color));
      copy.sheenColor.set(color);
      mesh.material = copy;
      material = copy;
    });
    return material ?? new THREE.MeshPhysicalMaterial();
    // The colour is eased below; this runs once per model.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [root]);
  useDampedColor(velvet, velvetBody(color));
  useDampedColor(
    useMemo(() => ({ color: velvet.sheenColor }), [velvet]),
    color,
  );

  return (
    <group {...props}>
      <primitive object={root} />
    </group>
  );
}

/** Walnut and leather armchair. Origin: floor, centre of footprint, facing +Z. */
export function RealArmchair(props: GroupProps) {
  const { root } = useModel(URLS.armchair);
  return (
    <group {...props}>
      <primitive object={root} />
    </group>
  );
}

/** Round marble coffee table, styled with books and a bowl. Origin: floor, centre. */
export function RealCoffeeTable(props: GroupProps) {
  const { root, size } = useModel(URLS.coffeeTable);
  return (
    <group {...props}>
      <primitive object={root} />
      <TableStyling position={[0, size.y, 0]} />
    </group>
  );
}

/** Oak side table with the mushroom lamp (which comes on in the evening). Origin: floor, centre. */
export function RealSideTable(props: GroupProps) {
  const { root, size } = useModel(URLS.sideTable);
  return (
    <group {...props}>
      <primitive object={root} />
      <MushroomLamp position={[0, size.y, 0]} />
    </group>
  );
}
