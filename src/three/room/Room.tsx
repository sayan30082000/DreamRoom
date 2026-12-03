"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import type { FloorMaterialId, RoomConfig, WallFinish, WallMode, WallSide } from "@/types";
import { WALL_THICKNESS, curveDepths, openingsFor } from "@/lib/studio/room";
import { useDisposable } from "../materials/materials";
import { createFloorMaterial } from "../materials/finishes";
import { useMood } from "../components/SceneMood";
import { GhostableMaterials } from "./ghost";
import { Wall } from "./Wall";
import { CurvedWall } from "./CurvedWall";
import { floorGeometry, slabGeometry } from "./curved";

const T = WALL_THICKNESS;

interface RoomProps {
  room: RoomConfig;
  wallMode: WallMode;
  wallState: Record<WallSide, boolean>;
  walls: Record<WallSide, WallFinish>;
  floor: FloorMaterialId;
}

/**
 * Parametric room shell for the studio: floor, slab, four walls with real
 * openings, and a ceiling with downlights. Origin = centre of the floor.
 */
export function Room({ room, wallMode, wallState, walls, floor }: RoomProps) {
  const { width: W, depth: D, height: H } = room;
  const shape = room.shape ?? "rectangle";
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const bays = useMemo(() => curveDepths(room), [W, D, shape]);
  const curved = bays.back > 0 || bays.front > 0;
  // Re-derive openings only when the dimensions change.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const openings = useMemo(() => openingsFor(room), [W, D, H]);

  const floorMaterial = useDisposable(() => createFloorMaterial(floor, W, D), [floor, W, D]);
  const slab = useDisposable(() => new THREE.MeshStandardMaterial({ color: "#e2d8ca", roughness: 0.9 }), []);
  const curvedFloor = useMemo(() => (curved ? floorGeometry(W, D, bays.back, bays.front) : null), [curved, W, D, bays]);
  const curvedSlab = useMemo(() => (curved ? slabGeometry(W, D, bays.back, bays.front, T, 0.14) : null), [curved, W, D, bays]);
  useEffect(
    () => () => {
      curvedFloor?.dispose();
      curvedSlab?.dispose();
    },
    [curvedFloor, curvedSlab],
  );

  const shared = { state: wallState, height: H, mode: wallMode };
  return (
    <group>
      {curvedFloor && curvedSlab ? (
        <>
          <mesh geometry={curvedFloor} material={floorMaterial} receiveShadow />
          <mesh geometry={curvedSlab} position={[0, -0.14, 0]} material={slab} receiveShadow />
        </>
      ) : (
        <>
          <mesh rotation={[-Math.PI / 2, 0, 0]} material={floorMaterial} receiveShadow>
            <planeGeometry args={[W, D]} />
          </mesh>
          <mesh position={[0, -0.072, 0]} material={slab} receiveShadow>
            <boxGeometry args={[W + T * 2, 0.14, D + T * 2]} />
          </mesh>
        </>
      )}

      {bays.back > 0 ? (
        <CurvedWall side="back" {...shared} finish={walls.back} width={W} bulge={bays.back} z={-D / 2} depth={D} />
      ) : (
        <Wall side="back" {...shared} finish={walls.back} length={W} extend={T} openings={openings.back} x={0} z={-D / 2} rotationY={0} />
      )}
      {bays.front > 0 ? (
        <CurvedWall side="front" {...shared} finish={walls.front} width={W} bulge={bays.front} z={D / 2} depth={D} />
      ) : (
        <Wall side="front" {...shared} finish={walls.front} length={W} extend={T} openings={openings.front} x={0} z={D / 2} rotationY={Math.PI} />
      )}
      <Wall side="left" {...shared} finish={walls.left} length={D} extend={0} openings={openings.left} x={-W / 2} z={0} rotationY={Math.PI / 2} />
      <Wall side="right" {...shared} finish={walls.right} length={D} extend={0} openings={openings.right} x={W / 2} z={0} rotationY={-Math.PI / 2} />

      <Ceiling width={W} depth={D} height={H} back={bays.back} front={bays.front} />
    </group>
  );
}

/**
 * Ceiling with recessed downlights. The plaster is visible only when the
 * camera is inside the room; four of the downlights are real spotlights that
 * the lighting presets fade in (night, warm evening).
 */
function Ceiling({ width, depth, height, back, front }: { width: number; depth: number; height: number; back: number; front: number }) {
  const mood = useMood();
  const ghost = useMemo(() => new GhostableMaterials(), []);
  const plaster = useMemo(
    () =>
      ghost.add(
        new THREE.MeshStandardMaterial({ color: "#f4f0e9", roughness: 1, emissive: "#efe6d9", emissiveIntensity: 0.38 }),
      ),
    [ghost],
  );
  const lamp = useMemo(
    () => ghost.add(new THREE.MeshStandardMaterial({ color: "#fffaf0", emissive: "#fff1d6", emissiveIntensity: 0.3 })),
    [ghost],
  );
  useEffect(() => () => ghost.dispose(), [ghost]);
  const slab = useMemo(() => (back > 0 || front > 0 ? slabGeometry(width, depth, back, front, T, T) : null), [width, depth, back, front]);
  useEffect(() => () => slab?.dispose(), [slab]);

  const fixtures = useMemo(() => {
    const nx = Math.max(2, Math.round(width / 1.9));
    const nz = Math.max(2, Math.round(depth / 1.9));
    const spots: [number, number][] = [];
    for (let i = 0; i < nx; i++) {
      for (let j = 0; j < nz; j++) {
        spots.push([((i + 0.5) / nx - 0.5) * width * 0.86, ((j + 0.5) / nz - 0.5) * depth * 0.86]);
      }
    }
    return spots;
  }, [width, depth]);

  // Four real lights, one per quadrant — enough for pools of light without a heavy shader.
  const lit: [number, number][] = useMemo(
    () => [
      [-width / 4, -depth / 4],
      [width / 4, -depth / 4],
      [-width / 4, depth / 4],
      [width / 4, depth / 4],
    ],
    [width, depth],
  );
  const [targets] = useState(() => Array.from({ length: 4 }, () => new THREE.Object3D()));
  const lights = useRef<(THREE.SpotLight | null)[]>([]);

  const lastInside = useRef<boolean | null>(null);
  useFrame(({ camera }) => {
    const p = camera.position;
    // Inside the rectangle, or inside one of the curved bays.
    const a = width / 2;
    const bay = p.z < -depth / 2 ? back : p.z > depth / 2 ? front : 0;
    const dz = Math.abs(p.z) - depth / 2;
    const inPlan = Math.abs(p.x) < a && (dz < 0 || (bay > 0 && (p.x / a) ** 2 + (dz / bay) ** 2 < 1));
    const inside = inPlan && p.y < height;
    if (inside !== lastInside.current) {
      lastInside.current = inside;
      ghost.setGhosted(!inside);
    }
    const m = mood.current;
    plaster.emissiveIntensity = m.bounce;
    lamp.emissiveIntensity = 0.3 + m.downlights * 2.4;
    for (const light of lights.current) if (light) light.intensity = m.downlights * 12;
  });

  return (
    <group>
      {slab ? (
        <mesh geometry={slab} position={[0, height, 0]} material={plaster} castShadow receiveShadow />
      ) : (
        <mesh position={[0, height + T / 2, 0]} material={plaster} castShadow receiveShadow>
          <boxGeometry args={[width + T * 2, T, depth + T * 2]} />
        </mesh>
      )}
      {fixtures.map(([x, z]) => (
        <mesh key={`${x}-${z}`} position={[x, height - 0.002, z]} rotation={[Math.PI / 2, 0, 0]} material={lamp}>
          <circleGeometry args={[0.045, 24]} />
        </mesh>
      ))}
      {lit.map(([x, z], i) => (
        <group key={i}>
          <primitive object={targets[i]} position={[x, 0, z]} />
          <spotLight
            ref={(light) => {
              lights.current[i] = light;
            }}
            position={[x, height - 0.05, z]}
            target={targets[i]}
            angle={0.85}
            penumbra={0.9}
            distance={height * 2.6}
            decay={2}
            color="#ffe2bd"
            intensity={0}
          />
        </group>
      ))}
    </group>
  );
}
