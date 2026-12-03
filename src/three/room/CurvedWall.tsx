"use client";

import { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import type { WallFinish, WallMode, WallSide } from "@/types";
import { WALL_THICKNESS } from "@/lib/studio/room";
import { WALL_UV_METRES, applyWallFinish } from "../materials/finishes";
import { useDampedColor } from "../utils/useDampedColor";
import { GhostableMaterials } from "./ghost";
import { arcWallGeometry } from "./curved";

const T = WALL_THICKNESS;
const STUB_HEIGHT = 0.12;

interface CurvedWallProps {
  side: Extract<WallSide, "back" | "front">;
  state: Record<WallSide, boolean>;
  /** Room width (the bay spans it) and how far the bay bows out. */
  width: number;
  bulge: number;
  height: number;
  /** z of the room's straight line at this end (−depth/2 for the back). */
  z: number;
  /** Room depth: a camera off to the side counts as behind this wall when it is in this half of the room. */
  depth: number;
  mode: WallMode;
  finish: WallFinish;
}

/**
 * An end wall that curves out into an oval bay. It takes the same finishes
 * as the straight walls, has a skirting board along the curve, and cuts away
 * to a low stub when the camera is behind it (like Wall).
 */
export function CurvedWall({ side, state, width, bulge, height, z, depth, mode, finish }: CurvedWallProps) {
  const ghost = useMemo(() => new GhostableMaterials(), []);
  const mats = useMemo(
    () => ({
      wall: ghost.add(new THREE.MeshStandardMaterial({ color: "#efe8dd", roughness: 0.95 })),
      cap: ghost.add(new THREE.MeshStandardMaterial({ color: "#d6cbbb", roughness: 0.9 })),
      trim: ghost.add(new THREE.MeshStandardMaterial({ color: "#f3eee6", roughness: 0.7 })),
    }),
    [ghost],
  );
  const stubMaterial = useMemo(() => new THREE.MeshStandardMaterial({ color: "#d6cbbb", roughness: 0.9 }), []);

  useLayoutEffect(() => {
    applyWallFinish(mats.wall, finish);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mats, finish.materialId, finish.textureId]);
  useDampedColor(mats.wall, finish.color);

  useEffect(
    () => () => {
      ghost.dispose();
      stubMaterial.dispose();
    },
    [ghost, stubMaterial],
  );

  const a = width / 2;
  const geometries = useMemo(
    () => ({
      wall: arcWallGeometry(a, bulge, T, height, WALL_UV_METRES),
      skirting: arcWallGeometry(a - 0.016, bulge - 0.016, 0.016, 0.09, WALL_UV_METRES),
      stub: arcWallGeometry(a, bulge, T, STUB_HEIGHT, WALL_UV_METRES),
    }),
    [a, bulge, height],
  );
  useEffect(() => () => Object.values(geometries).forEach((g) => g.dispose()), [geometries]);

  const stub = useRef<THREE.Mesh>(null);
  // Away from the room: −z for the back wall, +z for the front.
  const outward = side === "back" ? -1 : 1;

  useFrame(({ camera }) => {
    // The bay wraps round toward the sides, so it blocks the view both from
    // beyond its end and from off to the side at its end of the room.
    const beyond = (camera.position.z - z) * outward;
    const aside = Math.abs(camera.position.x) > a && beyond > -depth / 2;
    const inside = beyond < 0 && !aside;
    const shown = mode === "full" ? true : mode === "low" ? false : inside;
    state[side] = shown;
    ghost.setGhosted(!shown);
    if (stub.current) stub.current.visible = !shown;
  });

  return (
    <group position={[0, 0, z]} rotation={[0, side === "back" ? 0 : Math.PI, 0]}>
      <mesh geometry={geometries.wall} material={[mats.wall, mats.cap]} castShadow receiveShadow />
      <mesh geometry={geometries.skirting} material={[mats.trim, mats.trim]} receiveShadow />
      <mesh ref={stub} geometry={geometries.stub} material={[stubMaterial, stubMaterial]} visible={false} receiveShadow />
    </group>
  );
}
